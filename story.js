/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Rd=0,Sh=1,Cd=2;var Us=1,Id=2,Ar=3,gi=0,un=1,ut=2,Fs=0,Er=1,wh=2,Th=3,Ah=4,Pd=5;var Os=100,Ld=101,Nd=102,Dd=103,Ud=104,Fd=200,Od=201,Bd=202,kd=203,Eh=204,Rh=205,zd=206,Vd=207,Hd=208,Gd=209,Wd=210,Xd=211,qd=212,Yd=213,jd=214,Ha=0,Ga=1,Wa=2,hr=3,Xa=4,qa=5,Ya=6,ja=7,Ch=0,Zd=1,Kd=2,Un=0,Ih=1,Ph=2,Lh=3,Nh=4,Dh=5,Uh=6,Fh=7,ph="attached",Jd="detached",Oh=300,Gi=301,cs=302,No=303,Do=304,li=1e3,Pn=1001,ur=1002,_t=1003,Rr=1004;var Uo=1005;var Vt=1006,dl=1007;var xi=1008;var xn=1009,Bh=1010,kh=1011,Cr=1012,pl=1013,Qn=1014,fn=1015,ei=1016,ml=1017,gl=1018,Bs=1020,zh=35902,Vh=35899,Hh=1021,Gh=1022,Fn=1023,ci=1026,yi=1027,xl=1028,yl=1029,hs=1030,_l=1031;var vl=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,Ml=35840,bl=35841,Sl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Rl=37488,Cl=37489,zo=37490,Il=37491,Pl=37808,Ll=37809,Nl=37810,Dl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,jl=36283,Zl=36284,Vo=36285,Kl=36286,$d=2200,Qd=2201,ep=2202,Rs=2300,Cs=2301,za=2302,mh=2303,As=2400,Es=2401,oo=2402,Jl=2500,tp=2501,Wh=0,Ho=1,Ir=2,np=3200;var $l=0,ip=1,Wi="",yt="srgb",ln="srgb-linear",ao="linear",ft="srgb";var Va=7680;var sp=519,rp=512,op=513,ap=514,Xh=515,lp=516,cp=517,qh=518,Yh=519,jh=35044;var Zh="300 es",Ln=2e3,fr=2001;function Jg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($g.Float16Array=Float16Array);function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=dr("canvas");return i.style.display="block",i}var kf={},pr=null;function lo(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function up(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=up(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=up(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nn(...i){let e=i.join(" ");e in kf||(kf[e]=!0,Oe(...i))}function fp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dp={[Ha]:Ha,[Wa]:Ya,[Xa]:Xa,[hr]:qa,[Ga]:Ga,[Ya]:Wa,[ja]:ja,[qa]:hr},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,so=Math.PI/180,Is=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a0(i,e){return i+Math.random()*(e-i)}function l0(i){return i*(.5-Math.random())}function c0(i){i!==void 0&&(zf=i);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*so}function u0(i){return i*Is}function f0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function d0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function p0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ae={DEG2RAD:so,RAD2DEG:Is,generateUUID:_i,clamp:st,euclideanModulo:Kh,mapLinear:e0,inverseLerp:t0,lerp:ro,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:o0,randFloat:a0,randFloatSpread:l0,seededRandom:c0,degToRad:h0,radToDeg:u0,isPowerOfTwo:f0,ceilPowerOfTwo:d0,floorPowerOfTwo:Go,setQuaternionFromProperEuler:p0,normalize:$h,denormalize:Jh},Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==m){let x=l*f+c*d+h*m+u*v;x<0&&(f=-f,d=-d,m=-m,v=-v,x=-x);let p=1-a;if(x<.9995){let y=Math.acos(x),_=Math.sin(y);p=Math.sin(p*y)/_,a=Math.sin(a*y)/_,l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+v*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+m*a,u=u*p+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new z,Vf=new Ae,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],x=s[3],p=s[6],y=s[1],_=s[4],w=s[7],M=s[2],b=s[5],g=s[8];return r[0]=o*v+a*y+l*M,r[3]=o*x+a*_+l*b,r[6]=o*p+a*w+l*g,r[1]=c*v+h*y+u*M,r[4]=c*x+h*_+u*b,r[7]=c*p+h*w+u*g,r[2]=f*v+d*y+m*M,r[5]=f*x+d*_+m*b,r[8]=f*p+d*w+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new je,Hf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ln]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var tt=m0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=dr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,hi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var x0=0,Wc=new z,Ht=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Vt,o=xi,a=Fn,l=xn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=_i(),this.name="",this.source=new hi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Oh;Ht.DEFAULT_ANISOTROPY=1;var ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,w=(d+1)/2,M=(p+1)/2,b=(h+f)/4,g=(u+v)/4,S=(m+x)/4;return _>w&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=g/n):w>M?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=g/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-m)*(x-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_t,this.minFilter=_t,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,x)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,_0)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),es.crossVectors(n,_n),es.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),es.crossVectors(n,_n)),es.normalize(),ca.crossVectors(_n,es),s[0]=es.x,s[4]=ca.x,s[8]=_n.x,s[1]=es.y,s[5]=ca.y,s[9]=_n.y,s[2]=es.z,s[6]=ca.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],x=n[10],p=n[14],y=n[3],_=n[7],w=n[11],M=n[15],b=s[0],g=s[4],S=s[8],C=s[12],T=s[1],R=s[5],A=s[9],E=s[13],I=s[2],P=s[6],N=s[10],L=s[14],B=s[3],O=s[7],F=s[11],V=s[15];return r[0]=o*b+a*T+l*I+c*B,r[4]=o*g+a*R+l*P+c*O,r[8]=o*S+a*A+l*N+c*F,r[12]=o*C+a*E+l*L+c*V,r[1]=h*b+u*T+f*I+d*B,r[5]=h*g+u*R+f*P+d*O,r[9]=h*S+u*A+f*N+d*F,r[13]=h*C+u*E+f*L+d*V,r[2]=m*b+v*T+x*I+p*B,r[6]=m*g+v*R+x*P+p*O,r[10]=m*S+v*A+x*N+p*F,r[14]=m*C+v*E+x*L+p*V,r[3]=y*b+_*T+w*I+M*B,r[7]=y*g+_*R+w*P+M*O,r[11]=y*S+_*A+w*N+M*F,r[15]=y*C+_*E+w*L+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],x=e[11],p=e[15],y=l*d-c*f,_=a*d-c*u,w=a*f-l*u,M=o*d-c*h,b=o*f-l*h,g=o*u-a*h;return t*(v*y-x*_+p*w)-n*(m*y-x*M+p*b)+s*(m*_-v*M+p*g)-r*(m*w-v*b+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],x=e[14],p=e[15],y=t*a-n*o,_=t*l-s*o,w=t*c-r*o,M=n*l-s*a,b=n*c-r*a,g=s*c-r*l,S=h*v-u*m,C=h*x-f*m,T=h*p-d*m,R=u*x-f*v,A=u*p-d*v,E=f*p-d*x,I=y*E-_*A+w*R+M*T-b*C+g*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return e[0]=(a*E-l*A+c*R)*P,e[1]=(s*A-n*E-r*R)*P,e[2]=(v*g-x*b+p*M)*P,e[3]=(f*b-u*g-d*M)*P,e[4]=(l*T-o*E-c*C)*P,e[5]=(t*E-s*T+r*C)*P,e[6]=(x*w-m*g-p*_)*P,e[7]=(h*g-f*w+d*_)*P,e[8]=(o*A-a*T+c*S)*P,e[9]=(n*T-t*A-r*S)*P,e[10]=(m*b-v*w+p*y)*P,e[11]=(u*w-h*b-d*y)*P,e[12]=(a*C-o*R-l*S)*P,e[13]=(t*R-n*C+s*S)*P,e[14]=(v*_-m*M-x*y)*P,e[15]=(h*M-u*_+f*y)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,x=o*u,p=a*u,y=l*c,_=l*h,w=l*u,M=n.x,b=n.y,g=n.z;return s[0]=(1-(v+p))*M,s[1]=(d+w)*M,s[2]=(m-_)*M,s[3]=0,s[4]=(d-w)*b,s[5]=(1-(f+p))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(m+_)*g,s[9]=(x-y)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ks.set(s[0],s[1],s[2]).length(),a=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Ln)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Ln)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===fr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new z,Xn=new Ue,y0=new z(0,0,0),_0=new z(1,1,1),es=new z,ca=new z,_n=new z,Wf=new Ue,Xf=new Ae,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,qf=new z,Js=new Ae,Ci=new Ue,ha=new z,jr=new z,M0=new z,b0=new Ae,Yf=new z(1,0,0),jf=new z(0,1,0),Zf=new z(0,0,1),Kf={type:"added"},S0={type:"removed"},$s={type:"childadded",child:null},Xc={type:"childremoved",child:null},qc=!0,Yc=!0,St=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new bn,n=new Ae,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new je}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=qc,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return qf.copy(e).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(jr,ha,this.up):Ci.lookAt(ha,jr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ci),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),$s.child=e,this.dispatchEvent($s),$s.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=e}};St.DEFAULT_UP=new z(0,1,0);var wt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Kh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=jc(o,r,e+1/3),this.g=jc(o,r,e),this.b=jc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return tt.workingToColorSpace(en.copy(this),e),Math.round(st(en.r*255,0,255))*65536+Math.round(st(en.g*255,0,255))*256+Math.round(st(en.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=yt){tt.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(Ms),qn.s===0&&(qn.h=Ms.h),Ms.s===0&&(Ms.h=qn.h);let n=ro(qn.h,Ms.h,t),s=ro(qn.s,Ms.s,t),r=ro(qn.l,Ms.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Re;Re.NAMES=pp;var uo=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new z,Ii=new z,Zc=new z,Pi=new z,Qs=new z,er=new z,Jf=new z,Kc=new z,Jc=new z,$c=new z,Qc=new ot,eh=new ot,th=new ot,fo=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ii.subVectors(n,t),Zc.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ii),l=Yn.dot(Zc),c=Ii.dot(Ii),h=Ii.dot(Zc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qc.setScalar(0),eh.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ii.subVectors(e,t),Yn.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Yn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),er.subVectors(r,n),Kc.subVectors(e,n);let l=Qs.dot(Kc),c=er.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Jc.subVectors(e,s);let h=Qs.dot(Jc),u=er.dot(Jc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Qs,o);$c.subVectors(e,r);let d=Qs.dot($c),m=er.dot($c);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(er,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return Jf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Jf,a);let p=1/(x+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),fa.subVectors(this.max,Zr),tr.subVectors(e.a,Zr),nr.subVectors(e.b,Zr),ir.subVectors(e.c,Zr),!nh(T0,tr,nr,ir,fa)))return!1;ts.subVectors(nr,tr),ns.subVectors(ir,nr),bs.subVectors(tr,ir);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-bs.z,bs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,bs.z,0,-bs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-bs.y,bs.x,0];return nh(t,tr,nr,ir,fa)?(da.crossVectors(ts,ns),t=[da.x,da.y,da.z],nh(t,tr,nr,ir,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new z,new z,new z,new z,new z,new z,new z,new z],jn=new z,ua=new cn,tr=new z,nr=new z,ir=new z,ts=new z,ns=new z,bs=new z,Zr=new z,fa=new z,da=new z,Ss=new z,T0=[1,0,0,0,1,0,0,0,1];function nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ft=new z,pa=new Ye,A0=0,ke=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var os=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=new cn,Kr=new z,ih=new z,tn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ih)),this.expandByPoint(Kr.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},R0=0,In=new Ue,sh=new St,sr=new z,vn=new cn,Jr=new cn,ri=new z,ma=new z,ga=new z,at=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jg(e)?gr:os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,vn.min),ga.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(vn.min,Jr.min),ga.addVectors(vn.max,Jr.max),vn.expandByPoint(ma),vn.expandByPoint(ga)):(vn.expandByPoint(Jr.min),vn.expandByPoint(Jr.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(e,c),ri.add(sr)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let h=new z,u=new z,f=new z,d=new Ye,m=new Ye,v=new Ye,x=new z,p=new z;function y(C,T,R){c[C]=c[T]=c[R]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let A=1/(m.x*v.y-v.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(A),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(A),a[C].add(x),a[T].add(x),a[R].add(x),l[C].add(p),l[T].add(p),l[R].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,T=_.length;C<T;++C){let R=_[C],A=R.start,E=R.count;for(let I=A,P=Math.min(e.count,A+E);I<P;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let w=new z,M=new z,b=new z,g=new z;function S(C){b.fromBufferAttribute(s,C),g.copy(b);let T=a[C];w.copy(T),w.sub(b.multiplyScalar(b.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),M.crossVectors(g,T);let A=M.dot(l[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,A)}for(let C=0,T=n.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new z,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ql(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},rh=new z,C0=new z,I0=new je,Zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P0=0,dn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Er,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new z,oh=new z,xa=new z,ya=new z,Jn=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oh.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oh).addScaledVector(xa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,x=t.z-o.z,p=n.x-o.x,y=n.y-o.y,_=n.z-o.z,w=Math.abs(l),M=Math.abs(c),b=Math.abs(h),g,S,C,T,R,A,E,I,P,N,L,B;if(w>=M&&w>=b?(C=l,A=u,P=m,B=p,l>=0?(g=c,S=h,T=f,R=d,E=v,I=x,N=y,L=_):(g=h,S=c,T=d,R=f,E=x,I=v,N=_,L=y)):M>=b?(C=c,A=f,P=v,B=y,c>=0?(g=h,S=l,T=d,R=u,E=x,I=m,N=_,L=p):(g=l,S=h,T=u,R=d,E=m,I=x,N=p,L=_)):(C=h,A=d,P=x,B=_,h>=0?(g=l,S=c,T=u,R=f,E=m,I=v,N=p,L=y):(g=c,S=l,T=f,R=u,E=v,I=m,N=y,L=p)),C===0)return null;let O=g/C,F=S/C,V=1/C,k=T-O*A,W=R-F*A,G=E-O*P,j=I-F*P,Z=N-O*B,te=L-F*B,Q=Z*j-te*G,le=k*te-W*Z,de=G*W-j*k;if(s){if(Q<0||le<0||de<0)return null}else if((Q<0||le<0||de<0)&&(Q>0||le>0||de>0))return null;let re=Q+le+de;if(re===0)return null;let we=V*(Q*A+le*P+de*B);return(re>0?we<0:we>0)?null:this.at(we/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new Ue,ws=new Jn,_a=new tn,ed=new z,va=new z,Ma=new z,ba=new z,td=new z,nd=new z,id=new z,Sa=new Ye,wa=new Ye,Ta=new Ye,ah=new ot,Aa=new ot,sd=new z,Ea=new z,Gt=class extends St{constructor(e=new at,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(ah.fromBufferAttribute(o[c],t),a?Aa.addScaledVector(ah,u):Aa.addScaledVector(ah.sub(n),u))}n.add(Aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(_a.containsPoint(ws.origin)===!1&&(ws.intersectSphere(_a,ed)===null||ws.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],p=o[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=y,M=_;w<M;w+=3){let b=a.getX(w),g=a.getX(w+1),S=a.getX(w+2);s=Ra(this,p,e,n,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){let y=a.getX(x),_=a.getX(x+1),w=a.getX(x+2);s=Ra(this,o,e,n,c,h,u,y,_,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let x=f[m],p=o[x.materialIndex],y=Math.max(x.start,d.start),_=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let w=y,M=_;w<M;w+=3){let b=w,g=w+1,S=w+2;s=Ra(this,p,e,n,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=m,p=v;x<p;x+=3){let y=x,_=x+1,w=x+2;s=Ra(this,o,e,n,c,h,u,y,_,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function L0(i,e,t,n,s,r,o,a){let l;if(e.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===gi,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ra(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,va),i.getVertexAttribute("position",l,Ma),i.getVertexAttribute("position",c,ba);let h=L0(i,e,t,n,va,Ma,ba,sd);if(h){let u=new z;fo.getBarycoord(sd,va,Ma,ba,u),s&&(i.getVertexAttribute("uv",a,Sa),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Ta),h.uv=new Ye().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),r&&(i.getVertexAttribute("uv1",a,Sa),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Ta),h.uv1=new Ye().addScaledVector(Sa,u.x).addScaledVector(wa,u.y).addScaledVector(Ta,u.z)),o&&(i.getVertexAttribute("normal",a,td),i.getVertexAttribute("normal",l,nd),i.getVertexAttribute("normal",c,id),h.normal=new z().addScaledVector(td,u.x).addScaledVector(nd,u.y).addScaledVector(id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};fo.getNormal(va,Ma,ba,f.normal),h.face=f,h.barycoord=u}return h}var $r=new ot,rd=new ot,od=new ot,ad=new ot,Qr=new ot,Ca=new z,lh=new tn,ld=new Ue,ch=new Jn,Wt=class extends Gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(s),e.ray.intersectsSphere(lh)!==!1&&(ld.copy(s).invert(),ch.copy(e.ray).applyMatrix4(ld),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Qr),n.x=Qr.x,n.y=Qr.y,n.z=Qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rd.fromBufferAttribute(s.attributes.skinIndex,e),od.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($r.copy(t),t.set(0,0,0,0)):($r.set(t.x,t.y,t.z,1),t.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=od.getComponent(r);if(o!==0){let a=rd.getComponent(r);ad.copy($r).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ad,o)}}return t.isVector4&&(t.w=$r.w),t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,l,c=_t,h=_t,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=new Ue,N0=new Ue,po=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:N0;cd.multiplyMatrices(a,t[r]),cd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vr(t,e,e,Fn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Fi=class extends ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Ue,hd=new Ue,Ia=[],ud=new cn,D0=new Ue,eo=new Gt,to=new tn,mo=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),ud.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),to.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),hd.multiplyMatrices(n,rr),eo.matrixWorld=hd,eo.raycast(e,Ia);for(let o=0,a=Ia.length;o<a;o++){let l=Ia[o];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,xl,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new tn,U0=new Ye(.5,.5),Pa=new z,as=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],x=r[10],p=r[11],y=r[12],_=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-m,M-y).normalize(),s[1].setComponents(c+o,d+h,p+m,M+y).normalize(),s[2].setComponents(c+a,d+u,p+v,M+_).normalize(),s[3].setComponents(c-a,d-u,p-v,M-_).normalize(),n)s[4].setComponents(l,f,x,w).normalize(),s[5].setComponents(c-l,d-f,p-x,M-w).normalize();else if(s[4].setComponents(c-l,d-f,p-x,M-w).normalize(),t===Ln)s[5].setComponents(c+l,d+f,p+x,M+w).normalize();else if(t===fr)s[5].setComponents(l,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=U0.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ue,$a=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ps=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new z,el=new z,dd=new Ue,no=new Jn,La=new tn,hh=new z,pd=new z,Ls=class extends St{constructor(e=new at,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new ct(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;dd.copy(s).invert(),no.copy(e.ray).applyMatrix4(dd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let p=h.getX(v),y=h.getX(v+1),_=Na(this,e,no,l,p,y,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(m-1),x=h.getX(d),p=Na(this,e,no,l,v,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let p=Na(this,e,no,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Na(this,e,no,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,el,hh,pd)>n)return;hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hh);if(!(c<e.near||c>e.far))return{distance:c,point:pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var md=new z,gd=new z,Mr=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)md.fromBufferAttribute(t,s),gd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+md.distanceTo(gd);e.setAttribute("lineDistance",new ct(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},br=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new Ue,gh=new Jn,Da=new tn,Ua=new z,xo=class extends St{constructor(e=new at,t=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;xd.copy(s).invert(),gh.copy(e.ray).applyMatrix4(xd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let x=c.getX(m);Ua.fromBufferAttribute(u,x),yd(Ua,x,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ua.fromBufferAttribute(u,m),yd(Ua,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yd(i,e,t,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<t){let l=new z;gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends Ht{constructor(e=[],t=Gi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dn=class extends Ht{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Ht{constructor(e,t,n=Qn,s,r,o,a=_t,l=_t,c,h=ci,u=1){if(h!==ci&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends Oi{constructor(e,t=Qn,n=Gi,s,r,o=_t,a=_t,l,c=ci){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function m(v,x,p,y,_,w,M,b,g,S,C){let T=w/g,R=M/S,A=w/2,E=M/2,I=b/2,P=g+1,N=S+1,L=0,B=0,O=new z;for(let F=0;F<N;F++){let V=F*R-E;for(let k=0;k<P;k++){let W=k*T-A;O[v]=W*y,O[x]=V*_,O[p]=I,c.push(O.x,O.y,O.z),O[v]=0,O[x]=0,O[p]=b>0?1:-1,h.push(O.x,O.y,O.z),u.push(k/g),u.push(1-F/S),L+=1}}for(let F=0;F<S;F++)for(let V=0;V<g;V++){let k=f+V+P*F,W=f+V+P*(F+1),G=f+(V+1)+P*(F+1),j=f+(V+1)+P*F;l.push(k,W,j),l.push(W,G,j),B+=6}a.addGroup(d,B,C),d+=B,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mo=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bi=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],x=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function y(){let w=new z,M=new z,b=0,g=(t-e)/n;for(let S=0;S<=r;S++){let C=[],T=S/r,R=T*(t-e)+e;for(let A=0;A<=s;A++){let E=A/s,I=E*l+a,P=Math.sin(I),N=Math.cos(I);M.x=R*P,M.y=-T*n+x,M.z=R*N,u.push(M.x,M.y,M.z),w.set(P,g,N).normalize(),f.push(w.x,w.y,w.z),d.push(E,1-T),C.push(m++)}v.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let T=v[C][S],R=v[C+1][S],A=v[C+1][S+1],E=v[C][S+1];(e>0||C!==0)&&(h.push(T,R,E),b+=3),(t>0||C!==r-1)&&(h.push(R,A,E),b+=3)}c.addGroup(p,b,0),p+=b}function _(w){let M=m,b=new Ye,g=new z,S=0,C=w===!0?e:t,T=w===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,x*T,0),f.push(0,T,0),d.push(.5,.5),m++;let R=m;for(let A=0;A<=s;A++){let I=A/s*l+a,P=Math.cos(I),N=Math.sin(I);g.x=C*N,g.y=x*T,g.z=C*P,u.push(g.x,g.y,g.z),f.push(0,T,0),b.x=P*.5+.5,b.y=N*.5*T+.5,d.push(b.x,b.y),m++}for(let A=0;A<s;A++){let E=M+A,I=R+A;w===!0?h.push(I,I+1,E):h.push(I+1,I,E),S+=3}c.addGroup(p,S,w===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],x=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let w=_*u-r;m.push(w,-y,0),v.push(0,0,1),x.push(_/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,w=y+c*(p+1),M=y+1+c*(p+1),b=y+1+c*p;d.push(_,w,b),d.push(w,M,b)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bo=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],m=[],v=[],x=[];for(let p=0;p<=n;p++){let y=[],_=p/n,w=o+_*a,M=e*Math.cos(w),b=Math.sqrt(e*e-M*M),g=0;p===0&&o===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let C=S/t,T=s+C*r;u.x=-b*Math.cos(T),u.y=M,u.z=b*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(C+g,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],w=h[p][y],M=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&d.push(_,w,b),(p!==n-1||l<Math.PI)&&d.push(w,M,b)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_d(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function _d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function F0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var mp={clone:ks,merge:nn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nl=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function k0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function z0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:As,endingEnd:As}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Es:r=e,a=2*t-n;break;case oo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Es:o=e,l=2*n-t;break;case oo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,x=v*m,p=-f*x+2*f*v-f*m,y=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*x+(1.5+d)*v+.5*m,w=d*x-d*v;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[c+M]+_*o[l+M]+w*o[u+M];return r}},So=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},rl=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let x=0;x!==a;++x)r[x]=o[c+x]*v+o[l+x]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],x=o[l+m],p=d*f+m*2,y=u[p],_=u[p+1],w=e*f+m*2,M=h[w],b=h[w+1],g=H0(n,t,y,M,s);r[m]=gp(g,v,_,b,x)}return r}};function gp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function V0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function H0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=gp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=V0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),io(e.settings)&&(n.settings={inTangents:rs(e.settings.inTangents,Array),outTangents:rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;io(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;io(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Cs;var ki=class extends gn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Rs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var zi=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="number";var al=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},$n=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends gn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Rs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends gn{constructor(e,t,n,s){super(e,t,n,s)}};di.prototype.ValueTypeName="vector";var pi=class{constructor(e="",t=-1,n=[],s=Jl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(W0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=k0(l);l=vd(l,1,h),c=vd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function G0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return di;case"color":return wo;case"quaternion":return $n;case"bool":case"boolean":return ki;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function W0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=G0(i.type);if(i.times===void 0){let n=[],s=[];z0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),io(i.settings)&&(t.settings={inTangents:rs(i.settings.inTangents,Float32Array),outTangents:rs(i.settings.outTangents,Float32Array)}),t}var ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ll=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new ll,mi=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},xh=class extends Error{constructor(e,t){super(e),this.response=t}},Sr=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Di[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,x=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:w})=>{if(_)p.close();else{v+=w.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let b=0,g=h.length;b<g;b++){let S=h[b];S.onProgress&&S.onProgress(M)}p.enqueue(w),y()}},_=>{p.error(_)})}}});return new Response(x)}else throw new xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{ai.add(`file:${e}`,c);let h=Di[e];delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Di[e];if(h===void 0)throw this.manager.itemError(e),c;delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var or=new WeakMap,cl=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=or.get(o);u===void 0&&(u=[],or.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=dr("img");function l(){h(),t&&t(this);let u=or.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ai.remove(`image:${e}`);let f=or.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ai.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var To=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,o=new cl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ns=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ao=class extends Ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uh=new Ue,wd=new z,Td=new z,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new z,Oa=new Ae,oi=new z,Eo=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Oa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fa,Oa,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new z,Ad=new Ye,Ed=new Ye,zt=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Ad,Ed),t.subVectors(Ed,Ad)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends wr{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Is*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ro=class extends Ns{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_h=class extends wr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends Ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends wr{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fh=new WeakMap,Io=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ai.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{fh.has(o)===!0?(s&&s(fh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fh.set(l,c),ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ar=-90,lr=1,Tr=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(ar,lr,e,t);s.layers=this.layers,this.add(s);let r=new zt(ar,lr,e,t);r.layers=this.layers,this.add(r);let o=new zt(ar,lr,e,t);o.layers=this.layers,this.add(o);let a=new zt(ar,lr,e,t);a.layers=this.layers,this.add(a);let l=new zt(ar,lr,e,t);l.layers=this.layers,this.add(l);let c=new zt(ar,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},hl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ae.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ae.multiplyQuaternionsFlat(e,o,e,t,e,n),Ae.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},eu="\\[\\]\\.:\\/",X0=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",q0="[^"+eu.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",tu),j0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),K0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),J0=new RegExp("^"+Y0+j0+Z0+K0+"$"),$0=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],Mh=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(e){let t=J0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(t.objectIndex)||Ba.includes(s)||Ba.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Mh;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:As,endingEnd:As};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Qd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case tp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Jl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===ep;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===$d){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Es,s.endingEnd=Es):(e?s.endingStart=this.zeroSlopeAtStart?Es:As:s.endingStart=oo,t?s.endingEnd=this.zeroSlopeAtEnd?Es:As:s.endingEnd=oo),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Q0=new Float32Array(1),Po=class extends Kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h.get(d);if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new ul(dt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new So(new Float32Array(2),new Float32Array(2),1,Q0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?pi.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Jl),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new fl(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?pi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ss=new z,ka=new Ue,dh=new Ue,Lo=class extends Mr{constructor(e){let t=yp(e),n=new at,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ct(s,3)),n.setAttribute("color",new ct(r,3));let o=new Ps({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Re(255),l=new Re(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");dh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(ka.multiplyMatrices(dh,a.matrixWorld),ss.setFromMatrixPosition(ka),s.setXYZ(o,ss.x,ss.y,ss.z),ka.multiplyMatrices(dh,a.parent.matrixWorld),ss.setFromMatrixPosition(ka),s.setXYZ(o+1,ss.x,ss.y,ss.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function yp(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...yp(i.children[t]));return e}function nu(i,e,t,n){let s=ex(n);switch(t){case Hh:return i*e;case xl:return i*e/s.components*s.byteLength;case yl:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case zo:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vo:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ex(i){switch(i){case xn:case Bh:return{byteLength:1,components:1};case Cr:case kh:case ei:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Qn:case pl:case fn:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nx(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],x=f[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let x=f[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ANISOTROPY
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,ey=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fy=`#if defined( USE_POINTS_UV )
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
#endif`,dy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform float backgroundBlurriness;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,S_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,R_=`#define TOON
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
}`,C_=`#define TOON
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
}`,I_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:_x,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Tx,common:Ax,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Ix,emissivemap_pars_fragment:Px,colorspace_fragment:Lx,colorspace_pars_fragment:Nx,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Fx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:jx,envmap_vertex:Bx,fog_vertex:kx,fog_pars_vertex:zx,fog_fragment:Vx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Zx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Jx,lights_phong_pars_fragment:$x,lights_physical_fragment:Qx,lights_physical_pars_fragment:ey,lights_fragment_begin:ty,lights_fragment_maps:ny,lights_fragment_end:iy,lightprobes_pars_fragment:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:fy,metalnessmap_fragment:dy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:xy,morphtarget_pars_vertex:yy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:My,normal_pars_fragment:by,normal_pars_vertex:Sy,normal_vertex:wy,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:Cy,opaque_fragment:Iy,packing:Py,premultiplied_alpha_fragment:Ly,project_vertex:Ny,dithering_fragment:Dy,dithering_pars_fragment:Uy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Oy,shadowmap_pars_fragment:By,shadowmap_pars_vertex:ky,shadowmap_vertex:zy,shadowmask_pars_fragment:Vy,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:qy,specularmap_pars_fragment:Yy,tonemapping_fragment:jy,tonemapping_pars_fragment:Zy,transmission_fragment:Ky,transmission_pars_fragment:Jy,uv_pars_fragment:$y,uv_pars_vertex:Qy,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:o_,cube_frag:a_,depth_vert:l_,depth_frag:c_,distance_vert:h_,distance_frag:u_,equirect_vert:f_,equirect_frag:d_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:x_,meshlambert_vert:y_,meshlambert_frag:__,meshmatcap_vert:v_,meshmatcap_frag:M_,meshnormal_vert:b_,meshnormal_frag:S_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:E_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:I_,points_frag:P_,shadow_vert:L_,shadow_frag:N_,sprite_vert:D_,sprite_frag:U_},qo=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Fs});r.uniforms.tEquirect.value=t;let o=new Gt(s,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=Vt),new Tr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},nc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Gt(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(i,e,t){return new qo(i,{minFilter:xi,generateMipmaps:e,type:ei,colorSpace:ln,depthBuffer:t})}function Lr(i,e,t){return new ui({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:un,blending:Fs,depthTest:!1,depthWrite:!1})}function _p(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F_=256,Mp=256,O_=512,ru=class{constructor(e){this._cubeMapGenerator=new nc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Go(6/r),16),F_),a=Math.min(2*o,Mp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ic(o,!1,!1),n.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=B_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Go(s),Mp),O_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function B_(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mi={basic:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Re(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:nn([Se.points,Se.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:nn([Se.common,Se.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:nn([Se.sprite,Se.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:nn([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:nn([Se.lights,Se.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Mi.physical={uniforms:nn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ec={r:0,b:0,g:0},k_=new Ue,Vp=new je;Vp.set(-1,0,0,0,1,0,0,0,1);function z_(i,e,t,n,s,r){let o=new Re(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Gi||g===cs||g===No||g===Do)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(M):b=e.get(b)}return b}function x(M){let b=M.background,g=d.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(M,g));let S=M.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new ru(i)),g.renderTarget=m.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function p(M){let b=!1,g=v(M);g===null?_(o,a):g&&g.isColor&&(_(g,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,b){let g=v(b);g&&g.isCubeTexture?(c===void 0&&(c=new Gt(new Sn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ks(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Gt(new mn(2,2),new ui({name:"BackgroundMaterial",uniforms:ks(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,b){M.getRGB(ec,Qh(i)),t.buffers.color.setClear(ec.r,ec.g,ec.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,_(o,a)},render:p,addToRenderList:y,dispose:w}}function V_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,A,E,I,P){let N=!1,L=u(R,I,E,A);r!==L&&(r=L,c(r.object)),N=d(R,I,E,P),N&&m(R,I,E,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(R,A,E,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,A,E,I){let P=I.wireframe===!0,N=n[A.id];N===void 0&&(N={},n[A.id]=N);let L=R.isInstancedMesh===!0?R.id:0,B=N[L];B===void 0&&(B={},N[L]=B);let O=B[E.id];O===void 0&&(O={},B[E.id]=O);let F=O[P];return F===void 0&&(F=f(l()),O[P]=F),F}function f(R){let A=[],E=[],I=[];for(let P=0;P<t;P++)A[P]=0,E[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,A,E,I){let P=r.attributes,N=A.attributes,L=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let V=P[O],k=N[O];if(k===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function m(R,A,E,I){let P={},N=A.attributes,L=0,B=E.getAttributes();for(let O in B)if(B[O].location>=0){let V=N[O];V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor));let k={};k.attribute=V,V&&V.data&&(k.data=V.data),P[O]=k,L++}r.attributes=P,r.attributesNum=L,r.index=I}function v(){let R=r.newAttributes;for(let A=0,E=R.length;A<E;A++)R[A]=0}function x(R){p(R,0)}function p(R,A){let E=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;E[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),P[R]!==A&&(i.vertexAttribDivisor(R,A),P[R]=A)}function y(){let R=r.newAttributes,A=r.enabledAttributes;for(let E=0,I=A.length;E<I;E++)A[E]!==R[E]&&(i.disableVertexAttribArray(E),A[E]=0)}function _(R,A,E,I,P,N,L){L===!0?i.vertexAttribIPointer(R,A,E,P,N):i.vertexAttribPointer(R,A,E,I,P,N)}function w(R,A,E,I){v();let P=I.attributes,N=E.getAttributes(),L=A.defaultAttributeValues;for(let B in N){let O=N[B];if(O.location>=0){let F=P[B];if(F===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(F=R.instanceColor)),F!==void 0){let V=F.normalized,k=F.itemSize,W=e.get(F);if(W===void 0)continue;let G=W.buffer,j=W.type,Z=W.bytesPerElement,te=j===i.INT||j===i.UNSIGNED_INT||F.gpuType===pl;if(F.isInterleavedBufferAttribute){let Q=F.data,le=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,de=F.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)p(O.location+re,Q.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<O.locationSize;re++)x(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,G);for(let re=0;re<O.locationSize;re++)_(O.location+re,k/O.locationSize,j,V,le*Z,(de+k/O.locationSize*re)*Z,te)}else{if(F.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)p(O.location+Q,F.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<O.locationSize;Q++)x(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Q=0;Q<O.locationSize;Q++)_(O.location+Q,k/O.locationSize,j,V,k*Z,k/O.locationSize*Q*Z,te)}}else if(L!==void 0){let V=L[B];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}y()}function M(){C();for(let R in n){let A=n[R];for(let E in A){let I=A[E];for(let P in I){let N=I[P];for(let L in N)h(N[L].object),delete N[L];delete I[P]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let A=n[R.id];for(let E in A){let I=A[E];for(let P in I){let N=I[P];for(let L in N)h(N[L].object),delete N[L];delete I[P]}}delete n[R.id]}function g(R){for(let A in n){let E=n[A];for(let I in E){let P=E[I];if(P[R.id]===void 0)continue;let N=P[R.id];for(let L in N)h(N[L].object),delete N[L];delete P[R.id]}}}function S(R){for(let A in n){let E=n[A],I=R.isInstancedMesh===!0?R.id:0,P=E[I];if(P!==void 0){for(let N in P){let L=P[N];for(let B in L)h(L[B].object),delete L[B];delete P[N]}delete E[I],Object.keys(E).length===0&&delete n[A]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function H_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function G_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Fn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==xn&&g!==fn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:w,maxSamples:M,samples:b}}function W_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,_=y*4,w=p.clippingState||null;l.value=w,w=h(m,f,_,d);for(let M=0;M!==_;++M)w[M]=t[M];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,w=d;_!==v;++_,w+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}var bp=256,X_=3,q_=20,Hp=256,Gp=16,Y_=3,j_=new z,Z_=new Re,sc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=j_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Z_));let x=new Tr(n,s,h);return x.position.copy(a),x.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bp,Go(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===cs?this._setSize(e.image.length===0?bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ic(e,!1,!1),n=Math.log2(e)-X_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=J_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function K_(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hp}u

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
	`)}function J_(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function $_(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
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
	`)}function Q_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===No||d===Do)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new qo(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===No||d===Do,v=d===Gi||d===cs;if(m||v){let x=t.get(f),p=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new sc(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let y=f.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new sc(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,d){return d===No?f.mapping=Gi:d===Do&&(f.mapping=cs),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let x in v)e.update(v[x],i.ARRAY_BUFFER)}function u(m){let v=m.index,x=m.attributes.position,p=0;if(x===void 0)return;let y=v!==null?v.count:x.count-1,_=x.count>=65535?gr:os,w=new _(Math.ceil(y/3)*6,1),M=w.array;if(v!==null){let g=v.array;p=v.version;for(let S=0,C=0;S<y;S+=3){let T=g[S+0],R=g[S+1],A=g[S+2];M[C++]=T,M[C++]=R,M[C++]=R,M[C++]=A,M[C++]=A,M[C++]=T}}else{p=x.version;for(let g=0,S=0;g<y;g+=3){let C=g+0,T=g+1,R=g+2;M[S++]=C,M[S++]=T,M[S++]=T,M[S++]=R,M[S++]=R,M[S++]=C}}w.version=p;let b=r.get(m);b&&e.remove(b),r.set(m,w)}function f(m){let v=r.get(m);if(v){let x=m.index;x!==null&&v.version<x.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function nv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let x=0;x<d;x++)v+=f[x];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let C=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let w=a.attributes.position.count*_,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*M*4*u),g=new co(b,w,M,u);g.type=fn,g.needsUpdate=!0;let S=_*4;for(let T=0;T<u;T++){let R=x[T],A=p[T],E=y[T],I=w*M*4*T;for(let P=0;P<R.count;P++){let N=P*S;d===!0&&(s.fromBufferAttribute(R,P),b[I+N+0]=s.x,b[I+N+1]=s.y,b[I+N+2]=s.z,b[I+N+3]=0),m===!0&&(s.fromBufferAttribute(A,P),b[I+N+4]=s.x,b[I+N+5]=s.y,b[I+N+6]=s.z,b[I+N+7]=0),v===!0&&(s.fromBufferAttribute(E,P),b[I+N+8]=s.x,b[I+N+9]=s.y,b[I+N+10]=s.z,b[I+N+11]=E.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new Ye(w,M)},n.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ov={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function av(i,e,t,n,s,r){let o=new Mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new at;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Gt(h,u),d=new Ds(-1,1,1,-1,0,1),m=null,v=null,x=!1,p,y=null,_=[],w=!1,M=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let S=0;S<_.length;S++){let C=_[S];C.setSize&&C.setSize(b,g)}},this.setEffects=function(b){_=b,w=_.length>0&&_[0].isRenderPass===!0;let g=o.width,S=o.height;_.length>0&&a===null&&(a=new Mn(g,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(g,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(T=>T.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Oi(g,S),r===!0&&(c.format=yi,c.type=Bs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let T=0;T<_.length;T++){let R=_[T];R.setSize&&R.setSize(g,S),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,g){if(x||b.toneMapping===Un&&_.length===0)return!1;if(y=g,g!==null){let S=g.width,C=g.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return w===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Un,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=p,x=!0;let g=performance.now(),S=(g-M)/1e3;M=g;let C=o,T=a;for(let R=0;R<_.length;R++){let A=_[R];A.enabled!==!1&&(A.render(b,T,C,S),A.needsSwap!==!1&&(C=T,T=T===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},tt.getTransfer(m)===ft&&(u.defines.SRGB_TRANSFER="");let R=ov[v];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(f,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wp=new Ht,Xp=new Oi(1,1),qp=new _o(1),Yp=new co,jp=new Ja,Zp=new yo,Sp=[],wp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=wp[e];t===void 0&&(t=new Int32Array(e),wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),qt(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),qt(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),qt(t,n)}}function mv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function ac(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ac(Xp):r=Wp,t.setTexture2D(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jp,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ac(qp):r=Zp,t.setTextureCube(e||r,s)}function Av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yp,s)}function Ev(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return vv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nv(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function kv(i,e){i.uniform1uiv(this.addr,e)}function zv(i,e){i.uniform2uiv(this.addr,e)}function Vv(i,e){i.uniform3uiv(this.addr,e)}function Hv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ac(Xp):o=Wp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jp,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ac(qp):o=Zp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qv(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yp,r[o])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Rp(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rp(t,c===void 0?new ou(a,i,e):new au(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new lu(a),Rp(t,u)),t=u}}}var Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);jv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Cp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,Kv=0;function Jv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ip=new je;function $v(i){tt._getMatrix(Ip,tt.workingColorSpace,i);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ao:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jv(i.getShaderSource(e),a)}else return r}function Qv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Nh]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Dh]:"Custom"};function tM(i,e){let t=eM[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new z;function nM(){tt.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function sM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function Lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(oM,aM)}function aM(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cu(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(lM,cM)}function cM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var hM={[Us]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function uM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[cs]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(t),u=mM(t),f=iM(t),d=sM(r),m=s.createProgram(),v,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xo).join(`
`),x.length>0&&(x+=`
`)):(v=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),x=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Un?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=cu(o),o=Lp(o,t),o=Np(o,t),a=cu(a),a=Lp(a,t),a=Np(a,t),o=Dp(o),a=Dp(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+v+o,_=p+x+a,w=Cp(s,s.VERTEX_SHADER,y),M=Cp(s,s.FRAGMENT_SHADER,_);s.attachShader(m,w),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",A=s.getShaderInfoLog(w)||"",E=s.getShaderInfoLog(M)||"",I=R.trim(),P=A.trim(),N=E.trim(),L=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,M);else{let O=Pp(s,w,"vertex"),F=Pp(s,M,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+O+`
`+F)}else I!==""?Oe("WebGLProgram: Program Info Log:",I):(P===""||N==="")&&(B=!1);B&&(T.diagnostics={runnable:L,programLog:I,vertexShader:{log:P,prefix:v},fragmentShader:{log:N,prefix:x}})}s.deleteShader(w),s.deleteShader(M),g=new Pr(s,m),S=rM(s,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Zv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=M,this}var xM=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uu(e),t.set(e,n)),n}},uu=class{constructor(e){this.id=xM++,this.code=e,this.usedTimes=0}};function yM(i){return i===hs||i===zo||i===Vo}function _M(i,e,t,n,s,r){let o=new ho,a=new hu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,C,T,R,A){let E=T.fog,I=R.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=e.get(g.envMap||P,N),B=f[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=F!==void 0?F.length:0,k=0;I.morphAttributes.position!==void 0&&(k=1),I.morphAttributes.normal!==void 0&&(k=2),I.morphAttributes.color!==void 0&&(k=3);let W,G,j,Z;if(B){let be=Mi[B];W=be.vertexShader,G=be.fragmentShader}else{W=g.vertexShader,G=g.fragmentShader;let be=a.getVertexShaderStage(g),$e=a.getFragmentShaderStage(g);a.update(g,be,$e),j=be.id,Z=$e.id}let te=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),le=R.isInstancedMesh===!0,de=R.isBatchedMesh===!0,re=!!g.map,we=!!g.matcap,Ce=!!L,Ee=Ce&&L.isPMREMTexture===!0,Ve=!!g.aoMap,Be=!!g.lightMap,vt=!!g.bumpMap&&g.wireframe===!1,Xe=!!g.normalMap,Dt=!!g.displacementMap,Lt=!!g.emissiveMap,jt=!!g.metalnessMap,Zt=!!g.roughnessMap,Kt=g.anisotropy>0,Y=g.clearcoat>0,Bt=g.diffuseRoughness>0,pt=g.dispersion>0,mt=g.retroreflectivity>0,pe=g.iridescence>0,It=g.sheen>0,He=g.transmission>0,Ze=Kt&&!!g.anisotropyMap,H=Y&&!!g.clearcoatMap,D=Y&&!!g.clearcoatNormalMap,K=Y&&!!g.clearcoatRoughnessMap,ce=Bt&&!!g.diffuseRoughnessMap,oe=pe&&!!g.iridescenceMap,me=pe&&!!g.iridescenceThicknessMap,xe=It&&!!g.sheenColorMap,ie=It&&!!g.sheenRoughnessMap,se=!!g.specularMap,ge=!!g.specularColorMap,Ie=!!g.specularIntensityMap,X=He&&!!g.transmissionMap,ne=He&&!!g.thicknessMap,he=!!g.gradientMap,fe=!!g.alphaMap,ve=g.alphaTest>0,Me=!!g.alphaHash,Ge=!!g.extensions,ue=Un;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Je=Ee?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Fe={shaderID:B,shaderType:g.type,shaderName:g.name,vertexShader:W,fragmentShader:G,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:Z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:de,batchingColor:de&&R._colorsTexture!==null,instancing:le,instancingColor:le&&R.instanceColor!==null,instancingMorph:le&&R.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:re,matcap:we,envMap:Ce,envMapMode:Ce&&L.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Je.length-1:null,envMapSize:Ee?Je[0].width:null,aoMap:Ve,lightMap:Be,bumpMap:vt,normalMap:Xe,displacementMap:Dt,emissiveMap:Lt,normalMapObjectSpace:Xe&&g.normalMapType===ip,normalMapTangentSpace:Xe&&g.normalMapType===$l,packedNormalMap:Xe&&g.normalMapType===$l&&yM(g.normalMap.format),metalnessMap:jt,roughnessMap:Zt,anisotropy:Kt,anisotropyMap:Ze,clearcoat:Y,clearcoatMap:H,clearcoatNormalMap:D,clearcoatRoughnessMap:K,diffuseRoughness:Bt,diffuseRoughnessMap:ce,dispersion:pt,retroreflection:mt,iridescence:pe,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:It,sheenColorMap:xe,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ge,specularIntensityMap:Ie,transmission:He,transmissionMap:X,thicknessMap:ne,gradientMap:he,opaque:g.transparent===!1&&g.blending===Er&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:Me,combine:g.combine,mapUv:re&&d(g.map.channel),aoMapUv:Ve&&d(g.aoMap.channel),lightMapUv:Be&&d(g.lightMap.channel),bumpMapUv:vt&&d(g.bumpMap.channel),normalMapUv:Xe&&d(g.normalMap.channel),displacementMapUv:Dt&&d(g.displacementMap.channel),emissiveMapUv:Lt&&d(g.emissiveMap.channel),metalnessMapUv:jt&&d(g.metalnessMap.channel),roughnessMapUv:Zt&&d(g.roughnessMap.channel),anisotropyMapUv:Ze&&d(g.anisotropyMap.channel),clearcoatMapUv:H&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:D&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(g.sheenRoughnessMap.channel),specularMapUv:se&&d(g.specularMap.channel),specularColorMapUv:ge&&d(g.specularColorMap.channel),specularIntensityMapUv:Ie&&d(g.specularIntensityMap.channel),transmissionMapUv:X&&d(g.transmissionMap.channel),thicknessMapUv:ne&&d(g.thicknessMap.channel),alphaMapUv:fe&&d(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Xe||Kt),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(re||fe),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&Xe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:k,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:re&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ut,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ge&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&g.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function v(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(x(S,g),p(S,g)),S.push(g.customProgramCacheKey),S.join()}function x(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let S=f[g.type],C;if(S){let T=Mi[S];C=mp.clone(T.uniforms)}else C=g.uniforms;return C}function _(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new gM(i,S,g,s),c.push(C),h.set(S,C)),C}function w(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:b}}function vM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function MM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,x,p){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:p},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=x,y.group=p),e++,y}function l(f,d,m,v,x,p,y){y.reversedDepth===!0&&(x=-x);let _=a(f,d,m,v,x,p);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function c(f,d,m,v,x,p){let y=a(f,d,m,v,x,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||MM),n.length>1&&n.sort(d||Fp),s.length>1&&s.sort(d||Fp)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Op,i.set(n,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Re};break;case"SpotLight":t={position:new z,direction:new z,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function wM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var TM=0;function AM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function EM(i){let e=new SM,t=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ue,o=new Ue;function a(c){let h=0,u=0,f=0,d=0,m=0,v=0,x=0,p=0,y=0,_=0,w=0,M=0,b=0,g=0,S=0,C=0;c.sort(AM);for(let R=0,A=c.length;R<A;R++){let E=c[R],I=E.color,P=E.intensity,N=E.distance,L=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===hs?L=E.shadow.map.texture:L=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*P,u+=I.g*P,f+=I.b*P;else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=F,n.sunShadowMap[m]=L;let V=O.getViewportCount();for(let k=0;k<V;k++)n.sunShadowMatrix[v+k]=O.getMatrix(k),n.sunShadowCascade[v+k]=O._cascadeData[k];v+=V,m++}n.sun[d]=B,d++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[x]=F,n.directionalShadowMap[x]=L,n.directionalShadowMatrix[x]=E.shadow.matrix,M++}n.directional[x]=B,x++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(I).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[y]=B;let O=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,O.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[y]=O.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=L,g++}y++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(I).multiplyScalar(P),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[_]=B,_++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let O=E.shadow,F=t.get(E);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=E.shadow.matrix,b++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(P),B.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[w]=B,w++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==x||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==w||T.numSunShadows!==m||T.numDirectionalShadows!==M||T.numPointShadows!==b||T.numSpotShadows!==g||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=x,n.spot.length=y,n.rectArea.length=_,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,T.sunLength=d,T.directionalLength=x,T.pointLength=p,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=w,T.numSunShadows=m,T.numDirectionalShadows=M,T.numPointShadows=b,T.numSpotShadows=g,T.numSpotMaps=S,n.version=TM++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,x=0,p=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let w=c[y];if(w.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(w.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(w.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Bp(i){let e=new EM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function RM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bp(i),e.set(s,[a])):r>=o.length?(a=new Bp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`,PM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],LM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],kp=new Ue,Wo=new z,su=new z;function NM(i,e,t){let n=new as,s=new Ye,r=new Ye,o=new ot,a=new nl,l=new il,c={},h=t.maxTextureSize,u={[gi]:un,[un]:gi,[ut]:ut},f=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:CM,fragmentShader:IM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Gt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(b,g,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Id&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Fs),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let E=p!==this.type;E&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=b.length;I<P;I++){let N=b[I],L=N.shadow;if(L===void 0){Oe("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let B=L.getFrameExtents();s.multiply(B),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,L.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Ar){if(N.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Mn(s.x,s.y,{format:hs,type:ei,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new Oi(s.x,s.y,fn),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=ci,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_t,L.map.depthTexture.magFilter=_t}else N.isPointLight?(L.map=new qo(s.x),L.map.depthTexture=new _o(s.x,Qn)):(L.map=new Mn(s.x,s.y),L.map.depthTexture=new Oi(s.x,s.y,Qn)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=ci,this.type===Us?(L.map.depthTexture.compareFunction=O?qh:Xh,L.map.depthTexture.minFilter=Vt,L.map.depthTexture.magFilter=Vt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=_t,L.map.depthTexture.magFilter=_t);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let F=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,S);let V=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let k=0;k<F;k++){let W=L.getCamera(k);if(N.isPointLight){let G=L.camera,j=L.matrix,Z=N.distance||G.far;Z!==G.far&&(G.far=Z,G.updateProjectionMatrix()),Wo.setFromMatrixPosition(N.matrixWorld),G.position.copy(Wo),su.copy(G.position),su.add(PM[k]),G.up.copy(LM[k]),G.lookAt(su),G.updateMatrixWorld(),j.makeTranslation(-Wo.x,-Wo.y,-Wo.z),kp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(kp,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,k),i.clear();else{k===0&&(i.setRenderTarget(L.map),i.clear());let G=L.getViewport(k);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),A.viewport(o)}n=L.getFrustum(k),w(g,S,W,N,V,this.type)}L.isPointLightShadow!==!0&&this.type===Ar&&y(L,S),L.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(C,T,R)};function y(b,g){let S=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(s.x,s.y,{format:hs,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,S,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,S,d,v,null)}function _(b,g,S,C){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let A=T.uuid,E=g.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let P=I[E];P===void 0&&(P=T.clone(),I[E]=P,g.addEventListener("dispose",M)),T=P}if(T.visible=g.visible,T.wireframe=g.wireframe,C===Ar?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:u[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let A=i.properties.get(T);A.light=S}return T}function w(b,g,S,C,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Ar)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let I=e.update(b),P=b.material;if(Array.isArray(P)){let N=I.groups;for(let L=0,B=N.length;L<B;L++){let O=N[L],F=P[O.materialIndex];if(F&&F.visible){let V=_(b,F,C,R);b.onBeforeShadow(i,b,g,S,I,V,O),i.renderBufferDirect(S,null,I,V,b,O),b.onAfterShadow(i,b,g,S,I,V,O)}}}else if(P.visible){let N=_(b,P,C,R);b.onBeforeShadow(i,b,g,S,I,N,null),i.renderBufferDirect(S,null,I,N,b,null),b.onAfterShadow(i,b,g,S,I,N,null)}}let E=b.children;for(let I=0,P=E.length;I<P;I++)w(E[I],g,S,C,T,R)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function DM(i,e){function t(){let X=!1,ne=new ot,he=null,fe=new ot(0,0,0,0);return{setMask:function(ve){he!==ve&&!X&&(i.colorMask(ve,ve,ve,ve),he=ve)},setLocked:function(ve){X=ve},setClear:function(ve,Me,Ge,ue,Je){Je===!0&&(ve*=ue,Me*=ue,Ge*=ue),ne.set(ve,Me,Ge,ue),fe.equals(ne)===!1&&(i.clearColor(ve,Me,Ge,ue),fe.copy(ne))},reset:function(){X=!1,he=null,fe.set(-1,0,0,0)}}}function n(){let X=!1,ne=!1,he=null,fe=null,ve=null;return{setReversed:function(Me){if(ne!==Me){let Ge=e.get("EXT_clip_control");Me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(Me){Me?Q(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Me){he!==Me&&!X&&(i.depthMask(Me),he=Me)},setFunc:function(Me){if(ne&&(Me=dp[Me]),fe!==Me){switch(Me){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Me}},setLocked:function(Me){X=Me},setClear:function(Me){ve!==Me&&(ve=Me,ne&&(Me=1-Me),i.clearDepth(Me))},reset:function(){X=!1,he=null,fe=null,ve=null,ne=!1}}}function s(){let X=!1,ne=null,he=null,fe=null,ve=null,Me=null,Ge=null,ue=null,Je=null;return{setTest:function(Fe){X||(Fe?Q(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Fe){ne!==Fe&&!X&&(i.stencilMask(Fe),ne=Fe)},setFunc:function(Fe,be,$e){(he!==Fe||fe!==be||ve!==$e)&&(i.stencilFunc(Fe,be,$e),he=Fe,fe=be,ve=$e)},setOp:function(Fe,be,$e){(Me!==Fe||Ge!==be||ue!==$e)&&(i.stencilOp(Fe,be,$e),Me=Fe,Ge=be,ue=$e)},setLocked:function(Fe){X=Fe},setClear:function(Fe){Je!==Fe&&(i.clearStencil(Fe),Je=Fe)},reset:function(){X=!1,ne=null,he=null,fe=null,ve=null,Me=null,Ge=null,ue=null,Je=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,x=!1,p=null,y=null,_=null,w=null,M=null,b=null,g=null,S=new Re(0,0,0),C=0,T=!1,R=null,A=null,E=null,I=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let F=null,V={},k=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),G=new ot().fromArray(k),j=new ot().fromArray(W);function Z(X,ne,he,fe){let ve=new Uint8Array(4),Me=i.createTexture();i.bindTexture(X,Me),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<he;Ge++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ne+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Me}let te={};te[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(hr),Xe(!1),Dt(Sh),Q(i.CULL_FACE),Be(Fs);function Q(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function le(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function de(X,ne){return X===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ne&&f[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),f[i.DRAW_FRAMEBUFFER]=ne,f[i.READ_FRAMEBUFFER]=ne,!0):f[X]===ne?!1:(i.bindFramebuffer(X,ne),f[X]=ne,!0)}function re(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),f[X]||null}function we(X,ne){let he=m,fe=!1;if(X){he=d.get(ne),he===void 0&&(he=[],d.set(ne,he));let ve=X.textures;if(he.length!==ve.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ge=ve.length;Me<Ge;Me++)he[Me]=i.COLOR_ATTACHMENT0+Me;he.length=ve.length,fe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,fe=!0);fe&&i.drawBuffers(he)}function Ce(X){return v!==X?(i.useProgram(X),v=X,!0):!1}let Ee={[Os]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Nd]:i.FUNC_REVERSE_SUBTRACT};Ee[Dd]=i.MIN,Ee[Ud]=i.MAX;let Ve={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[qd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(X,ne,he,fe,ve,Me,Ge,ue,Je,Fe){if(X===Fs){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),X!==Pd){if(X!==p||Fe!==T){if((y!==Os||M!==Os)&&(i.blendEquation(i.FUNC_ADD),y=Os,M=Os),Fe)switch(X){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",X);break}else switch(X){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",X);break}_=null,w=null,b=null,g=null,S.set(0,0,0),C=0,p=X,T=Fe}return}ve=ve||ne,Me=Me||he,Ge=Ge||fe,(ne!==y||ve!==M)&&(i.blendEquationSeparate(Ee[ne],Ee[ve]),y=ne,M=ve),(he!==_||fe!==w||Me!==b||Ge!==g)&&(i.blendFuncSeparate(Ve[he],Ve[fe],Ve[Me],Ve[Ge]),_=he,w=fe,b=Me,g=Ge),(ue.equals(S)===!1||Je!==C)&&(i.blendColor(ue.r,ue.g,ue.b,Je),S.copy(ue),C=Je),p=X,T=!1}function vt(X,ne){X.side===ut?le(i.CULL_FACE):Q(i.CULL_FACE);let he=X.side===un;ne&&(he=!he),Xe(he),X.blending===Er&&X.transparent===!1?Be(Fs):Be(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let fe=X.stencilWrite;a.setTest(fe),fe&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),jt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(X){R!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),R=X)}function Dt(X){X!==Rd?(Q(i.CULL_FACE),X!==A&&(X===Sh?i.cullFace(i.BACK):X===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),A=X}function Lt(X){X!==E&&(L&&i.lineWidth(X),E=X)}function jt(X,ne,he){X?(Q(i.POLYGON_OFFSET_FILL),(I!==ne||P!==he)&&(I=ne,P=he,o.getReversed()&&(ne=-ne,he=-he),i.polygonOffset(ne,he))):le(i.POLYGON_OFFSET_FILL)}function Zt(X){X?Q(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Kt(X){X===void 0&&(X=i.TEXTURE0+N-1),F!==X&&(i.activeTexture(X),F=X)}function Y(X,ne,he){he===void 0&&(F===null?he=i.TEXTURE0+N-1:he=F);let fe=V[he];fe===void 0&&(fe={type:void 0,texture:void 0},V[he]=fe),(fe.type!==X||fe.texture!==ne)&&(F!==he&&(i.activeTexture(he),F=he),i.bindTexture(X,ne||te[X]),fe.type=X,fe.texture=ne)}function Bt(){let X=V[F];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(X){We("WebGLState:",X)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(X){We("WebGLState:",X)}}function pe(){try{i.texSubImage2D(...arguments)}catch(X){We("WebGLState:",X)}}function It(){try{i.texSubImage3D(...arguments)}catch(X){We("WebGLState:",X)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(X){We("WebGLState:",X)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(X){We("WebGLState:",X)}}function H(){try{i.texStorage2D(...arguments)}catch(X){We("WebGLState:",X)}}function D(){try{i.texStorage3D(...arguments)}catch(X){We("WebGLState:",X)}}function K(){try{i.texImage2D(...arguments)}catch(X){We("WebGLState:",X)}}function ce(){try{i.texImage3D(...arguments)}catch(X){We("WebGLState:",X)}}function oe(X){return u[X]!==void 0?u[X]:i.getParameter(X)}function me(X,ne){u[X]!==ne&&(i.pixelStorei(X,ne),u[X]=ne)}function xe(X){G.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function ie(X){j.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function se(X,ne){let he=c.get(ne);he===void 0&&(he=new WeakMap,c.set(ne,he));let fe=he.get(X);fe===void 0&&(fe=i.getUniformBlockIndex(ne,X.name),i.uniformBlockBinding(ne,fe,fe),he.set(X,fe))}function ge(X,ne,he){let ve=c.get(ne).get(X);l[ve]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,he),l[ve]=he)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,V={},f={},l={},d=new WeakMap,m=[],v=null,x=!1,p=null,y=null,_=null,w=null,M=null,b=null,g=null,S=new Re(0,0,0),C=0,T=!1,R=null,A=null,E=null,I=null,P=null,G.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:le,bindFramebuffer:de,getBoundFramebuffer:re,drawBuffers:we,useProgram:Ce,setBlending:Be,setMaterial:vt,setFlipSided:Xe,setCullFace:Dt,setLineWidth:Lt,setPolygonOffset:jt,setScissorTest:Zt,activeTexture:Kt,bindTexture:Y,unbindTexture:Bt,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:K,texImage3D:ce,pixelStorei:me,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:ge,texStorage2D:H,texStorage3D:D,texSubImage2D:pe,texSubImage3D:It,compressedTexSubImage2D:He,compressedTexSubImage3D:Ze,scissor:xe,viewport:ie,reset:Ie}}function UM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(H=>m.delete(H)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(H,D){return x?new OffscreenCanvas(H,D):dr("canvas")}function y(H,D,K){let ce=1,oe=Ze(H);if((oe.width>K||oe.height>K)&&(ce=K/Math.max(oe.width,oe.height)),ce<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let me=Math.floor(ce*oe.width),xe=Math.floor(ce*oe.height);f===void 0&&(f=p(me,xe));let ie=D?p(me,xe):f;return ie.width=me,ie.height=xe,ie.getContext("2d").drawImage(H,0,0,me,xe),Oe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+xe+")."),ie}else return"data"in H&&Oe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),H;return H}function _(H){return H.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function w(H){i.generateMipmap(H)}function M(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(H,D,K,ce,oe,me=!1){if(H!==null){if(i[H]!==void 0)return i[H];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let xe;ce&&(xe=e.get("EXT_texture_norm16"),xe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=D;if(D===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.R16_EXT),K===i.SHORT&&xe&&(ie=xe.R16_SNORM_EXT)),D===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),D===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RG16_EXT),K===i.SHORT&&xe&&(ie=xe.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),D===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),D===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),D===i.RGB&&(K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGB16_EXT),K===i.SHORT&&xe&&(ie=xe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),D===i.RGBA){let se=me?ao:tt.getTransfer(oe);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=se===ft?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&xe&&(ie=xe.RGBA16_EXT),K===i.SHORT&&xe&&(ie=xe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(H,D){let K;return H?D===null||D===Qn||D===Bs?K=i.DEPTH24_STENCIL8:D===fn?K=i.DEPTH32F_STENCIL8:D===Cr&&(K=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Qn||D===Bs?K=i.DEPTH_COMPONENT24:D===fn?K=i.DEPTH_COMPONENT32F:D===Cr&&(K=i.DEPTH_COMPONENT16),K}function S(H,D){return _(H)===!0||H.isFramebufferTexture&&H.minFilter!==_t&&H.minFilter!==Vt?Math.log2(Math.max(D.width,D.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?D.mipmaps.length:1}function C(H){let D=new WeakRef(H);n.get(H).__ref=D,m.add(D),v.register(H,D,D)}function T(H){let D=n.get(H).__ref;D!==void 0&&(m.delete(D),v.unregister(D))}function R(H){E(H.target)}function A(H){I(H.target)}function E(H){H.removeEventListener("dispose",R),T(H),N(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&u.delete(H)}function I(H){H.removeEventListener("dispose",A),T(H),B(H)}function P(){for(let H of m){let D=H.deref();D!==void 0&&(D.isRenderTarget===!0?I(D):E(D))}m.clear(),u.clear()}function N(H){let D=n.get(H);if(D.__webglInit===void 0)return;let K=H.source,ce=d.get(K);if(ce){let oe=ce[D.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&L(H),Object.keys(ce).length===0&&d.delete(K)}n.remove(H)}function L(H){let D=n.get(H);i.deleteTexture(D.__webglTexture);let K=H.source,ce=d.get(K);delete ce[D.__cacheKey],o.memory.textures--}function B(H){let D=n.get(H);D.__depthDisposeCallback&&D.__depthDisposeCallback();let K=H.depthTexture;if(K&&K.renderTarget===H&&E(K),H.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(D.__webglFramebuffer[oe]))for(let me=0;me<D.__webglFramebuffer[oe].length;me++)i.deleteFramebuffer(D.__webglFramebuffer[oe][me]);else i.deleteFramebuffer(D.__webglFramebuffer[oe]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[oe])}else{if(Array.isArray(D.__webglFramebuffer))for(let oe=0;oe<D.__webglFramebuffer.length;oe++)i.deleteFramebuffer(D.__webglFramebuffer[oe]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let oe=0;oe<D.__webglColorRenderbuffer.length;oe++)D.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[oe]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ce=H.textures;for(let oe=0,me=ce.length;oe<me;oe++){let xe=n.get(ce[oe]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(ce[oe])}n.remove(H)}let O=0;function F(){O=0}function V(){return O}function k(H){O=H}function W(){let H=O;return H>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,H}function G(H){let D=[];return D.push(H.wrapS),D.push(H.wrapT),D.push(H.wrapR||0),D.push(H.magFilter),D.push(H.minFilter),D.push(H.anisotropy),D.push(H.internalFormat),D.push(H.format),D.push(H.type),D.push(H.generateMipmaps),D.push(H.mipmapsAutoUpdate),D.push(H.premultiplyAlpha),D.push(H.flipY),D.push(H.unpackAlignment),D.push(H.colorSpace),D.join()}function j(H,D){let K=n.get(H);if(H.isVideoTexture&&It(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let ce=H.image;if(ce===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(K,H,D);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+D)}function Z(H,D){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Be(K,H,D);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+D)}function te(H,D){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){Be(K,H,D);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+D)}function Q(H,D){let K=n.get(H);if(H.version>0&&K.__version!==H.version){vt(K,H,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+D)}let le={[li]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},de={[_t]:i.NEAREST,[Rr]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},re={[rp]:i.NEVER,[Yh]:i.ALWAYS,[op]:i.LESS,[Xh]:i.LEQUAL,[ap]:i.EQUAL,[qh]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function we(H,D){let K=D.magFilter,ce=D.minFilter;if(D.type===fn&&D.format!==ci&&D.format!==yi&&e.has("OES_texture_float_linear")===!1&&((K!==_t||ce!==_t&&ce!==Rr)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=_t,ce=ce!==_t&&ce!==Vt&&D.mipmaps.length>0?Rr:_t),i.texParameteri(H,i.TEXTURE_WRAP_S,le[D.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,le[D.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,le[D.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,de[K]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,de[ce]),D.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,re[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===_t||D.minFilter!==Uo&&D.minFilter!==xi||D.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Ce(H,D){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,D.addEventListener("dispose",R),C(D));let ce=D.source,oe=d.get(ce);oe===void 0&&(oe={},d.set(ce,oe));let me=G(D);if(me!==H.__cacheKey){oe[me]===void 0&&(oe[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[me].usedTimes++;let xe=oe[H.__cacheKey];xe!==void 0&&(oe[H.__cacheKey].usedTimes--,xe.usedTimes===0&&L(D)),H.__cacheKey=me,H.__webglTexture=oe[me].texture}return K}function Ee(H,D,K){return Math.floor(Math.floor(H/K)/D)}function Ve(H,D,K,ce){let me=H.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,K,ce,D.data);else{me.sort((Ie,X)=>Ie.start-X.start);let xe=0;for(let Ie=1;Ie<me.length;Ie++){let X=me[xe],ne=me[Ie],he=X.start+X.count,fe=Ee(ne.start,D.width,4),ve=Ee(X.start,D.width,4);ne.start<=he+1&&fe===ve&&Ee(ne.start+ne.count-1,D.width,4)===fe?X.count=Math.max(X.count,ne.start+ne.count-X.start):(++xe,me[xe]=ne)}me.length=xe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Ie=0,X=me.length;Ie<X;Ie++){let ne=me[Ie],he=Math.floor(ne.start/4),fe=Math.ceil(ne.count/4),ve=he%D.width,Me=Math.floor(he/D.width),Ge=fe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,ve,Me,Ge,ue,K,ce,D.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Be(H,D,K){let ce=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ce=i.TEXTURE_3D);let oe=Ce(H,D),me=D.source;t.bindTexture(ce,H.__webglTexture,i.TEXTURE0+K);let xe=n.get(me);if(me.version!==xe.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let ue=tt.getPrimaries(tt.workingColorSpace),Je=D.colorSpace===Wi?null:tt.getPrimaries(D.colorSpace),Fe=D.colorSpace===Wi||ue===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let se=y(D.image,!1,s.maxTextureSize);se=He(D,se);let ge=r.convert(D.format,D.colorSpace),Ie=r.convert(D.type),X=b(D.internalFormat,ge,Ie,D.normalized,D.colorSpace,D.isVideoTexture);we(ce,D);let ne,he=D.mipmaps,fe=D.isVideoTexture!==!0,ve=xe.__version===void 0||oe===!0,Me=me.dataReady,Ge=S(D,se);if(D.isDepthTexture)X=g(D.format===yi,D.type),ve&&(fe?t.texStorage2D(i.TEXTURE_2D,1,X,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,ge,Ie,null));else if(D.isDataTexture)if(he.length>0){fe&&ve&&t.texStorage2D(i.TEXTURE_2D,Ge,X,he[0].width,he[0].height);for(let ue=0,Je=he.length;ue<Je;ue++)ne=he[ue],fe?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,Ie,ne.data):t.texImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ge,Ie,ne.data);D.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(i.TEXTURE_2D,Ge,X,se.width,se.height),Me&&Ve(D,se,ge,Ie)):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,ge,Ie,se.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,X,he[0].width,he[0].height,se.depth);for(let ue=0,Je=he.length;ue<Je;ue++)if(ne=he[ue],D.format!==Fn)if(ge!==null)if(fe){if(Me)if(D.layerUpdates.size>0){let Fe=nu(ne.width,ne.height,D.format,D.type);for(let be of D.layerUpdates){let $e=ne.data.subarray(be*Fe/ne.data.BYTES_PER_ELEMENT,(be+1)*Fe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,be,ne.width,ne.height,1,ge,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,se.depth,ge,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,X,ne.width,ne.height,se.depth,0,ne.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,se.depth,ge,Ie,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,X,ne.width,ne.height,se.depth,0,ge,Ie,ne.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(i.TEXTURE_2D,Ge,X,he[0].width,he[0].height);for(let ue=0,Je=he.length;ue<Je;ue++)ne=he[ue],D.format!==Fn?ge!==null?fe?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ne.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ne.width,ne.height,ge,Ie,ne.data):t.texImage2D(i.TEXTURE_2D,ue,X,ne.width,ne.height,0,ge,Ie,ne.data)}else if(D.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,X,se.width,se.height,se.depth),Me)if(D.layerUpdates.size>0){let ue=nu(se.width,se.height,D.format,D.type);for(let Je of D.layerUpdates){let Fe=se.data.subarray(Je*ue/se.data.BYTES_PER_ELEMENT,(Je+1)*ue/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,se.width,se.height,1,ge,Ie,Fe)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,Ie,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,se.width,se.height,se.depth,0,ge,Ie,se.data);else if(D.isData3DTexture)fe?(ve&&t.texStorage3D(i.TEXTURE_3D,Ge,X,se.width,se.height,se.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,Ie,se.data)):t.texImage3D(i.TEXTURE_3D,0,X,se.width,se.height,se.depth,0,ge,Ie,se.data);else if(D.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(i.TEXTURE_2D,Ge,X,se.width,se.height);else{let ue=se.width,Je=se.height;for(let Fe=0;Fe<Ge;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,X,ue,Je,0,ge,Ie,null),ue>>=1,Je>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ue){ue.appendChild(se),u.add(D),ue.onpaint=$e=>{let Ut=$e.changedElements;for(let Gn of u)Ut.includes(Gn.image)&&(Gn.needsUpdate=!0)},ue.requestPaint();return}let Je;try{Je=ue.getElementImageDefaultSize(se)}catch($e){if($e.name!=="InvalidStateError")throw $e;ue.requestPaint();return}let Fe=Math.ceil(Je.width),be=Math.ceil(Je.height);if(Fe===0||be===0)return;(ve||H.__width!==Fe||H.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Fe,be,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=Fe,H.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Fe,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(fe&&ve){let ue=Ze(he[0]);t.texStorage2D(i.TEXTURE_2D,Ge,X,ue.width,ue.height)}for(let ue=0,Je=he.length;ue<Je;ue++)ne=he[ue],fe?Me&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,Ie,ne):t.texImage2D(i.TEXTURE_2D,ue,X,ge,Ie,ne);D.generateMipmaps=!1}else if(fe){if(ve){let ue=Ze(se);t.texStorage2D(i.TEXTURE_2D,Ge,X,ue.width,ue.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ie,se)}else t.texImage2D(i.TEXTURE_2D,0,X,ge,Ie,se);_(D)&&D.mipmapsAutoUpdate===!0&&w(ce),xe.__version=me.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function vt(H,D,K){if(D.image.length!==6)return;let ce=Ce(H,D),oe=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+K);let me=n.get(oe);if(oe.version!==me.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);let xe=tt.getPrimaries(tt.workingColorSpace),ie=D.colorSpace===Wi?null:tt.getPrimaries(D.colorSpace),se=D.colorSpace===Wi||xe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ge=D.isCompressedTexture||D.image[0].isCompressedTexture,Ie=D.image[0]&&D.image[0].isDataTexture,X=[];for(let be=0;be<6;be++)!ge&&!Ie?X[be]=y(D.image[be],!0,s.maxCubemapSize):X[be]=Ie?D.image[be].image:D.image[be],X[be]=He(D,X[be]);let ne=X[0],he=r.convert(D.format,D.colorSpace),fe=r.convert(D.type),ve=b(D.internalFormat,he,fe,D.normalized,D.colorSpace),Me=D.isVideoTexture!==!0,Ge=me.__version===void 0||ce===!0,ue=oe.dataReady,Je=S(D,ne);we(i.TEXTURE_CUBE_MAP,D);let Fe;if(D.isDepthTexture){if(ve=g(D.format===yi,D.type),Ge)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,ne.width,ne.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,ne.width,ne.height,0,he,fe,null)}else if(ge){Me&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ve,ne.width,ne.height);for(let be=0;be<6;be++){Fe=X[be].mipmaps;for(let $e=0;$e<Fe.length;$e++){let Ut=Fe[$e];D.format!==Fn?he!==null?Me?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e,0,0,Ut.width,Ut.height,he,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e,ve,Ut.width,Ut.height,0,Ut.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e,0,0,Ut.width,Ut.height,he,fe,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e,ve,Ut.width,Ut.height,0,he,fe,Ut.data)}}}else{if(Fe=D.mipmaps,Me&&Ge){Fe.length>0&&Je++;let be=Ze(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,ve,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,X[be].width,X[be].height,he,fe,X[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,X[be].width,X[be].height,0,he,fe,X[be].data);for(let $e=0;$e<Fe.length;$e++){let Gn=Fe[$e].image[be].image;Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e+1,0,0,Gn.width,Gn.height,he,fe,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e+1,ve,Gn.width,Gn.height,0,he,fe,Gn.data)}}else{Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,fe,X[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,he,fe,X[be]);for(let $e=0;$e<Fe.length;$e++){let Ut=Fe[$e];Me?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e+1,0,0,he,fe,Ut.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,$e+1,ve,he,fe,Ut.image[be])}}}_(D)&&D.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),me.__version=oe.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function Xe(H,D,K,ce,oe,me){let xe=r.convert(K.format,K.colorSpace),ie=r.convert(K.type),se=b(K.internalFormat,xe,ie,K.normalized,K.colorSpace),ge=n.get(D),Ie=n.get(K);if(Ie.__renderTarget=D,!ge.__hasExternalTextures){let X=Math.max(1,D.width>>me),ne=Math.max(1,D.height>>me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,se,X,ne,D.depth,0,xe,ie,null):t.texImage2D(oe,me,se,X,ne,0,xe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,Ie.__webglTexture,0,mt(D)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,Ie.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(H,D,K){if(i.bindRenderbuffer(i.RENDERBUFFER,H),D.depthBuffer){let ce=D.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,me=g(D.stencilBuffer,oe),xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(D),me,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(D),me,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,me,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,H)}else{let ce=D.textures;for(let oe=0;oe<ce.length;oe++){let me=ce[oe],xe=r.convert(me.format,me.colorSpace),ie=r.convert(me.type),se=b(me.internalFormat,xe,ie,me.normalized,me.colorSpace);pe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(D),se,D.width,D.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(D),se,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,se,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(H,D,K){let ce=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(D.depthTexture);oe.__renderTarget=D;let me=ce?D.depthTexture.image[0]:D.depthTexture.image;(!oe.__webglTexture||me.width!==D.width||me.height!==D.height)&&(me.width=D.width,me.height=D.height,D.depthTexture.needsUpdate=!0),ce?Q(D.depthTexture,0):j(D.depthTexture,0);let xe=oe.__webglTexture,ie=mt(D),se=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ge=D.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===ci)pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,xe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,xe,0);else if(D.depthTexture.format===yi)pe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,xe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(H){let D=n.get(H),K=H.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==H.depthTexture){let ce=H.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ce){let oe=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),D.__depthDisposeCallback=oe}D.__boundDepthTexture=ce}if(H.depthTexture&&!D.__autoAllocateDepthBuffer)if(K)for(let ce=0;ce<6;ce++)Lt(D.__webglFramebuffer[ce],H,ce);else H.texture.mipmaps.length>0?Lt(D.__webglFramebuffer[0],H,0):Lt(D.__webglFramebuffer,H,0);else if(K){D.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ce]),D.__webglDepthbuffer[ce]===void 0)D.__webglDepthbuffer[ce]=i.createRenderbuffer(),Dt(D.__webglDepthbuffer[ce],H,!1);else{let oe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=D.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Dt(D.__webglDepthbuffer,H,!1);else{let oe=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(H,D,K){let ce=n.get(H);D!==void 0&&Xe(ce.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&jt(H)}function Kt(H){let D=H.texture,K=n.get(H),ce=n.get(D);H.addEventListener("dispose",A),C(H);let oe=H.textures,me=H.isWebGLCubeRenderTarget===!0,xe=oe.length>1;if(xe||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=D.version,o.memory.textures++),me){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(D.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let se=0;se<D.mipmaps.length;se++)K.__webglFramebuffer[ie][se]=i.createFramebuffer()}else K.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(D.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<D.mipmaps.length;ie++)K.__webglFramebuffer[ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ie=0,se=oe.length;ie<se;ie++){let ge=n.get(oe[ie]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(H.samples>0&&pe(H)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];K.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);let ge=r.convert(se.format,se.colorSpace),Ie=r.convert(se.type),X=b(se.internalFormat,ge,Ie,se.normalized,se.colorSpace,H.isXRRenderTarget===!0),ne=mt(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,X,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),we(i.TEXTURE_CUBE_MAP,D);for(let ie=0;ie<6;ie++)if(D.mipmaps.length>0)for(let se=0;se<D.mipmaps.length;se++)Xe(K.__webglFramebuffer[ie][se],H,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Xe(K.__webglFramebuffer[ie],H,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(D)?w(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ie=0,se=oe.length;ie<se;ie++){let ge=oe[ie],Ie=n.get(ge),X=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Ie.__webglTexture),we(X,ge),Xe(K.__webglFramebuffer,H,ge,i.COLOR_ATTACHMENT0+ie,X,0),_(ge)&&w(X)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ie=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),we(ie,D),D.mipmaps.length>0)for(let se=0;se<D.mipmaps.length;se++)Xe(K.__webglFramebuffer[se],H,D,i.COLOR_ATTACHMENT0,ie,se);else Xe(K.__webglFramebuffer,H,D,i.COLOR_ATTACHMENT0,ie,0);_(D)?w(ie):D.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&jt(H)}function Y(H){let D=H.textures;for(let K=0,ce=D.length;K<ce;K++){let oe=D[K];if(_(oe)&&oe.mipmapsAutoUpdate===!0){let me=M(H),xe=n.get(oe).__webglTexture;t.bindTexture(me,xe),w(me),t.unbindTexture()}}}let Bt=[];function pt(H){if(H.samples>0){if(pe(H)===!1){let D=H.textures,K=H.width,ce=H.height,oe=i.COLOR_BUFFER_BIT,me=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(H),ie=D.length>1;if(ie)for(let ge=0;ge<D.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<D.length;ge++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ie=n.get(D[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,K,ce,0,0,K,ce,oe,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+ge),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Bt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ge=0;ge<D.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ie=n.get(D[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let D=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function mt(H){return Math.min(s.maxSamples,H.samples)}function pe(H){let D=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function It(H){let D=o.render.frame;h.get(H)!==D&&(h.set(H,D),H.update())}function He(H,D){let K=H.colorSpace,ce=H.format,oe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==ln&&K!==Wi&&(tt.getTransfer(K)===ft?(ce!==Fn||oe!==xn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",K)),D}function Ze(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.getTextureUnits=V,this.setTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=te,this.setTextureCube=Q,this.rebindTextures=Zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=pe,this.dispose=P}function FM(i,e){function t(n,s=Wi){let r,o=tt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Fn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===ko)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===El||n===Rl||n===Cl||n===zo||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Hl||n===Gl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Zl||n===Vo||n===Kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new fu,p={},y=t.getContextAttributes(),_=null,w=null,M=[],b=[],g=new Ye,S=null,C=null,T=new zt;T.viewport=new ot;let R=new zt;R.viewport=new ot;let A=[T,R],E=new hl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=M[G];return j===void 0&&(j=new mr,M[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=M[G];return j===void 0&&(j=new mr,M[G]=j),j.getGripSpace()},this.getHand=function(G){let j=M[G];return j===void 0&&(j=new mr,M[G]=j),j.getHandSpace()};function N(G){let j=b.indexOf(G.inputSource);if(j===-1)return;let Z=M[j];Z!==void 0&&(Z.update(G.inputSource,G.frame,c||o),Z.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let G=0;G<M.length;G++){let j=b[G];j!==null&&(b[G]=null,M[G].disconnect(j))}I=null,P=null,x.reset();for(let G in p)delete p[G];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,w=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,te=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?yi:ci,te=y.stencil?Bs:Qn);let le={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Mn(f.textureWidth,f.textureHeight,{format:Fn,type:xn,depthTexture:new Oi(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(G){for(let j=0;j<G.removed.length;j++){let Z=G.removed[j],te=b.indexOf(Z);te>=0&&(b[te]=null,M[te].disconnect(Z))}for(let j=0;j<G.added.length;j++){let Z=G.added[j],te=b.indexOf(Z);if(te===-1){for(let le=0;le<M.length;le++)if(le>=b.length){b.push(Z),te=le;break}else if(b[le]===null){b[le]=Z,te=le;break}if(te===-1)break}let Q=M[te];Q&&Q.connect(Z)}}function O(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,Z=G.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),E.near=R.near=T.near=j,E.far=R.far=T.far=Z,(I!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,P=E.far),E.layers.mask=G.layers.mask|6,T.layers.mask=E.layers.mask&-5,R.layers.mask=E.layers.mask&-3;let te=G.parent,Q=E.cameras;O(E,te);for(let le=0;le<Q.length;le++)O(Q[le],te);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),F(G,E,te)};function F(G,j,Z){Z===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(Z.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Is*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)},this.getCameraTexture=function(G){return p[G]};let V=null;function k(G,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let te=!1;Z.length!==E.cameras.length&&(E.cameras.length=0,te=!0);for(let re=0;re<Z.length;re++){let we=Z[re],Ce=null;if(d!==null)Ce=d.getViewport(we);else{let Ve=u.getViewSubImage(f,we);Ce=Ve.viewport,re===0&&(e.setRenderTargetTextures(w,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(w))}let Ee=A[re];Ee===void 0&&(Ee=new zt,Ee.layers.enable(re),Ee.viewport=new ot,A[re]=Ee),Ee.matrix.fromArray(we.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(we.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),re===0&&(E.matrix.copy(Ee.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),te===!0&&E.cameras.push(Ee)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let re=u.getDepthInformation(Z[0]);re&&re.isValid&&re.texture&&x.init(re,s.renderState)}if(Q&&Q.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let re=0;re<Z.length;re++){let we=Z[re].camera;if(we){let Ce=p[we];Ce||(Ce=new vo,p[we]=Ce);let Ee=u.getCameraImage(we);Ce.sourceTexture=Ee}}}}for(let Z=0;Z<M.length;Z++){let te=b[Z],Q=M[Z];te!==null&&Q!==void 0&&Q.update(te,j,c||o)}V&&V(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let W=new zp;W.setAnimationLoop(k),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},kM=new Ue,Kp=new je;Kp.set(-1,0,0,0,1,0,0,0,1);function zM(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Qh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,_,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,w)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),v(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,y,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===un&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===un&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,w=y.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(w)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Kp),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=_*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,y){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let y=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,e,t,n){let s={},r={};function o(y,_){let w=_.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,_){let w=s[y.id];w===void 0&&(m(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",x));let M=_.program;n.updateUBOMapping(y,M);let b=e.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let _=i.createBuffer(),w=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],w=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,g=w.length;b<g;b++){let S=w[b];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)h(S[C],b,C,M);else h(S,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,w,M){if(f(y,_,w,M)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let T=g[C],R=v(T,!0);u(T,y.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,_,w){typeof y=="number"||typeof y=="boolean"?_[w]=y:y.isMatrix3?(_[w]=y.elements[0],_[w+1]=y.elements[1],_[w+2]=y.elements[2],_[w+3]=0,_[w+4]=y.elements[3],_[w+5]=y.elements[4],_[w+6]=y.elements[5],_[w+7]=0,_[w+8]=y.elements[6],_[w+9]=y.elements[7],_[w+10]=y.elements[8],_[w+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-w),w):y.toArray(_,w)}function f(y,_,w,M){let b=y.value,g=_+"_"+w;if(Array.isArray(b)){M[g]===void 0&&(M[g]=[]);let S=M[g],C=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(C=!0);return C}return d(b,M,g)}function d(y,_,w){if(_[w]===void 0)return typeof y=="number"||typeof y=="boolean"?_[w]=y:ArrayBuffer.isView(y)?_[w]=y.slice():_[w]=y.clone(),!0;{let M=_[w];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return _[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function m(y){let _=y.uniforms,w=0,M=16;for(let g=0,S=_.length;g<S;g++){let C=Array.isArray(_[g])?_[g]:[_[g]];for(let T=0,R=C.length;T<R;T++){let A=C[T],E=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(_[g])||Array.isArray(A.value),P=w;for(let L=0,B=E.length;L<B;L++){let O=E[L],F=v(O,I),V=w%M,k=V%F.boundary,W=V+k;w+=k,W!==0&&M-W<F.storage&&(w+=M-W),L===0&&(P=w),w+=F.storage}let N=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new N((w-P)/Float32Array.BYTES_PER_ELEMENT),A.__offset=P}}let b=w%M;return b>0&&(w+=M-b),y.__size=w,y.__cache={},this}function v(y,_){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(y){let _=y.target;_.removeEventListener("dispose",x),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function GM(){return vi===null&&(vi=new vr(HM,16,16,hs,ei),vi.name="DFG_LUT",vi.minFilter=Vt,vi.magFilter=Vt,vi.wrapS=Pn,vi.wrapT=Pn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var rc=class{constructor(e={}){let{canvas:t=hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,x=new Set([vl,_l,yl]),p=new Set([xn,Qn,Cr,Bs,ml,gl]),y=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,g=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,A=null,E=null,I=null,P=null;this._outputColorSpace=yt;let N=0,L=0,B=null,O=-1,F=null,V=new ot,k=new ot,W=null,G=new Re(0),j=0,Z=t.width,te=t.height,Q=1,le=null,de=null,re=new ot(0,0,Z,te),we=new ot(0,0,Z,te),Ce=!1,Ee=new as,Ve=new $a,Be=!1,vt=!1,Xe=new Ue,Dt=new z,Lt=new ot,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Kt(){return B===null?Q:1}let Y=n;function Bt(U,q){return t.getContext(U,q)}let pt,mt,pe,It,He,Ze,H,D,K,ce,oe,me,xe,ie,se,ge,Ie,X,ne,he,fe,ve,Me;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",be,!1),Y===null){let q="webgl2";if(Y=Bt(q,U),Y===null)throw Bt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(U){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We("WebGLRenderer: "+U.message),U}function Ge(){pt=new ev(Y),pt.init(),fe=new FM(Y,pt),mt=new G_(Y,pt,e,fe),pe=new DM(Y,pt),mt.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),E=Y.createFramebuffer(),I=Y.createFramebuffer(),P=Y.createFramebuffer(),It=new iv(Y),He=new vM,Ze=new UM(Y,pt,pe,He,mt,fe,It),H=new Q_(T),D=new nx(Y),ve=new V_(Y,D),K=new tv(Y,D,It,ve),ce=new rv(Y,K,D,ve,It),X=new sv(Y,mt,Ze),se=new W_(He),oe=new _M(T,H,pt,mt,ve,se),me=new zM(T,He),xe=new bM,ie=new RM(pt),Ie=new z_(T,H,pe,ce,m,l),ge=new NM(T,ce,mt),Me=new VM(Y,It,mt,pe),ne=new H_(Y,pt,It),he=new nv(Y,pt,It),It.programs=oe.programs,T.capabilities=mt,T.extensions=pt,T.properties=He,T.renderLists=xe,T.shadowMap=ge,T.state=pe,T.info=It}v!==xn&&(C=new av(v,t.width,t.height,a,s,r));let ue=new du(T,Y);this.xr=ue,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let U=pt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=pt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(U){U===void 0||U===Q||(Q=U,this.setSize(Z,te,!1))},this.getSize=function(U){return U.set(Z,te)},this.setSize=function(U,q,ee=!0){if(ue.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=U,te=q,t.width=Math.floor(U*Q),t.height=Math.floor(q*Q),ee===!0&&(t.style.width=U+"px",t.style.height=q+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(Z*Q,te*Q).floor()},this.setDrawingBufferSize=function(U,q,ee){Z=U,te=q,Q=ee,t.width=Math.floor(U*ee),t.height=Math.floor(q*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,U,q)},this.setEffects=function(U){if(v===xn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let q=0;q<U.length;q++)if(U[q].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(V)},this.getViewport=function(U){return U.copy(re)},this.setViewport=function(U,q,ee,J){U.isVector4?re.set(U.x,U.y,U.z,U.w):re.set(U,q,ee,J),pe.viewport(V.copy(re).multiplyScalar(Kt()).round())},this.getScissor=function(U){return U.copy(we)},this.setScissor=function(U,q,ee,J){U.isVector4?we.set(U.x,U.y,U.z,U.w):we.set(U,q,ee,J),pe.scissor(k.copy(we).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(U){pe.setScissorTest(Ce=U)},this.setOpaqueSort=function(U){le=U},this.setTransparentSort=function(U){de=U},this.getClearColor=function(U){return U.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,ee=!0){let J=0;if(U){let $=!1;if(B!==null){let ye=B.texture.format;$=x.has(ye)}if($){let ye=B.texture.type,Le=p.has(ye),_e=Ie.getClearColor(),Te=Ie.getClearAlpha(),ze=_e.r,qe=_e.g,rt=_e.b;Le?(y[0]=ze,y[1]=qe,y[2]=rt,y[3]=Te,Y.clearBufferuiv(Y.COLOR,0,y)):(_[0]=ze,_[1]=qe,_[2]=rt,_[3]=Te,Y.clearBufferiv(Y.COLOR,0,_))}else J|=Y.COLOR_BUFFER_BIT}q&&(J|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Y.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),A=U},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),C!==null&&C.dispose(),Ie.dispose(),xe.dispose(),ie.dispose(),Ze.dispose(),He.dispose(),H.dispose(),ce.dispose(),K.dispose(),ve.dispose(),Me.dispose(),oe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Cf),ue.removeEventListener("sessionend",If),ys.stop()};function Je(U){U.preventDefault(),lo("WebGLRenderer: Context Lost."),R=!0}function Fe(){lo("WebGLRenderer: Context Restored."),R=!1;let U=It.autoReset,q=ge.enabled,ee=ge.autoUpdate,J=ge.needsUpdate,$=ge.type;Ge(),It.autoReset=U,ge.enabled=q,ge.autoUpdate=ee,ge.needsUpdate=J,ge.type=$}function be(U){We("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function $e(U){let q=U.target;q.removeEventListener("dispose",$e),Ut(q)}function Ut(U){Gn(U),He.remove(U)}function Gn(U){let q=He.get(U).programs;q!==void 0&&(q.forEach(function(ee){oe.releaseProgram(ee)}),(U.isShaderMaterial||U.isNodeMaterial)&&oe.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,ee,J,$,ye){q===null&&(q=jt);let Le=$.isMesh&&$.matrixWorld.determinantAffine()<0,_e=jg(U,q,ee,J,$);pe.setMaterial(J,Le);let Te=ee.index,ze=1;if(J.wireframe===!0){if(Te=K.getWireframeAttribute(ee),Te===void 0)return;ze=2}let qe=ee.drawRange,rt=ee.attributes.position,De=qe.start*ze,it=(qe.start+qe.count)*ze;ye!==null&&(De=Math.max(De,ye.start*ze),it=Math.min(it,(ye.start+ye.count)*ze)),Te!==null?(De=Math.max(De,0),it=Math.min(it,Te.count)):rt!=null&&(De=Math.max(De,0),it=Math.min(it,rt.count));let Pt=it-De;if(Pt<0||Pt===1/0)return;ve.setup($,J,_e,ee,Te);let xt,gt=ne;if(Te!==null&&(xt=D.get(Te),gt=he,gt.setIndex(xt)),$.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*Kt()),gt.setMode(Y.LINES)):gt.setMode(Y.TRIANGLES);else if($.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),pe.setLineWidth(Jt*Kt()),$.isLineSegments?gt.setMode(Y.LINES):$.isLineLoop?gt.setMode(Y.LINE_LOOP):gt.setMode(Y.LINE_STRIP)}else $.isPoints?gt.setMode(Y.POINTS):$.isSprite&&gt.setMode(Y.TRIANGLES);if($.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Jt=$._multiDrawStarts,Ne=$._multiDrawCounts,on=$._multiDrawCount,ht=Te?D.get(Te).bytesPerElement:1,_s=He.get(J).currentProgram.getUniforms();for(let $t=0;$t<on;$t++)_s.setValue(Y,"_gl_DrawID",$t),gt.render(Jt[$t]/ht,Ne[$t])}else if($.isInstancedMesh)gt.renderInstances(De,Pt,$.count);else if(ee.isInstancedBufferGeometry){let Jt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ne=Math.min(ee.instanceCount,Jt);gt.renderInstances(De,Pt,Ne)}else gt.render(De,Pt)};function Rf(U,q,ee,J){A!==null&&U.isNodeMaterial&&A.setObject(J,U),Be===!0&&se.setState(U,ee,!1),U.transparent===!0&&U.side===ut&&U.forceSinglePass===!1?(U.side=un,U.needsUpdate=!0,Yr(U,q,J),U.side=gi,U.needsUpdate=!0,Yr(U,q,J),U.side=ut):Yr(U,q,J)}this.compile=function(U,q,ee=null){ee===null&&(ee=U),A!==null&&A.renderStart(U,q,ee),b=ie.get(ee),b.init(q),S.push(b),ee.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),U!==ee&&U.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),A!==null&&A.updateLights(b.state.lightsArray),vt=this.localClippingEnabled,Be=se.init(this.clippingPlanes,vt),Be===!0&&se.setGlobalState(this.clippingPlanes,q),A!==null&&ge.render(b.state.shadowsArray,ee,q);let J=new Set;return U.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ye=$.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let _e=ye[Le];Rf(_e,ee,q,$),J.add(_e)}else Rf(ye,ee,q,$),J.add(ye)}),b=S.pop(),A!==null&&A.renderEnd(),J},this.compileAsync=function(U,q,ee=null){let J=this.compile(U,q,ee);return new Promise($=>{function ye(){if(J.forEach(function(Le){let Te=He.get(Le).currentProgram;(Te===void 0||Te.isReady())&&J.delete(Le)}),J.size===0){$(U);return}setTimeout(ye,10)}pt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let kc=null;function qg(U){kc&&kc(U)}function Cf(){ys.stop()}function If(){ys.start()}let ys=new zp;ys.setAnimationLoop(qg),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(U){kc=U,ue.setAnimationLoop(U),U===null?ys.stop():ys.start()},ue.addEventListener("sessionstart",Cf),ue.addEventListener("sessionend",If),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A!==null&&A.renderStart(U,q);let ee=ue.enabled===!0&&ue.isPresenting===!0,J=C!==null&&(B===null||ee)&&C.begin(T,B);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(q),q=ue.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,q,B),b=ie.get(U,S.length),b.init(q),b.state.textureUnits=Ze.getTextureUnits(),S.push(b),Xe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ve.setFromArrayCamera(q):Ee.setFromProjectionMatrix(Xe,Ln,q.reversedDepth),vt=this.localClippingEnabled,Be=se.init(this.clippingPlanes,vt),M=xe.get(U,g.length),M.init(),g.push(M),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Le=T.xr.getDepthSensingMesh();Le!==null&&zc(Le,q,-1/0,T.sortObjects)}zc(U,q,0,T.sortObjects),M.finish(),A!==null&&A.updateLights(b.state.lightsArray),T.sortObjects===!0&&M.sort(le,de),Zt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Zt&&Ie.addToRenderList(M,U),this.info.autoReset===!0&&this.info.reset(),Be===!0&&se.beginShadows();let $=b.state.shadowsArray;if(ge.render($,U,q),Be===!0&&se.endShadows(),(J&&C.hasRenderPass())===!1){let Le=M.opaque,_e=M.transmissive;if(b.setupLights(),q.isArrayCamera){let Te=q.cameras;if(_e.length>0)for(let ze=0,qe=Te.length;ze<qe;ze++){let rt=Te[ze];Lf(Le,_e,U,rt)}Zt&&Ie.render(U);for(let ze=0,qe=Te.length;ze<qe;ze++){let rt=Te[ze];Pf(M,U,rt,rt.viewport)}}else _e.length>0&&Lf(Le,_e,U,q),Zt&&Ie.render(U),Pf(M,U,q)}B!==null&&L===0&&(Ze.updateMultisampleRenderTarget(B),Ze.updateRenderTargetMipmap(B)),J&&C.end(T),U.isScene===!0&&U.onAfterRender(T,U,q),ve.resetDefaultState(),O=-1,F=null,S.pop(),S.length>0?(b=S[S.length-1],Ze.setTextureUnits(b.state.textureUnits),Be===!0&&se.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,A!==null&&A.renderEnd()};function zc(U,q,ee,J){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)ee=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let Le=q.isArrayCamera?Ve:Ee;if(!U.frustumCulled||U.intersectsFrustum(Le)){J&&Lt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Xe);let _e=ce.update(U),Te=U.material;Te.visible&&M.push(U,_e,Te,ee,Lt.z,null,q)}}else if(U.isMesh||U.isLine||U.isPoints){let Le=q.isArrayCamera?Ve:Ee;if(!U.frustumCulled||U.intersectsFrustum(Le)){let _e=ce.update(U),Te=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Lt.copy(U.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Lt.copy(_e.boundingSphere.center)),Lt.applyMatrix4(U.matrixWorld).applyMatrix4(Xe)),Array.isArray(Te)){let ze=_e.groups;for(let qe=0,rt=ze.length;qe<rt;qe++){let De=ze[qe],it=Te[De.materialIndex];it&&it.visible&&M.push(U,_e,it,ee,Lt.z,De,q)}}else Te.visible&&M.push(U,_e,Te,ee,Lt.z,null,q)}}}let ye=U.children;for(let Le=0,_e=ye.length;Le<_e;Le++)zc(ye[Le],q,ee,J)}function Pf(U,q,ee,J){let{opaque:$,transmissive:ye,transparent:Le}=U;b.setupLightsView(ee),Be===!0&&se.setGlobalState(T.clippingPlanes,ee),J&&pe.viewport(V.copy(J)),$.length>0&&aa($,q,ee),ye.length>0&&aa(ye,q,ee),Le.length>0&&aa(Le,q,ee),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Lf(U,q,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let De=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new Mn(1,1,{generateMipmaps:!0,type:De?ei:xn,minFilter:xi,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ye=b.state.transmissionRenderTarget[J.id],Le=J.viewport||V;ye.setSize(Le.z*T.transmissionResolutionScale,Le.w*T.transmissionResolutionScale);let _e=T.getRenderTarget(),Te=T.getActiveCubeFace(),ze=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(G),j=T.getClearAlpha(),j<1&&T.setClearColor(16777215,.5),T.clear(),Zt&&Ie.render(ee);let qe=T.toneMapping;T.toneMapping=Un;let rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Be===!0&&se.setGlobalState(T.clippingPlanes,J),aa(U,ee,J),Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye),pt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let it=0,Pt=q.length;it<Pt;it++){let xt=q[it],{object:gt,geometry:Jt,material:Ne,group:on}=xt;if(Ne.side===ut&&gt.layers.test(J.layers)){let ht=Ne.side;Ne.side=un,Ne.needsUpdate=!0,Nf(gt,ee,J,Jt,Ne,on),Ne.side=ht,Ne.needsUpdate=!0,De=!0}}De===!0&&(Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye))}T.setRenderTarget(_e,Te,ze),T.setClearColor(G,j),rt!==void 0&&(J.viewport=rt),T.toneMapping=qe}function aa(U,q,ee){let J=q.isScene===!0?q.overrideMaterial:null;for(let $=0,ye=U.length;$<ye;$++){let Le=U[$],{object:_e,geometry:Te,group:ze}=Le,qe=Le.material;qe.allowOverride===!0&&J!==null&&(qe=J),_e.layers.test(ee.layers)&&Nf(_e,q,ee,Te,qe,ze)}}function Nf(U,q,ee,J,$,ye){A!==null&&$.isNodeMaterial&&A.setObject(U,$),U.onBeforeRender(T,q,ee,J,$,ye),U.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),$.onBeforeRender(T,q,ee,J,U,ye),$.transparent===!0&&$.side===ut&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,T.renderBufferDirect(ee,q,J,$,U,ye),$.side=gi,$.needsUpdate=!0,T.renderBufferDirect(ee,q,J,$,U,ye),$.side=ut):T.renderBufferDirect(ee,q,J,$,U,ye),U.onAfterRender(T,q,ee,J,$,ye)}function Df(U){let q=0;for(let ee of U)ee.texture!==null&&q++;return q}function Yr(U,q,ee){q.isScene!==!0&&(q=jt);let J=He.get(U),$=b.state.lights,ye=b.state.shadowsArray,Le=$.state.version,_e=oe.getParameters(U,$.state,ye,q,ee,b.state.lightProbeGridArray),Te=oe.getProgramCacheKey(_e),ze=J.programs;J.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;let qe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;J.envMap=H.get(U.envMap||J.environment,qe),J.envMapRotation=J.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,ze===void 0&&(U.addEventListener("dispose",$e),ze=new Map,J.programs=ze,J.programVariants=new Map);let rt=ze.get(Te);if(rt!==void 0){if(J.currentProgram===rt&&J.lightsStateVersion===Le)return Ff(U,_e),rt}else _e.uniforms=oe.getUniforms(U),A!==null&&U.isNodeMaterial&&A.build(U,ee,_e),U.onBeforeCompile(_e,T),rt=oe.acquireProgram(_e,Te),ze.set(Te,rt),J.uniforms=_e.uniforms;let De=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(De.clippingPlanes=se.uniform),Ff(U,_e),J.needsLights=Kg(U),J.lightsStateVersion=Le,J.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=Df(b.state.lightProbeGridArray),J.currentProgram=rt,J.uniformsList=null,rt}function Yg(U,q,ee,J,$){let ye=He.get(U),Le=ye.currentProgram.id+","+J+","+$,_e=ye.programVariants.get(Le);return _e===void 0?(_e=Yr(U,q,ee),ye.programVariants.set(Le,_e)):(ye.currentProgram=_e,ye.uniformsList=null,ye.outputColorSpace=J,ye.toneMapping=$),_e}function Uf(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=Pr.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function Ff(U,q){let ee=He.get(U);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function jg(U,q,ee,J,$){q.isScene!==!0&&(q=jt),Ze.resetTextureUnits();let ye=q.fog,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,_e=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:tt.workingColorSpace,Te=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ze=H.get(J.envMap||Le,Te),qe=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,rt=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),De=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,Pt=!!ee.morphAttributes.color,xt=Un;J.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xt=T.toneMapping);let gt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Jt=gt!==void 0?gt.length:0,Ne=He.get(J),on=b.state.lights;if(Be===!0&&(vt===!0||U!==F)){let Mt=U===F&&J.id===O;se.setState(J,U,Mt)}let ht=!1,_s=!1;J.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==on.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==ze||J.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==se.numPlanes||Ne.numIntersection!==se.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==rt||Ne.morphTargets!==De||Ne.morphNormals!==it||Ne.morphColors!==Pt||Ne.morphTargetsCount!==Jt||Ne.numLightProbeGrids!==Df(b.state.lightProbeGridArray)?ht=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==xt)&&(_s=!0):(ht=!0,Ne.__version=J.version);let $t=Ne.currentProgram;(ht===!0||_s===!0)&&($t=_s===!0?Yg(J,q,$,_e,xt):Yr(J,q,$),A&&J.isNodeMaterial&&A.onUpdateProgram(J,$t,Ne));let la=!1,Qi=!1,vs=!1,lt=$t.getUniforms(),Yt=Ne.uniforms;if(pe.useProgram($t.program)&&(la=!0,Qi=!0,vs=!0),J.id!==O&&(O=J.id,Qi=!0),la||F!==U){pe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),lt.setValue(Y,"projectionMatrix",U.projectionMatrix),lt.setValue(Y,"viewMatrix",U.matrixWorldInverse);let kt=lt.map.cameraPosition;kt!==void 0&&kt.setValue(Y,Dt.setFromMatrixPosition(U.matrixWorld)),mt.logarithmicDepthBuffer&&lt.setValue(Y,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&lt.setValue(Y,"isOrthographic",U.isOrthographicCamera===!0),F!==U&&(F=U,Qi=!0,vs=!0)}if(Ne.needsLights&&(on.state.sunShadowMap.length>0&&lt.setValue(Y,"sunShadowMap",on.state.sunShadowMap,Ze),on.state.directionalShadowMap.length>0&&lt.setValue(Y,"directionalShadowMap",on.state.directionalShadowMap,Ze),on.state.spotShadowMap.length>0&&lt.setValue(Y,"spotShadowMap",on.state.spotShadowMap,Ze),on.state.pointShadowMap.length>0&&lt.setValue(Y,"pointShadowMap",on.state.pointShadowMap,Ze)),$.isSkinnedMesh){lt.setOptional(Y,$,"bindMatrix"),lt.setOptional(Y,$,"bindMatrixInverse");let Mt=$.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),lt.setValue(Y,"boneTexture",Mt.boneTexture,Ze))}$.isBatchedMesh&&(lt.setOptional(Y,$,"batchingTexture"),lt.setValue(Y,"batchingTexture",$._matricesTexture,Ze),lt.setOptional(Y,$,"batchingIdTexture"),lt.setValue(Y,"batchingIdTexture",$._indirectTexture,Ze),lt.setOptional(Y,$,"batchingColorTexture"),$._colorsTexture!==null&&lt.setValue(Y,"batchingColorTexture",$._colorsTexture,Ze));let Wn=ee.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&X.update($,ee,$t),(Qi||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,lt.setValue(Y,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(Yt.envMapIntensity.value=q.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=GM()),Qi){if(lt.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&Zg(Yt,vs),ye&&J.fog===!0&&me.refreshFogUniforms(Yt,ye),me.refreshMaterialUniforms(Yt,J,Q,te,b.state.transmissionRenderTarget[U.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Mt=w,kt=0;for(let si of b.state.lightProbeGridArray)si.texture!==null&&(Mt.textures[kt]=si.texture,Mt.min[kt]=si.boundingBox.min,Mt.max[kt]=si.boundingBox.max,Mt.resolution[kt]=si.resolution,Mt.intensity[kt]=si.intensity,kt++);for(let si in Mt)Mt[si].length=kt;Yt.probesSH.value=Mt.textures,Yt.probesMin.value=Mt.min,Yt.probesMax.value=Mt.max,Yt.probesResolution.value=Mt.resolution,Yt.probesIntensity.value=Mt.intensity}Pr.upload(Y,Uf(Ne),Yt,Ze)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Pr.upload(Y,Uf(Ne),Yt,Ze),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&lt.setValue(Y,"center",$.center),lt.setValue(Y,"modelViewMatrix",$.modelViewMatrix),lt.setValue(Y,"normalMatrix",$.normalMatrix),lt.setValue(Y,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Mt=J.uniformsGroups;for(let kt=0,si=Mt.length;kt<si;kt++){let Bf=Mt[kt];Me.update(Bf,$t),Me.bind(Bf,$t)}}return $t}function Zg(U,q){U.ambientLightColor.needsUpdate=q,U.sunLights.needsUpdate=q,U.sunLightShadows.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function Kg(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(U,q,ee){let J=He.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),He.get(U.texture).__webglTexture=q,He.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let ee=He.get(U);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,ee=0){B=U,N=q,L=ee;let J=null,$=!1,ye=!1;if(U){let _e=He.get(U);if(_e.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(Y.FRAMEBUFFER,_e.__webglFramebuffer),V.copy(U.viewport),k.copy(U.scissor),W=U.scissorTest,pe.viewport(V),pe.scissor(k),pe.setScissorTest(W),O=-1;return}else if(_e.__webglFramebuffer===void 0)Ze.setupRenderTarget(U);else if(_e.__hasExternalTextures)Ze.rebindTextures(U,He.get(U.texture).__webglTexture,He.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let qe=U.depthTexture;if(_e.__boundDepthTexture!==qe){if(qe!==null&&He.has(qe)&&(U.width!==qe.image.width||U.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(U)}}let Te=U.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let ze=He.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ze[q])?J=ze[q][ee]:J=ze[q],$=!0):U.samples>0&&Ze.useMultisampledRTT(U)===!1?J=He.get(U).__webglMultisampledFramebuffer:Array.isArray(ze)?J=ze[ee]:J=ze,V.copy(U.viewport),k.copy(U.scissor),W=U.scissorTest}else V.copy(re).multiplyScalar(Q).round(),k.copy(we).multiplyScalar(Q).round(),W=Ce;if(ee!==0&&(J=E),pe.bindFramebuffer(Y.FRAMEBUFFER,J)&&pe.drawBuffers(U,J),pe.viewport(V),pe.scissor(k),pe.setScissorTest(W),$){let _e=He.get(U.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,_e.__webglTexture,ee)}else if(ye){let _e=q;for(let Te=0;Te<U.textures.length;Te++){let ze=He.get(U.textures[Te]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Te,ze.__webglTexture,ee,_e)}}else if(U!==null&&ee!==0){let _e=He.get(U.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_e.__webglTexture,ee)}O=-1};function Of(U){let q=He.get(U);return(q.__readFormat!==U.format||q.__readType!==U.type)&&(q.__readFormat=U.format,q.__readType=U.type,q.__formatReadable=mt.textureFormatReadable(U.format),q.__typeReadable=mt.textureTypeReadable(U.type)),q}this.readRenderTargetPixels=function(U,q,ee,J,$,ye,Le,_e=0){if(!(U&&U.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=He.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te){let ze=pe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);try{let qe=U.textures[_e],rt=qe.format,De=qe.type;U.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);let it=Of(qe);if(it.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-J&&ee>=0&&ee<=U.height-$&&Y.readPixels(q,ee,J,$,fe.convert(rt),fe.convert(De),ye)}finally{pe.bindFramebuffer(Y.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,q,ee,J,$,ye,Le,_e=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=He.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te)if(q>=0&&q<=U.width-J&&ee>=0&&ee<=U.height-$){let ze=pe.getBoundFramebuffer(Y.READ_FRAMEBUFFER);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);let qe=U.textures[_e],rt=qe.format,De=qe.type;U.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+_e);let it=Of(qe);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Pt),Y.bufferData(Y.PIXEL_PACK_BUFFER,ye.byteLength,Y.STREAM_READ),Y.readPixels(q,ee,J,$,fe.convert(rt),fe.convert(De),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(Y.READ_FRAMEBUFFER,ze);let xt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await fp(Y,xt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Pt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ye),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Pt),Y.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,ee=0){let J=Math.pow(2,-ee),$=Math.floor(U.image.width*J),ye=Math.floor(U.image.height*J),Le=q!==null?q.x:0,_e=q!==null?q.y:0;Ze.setTexture2D(U,0),pe.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ee,0,0,Le,_e,$,ye),pe.unbindTexture()},this.copyTextureToTexture=function(U,q,ee=null,J=null,$=0,ye=0){let Le,_e,Te,ze,qe,rt,De,it,Pt,xt=U.isCompressedTexture?U.mipmaps[ye]:U.image;if(ee!==null)Le=ee.max.x-ee.min.x,_e=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,qe=ee.min.y,rt=ee.isBox3?ee.min.z:0;else{let lt=Math.pow(2,-$);Le=Math.floor(U.width*lt),_e=Math.floor(U.height*lt),U.isDataArrayTexture?Te=xt.depth:U.isData3DTexture?Te=Math.floor(xt.depth*lt):Te=1,ze=0,qe=0,rt=0}J!==null?(De=J.x,it=J.y,Pt=J.z):(De=0,it=0,Pt=0);let gt=fe.convert(q.format),Jt=fe.convert(q.type),Ne;q.isData3DTexture?(Ze.setTexture3D(q,0),Ne=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ze.setTexture2DArray(q,0),Ne=Y.TEXTURE_2D_ARRAY):(Ze.setTexture2D(q,0),Ne=Y.TEXTURE_2D),pe.activeTexture(Y.TEXTURE0),pe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),pe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),pe.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let on=pe.getParameter(Y.UNPACK_ROW_LENGTH),ht=pe.getParameter(Y.UNPACK_IMAGE_HEIGHT),_s=pe.getParameter(Y.UNPACK_SKIP_PIXELS),$t=pe.getParameter(Y.UNPACK_SKIP_ROWS),la=pe.getParameter(Y.UNPACK_SKIP_IMAGES);pe.pixelStorei(Y.UNPACK_ROW_LENGTH,xt.width),pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,xt.height),pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,ze),pe.pixelStorei(Y.UNPACK_SKIP_ROWS,qe),pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,rt);let Qi=U.isDataArrayTexture||U.isData3DTexture,vs=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let lt=He.get(U),Yt=He.get(q),Wn=He.get(lt.__renderTarget),Mt=He.get(Yt.__renderTarget);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Wn.__webglFramebuffer),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let kt=0;kt<Te;kt++)Qi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get(U).__webglTexture,$,rt+kt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get(q).__webglTexture,ye,Pt+kt)),Y.blitFramebuffer(ze,qe,ze+Le,qe+_e,De,it,De+Le,it+_e,Y.DEPTH_BUFFER_BIT,Y.NEAREST);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if($!==0||U.isRenderTargetTexture||He.has(U)){let lt=He.get(U),Yt=He.get(q);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,I),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let Wn=0;Wn<Te;Wn++)Qi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,lt.__webglTexture,$,rt+Wn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,lt.__webglTexture,$),vs?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Yt.__webglTexture,ye,Pt+Wn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Yt.__webglTexture,ye),$!==0?Y.blitFramebuffer(ze,qe,ze+Le,qe+_e,De,it,De+Le,it+_e,Y.COLOR_BUFFER_BIT,Y.NEAREST):vs?Y.copyTexSubImage3D(Ne,ye,De,it,Pt+Wn,ze,qe,Le,_e):Y.copyTexSubImage2D(Ne,ye,De,it,ze,qe,Le,_e);pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else vs?U.isDataTexture||U.isData3DTexture?Y.texSubImage3D(Ne,ye,De,it,Pt,Le,_e,Te,gt,Jt,xt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ne,ye,De,it,Pt,xt.width,xt.height,Te,gt,xt.data):Y.texSubImage3D(Ne,ye,De,it,Pt,Le,_e,Te,gt,Jt,xt):U.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ye,De,it,Le,_e,gt,Jt,xt.data):U.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ye,De,it,xt.width,xt.height,gt,xt.data):Y.texSubImage2D(Y.TEXTURE_2D,ye,De,it,Le,_e,gt,Jt,xt);pe.pixelStorei(Y.UNPACK_ROW_LENGTH,on),pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ht),pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,_s),pe.pixelStorei(Y.UNPACK_SKIP_ROWS,$t),pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,la),ye===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(U){He.get(U).__webglFramebuffer===void 0&&Ze.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ze.setTextureCube(U,0):U.isData3DTexture?Ze.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ze.setTexture2DArray(U,0):Ze.setTexture2D(U,0),pe.unbindTexture()},this.resetState=function(){N=0,L=0,B=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var WM=new Float64Array(1),lA=new Int32Array(WM.buffer);function pu(i,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ir||e===Ho){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ir)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Jp(i){let e=new Map,t=new Map,n=i.clone();return $p(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $p(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$p(i.children[n],e.children[n],t)}var Ur=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new lc(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lc(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Uu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);o=Hi.resolveURL(c,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Sr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===im){try{o[nt.KHR_BINARY_GLTF]=new Fu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new _u;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ou(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new Bu;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new ku;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function XM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yu=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ln);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Co(h),c.distance=u;break;case"spot":c=new Ro(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_u=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){let s=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(s)}},bu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Su=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Tu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Au=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Eu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],ln),Promise.all(s)}},Ru=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],ln),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(s)}},Iu=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Lu=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Nu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Du=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Uu=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==On.TRIANGLES&&c.mode!==On.TRIANGLE_STRIP&&c.mode!==On.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let v=new Ue,x=new z,p=new Ae,y=new z(1,1,1),_=new mo(m.geometry,m.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,v.compose(x,p,y));let w=null;for(let M in l)if(M==="_COLOR_0"){let b=l[M];_.instanceColor=new Fi(b.array,b.itemSize,b.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(w===null){let g=_.geometry;w=new at,w.name=g.name;for(let S in g.attributes)w.setAttribute(S,g.attributes[S]);for(let S in g.morphAttributes)w.morphAttributes[S]=g.morphAttributes[S];g.index!==null&&w.setIndex(g.index),w.morphTargetsRelative=g.morphTargetsRelative;for(let S of g.groups)w.addGroup(S.start,S.count,S.materialIndex);g.boundingBox!==null&&(w.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(w.boundingSphere=g.boundingSphere.clone()),w.drawRange.start=g.drawRange.start,w.drawRange.count=g.drawRange.count,w.userData=Object.assign({},g.userData),_.geometry=w}let b=l[M];w.setAttribute(M,new Fi(b.array,b.itemSize,b.normalized))}St.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},im="glTF",Yo=12,Qp={JSON:1313821514,BIN:5130562},Fu=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==im)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Yo,r=new DataView(e,Yo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Qp.JSON){let c=new Uint8Array(e,Yo+o,a);this.content=n.decode(c)}else if(l===Qp.BIN){let c=Yo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ou=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Vu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Vu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Dr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],x=l[m];x!==void 0&&(v.normalized=x)}u(d)},a,c,ln,f)})})}},Bu=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ku=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},cc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,v=m-c,x=-2*d+3*f,p=d-f,y=1-x,_=p-f+u;for(let w=0;w!==a;w++){let M=o[v+w+a],b=o[v+w+l]*h,g=o[m+w+a],S=o[m+w]*h;r[w]=y*M+_*b+x*g+p*S}return r}},qM=new Ae,zu=class extends cc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qM.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},em={9728:_t,9729:Vt,9984:Rr,9985:dl,9986:Uo,9987:xi},tm={33071:Pn,33648:ur,10497:li},mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},YM={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function KM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JM(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xu(t.attributes):e=i.indices+":"+xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xu(i.targets[n]);return e}function xu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $M(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var QM=new Ue,Gu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return zs(r,a,s),bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Hi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=mu[s.type],a=Dr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new ke(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=mu[s.type],c=Dr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,x;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(y);_||(v=new c(a,p*d,s.count*d/h),_=new xr(v,d/h),t.cache.add(y,_)),x=new yr(_,l,f%d/h,m)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),x=new ke(v,l,m);if(s.sparse!==void 0){let p=mu.SCALAR,y=Dr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,w=s.sparse.values.byteOffset||0,M=new y(o[1],_,s.sparse.count*p),b=new c(o[2],w,s.sparse.count*l);a!==null&&(x=new ke(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let g=0,S=M.length;g<S;g++){let C=M[g];if(x.setX(C,b[g*l]),l>=2&&x.setY(C,b[g*l+1]),l>=3&&x.setZ(C,b[g*l+2]),l>=4&&x.setW(C,b[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=em[f.magFilter]||Vt,h.minFilter=em[f.minFilter]||xi,h.wrapS=tm[f.wrapS]||li,h.wrapT=tm[f.wrapT]||li,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==_t&&h.minFilter!==Vt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(x){let p=new Ht(x);p.needsUpdate=!0,d(p)}),t.load(Hi.resolveURL(f,r.path),v,void 0,m)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),bi(f,o),f.userData.mimeType=o.mimeType||$M(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new br,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ps,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ut);let h=r.alphaMode||gu.OPAQUE;if(h===gu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===gu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pn){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&zs(s,u,r),u})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return nm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=JM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=nm(new at,c,t),c.mode===On.TRIANGLE_STRIP?f=f.then(d=>pu(d,Ho)):c.mode===On.TRIANGLE_FAN&&(f=f.then(d=>pu(d,Ir))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?jM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],x=o[d],p,y=c[d];if(x.mode===On.TRIANGLES||x.mode===On.TRIANGLE_STRIP||x.mode===On.TRIANGLE_FAN||x.mode===void 0){let _=r.isSkinnedMesh===!0,w=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&w?new Wt(v,y):new Gt(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(x.mode===On.LINES)p=new Mr(v,y);else if(x.mode===On.LINE_STRIP)p=new Ls(v,y);else if(x.mode===On.LINE_LOOP)p=new go(v,y);else if(x.mode===On.POINTS)p=new xo(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&KM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),bi(p,r),x.extensions&&zs(s,p,x),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&zs(s,u[0],r),u[0];let f=new wt;r.extensions&&zs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(ae.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ue;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new po(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],v=d.target,x=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],x=u[4],p=[];for(let _=0,w=f.length;_<w;_++){let M=f[_],b=d[_],g=m[_],S=v[_],C=x[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let T=n._createAnimationTracks(M,b,g,S,C);if(T)for(let R=0;R<T.length;R++)p.push(T[R])}let y=new pi(r,void 0,p);return bi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,QM)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new z().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new wt:c.length===1?h=c[0]:h=new St,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),bi(h,r),r.extensions&&zs(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wt;n.name&&(r.name=s.createUniqueName(n.name)),bi(r,n),n.extensions&&zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Jp(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof dn||f instanceof Ht)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}us[r.path]===us.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(us[r.path]){case us.weights:h=zi;break;case us.rotation:h=$n;break;case us.translation:case us.scale:h=di;break;default:switch(n.itemSize){case 1:h=zi;break;case 2:case 3:default:h=di;break}break}let u=s.interpolation!==void 0?YM[s.interpolation]:Cs,f=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let v=new h(l[d]+"."+us[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof $n?zu:cc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eb(i,e,t){let n=e.attributes,s=new cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let h=Hu(Dr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Hu(Dr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function nm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return tt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),bi(i,e),eb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZM(i,e.targets,t):i})}function sm(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function ti(i){return i.isMeshStandardMaterial&&!i.metalness&&!i.isMeshPhysicalMaterial&&(i.onBeforeCompile=sm),i}function tb(i){sm(i),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`)}function Fr(i){return i.metalness=0,i.roughness=.88,i.alphaToCoverage=!1,i.onBeforeCompile=tb,i}function nb(i,e,t,{position:n,uv:s,index:r}){let o=n,a=o.length/3,l=Array.from({length:a},()=>new Set),c=new Float32Array(a*4),h=y=>o[3*y+1]<.9;for(let y=0;y<r.length;y+=3){let _=[r[y],r[y+1],r[y+2]];if(!_.every(h))continue;let w=(s[2*_[0]]+s[2*_[1]]+s[2*_[2]])/3,M=(s[2*_[0]+1]+s[2*_[1]+1]+s[2*_[2]+1])/3;for(let[b,g]of _.entries()){l[g].add(_[(b+1)%3]).add(_[(b+2)%3]);for(let S of[.3,.6]){let C=Math.min(e-1,Math.max(0,Math.floor((s[2*g]*(1-S)+w*S)*e))),R=4*(Math.min(t-1,Math.max(0,Math.floor((s[2*g+1]*(1-S)+M*S)*t)))*e+C);for(let A=0;A<3;A++)c[4*g+A]+=i[R+A];c[4*g+3]++}}}let u=new Map,f=new Float32Array(a*3),d=new Float32Array(a).fill(1/0),m=[];for(let y=0;y<a;y++)if(c[4*y+3]){let _=[0,1,2].map(w=>Math.round(o[3*y+w]*2e4)).join();(u.get(_)??u.set(_,[]).get(_)).push(y)}for(let y of u.values()){let _=y.filter((w,M)=>!y.slice(0,M).some(b=>Math.hypot(s[2*w]-s[2*b],s[2*w+1]-s[2*b+1])<.004));if(!(_.length<2)){for(let w=0;w<3;w++){let M=_.reduce((b,g)=>b+c[4*g+w]/c[4*g+3],0)/_.length;for(let b of y)f[3*b+w]=Math.max(-46,Math.min(46,M-c[4*b+w]/c[4*b+3]))}for(let w of y)d[w]=0,m.push(w)}}if(!m.length)return null;let v=m.slice(),x=(y,_)=>Math.hypot(o[3*y]-o[3*_],o[3*y+1]-o[3*_+1],o[3*y+2]-o[3*_+2]);for(let y=0;y<3;y++){let _=f.slice();for(let w of v){let M=[w,w,...[...l[w]].filter(b=>d[b]===0)];for(let b=0;b<3;b++)f[3*w+b]=M.reduce((g,S)=>g+_[3*S+b],0)/M.length}}for(let y=0;y<m.length;y++){let _=m[y];for(let w of l[_]){let M=d[_]+x(_,w);M<d[w]-1e-6&&M<.075&&(d[w]=M,m.push(w))}}let p=[...new Set(m)].filter(y=>d[y]>0);for(let y=0;y<40;y++)for(let _ of p){let w=1-.5*(d[_]/.075)**2;for(let M=0;M<3;M++){let b=0;for(let g of l[_])b+=f[3*g+M];f[3*_+M]=w*b/l[_].size}}for(let y of p){let _=1-d[y]/.075,w=Math.min(1,_*2.5);for(let M=0;M<3;M++)f[3*y+M]*=w}return f}function rm(i,e,t,n){let s=nb(i,e,t,n);if(!s)return!1;let{uv:r,index:o}=n,a=new Uint8Array(e*t),l=c=>s[3*c]||s[3*c+1]||s[3*c+2];for(let c of[0,3])for(let h=0;h<o.length;h+=3){let u=o[h],f=o[h+1],d=o[h+2];if(!l(u)&&!l(f)&&!l(d))continue;let m=r[2*u]*e-.5,v=r[2*u+1]*t-.5,x=r[2*f]*e-.5,p=r[2*f+1]*t-.5,y=r[2*d]*e-.5,_=r[2*d+1]*t-.5,w=(x-m)*(_-v)-(y-m)*(p-v);if(Math.abs(w)<1e-6)continue;let M=c*Math.hypot(y-x,_-p)/Math.abs(w),b=c*Math.hypot(m-y,v-_)/Math.abs(w),g=c*Math.hypot(x-m,p-v)/Math.abs(w),S=Math.max(0,Math.ceil(Math.min(m,x,y)-c)),C=Math.min(e-1,Math.floor(Math.max(m,x,y)+c)),T=Math.max(0,Math.ceil(Math.min(v,p,_)-c)),R=Math.min(t-1,Math.floor(Math.max(v,p,_)+c));for(let A=T;A<=R;A++)for(let E=S;E<=C;E++){let I=A*e+E;if(a[I])continue;let P=((x-E)*(_-A)-(y-E)*(p-A))/w,N=((y-E)*(v-A)-(m-E)*(_-A))/w,L=1-P-N;if(!(P<-M-1e-6||N<-b-1e-6||L<-g-1e-6)){if(a[I]=1,c){P=Math.max(0,P),N=Math.max(0,N),L=Math.max(0,L);let B=P+N+L;P/=B,N/=B,L/=B}for(let B=0;B<3;B++)i[4*I+B]+=P*s[3*u+B]+N*s[3*f+B]+L*s[3*d+B]}}}return!0}function hc(...i){let e=new Map,t=[];i.forEach(([n,s],r)=>{for(let o=0;o<n.length;o+=3){let a=Math.round(n[o]*2e4)+","+Math.round(n[o+1]*2e4)+","+Math.round(n[o+2]*2e4),l=[r,o,s[o],s[o+1],s[o+2]];(e.get(a)??e.set(a,[]).get(a)).push(l)}});for(let n of e.values())for(;n.length>1;){let s=n.shift(),r=n.filter(o=>s[2]*o[2]+s[3]*o[3]+s[4]*o[4]>.97);if(r.length){for(let o of r)n.splice(n.indexOf(o),1);t.push([s,...r].map(o=>[o[0],o[1]]))}}return t}function fs(i,...e){for(let t of i){let n=0,s=0,r=0;for(let[a,l]of t){let c=e[a];n+=c[l],s+=c[l+1],r+=c[l+2]}let o=Math.hypot(n,s,r);if(!(o<1e-6))for(let[a,l]of t){let c=e[a];c[l]=n/o,c[l+1]=s/o,c[l+2]=r/o}}}var om=new WeakMap,Or=(i,e,t)=>om.set(i,{position:e,normal:t});function sn(i){i.computeVertexNormals();let e=om.get(i);e&&fs(e.joins??=hc([e.position,e.normal]),i.attributes.normal.array)}function Br(i,e,t,n=1){let s=i.attributes.position,r=e.attributes.position,o=i.boundingBox.min.y,a=e.boundingBox.max.y,l=Array.from({length:64},()=>[]),c=.022*t,h=(u,f)=>Math.floor((Math.atan2(f,u)/Math.PI+1)*32)&63;for(let u=0;u<r.count;u++){let f=r.getY(u),d=r.getX(u),m=r.getZ(u)-c,v=Math.hypot(d,m);f>=o-.095*t&&v>.05&&l[h(d,m)].push([d/v,m/v,f,v])}for(let u=0;u<s.count;u++){let f=s.getX(u),d=s.getZ(u)-c,m=(s.getY(u)-o)/t;if(m>=.175)continue;let v=s.getY(u)-.05*n*t*(1-ae.smoothstep(m,.022,.175)),x=Math.hypot(f,d);if(!x)continue;let p=x,y=h(f,d);for(let b=y-6;b<=y+6;b++)for(let[g,S,C,T]of l[b&63]){let R=(f*g+d*S)/x;R<.86||(p=Math.max(p,T+.015*n*t-.36*t*(1-R)-.32*Math.abs(C-v)))}let _=1+(p/x-1)*(1-ae.smoothstep(v,a,a+.081*t)),w=(1-ae.smoothstep(Math.abs(f),.013,.064))*ae.smoothstep(-d,.055,.1),M=1-ae.smoothstep(m,.053,.175);s.setXYZ(u,f*_*(1+.012*n*M),v,c+d*_-.024*n*t*w*M)}s.needsUpdate=!0,sn(i),Xi(i)}function am(i,e){let{position:t,skinIndex:n,skinWeight:s}=i.attributes,r=e.attributes.position,{skinIndex:o,skinWeight:a}=e.attributes;e.boundingBox||e.computeBoundingBox();let l=e.boundingBox.max.y,c=l-.2,h=l+.045,u=[];for(let f=0;f<r.count;f++)r.getY(f)>c-.03&&u.push(f);for(let f=0;f<t.count;f++){let d=t.getX(f),m=t.getY(f),v=t.getZ(f);if(m<c||m>h||Math.abs(d)>.21)continue;let x=u.map(g=>[(r.getX(g)-d)**2+(r.getY(g)-m)**2+(r.getZ(g)-v)**2,g]).sort((g,S)=>g[0]-S[0]).slice(0,4),p=(1-ae.smoothstep(Math.sqrt(x[0][0]),.012,.06))*ae.smoothstep(m,c,c+.05);if(!p)continue;let y=new Map,_=(g,S)=>S&&y.set(g,(y.get(g)||0)+S),w=0;for(let g of x)w+=g[2]=1/(g[0]+1e-6);for(let g=0;g<4;g++){_(n.getComponent(f,g),s.getComponent(f,g)*(1-p));for(let[,S,C]of x)_(o.getComponent(S,g),a.getComponent(S,g)*p*C/w)}let M=[...y].sort((g,S)=>S[1]-g[1]).slice(0,4),b=M.reduce((g,S)=>g+S[1],0);for(let g=0;g<4;g++)n.setComponent(f,g,M[g]?.[0]??0),s.setComponent(f,g,(M[g]?.[1]??0)/b)}n.needsUpdate=s.needsUpdate=!0}var ib={Face:{width:"Face width",length:"Face length",jaw:"Jaw width",round:"Jaw roundness",chin:"Chin length"},Eyes:{eyes:"Eye width",open:"Eye opening",brows:"Brow height"},Nose:{nose:"Nose width",bridge:"Nose bridge"},Mouth:{mouth:"Mouth width",lips:"Lip fullness"}},MA=Object.values(ib).flatMap(i=>Object.keys(i)),ni=ae.smoothstep,lm=ae.clamp;function uc(i,e){if(!e||!Object.values(e).some(Boolean))return i;let t=s=>(e[s]||0)/100,n={...i};for(let s of["width","length"])n[s]=lm((i?.[s]||0)+.05*t(s),-.08,.08);for(let s of["nose","mouth","eyes","lips","brows"])n[s]=lm((i?.[s]||0)+t(s),-1.3,1.3);return n.form=Object.fromEntries(["jaw","round","chin","bridge","open"].map(s=>[s,t(s)])),n}function Wu(i,e){let t=0;for(let n=0;n<i.length;n+=3){let s=e-i[n+1];Math.abs(i[n])<.012&&i[n+2]>.108&&s>t&&s<.15&&(t=s)}return t}function sb(i,e,t){let n=new Map,s=[],r=new Map;for(let a=0;a<i.length;a+=3){let l=[0,1,2].map(c=>Math.round(i[a+c]*1e5)).join();n.has(l)||n.set(l,a),s.push(n.get(l))}for(let a=0;a<e.length;a+=3)for(let l=0;l<3;l++){let c=s[e[a+l]],h=s[e[a+(l+1)%3]];if(c===h)continue;let u=c<h?c+"/"+h:h+"/"+c;r.set(u,(r.get(u)||0)+1)}let o=new Set;for(let[a,l]of r)if(l===1)for(let c of a.split("/").map(Number)){let h=t-i[c+1];(h>.1||h>.06&&i[c+2]<.06)&&o.add(c)}return[...o]}function fc(i,e,t,n=.025){let s=sb(i,e,t),r=new Float32Array(i.length/3).fill(1);for(let o=0;o<i.length;o+=3){if(t-i[o+1]<.03)continue;let a=1;for(let l of s)a=Math.min(a,(i[o]-i[l])**2+(i[o+1]-i[l+1])**2+(i[o+2]-i[l+2])**2);r[o/3]=ni(Math.sqrt(a),0,n)}return r}function hm(i,e,t,n,s,r){let o=Math.abs(e),a=Math.sign(e);if(r[0]=r[1]=r[2]=0,i.jaw||i.round){let l=ni(n,-.01,.03),c=h=>1-(1-Math.min(o/h,1))**2;r[0]+=a*i.jaw*.0045*c(.06)*ni(t,.036,.07)*(1-ni(t,s-.012,s+.045))*l,r[0]+=a*i.round*.004*c(.038)*ni(t,s-.045,s-.014)*(1-ni(t,s,s+.045))*l}if(i.chin&&(r[1]-=i.chin*.0035*ni(t,.084,s-.002)*(1-ni(t,s+.002,s+.034))*(1-ni(o,.02,.07))*ni(n,.03,.09)),i.bridge){let l=e/.0125,c=(t-.012)/.026,h=Math.max(0,1-l*l-c*c)**2;r[2]+=i.bridge*.0024*h*ni(n,.1,.135)}return r}var cm=.12;function um(i,e,t){for(let{rest:n,attr:s}of e){for(let r=0;r<n.length;r++)i[r]-=t*cm*n[r],s.array[r]=n[r]*(1+t*cm);s.needsUpdate=!0}}var Vs=[{id:"c06",skin:15514525,route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",skin:14990241,route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",skin:14990498,route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",skin:15448732,route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",skin:14002318,route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",skin:6241320,lips:1.34,stubble:!0,route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",skin:15644824,route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",skin:14990240,route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],fm=Vs.map(i=>i.id),rb=[...Vs,{...dm("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...Vs.filter(i=>i.family==="male").map(i=>({...i,id:i.alt,motion:i.id,kit:i.kit==="sport"?"casual":"sport",jersey:i.kit==="sport"?0:i.number||1,color:9127738}))],Xu=Object.assign(Object.create(null),{c06:["white-clay","android"],m01:["white-clay","android"]}),qu=new Map;for(let i of rb)for(let e of["","-lite"]){let t=i.id+e;qu.set(t+".glb",{...i,suffix:e,body:t+".body",moves:(i.motion||i.id)+".moves",public:fm.includes(i.id),...Xu[i.id]?{clay:t+".clay",android:t+".android"}:{}})}var Yu=[...new Set(Array.from(qu,([i,e])=>[i,e.body,e.moves,e.clay,e.android]).flat().filter(Boolean))];Yu.push("actions.moves");for(let i of Vs)Yu.push(i.id+".costume",i.id+"-lite.costume");for(let i of Vs)i.family==="female"&&Yu.push(i.id+".sport",i.id+"-lite.sport");var wA=["k04f","k04f-costume","k04m","k07f","k07m","k11f","k11m"].map(i=>"kids/"+i+".glb"),wn=i=>qu.get(i);function dm(i){return Vs.find(e=>e.id===i)}var ob={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},IA=Object.values(ob).join(" ").split(" ");function Zo(i){if(!i.support)return i;let e=(t,n)=>Math.round((i[t]||0)*(1-Math.abs(n)/100)+n);return{...i,firmness:45,bustHeight:e("bustHeight",35),bustSpacing:e("bustSpacing",-38)}}function ju(i,e,t,n){if(!t&&!n)return;let s=[],r=-1/0,o=0;for(let y=0;y<i.length;y+=3){let _=Math.abs(i[y])/e,w=i[y+1]/e,M=i[y+2]/e;_>.185||w<1.02||w>1.43||M<.045||(s.push({i:y,x:_,y:w,z:M}),_>.045&&_<.135&&w>1.145&&w<1.32&&M>r&&(r=M,o=w))}if(!Number.isFinite(r))return;let a=ae.smoothstep,l=.035,c=.028,h=s.filter(y=>y.x>.043&&y.x<.123&&y.z>r-.018&&Math.abs(y.y-o)<.056),u=ae.clamp(h.reduce((y,_)=>y+_.x,0)/h.length,.071,.096)-(t?.005:0),f=h.reduce((y,_)=>y+_.y,0)/h.length,d=h.reduce((y,_)=>y+_.z,0)/h.length,m=ae.clamp(.088+.32*(d-.14),.082,.11)*(t?1.065:1),v=c*Math.sqrt(5),x=new Map,p=y=>Math.floor(y/v);for(let y of s){let _=p(y.y);(x.get(_)??x.set(_,[]).get(_)).push(y)}for(let{i:y,x:_,y:w,z:M}of s){let b=a(M,.055,.115)*(1-a(_,.117,.166))*(1-a(Math.abs(w-o),.075,.153));if(!b)continue;let g=0,S=0;for(let B=p(w)-1;B<=p(w)+1;B++)for(let O of x.get(B)??[]){let F=((_-O.x)/l)**2+((w-O.y)/c)**2;if(F>=5)continue;let V=Math.exp(-F)*a(O.z,.045,.09);g+=V*O.z,S+=V}let C=g/S,T=(1-a(_,.01,.091))*(1-a(Math.abs(w-o),.03,.115)),R=(t?.91:.72)*(C-M),A=C+.004+T*.003,E=((_-u)/m)**2+((w-f)/(m*1.02))**2,I=d+(t?.01:.004)-m*(.43*E+.06*E*E),P=I+.5*(A-I+Math.hypot(A-I,.008)),N=1-a(E,.34,1.33),L=ae.lerp(M+R+.004+T*.003,P,N);i[y+2]+=e*b*(L-M)}}var NA=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118});async function Bn(i){let e=await fetch(i);if(!e.ok)throw Error(i);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Zu(i){let e=i.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,n=[];for(let c of[e,i.getObjectByName("mesh_body").geometry]){let h=c.attributes.position,u=[];for(let f=0;f<h.count;f++){let d=h.getX(f),m=h.getY(f),v=h.getZ(f),x=t-m;if(Math.abs(d)>.23||x>.18||x<-.11)continue;let p=ae.smoothstep(v,-.07,.06),_=ae.smoothstep(.18-x,0,.135)*ae.smoothstep(x+.105,0,.085)*p*(c===e?1:-1);if(!_)continue;let w=c===e;u.push([3*f,d,m,v,(w?.018:.13)*d*_,(w?.012:.008)*_,(w?.009:.045)*_])}n.push({attr:h,edits:u})}let s=i.getObjectByName("LeftUpLeg"),r=i.getObjectByName("RightUpLeg"),o=s.quaternion.clone(),a=r.quaternion.clone(),l=0;return c=>{if(!c&&!l)return;let h=Math.min(o.angleTo(s.quaternion),a.angleTo(r.quaternion)),u=c?ae.smoothstep(h,.82,1.36):0;if(u!==l){l=u;for(let{attr:f,edits:d}of n){let m=f.array;for(let[v,x,p,y,_,w,M]of d)m[v]=x+u*_,m[v+1]=p+u*w,m[v+2]=y+u*M;f.needsUpdate=!0}}}}var jo=new Float64Array(0);function Ko(i,e,t,n,s,r){let o=i.length;jo.length<o&&(jo=new Float64Array(o));for(let a=0;a<o;a++)jo[a]=e[a];for(let[a,l]of s){let c=a+n;for(let h=0;h<o;h++)jo[h]+=t[c+h]*l}for(let a=0;a<o;a++)i[a]=jo[a]*r}function Xi(i){let e=i.attributes.position.array,t=i.boundingBox??=new cn,n=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,l=-1/0;for(let c=0;c<e.length;c+=3){let h=e[c],u=e[c+1],f=e[c+2];h<n&&(n=h),h>o&&(o=h),u<s&&(s=u),u>a&&(a=u),f<r&&(r=f),f>l&&(l=f)}t.min.set(n,s,r),t.max.set(o,a,l),t.getBoundingSphere(i.boundingSphere??=new tn)}function pm(i,e,t){let n=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,n))),r=new Int16Array(e.slice(n+1).buffer),o=0,a=s.parts.map(([T,R])=>{let A=i.model.getObjectByName("mesh_"+T).geometry,E=A.attributes.position;if(E.array.length!==R)throw Error("Incorrect rig data");let I=o;o+=R;let P=E.array.slice(),N=A.attributes.normal.array.slice();return Or(A,P,N),{id:T,start:I,attr:E,geometry:A,original:P,normal:N}}),l=Array.from(i.joints.values(),([T])=>[T,T.position.clone()]),c=i.model.getObjectByName("mesh_body").geometry,h=a.find(T=>T.id==="hair-long01");if(t==="f01-lite.glb"&&h){let T=h.original;for(let R=0;R<T.length;R+=3){let A=ae.smoothstep(T[R+1],1.594,1.62)*(1-ae.smoothstep(T[R+1],1.65,1.69))*ae.smoothstep(T[R+2],.07,.11)*(1-ae.smoothstep(Math.abs(T[R]),.028,.06));T[R+2]+=.004*A}}let u=a.find(T=>T.id==="leggings-sport");u?.geometry.attributes.skinWeight&&am(a.find(T=>T.id==="body").geometry,u.geometry);let f=a.find(T=>T.id==="base-shorts"),d=a.find(T=>T.id==="shorts-denim"),m=d?.geometry.boundingBox.max.y;if(f){let T=f.geometry.boundingBox.min.y;for(let R of a.filter(A=>A===f||A.id==="body")){let A=R===f,E=R.original;for(let I=0;I<E.length;I+=3){if(Math.abs(E[I])>.24)continue;let P=E[I+1]-T,N=ae.smoothstep(P,A?-.03:-.045,A?0:.035)*(1-ae.smoothstep(P,.14,.24));if(!N)continue;let L=N*(A?.078:-.105);E[I]+=(E[I]-Math.sign(E[I])*.093)*L,E[I+2]+=(E[I+2]-.024)*L}}}let v=o+l.length*3;if(r.length!==v*2*s.controls.length)throw Error("Incorrect shape data");let p=a.find(T=>T.id==="eyes")?.geometry.boundingBox.getCenter(new z).y,y=a.find(T=>T.id==="head"),_=[0,0,0],w,M=y&&p?Wu(y.original,p):0;i.moveParts=(T,R={})=>{for(let A of a){let E=T[A.id];if(E){for(let I=0;I<E.length;I++)A.original[I]+=E[I];R[A.id]&&A.normal.set(R[A.id])}}y&&p&&(M=Wu(y.original,p)),w=void 0,S="",g.clear()};for(let T of a)if(/^(head|lashes-)/.test(T.id)){let R=i.model.getObjectByName("mesh_"+T.id).morphTargetDictionary;T.lids=["eyeBlinkLeft","eyeBlinkRight"].map(A=>T.geometry.morphAttributes.position?.[R?.[A]]).filter(Boolean).map(A=>({attr:A,rest:A.array.slice()}))}function b({id:T,geometry:R,original:A},E,I,P){let N=I.form;N&&T==="head"&&(w??=fc(A,R.index.array,p));for(let L=0;L<E.length;L+=3){let B=p-A[L+1],O=ae.smoothstep(A[L+2],.064,.123),F=O*ae.smoothstep(B,.008,.038)*(1-ae.smoothstep(B,.108,.15)),V=A[L],k=Math.abs(V),W=(Q,le)=>Math.exp(-Q*Q-le*le),G=(I.jaw||0)*.05*W((B-.081)/.027,(k-.049)/.032),j=(I.nose||0)*.1*W((B-.041)/.014,V/.024),Z=W((B-.072)/.017,V/.038),te=W(B/.017,(k-.035)/.026);if(E[L]*=1+F*(I.width+G+j+Z*(I.mouth||0)*.095),(T==="head"||T.startsWith("lashes-"))&&(E[L]+=P*O*te*(V-Math.sign(V)*.033)*(I.eyes||0)*.09,E[L+1]-=P*O*Z*(B-.071)*(I.lips||0)*.1),(T==="head"||T.startsWith("brows-"))&&(E[L+1]+=P*O*(I.brows||0)*.0025*W((B+.021)/.012,(k-.034)/.028)),E[L+1]-=F*B*P*I.length,N&&T==="head"){hm(N,V,B,A[L+2],M,_);for(let Q=0;Q<3;Q++)E[L+Q]+=P*w[L/3]*_[Q]}}}let g=new Map;i.faceReach=T=>{if(!g.has(T)){let{original:R}=y,A=new Float32Array(R.length/3),E=new Uint8Array(A.length),I=R.slice();if(T==="open")for(let N of y.lids||[])for(let L=0;L<I.length;L++)I[L]+=N.rest[L];else b(y,I,uc(null,{[T]:100}),1);let P=0;for(let N=0;N<A.length;N++)P=Math.max(P,A[N]=Math.hypot(I[3*N]-R[3*N],I[3*N+1]-R[3*N+1],I[3*N+2]-R[3*N+2]));if(P)for(let N=0;N<A.length;N++)E[N]=Math.round(255*A[N]/P);g.set(T,E)}return g.get(T)},i.sliders=s.controls;let S="",C;return T=>{let R=JSON.stringify([T,i.portrait]);if(R===S)return;S=R,T=Zo(T);let A=[];for(let[k,W]of s.controls.entries()){let G=T[W];G&&A.push([(k*2+ +(G>0))*v,Math.abs(G)/2e6])}let E=1+(T.height||0)*75e-5,I=(k,W)=>{for(let G=0;G<A.length;G++)k+=r[A[G][0]+W]*A[G][1];return k*E};for(let k of a){let{id:W,start:G,attr:j,geometry:Z,original:te,normal:Q}=k;if(i.unworn?.has(Z))continue;let le=j.array;if(Ko(le,te,r,G,A,E),W.startsWith("tee-")&&ju(le,E,T.support,!1),(W==="tee-fitted"||W==="body")&&d&&a.some(Ce=>Ce.id==="tee-fitted"))for(let Ce=0;Ce<le.length;Ce+=3){let Ee=te[Ce+1]-m;if(Math.abs(te[Ce])>.225||Ee<-.18||Ee>.08)continue;let Ve=W==="body",Be=ae.smoothstep(Ee,-.18,-.11)*(1-ae.smoothstep(Ee,Ve?-.01:-.038,Ve?.077:.024));le[Ce]*=1-(Ve?.18:.102)*Be,le[Ce+2]-=(le[Ce+2]-.021*E)*(Ve?.26:.18)*Be}if(W==="body"&&/^f01alt(-lite)?\.glb$/.test(t))for(let Ce=0;Ce<le.length;Ce+=3){let Ee=te[Ce],Ve=te[Ce+1];if(Math.abs(Ee)>.24||Ve<.6||Ve>.84)continue;let Be=ae.smoothstep(Ve,.615,.744);le[Ce+1]+=.065*Be*E,le[Ce]-=.105*Be*(Ee-Math.sign(Ee)*.105)*E,le[Ce+2]-=.1*Be*(te[Ce+2]-.02)*E}let de=i.portrait,re=de&&p&&/^(head|teeth|tongue|brows-|lashes-)/.test(W),we=re&&de.form?.open||0;re&&b(k,le,de,E),k.lids?.length&&(we||k.open)&&(um(le,k.lids,we),we!==k.open&&Z.dispose(),k.open=we),j.needsUpdate=!0,re||A.length||d&&(W==="tee-fitted"||W==="body")||f&&(Z===f.geometry||Z===c)?sn(Z):(Z.attributes.normal.array.set(Q),Z.attributes.normal.needsUpdate=!0),Xi(Z)}let P=a.find(k=>k.id==="tee-fitted"),N=a.find(k=>k.id==="leggings-sport");if(P&&N&&!i.unworn?.has(P.geometry)){Br(P.geometry,N.geometry,E,.7);let k=a.find(G=>G.id==="body"),W=k.attr.array;for(let G=0;G<W.length;G+=3){let[j,Z,te]=k.original.subarray(G,G+3);if(Math.abs(j)>.2||Z<.9||Z>1.07)continue;let Q=1-ae.smoothstep(Z,.985,1.07);W[G]*=1-.1*Q,W[G+2]-=(W[G+2]-.02*E)*.2*Q}}let L=[a.find(k=>k.id==="head"),a.find(k=>k.id==="body")];L.every(k=>k&&!i.unworn?.has(k.geometry))&&(C??=hc(...L.map(k=>[k.original,k.normal])).filter(k=>k.some(W=>W[0])&&k.some(W=>!W[0])),fs(C,...L.map(k=>k.geometry.attributes.normal.array)));let B=i.model;for(let k=0;k<l.length;k++){let[W,G]=l[k],j=o+3*k;W.position.set(I(G.x,j),I(G.y,j+1),I(G.z,j+2)),W.quaternion.copy(i.joints.get(W.name)[1])}let O=new Ue,F=new Ue;B.updateWorldMatrix(!0,!0),O.copy(B.matrixWorld).invert();let V=B.getObjectByName("mesh_body").skeleton;V.bones.forEach((k,W)=>V.boneInverses[W].copy(F.multiplyMatrices(O,k.matrixWorld)).invert()),i.home.copy(l[0][0].position),i.seatFit=Zu(B),i.refreshReach?.(),i.height=s.height*E,i.eye=B.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new z).y}}function dc(i,e,t,n,s){let r=[[],[],[]],o=Math.round(n*e),a=Math.round(s*t),l=Math.max(2,Math.round(e*.012));for(let c=a-l;c<=a+l;c+=2)for(let h=o-l;h<=o+l;h+=2){let u=4*(c*e+h);if(!(i[u+3]<244||i[u+1]<16||i[u+1]>247))for(let f=0;f<3;f++)r[f].push(i[u+f])}return r[0].length<6?null:r.map(c=>c.sort((h,u)=>h-u)[c.length>>1])}function ab(i,e,t){let n=[],s=[];for(let c of[0,1]){let h=u=>c?.762-u:u;n.push(dc(i,e,t,h(.158),.174),dc(i,e,t,h(.12),.184)),s.push(dc(i,e,t,h(.216),.644),dc(i,e,t,h(.188),.77))}if([...n,...s].some(c=>!c))return null;let o=c=>[0,1,2].map(h=>{let u=c.map(f=>f[h]).sort((f,d)=>f-d);return(u[1]+u[2])/2}),a=o(n),l=o(s);return l[1]>=a[1]-3||a[1]>l[1]*1.45?null:l.map((c,h)=>ae.clamp((a[h]-c)*.94,0,Math.min(c*.32,36)))}var Hs=ae.smoothstep;function lb(i,e){let t=Math.min(i,.762-i);if(e<.49||e>.853||t<.1||i>=.637)return 0;let n=.381-Math.max(0,e-.613)*.6;return Hs(t,.1,.127)*(1-Hs(t,n,n+.024))*Hs(e,.49,.621)*(1-Hs(e,.81,.853))*(1-Hs(i,.626,.637))}function cb(i,e,t){let n=i.canvas.ownerDocument.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d",{willReadFrequently:!0});if(!s)return!1;s.drawImage(i.canvas,0,0,256,256);let r=ab(s.getImageData(0,0,256,256).data,256,256);if(n.width=n.height=1,!r)return!1;let o=Math.floor(.098*e),a=Math.floor(.489*t),l=i.getImageData(o,a,Math.ceil(.567*e),Math.ceil(.365*t)),c=l.data,h=Float32Array.from({length:256},(u,f)=>Hs(f,0,56)*(1-Hs(f,212,255)));for(let u=0;u<l.height;u++)for(let f=0;f<l.width;f++){let d=lb((f+o)/e,(u+a)/t);if(!d)continue;let m=4*(u*l.width+f);for(let v=0;v<3;v++){let x=c[m+v];c[m+v]+=d*r[v]*h[x]}}return i.putImageData(l,o,a),!0}var hb=Uint8ClampedArray.from({length:256},(i,e)=>{let t=Math.max(0,e-119);return e-.74*t*t/(t+85)});function ub(i){for(let e=0;e<i.length;e+=4)if(i[e+3])for(let t=e;t<e+3;t++)i[t]=hb[i[t]]}function fb(i,e,t){let n=[8,64,Math.max(e,t)].map(s=>{let r=Math.ceil(e/s),o=new Float64Array(r*Math.ceil(t/s)*4);for(let a=0,l=0;a<t;a++)for(let c=0;c<e;c++,l+=4){let h=i[l+3];if(!h)continue;let u=4*(Math.floor(a/s)*r+Math.floor(c/s));o[u]+=i[l]*h,o[u+1]+=i[l+1]*h,o[u+2]+=i[l+2]*h,o[u+3]+=h}return{size:s,across:r,sums:o}});for(let s=0,r=0;s<t;s++)for(let o=0;o<e;o++,r+=4)if(!i[r+3])for(let{size:a,across:l,sums:c}of n){let h=4*(Math.floor(s/a)*l+Math.floor(o/a));if(c[h+3]){for(let u=0;u<3;u++)i[r+u]=c[h+u]/c[h+3];break}}}function ds(i){i&&(i.close?i.close():i.getContext&&(i.width=i.height=1))}var Ku=new WeakSet;function mm(i,e){let t=i.map,n=!e,s=t?.image;if(!s||Ku.has(t.source)||t.flipY||s.width<256||s.width>2048||s.width!==s.height||typeof document>"u")return;let{width:r,height:o}=s,a=document.createElement("canvas");a.width=r,a.height=o;try{let l=a.getContext("2d",{willReadFrequently:!0});if(!l)return;if(l.drawImage(s,0,0),n){let v=l.getImageData(0,0,r,o);ub(v.data),fb(v.data,r,o);let x=t.clone();x.isDataTexture=!0,x.source=new hi({data:v.data,width:r,height:o}),x.needsUpdate=!0,i.map=x,Ku.add(x.source),t.dispose(),s.close?.();return}let c=cb(l,r,o),{position:h,uv:u}=e.attributes,f=Math.floor(o/2),d=l.getImageData(0,f,r,o-f),m={position:h.array,uv:u.array.map((v,x)=>x%2?2*v-f/o*2:v),index:e.index.array};if(rm(d.data,r,o-f,m))l.putImageData(d,0,f);else if(!c)return;t.image=a,t.needsUpdate=!0,Ku.add(t.source),s.close?.()}catch(l){if(l.name!=="SecurityError")throw l}finally{t.image!==a&&(a.width=a.height=1)}}function gm(i){let e=i.model.children.find(s=>s.name.startsWith("mesh_hair-")),t=i.model.getObjectByName("mesh_body");e&&mm(e.material);let n=i.model.children.some(s=>/^mesh_(?:shorts-denim|base-shorts)$/.test(s.name));!i.clay&&!i.android&&n&&mm(t.material,t.geometry)}var mc=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),qi=(i,e,t)=>.3*i+.6*e+.1*t,Si=(i,e,t)=>Math.min(t,Math.max(e,i)),Yi=i=>(i=Si(i,0,1),i*i*(3-2*i));function db(i,e,{skin:t,lips:n,blush:s},r,{lips:o=1,stubble:a=!1}={}){let l=t?mc(t):r,c=qi(...r),h=qi(...l);if(t){let m=h/c,v=Si(m,.4,1.2);a&&m>1&&pb(i,e,r,c,Si((m-1)/.3,0,1));let x=1-.4*Si((m-1)/1.5,0,1),p=Math.max(.02,Math.min(1.7,251/Math.max(...l)-1)),y=Float32Array.from({length:256},(_,w)=>{let M=w/c;return M<=1?M**(x+(1-x)*Yi((.75-M)/.4)):1+p*(1-Math.exp((1-M)/p))});for(let _=0;_<i.length;_+=4){let w=qi(i[_],i[_+1],i[_+2]),M=y[Math.round(w)],b=w/c;for(let g=0;g<3;g++)i[_+g]=l[g]*M+v*(i[_+g]-r[g]*b)}}let u=t&&!n?.8*Si((h/c-1.15)/.6,0,1):0;if(!n&&!s&&!u)return;let f=e/2048,d=(m,v,x,p,y)=>{for(let _=Math.ceil(m*f);_<=v*f;_++)for(let w=Math.ceil(x*f);w<=p*f;w++)y(4*((Math.round(1058*f)-_)*e+Math.round(1716*f)+w),Math.abs(_/f),w/f)};if(s){let m=mc(s),v=qi(...m),x=.3+.35*Si(1-h/190,0,1);d(-166,166,28,128,(p,y,_)=>{let w=x*Yi(1-((y-96)/60)**2-((_-72)/46)**2);if(!w)return;let M=.97*qi(i[p],i[p+1],i[p+2])/v;for(let b=0;b<3;b++)i[p+b]+=w*(m[b]*M-i[p+b])})}if(n||u){let m=(w,M)=>{let b=w/48,g=140+1.5*b,S=o*(M<g?18+5*Math.exp(-(((w-12)/10)**2)):35);return Yi((1-(b*b+((M-g)/S)**2))/.4)},v=0,x=0;d(-48,48,100,196,(w,M,b)=>{let g=m(M,b);v+=g*qi(i[w],i[w+1],i[w+2]),x+=g});let p=v/x,y=.5+.5*Si(h/190,0,1),_=n?mc(n).map(w=>w*y):l.map((w,M)=>w*[.86,.68,.67][M]);d(-48,48,100,196,(w,M,b)=>{let g=(u||.78)*m(M,b);if(!g)return;let S=Si(qi(i[w],i[w+1],i[w+2])/p,.35,1.45);for(let C=0;C<3;C++)i[w+C]+=g*(_[C]*S-i[w+C])})}}var pc=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];function pb(i,e,t,n,s){let r=e/2048;for(let o=Math.ceil(-245*r);o<=245*r;o++)for(let a=Math.ceil(-245*r);a<=50*r;a++){let l=Math.abs(o/r),c=a/r,h=Math.hypot(l,c);if(h<122||h>245)continue;let u=Math.atan2(c,l)*180/Math.PI,f=1;for(;f<pc.length-1&&u>pc[f][0];)f++;let[[d,m],[v,x]]=[pc[f-1],pc[f]],p=m+(x-m)*Si((u-d)/(v-d),0,1),y=s*Yi((h-122)/20)*Yi((p+18-h)/18)*Yi((12-u)/14);if(!y)continue;let _=4*((Math.round(1058*r)-o)*e+Math.round(1716*r)+a),w=qi(i[_],i[_+1],i[_+2])/n;if(w>=.98)continue;let M=1-(1-w)*.12;for(let b=0;b<3;b++)i[_+b]+=y*(t[b]*M-i[_+b])}}var mb=[[360.5,152.5],[147.5,363.5]];function gb(i,e,t){let n=e/512,s=mc(t).map(o=>.7*o),r=68*n;for(let[o,a]of mb){let l=[],c=0,h=0;for(let u=Math.floor(a*n-r);u<=a*n+r;u++)for(let f=Math.floor(o*n-r);f<=o*n+r;f++){let d=Math.hypot(f-o*n,u-a*n)/n,m=4*(u*e+f),v=qi(i[m],i[m+1],i[m+2]),x=Math.max(Yi((59.5-d)/4.5),Yi((67.5-d)/4)*Yi((122-v)/25));x&&(l.push([m,x,v]),d>17&&d<55&&(c+=v,h++))}for(let[u,f,d]of l){let m=Si(d*h/c,0,2)**.8;for(let v=0;v<3;v++)i[u+v]+=f*(s[v]*m-i[u+v])}}}function xb(i,e,t){let{width:n,height:s}=i.image,r=e?.image||document.createElement("canvas");e||(r.width=n,r.height=s);let o=r.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.drawImage(i.image,0,0);let a=o.getImageData(0,0,n,s);if(!a?.data)return null;t(a.data,n),o.putImageData(a,0,0);let l=e||i.clone();return e||(l.source=new hi(r)),l.needsUpdate=!0,l}function xm(i,e,t){let n={};function s(r,o,a,l){let c=o.map(f=>i.getObjectByName(f)?.material).filter(f=>f?.map);if(!c.length)return;let h=n[r]??={key:"",map:c[0].map,next:null};if(h.key===a)return;let u=a?xb(h.map,h.next,l):null;if(!(a&&!u)){h.key=a;for(let f of c)f.map=u||h.map;u?h.map.dispose():h.next&&(h.next.dispose(),ds(h.next.image)),h.next=u}}return r=>{let{skin:o,lips:a,blush:l,iris:c}=r,h=t();h&&s("skin",["mesh_head","mesh_body"],o||a||l?[o,a,l].join():"",(u,f)=>db(u,f,r,h,e)),h&&s("iris",["mesh_eyes"],c||"",(u,f)=>gb(u,f,c))}}var vm="actions.moves",Jo=(i,e)=>e.map(([t,n,s])=>{let r=s/30;return{id:t,label:n,once:r,kind:i,seconds:r*Math.ceil(4/r)}}),yb=Jo("dance",[["Salsa","Salsa",171],["Charleston","Charleston",40],["LindyHop","Lindy hop",41],["IndianDance","Indian dance",142],["IndianStage","Indian stage dance",237],["ModernDance","Modern dance",111]]),_b=Jo("fight",[["Guard","Guard",48],["Jab","Jab",27],["Cross","Cross punch",47],["Hook","Hook punch",51],["HookLeft","Left hook",50],["Uppercut","Uppercut",50],["Backfist","Backfist",54],["FrontKick","Front kick",55],["SideKick","Side kick",61],["Roundhouse","Roundhouse kick",57],["SpinKick","Spin kick",57],["AxeKick","Axe kick",65],["DoubleKick","Double kick",79],["Block","Block",60],["DodgeLeft","Dodge left",70],["DodgeRight","Dodge right",62],["Duck","Duck",49],["Taunt","Taunt",100],["SpinCrescent","Spinning crescent kick",56],["Capoeira","Capoeira kick",53],["JumpKick","Jump kick",75],["FlyingKick","Flying kick",81],["JumpSpinKick","Jumping spin kick",78],["Combo","Fight combo",233],["Boxing","Boxing combo",229]]),vb=Jo("flip",[["Backflip","Backflip",72],["CartwheelFlip","Cartwheel and backflip",63],["KickFlip","Kick flip",84],["JumpTwist","Jump twist",96]]),Mb=Jo("sword",[["SwordGuard","Guard and cut",120],["SwordAttack","Attack",237],["SwordLunge","Lunge",88]]),ym=Jo("pair",[["Handshake","Handshake",63],["HighFive","High five",52],["Conversation","Conversation",176],["Argument","Argument",171],["Comfort","Comfort",120],["Protect","Protect",117],["TugOfWar","Pull by the hand",138],["SpinTogether","Spin together",120],["SalsaCouple","Salsa for two",263],["Sparring","Sparring",270],["BoxingMatch","Boxing match",180],["SwordDuel","Sword duel",240]]);var bb=new Map([...yb,..._b,...vb,...Mb,...ym,...ym.map(i=>({...i,id:i.id+"~2"}))].map(i=>[i.id,i])),_m={Dance:"Salsa",ClubHarbourSalsa:"Salsa",ClubNightMarket:"IndianDance",ClubNeonLocks:"ModernDance",ClubSidewalkShuffle:"Charleston",ClubSwingExchange:"LindyHop",ClubDiscoRelay:"LindyHop",ClubPartyRewind:"Charleston",ClubCarnivalLights:"IndianStage",ClubTopRockRally:"Charleston",ClubGingaCircle:"ModernDance",ClubMidnightCrossover:"Salsa",ClubFestivalFinale:"IndianStage"},gc=i=>bb.get(Object.hasOwn(_m,i)?_m[i]:i);var Sb={Joint:null,Root:-.9,Twist:-.5,Tip:.85};function kr(i){let e=[],t=new Ae,n=new Ae,s=new Ae,r=new Ae;for(let[c,[h,u]]of i.joints){let[,f,d]=/^(.+?)(Joint|Root|Twist|Tip)$/.exec(c)||[];if(!f)continue;let m=f.endsWith("ForeArm")&&d!=="Joint",v=i.joints.get(m?f.replace("ForeArm","Hand"):f);if(!v)continue;let x=d==="Joint"?/Hand$/.test(f)?.9:/^(Left|Right)(Arm|UpLeg)$/.test(f)?.05:.5:m&&d==="Twist"?.5:Sb[d];e.push({bone:h,rest:u,source:v,inverse:v[1].clone().invert(),amount:x,joint:d==="Joint"})}let o=c=>(t.set(0,c.y,0,c.w),t.lengthSq()<1e-10?t.identity():t.normalize()),a=(c,h)=>{c.w<0&&c.set(-c.x,-c.y,-c.z,-c.w);let u=h<0;return s.copy(r).slerp(c,Math.abs(h)),u?s.invert():s},l=new Ae;return()=>{for(let{bone:c,rest:h,source:u,inverse:f,amount:d,joint:m}of e)n.copy(f).multiply(u[0].quaternion),o(n),m?(l.copy(n).multiply(s.copy(t).invert()),l.copy(a(l,.5)),c.quaternion.copy(h).multiply(l).multiply(a(t,d))):c.quaternion.copy(h).multiply(a(t,d))}}var wb={Arm:"ForeArm",ForeArm:"Hand",Hand:"HandMiddle1",UpLeg:"Leg",Leg:"Foot",Foot:"ToeBase"},Ju=["Left","Right"],Tb=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"];function xc(i){let e=i.indexOf(10),t=JSON.parse(new TextDecoder().decode(i.subarray(0,e)));if(t.format!=="hs-actions/3")throw Error("Unknown motion file");let n=i.subarray(e+1),s=n.length/2,r=new Int16Array(s),o=0,a=0;for(let l of Object.values(t.clips)){let c=l.frames+1;l.start=a,l.seconds=l.frames/t.fps;for(let h=0;h<t.joints.length;h++,a+=4*c)for(let u=0;u<4;u++)for(let f=0,d=0;f<c;f++,o++)d+=(n[o]|n[o+s]<<8)<<16>>16,r[a+4*f+u]=d}if(o!==s)throw Error("Incomplete motion file");for(let l of Object.values(t.clips))for(let c in l.fingers)l.fingers[c]=new Ae(...l.fingers[c]).normalize();return{...t,turns:r}}var WA=new z;function yc(i,e){let{joints:t}=i,n=[],s=new Map,r=new Map,o=new Ae,a=new Ae,l=new Ae,c=new z,h=kr(i),u=t.get("Hips")[0];u.traverse(I=>{let P=t.get(I.name);P?.[0]===I&&(s.set(I,(s.get(I.parent)||o).clone().multiply(P[1])),/Eye$|(Joint|Root|Twist|Tip)$/.test(I.name)||n.push({bone:I,rest:P[1],row:e.joints.indexOf(I.name),hand:/^(Left|Right)Hand(?=.)/.exec(I.name)?.[0],now:new Ae}))});let f=I=>{let P=JSON.stringify(I.next);if(!r.has(P)){let N=new Map;r.set(P,n.map(({bone:L,rest:B})=>{let O=(N.get(L.parent)||o).clone().multiply(B),F=I.next[L.name],V=F&&t.get(L.name.replace(/(Fore)?Arm$|Hand$|(Up)?Leg$|Foot$/,k=>wb[k]))?.[0];return V&&O.premultiply(a.setFromUnitVectors(c.copy(V.position).applyQuaternion(O).normalize(),new z(...F))),N.set(L,O),O}))}return r.get(P)},d={LeftHand:new Ae,RightHand:new Ae},m=new Map(n.map(I=>[I.bone,I.now])),v=(I,P)=>{let N=0;for(let L=t.get(I)[0];L!==u;L=L.parent)N+=c.copy(L.position).applyQuaternion(P.get(L.parent)).y;return N},x=(I,P)=>{P.copy(u.position);for(let N=t.get(I)[0];N!==u;N=N.parent)P.add(c.copy(N.position).applyQuaternion(m.get(N.parent)));return P},p=(I,P,N,L)=>{let B=V=>L?ae.clamp(V,0,I):(V%I+I)%I,O=N*N,F=O*N;return[[B(P-1),(-N+2*O-F)/2],[B(P),(2-5*O+3*F)/2],[B(P+1),(N+4*O-3*F)/2],[B(P+2),(F-O)/2]]},y=(I,P,N,L)=>P.reduce((B,[O,F])=>B+I[N*O+L]*F,0),_=(I,P)=>{let{home:N}=i,L=f(I);for(let[O,F]of n.entries()){if(F.hand&&I.fingers[F.bone.name]){F.now.copy(d[F.hand]).multiply(I.fingers[F.bone.name]).multiply(L[O]);continue}if(F.row<0){F.now.copy(m.get(F.bone.parent)||o).multiply(F.rest);continue}let V=I.start+F.row*(I.frames+1)*4;l.fromArray(e.turns,V+P[1][0]*4),F.now.set(0,0,0,0);for(let[k,W]of P){a.fromArray(e.turns,V+k*4);let G=a.dot(l)<0?-W:W;F.now.x+=a.x*G,F.now.y+=a.y*G,F.now.z+=a.z*G,F.now.w+=a.w*G}F.now.normalize(),d[F.bone.name]?.copy(F.now),F.now.multiply(L[O])}u.position.set(N.x+y(I.move,P,3,0)*N.y,0,N.z+y(I.move,P,3,2)*N.y);let B=1/0;for(let O of Tb)B=Math.min(B,v(O,m)-v(O,s));u.position.y=N.y*(1+Math.max(0,y(I.lift,P,1,0)))-B},w=new Map,M=I=>{if(w.has(I))return w.get(I);let{home:P}=i,N=P.y,L=I.frames,B=[[],[]];for(let F=0;F<L;F++){_(I,p(L,F,0,I.open));for(let[V,k]of Ju.entries())B[V].push(x(k+"ToeBase",new z))}let O=B.map((F,V)=>{let k=P.y+v(Ju[V]+"ToeBase",s),W=(de,re)=>Math.hypot(de.x-re.x,de.z-re.z),G=de=>F[I.open?ae.clamp(de,0,L-1):(de%L+L)%L],j=F.map((de,re)=>de.y-k<.045*N&&W(G(re+1),G(re-1))*15<.85*N),Z=[],te=j.indexOf(!1),Q=I.open||te<0?0:te;for(let de=Q;de<Q+L;){if(!j[de%L]){de++;continue}let re=de,we=G(de).clone();for(;re+1<Q+L&&j[(re+1)%L]&&W(G(re+1),we)<.09*N;)re++,we.lerp(G(re),1/(re-de+1));re-de>=2&&Z.push({i:de,to:re,mid:we}),de=re+1}let le=new Float32Array(2*L);for(let[de,{i:re,to:we,mid:Ce}]of Z.entries()){for(let Xe=re;Xe<=we;Xe++)le[2*(Xe%L)]=Ce.x-G(Xe).x,le[2*(Xe%L)+1]=Ce.z-G(Xe).z;if(I.open&&de+1===Z.length){for(let Xe=we+1;Xe<L;Xe++)le[2*Xe]=le[2*we],le[2*Xe+1]=le[2*we+1];break}let Ee=Z[(de+1)%Z.length],Ve=Ee.i+(de+1===Z.length?L:0),Be=G(we),vt=G(Ee.i);for(let Xe=we+1;Xe<Ve;Xe++){let Dt=ae.smoothstep(Xe,we,Ve);le[2*(Xe%L)]=(Ce.x-Be.x)*(1-Dt)+(Ee.mid.x-vt.x)*Dt,le[2*(Xe%L)+1]=(Ce.z-Be.z)*(1-Dt)+(Ee.mid.z-vt.z)*Dt}}if(I.open&&Z.length)for(let de=0;de<Z[0].i;de++)le[2*de]=le[2*Z[0].i],le[2*de+1]=le[2*Z[0].i+1];return le});return w.set(I,O),O},b=new z,g=new z,S=new z,C=new z,T=new z,R=new z,A=(I,P,N)=>{x(I+"UpLeg",b),x(I+"Leg",g),x(I+"Foot",S);let L=g.clone().sub(b),B=S.clone().sub(g),O=L.length(),F=B.length();T.copy(S).sub(b);let V=T.length();T.x+=P,T.z+=N;let k=Math.min(T.length(),Math.max(V,(O+F)*.998));T.normalize();let W=m.get(t.get(I+"UpLeg")[0]),G=m.get(t.get(I+"Leg")[0]);if(R.copy(L).addScaledVector(T,-L.dot(T)),R.length()<1e-5)return;R.normalize();let j=(O*O-F*F+k*k)/(2*k),Z=Math.sqrt(Math.max(0,O*O-j*j));C.copy(T).multiplyScalar(j).addScaledVector(R,Z),W.premultiply(a.setFromUnitVectors(L.normalize(),c.copy(C).normalize())),C.negate().addScaledVector(T,k),G.premultiply(a.setFromUnitVectors(B.normalize(),C.normalize()))},E=(I,P)=>{let N=e.clips[I],L=M(N),B=ae.euclideanModulo(P/N.seconds,1)*N.frames,O=Math.min(N.frames-1,Math.floor(B)),F=p(N.frames,O,B-O,N.open);_(N,F);let V=N.open?F.map(([k,W])=>[Math.min(k,N.frames-1),W]):F;for(let[k,W]of Ju.entries())A(W,y(L[k],V,2,0),y(L[k],V,2,1));for(let k of n)k.bone.quaternion.copy(m.get(k.bone.parent)||o).invert().multiply(k.now);h()};return E.touch=(I,P)=>{let N=e.clips[I],L=ae.euclideanModulo(P/N.seconds,1)*N.frames,B=Math.min(N.frames-1,Math.floor(L)),O=L-B;return(N.touch||[]).map(({a:F,b:V,v:k})=>{let W=G=>k[4*B+G]*(1-O)+k[4*B+4+G]*O;return{a:F,b:V,way:new z(W(0),W(1),W(2)),weight:W(3)}}).filter(F=>F.weight>.001)},E.fist=I=>{let P=e.clips.Guard,N=f(P),L=new Map,B=new Map;for(let[O,F]of n.entries()){if(F.bone.name===I+"Hand"&&B.set(F.bone,N[O]),F.hand!==I+"Hand")continue;if(!P.fingers[F.bone.name]){B.set(F.bone,B.get(F.bone.parent).clone().multiply(F.rest));continue}let V=P.fingers[F.bone.name].clone().multiply(N[O]);B.set(F.bone,V),L.set(F.bone,B.get(F.bone.parent).clone().invert().multiply(V))}return L},E.refresh=()=>{r.clear(),w.clear()},E}var Gs=14,rn=24,Ab=.004,Eb=[["Hand",.024],["HandThumb2",.013],["HandThumb3",.012],["HandIndex1",.016],["HandIndex2",.011],["HandIndex3",.011],["HandMiddle1",.016],["HandMiddle2",.011],["HandMiddle3",.011],["HandRing1",.015],["HandRing2",.011],["HandRing3",.011],["HandPinky1",.014],["HandPinky2",.01],["HandPinky3",.01]],Rb=.02,Cb=.022;function $o(i){let{model:e,joints:t}=i,n=p=>t.get(p)?.[0],s=new z,r=new z,o=new z,a=new z,l=new z,c=new Ae,h=new Ae,u=new Ue,f=[{bone:n("Hips"),own:/^(Hips|Spine)$/},{bone:n("LeftUpLeg"),end:n("LeftLeg"),own:/^LeftUpLeg(Joint|Root|Twist)?$/},{bone:n("RightUpLeg"),end:n("RightLeg"),own:/^RightUpLeg(Joint|Root|Twist)?$/}],d=["Left","Right"].map(p=>({arm:n(p+"Arm"),points:Eb.flatMap(([y,_])=>{let w=n(p+y);return w?[[w,_,/3$/.test(y)]]:[]})}));if(f.some(p=>!p.bone)||d.some(p=>!p.arm||p.points.length<4))return null;for(let p of f)Object.assign(p,{axis:new z,e:new z,f:new z,inverse:new Ue,reach:new Float32Array(Gs*rn)});function m(){let p=e.getObjectByName("mesh_body")??e.children.find(y=>y.isSkinnedMesh);for(let y of f){let _=y.end?y.end.position.length():.36;y.end?y.axis.copy(y.end.position).normalize():y.axis.set(0,1,0).transformDirection(u.multiplyMatrices(p.skeleton.boneInverses[p.skeleton.bones.indexOf(y.bone)],p.bindMatrix)),y.low=y.end?-.06:-.15,y.high=y.low+_+(y.end?.06:0),y.e.set(Math.abs(y.axis.x)<.7?1:0,0,Math.abs(y.axis.x)<.7?0:1).addScaledVector(y.axis,-y.axis.getComponent(Math.abs(y.axis.x)<.7?0:2)).normalize(),y.f.crossVectors(y.axis,y.e),y.reach.fill(0)}for(let y of e.children){if(!y.isSkinnedMesh||!y.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(y.name))continue;let{position:_,skinIndex:w,skinWeight:M}=y.geometry.attributes,{bones:b,boneInverses:g}=y.skeleton;if(!w||!M)continue;let S=b.map(R=>f.findIndex(A=>A.own.test(R.name))),C=f.map(R=>u.clone().multiplyMatrices(g[b.indexOf(R.bone)],y.bindMatrix)),T=[0,0,0];for(let R=0;R<_.count;R++){T.fill(0);for(let O=0;O<4;O++){let F=S[w.getComponent(R,O)];F>=0&&(T[F]+=M.getComponent(R,O))}let A=T.indexOf(Math.max(...T));if(T[A]<.45)continue;let E=f[A];s.fromBufferAttribute(_,R).applyMatrix4(C[A]);let I=(s.dot(E.axis)-E.low)/(E.high-E.low)*Gs-.5,P=s.dot(E.e),N=s.dot(E.f),L=Math.hypot(P,N),B=(Math.atan2(N,P)/Math.PI+1)*rn/2;for(let O of[Math.floor(I),Math.ceil(I)])if(O>=0&&O<Gs)for(let F of[Math.floor(B),Math.ceil(B)]){let V=O*rn+F%rn;E.reach[V]=Math.max(E.reach[V],L)}}}for(let{reach:y}of f)for(let _=0;_<2;_++){let w=y.slice(),M=(b,g)=>w[ae.clamp(b,0,Gs-1)*rn+(g+rn)%rn];for(let b=0;b<Gs;b++)for(let g=0;g<rn;g++){let S=(M(b-1,g)+M(b+1,g)+M(b,g-1)+M(b,g+1))/4;y[b*rn+g]=(M(b,g)+S)/2}}}function v(p,y,_,w,M){s.copy(y).applyMatrix4(p.inverse);let b=s.dot(p.axis),g=Math.min(b-p.low,p.high-b);if(g<=0)return 0;let S=s.dot(p.e),C=s.dot(p.f),T=Math.hypot(S,C),R=ae.clamp((b-p.low)/(p.high-p.low)*Gs-.5,0,Gs-1.001),A=(Math.atan2(C,S)/Math.PI+1)*rn/2,E=Math.floor(R),I=R-E,P=Math.floor(A)%rn,N=A-Math.floor(A),L=(P+1)%rn,B=(1-I)*((1-N)*p.reach[E*rn+P]+N*p.reach[E*rn+L])+I*((1-N)*p.reach[(E+1)*rn+P]+N*p.reach[(E+1)*rn+L]);if(!B)return 0;let O=B+_+Ab-T+w;return O<=0?0:(w&&(O=O<2*w?O*O/(4*w):O-w),O*=ae.smoothstep(g,0,.03),M.copy(p.e).multiplyScalar(S).addScaledVector(p.f,C).normalize().transformDirection(p.bone.matrixWorld),O)}let x=!0;return{refresh(){x=!0},apply(){x&&(m(),x=!1),e.updateWorldMatrix(!0,!0);let p=e.getWorldScale(r).x;for(let y of f)y.inverse.copy(y.bone.matrixWorld).invert();for(let{arm:y,points:_}of d)for(let w=0;w<4;w++){let M=0;o.set(0,0,0);for(let[b,g,S]of _){a.setFromMatrixPosition(b.matrixWorld),S&&a.add(l.copy(a).sub(r.setFromMatrixPosition(b.parent.matrixWorld)).setLength(Rb*p));for(let C of f){let T=v(C,a,g,w?0:Cb,l);T&&(M=Math.max(M,T),o.addScaledVector(l,T*T))}}if(M<5e-4||!o.lengthSq())break;o.setLength(Math.min(M,.09)*p),r.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(_[0][0].matrixWorld).sub(r),l.copy(a).add(o).normalize(),a.normalize(),y.parent.getWorldQuaternion(h),c.setFromUnitVectors(a,l),y.quaternion.premultiply(h.clone().invert().multiply(c).multiply(h)),y.updateWorldMatrix(!1,!0)}}}}var Mm,Ib=()=>Mm??=Bn(vm).then(xc).catch(i=>{throw Mm=null,i});async function bm(i,e){let[t,n,s]=await Promise.all([Bn(wn(e).body),Bn(wn(e).moves),Ib()]);i.home=i.joints.get("Hips")[0].position.clone(),i.fit=pm(i,t,e);let r=new wt,o=[];for(let[g,S]of i.joints.values()){let C=new St;C.name=g.name,C.position.copy(g.position),C.quaternion.copy(S),r.add(C),o.push([g,C])}let a=new Po(r),l={},c=i.joints.get("Hips")[0],h=i.home.clone(),u=new Map;for(let[g,[S,C]]of i.joints)u.set(g,C);for(let[g,S]of Object.entries(JSON.parse(new TextDecoder().decode(n)))){let C=[];for(let[T,R,A,E]of S){if(!u.has(T)||T.endsWith("Eye"))continue;let I=R==="rotation",P=I?$n:di;C.push(new P(T+(I?".quaternion":".position"),A,E))}l[g]=a.clipAction(new pi(g,-1,C))}let f=yc(i,s),d=kr(i),m=$o(i);i.touch=(g,S)=>f.touch(gc(g).id,S),i.fist=g=>f.fist(g),i.settle=d,i.refreshReach=()=>{m?.refresh(),f.refresh()};let v=new Ae,x=new Ae,p=new Ae,y=new z,_=new z;function w(g,S,C,T,R){let A=i.joints.get(g)[0],E=i.joints.get(S)[0];A.parent.getWorldQuaternion(v).invert(),_.set(C,T,R).normalize().applyQuaternion(x).applyQuaternion(v),y.copy(E.position).normalize().applyQuaternion(A.quaternion),A.quaternion.premultiply(p.setFromUnitVectors(y,_))}let M=null;function b(){a.stopAllAction();for(let[g,S]of i.joints.values())g.quaternion.copy(S);c.position.copy(i.home),M=null}i.stopMotion=b,i.playMotion=(g,S,C,T)=>{let R=gc(g);if(R){a.stopAllAction(),M=null,f(R.id,S),m?.apply();return}let A=["Wave","Sing"].includes(g),E=l[A?g==="Sing"?"Talk":"Idle":g];if(!E)return;if(M!==E&&(E.reset().play(),M&&C?E.crossFadeFrom(M,.19,!1):M&&M.stop(),M=E),C)T!=null&&(E.time=T*E.getClip().duration-C),a.update(C);else{let N=E.getClip().duration,L=N>4?S:S/4*Math.max(1,Math.round(4/N))*N,B=L%N;E.time=L&&!B?N:B,a.update(0)}for(let[N,L]of o)N.name.endsWith("Eye")||N.quaternion.copy(L.quaternion);c.position.copy(r.getObjectByName("Hips").position).sub(h).multiplyScalar(i.home.y/h.y).add(i.home);let I=S*Math.PI*2,P=(N,L,B,O)=>i.joints.get(N)[0].rotateX(L).rotateY(B).rotateZ(O);g==="Wave"&&i.model.getWorldQuaternion(x),g==="Wave"&&(w("RightArm","RightForeArm",-.82,-.08,.5),w("RightForeArm","RightHand",.32*Math.sin(2*I),1,.25),d()),g==="Sing"&&P("Head",.05*Math.sin(I),.09*Math.cos(I*.5),0),g==="Custom"?d():m?.apply()},i.seatedPose=()=>{let g=Array.from(i.joints.values(),([S])=>[S,S.quaternion.clone()]);for(let[S,C]of i.joints.values())S.quaternion.copy(C);for(let S of l.SitIdle.getClip().tracks){let[C,T]=S.name.split(".");T==="quaternion"&&i.joints.get(C)[0].quaternion.fromArray(S.createInterpolant().evaluate(0)).normalize()}return()=>{for(let[S,C]of g)S.quaternion.copy(C);i.model.updateMatrixWorld(!0)}},i.hasMotion=g=>!!gc(g)||!!l[g]||["Wave","Sing"].includes(g),i.setCustom=g=>{b();let S=g.tracks.filter(C=>C.name.endsWith(".quaternion")&&u.has(C.name.split(".")[0]));if(S.length<6)throw Error("A compatible rig is required");l.Custom&&a.uncacheAction(l.Custom.getClip()),l.Custom=a.clipAction(new pi("Custom",-1,S))}}function Sm(i){i.updateMatrixWorld(!0);let e=i.getWorldQuaternion(new Ae);for(let[t,n]of[["Left",1],["Right",-1]])for(let[s,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=i.getObjectByName(t+s),a=i.getObjectByName(t+r).getWorldPosition(new z).sub(o.getWorldPosition(new z)).normalize(),l=o.parent.getWorldQuaternion(new Ae),c=new Ae().setFromUnitVectors(a,new z(n,0,0).applyQuaternion(e));o.quaternion.premultiply(l.clone().invert().multiply(c).multiply(l)),i.updateMatrixWorld(!0)}}function Pb(i,e,t,n){let s=e.position,r=new Map,o=[],a=new Map,l=[];for(let d=0;d<s.length;d+=3){let m=[s[d],s[d+1],s[d+2]].map(v=>Math.round(v*1e4)).join();r.has(m)||r.set(m,d),o.push(r.get(m))}for(let d=0;d<e.index.length;d+=3)for(let m=0;m<3;m++){let v=o[e.index[d+m]],x=o[e.index[d+(m+1)%3]],p=v<x?v+","+x:x+","+v;a.set(p,a.has(p)?null:[v,x])}let c=(d,m)=>m>t-.16&&Math.abs(d)<n;for(let d of a.values()){if(!d||d.some(x=>!c(s[x]/.9,s[x+1])))continue;let[m,v]=d;l.push([s[m],s[m+2],s[v],s[v+2]])}function h(d){let m=i.position[3*d],v=i.position[3*d+1],x=i.position[3*d+2];if(!c(m,v))return null;let p=!1,y=1/0;for(let[_,w,M,b]of l){w>x!=b>x&&m<(M-_)*(x-w)/(b-w)+_&&(p=!p);let g=M-_,S=b-w,C=Math.min(1,Math.max(0,((m-_)*g+(x-w)*S)/(g*g+S*S||1)));y=Math.min(y,Math.hypot(m-_-C*g,x-w-C*S))}return p?0:y}if(l.length<8)return i.index;let u=Array.from({length:i.position.length/3},(d,m)=>h(m)),f=[];for(let d=0;d<i.index.length;d+=3){let m=[i.index[d],i.index[d+1],i.index[d+2]],v=m.map(x=>u[x]);(v.includes(null)||Math.max(...v)<=.035)&&f.push(...m)}return f}function wm(i){let e=i.getObjectByName("mesh_body"),t=i.children.find(o=>/^mesh_tee-/.test(o.name));if(!e?.geometry.index||!t?.geometry.index)return;let n=o=>{let{bones:a,boneInverses:l}=e.skeleton;return l[a.findIndex(c=>c.name===o)].clone().invert().elements},s=({geometry:o})=>({position:o.attributes.position.array,index:o.index.array}),r=Pb(s(e),s(t),n("Neck")[13],Math.abs(n("LeftArm")[12]));r.length<e.geometry.index.count&&e.geometry.setIndex(r)}function $u(i,e){let t=Math.atan2(i.x,i.z),n=Math.atan2(i.y,Math.hypot(i.x,i.z)),s=Math.PI/180,r=1-ae.smoothstep(Math.max(Math.abs(t),Math.abs(n)),24*s,35*s);return e.set(-ae.clamp(n,-15*s,15*s)*r,ae.clamp(t,-25*s,25*s)*r,0,"YXZ")}function Tm(i){return/^mesh_tee-(fitted|cropped|plain)$/.test(i)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(i)?"body":"other"}var kn=i=>Math.exp(-i*i);function Lb(i,e){let t=new Re(e);for(let n of"rgb")i[n]=ae.clamp(i[n]/t[n],.12,2.4);return i}async function _c(i){let e=new Ur,t=wn(i),s=(typeof i=="string"?await e.loadAsync(i):await e.parseAsync(i,"")).scene,r=new wt,o=new wt;t&&wm(s),r.add(o),o.add(s);let a=(s.getObjectByName("Body")||s.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let l=new Lo(s);l.material.depthTest=!1,l.renderOrder=10,l.matrix=new Ue,l.matrixAutoUpdate=!0;let c=[],h=[],u=[],f=new Set,d=s.getObjectByName("mesh_eyes"),m=d?d.geometry.boundingBox.getCenter(new z).y:1.565,v=new bt({color:12695978,side:ut}),x=new pn({color:2245447,wireframe:!0}),p=new Map(a.map(V=>[V.name,[V,V.quaternion.clone()]])),y=new Ae,_=new bn;function w(V,k,W,G){let[j,Z]=p.get(V);j.quaternion.copy(Z).premultiply(y.setFromEuler(_.set(k,W,G)))}s.traverse(V=>{if(!V.isMesh)return;V.frustumCulled=!1;let k=Tm(V.name);for(let j of Object.values(V.material))j?.isTexture&&f.add(j);t&&ti(V.material),t&&V.name==="mesh_cornea"&&V.material.color.set(0),t&&V.name.startsWith("mesh_hair-")&&(Fr(V.material),t.hairTint&&V.material.color.set(t.hairTint)),t?.jersey&&k==="shirt"?Ub(V,t.jersey,t.family==="male"):V.name==="mesh_shorts-denim"&&t?.jersey?(V.material.map=null,V.material.color.set(14476011)):k==="shirt"&&typeof i=="string"&&(V.material.map=null,V.material.color.set(t.color)),u.push([V,V.material]);let W=V.geometry.attributes.position;if(V.name.startsWith("mesh_")){V.morphTargetDictionary&&h.push(V),k!=="other"&&c.push([W,W.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(V.name)){c.push([W,W.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(V.name))return;let G=Array.from({length:4},()=>new Float32Array(W.array.length));for(let j=0;j<W.count;j++){let Z=W.getX(j),te=W.getY(j),Q=W.getZ(j),le=Math.abs(Z),de=j*3;if(Q<.086)continue;let re=kn((le-.03)/.019);if(V.name==="Lashes"||V.name==="Face"){let Ce=te-1.565,Ee=V.name==="Lashes"?1:re**.5*kn(Ce/.012);G[0][de+1]=-Ce*Ee,G[0][de+2]=.003*Ee}(V.name==="Brows"||V.name==="Face")&&(G[1][de+1]=.004*(V.name==="Brows"?1:re*kn((te-1.583)/.011)));let we=kn((te-1.499)/.016)*kn((le-.019)/.016);V.name==="Face"&&(G[2][de+1]=.0048*we,G[2][de]=Math.sign(Z)*.003*we),["Brows","Lashes"].includes(V.name)||(G[3][de+1]=-.008*ae.smoothstep(1.502-te,0,.01)*kn((te-1.482)/.031)*kn(Z/.043))}V.geometry.morphAttributes.position=G.map(j=>new ke(j,3)),V.geometry.morphTargetsRelative=!0,V.updateMorphTargets(),h.push(V)});let M=[];for(let V of h)if(V.name.startsWith("mesh_")){let k=V.morphTargetDictionary;for(let[W,G,j]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])k[W]!=null&&M.push([V.morphTargetInfluences,k[W],G,j])}let b=h.filter(V=>!V.name.startsWith("mesh_")),g="0,0,0,0,0",S="Studio",C=[],T=new Set(["skin","iris"]),R;for(let[V,k]of u){let W=V.name.startsWith("mesh_hair-")?"hair":Tm(V.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(V.name)?"bottom":null,G=/^mesh_(head|body)$/.test(V.name)?"skin":V.name==="mesh_eyes"?"iris":V.name.startsWith("mesh_brows-")?"brow":null;G&&C.push([G,k.color,k.color.clone()]),W&&C.push([W,k.color,k.color.clone()])}let A=u.slice(),E=[],I=p.get("Head")[0],P=I.getWorldQuaternion(new Ae).invert(),N=new z,L=new z,B=new Ae,O=new Ae,F={root:r,model:s,joints:p,skinBase:t?.skin==null?null:[16,8,0].map(V=>t.skin>>V&255),tint:V=>C.find(([,k])=>k===V.color)?.[2].clone(),recolor(V){for(let[,k,W]of C)k===V.color&&W.copy(k)},replaceSurface(V,k){A[A.findIndex(([W])=>W===V)]=[k,k.material]},addSurface(V){A.push([V,V.material]),E.push([V,V.material])},refreshSeat(){F.seatFit=Zu(s),F.refreshReach?.()},contact(V){I.getWorldQuaternion(O).multiply(P).invert();for(let k of["LeftEye","RightEye"]){let[W,G]=p.get(k);V.isPerspectiveCamera?V.getWorldPosition(L).sub(W.getWorldPosition(N)):V.getWorldDirection(L).negate(),B.setFromEuler($u(L.applyQuaternion(O),_));let j=W.parent.getWorldQuaternion(y).premultiply(O).normalize();W.quaternion.copy(j).invert().multiply(B).multiply(j).multiply(G)}},applyStyle(V={}){F.portrait=uc(V.portrait,V.face),R??=xm(s,t,()=>F.skinBase),F.finished&&R(V);for(let[k,W,G]of C)if(W.copy(G),V[k]){if(T.has(k))continue;W.set(V[k])}else if(V.portrait?.[k]){let j=new Re(V.portrait[k]);k==="iris"&&j.multiplyScalar(1/Math.max(.04,j.r,j.g,j.b)),k==="skin"&&t?.skin!=null&&Lb(j,t.skin),W.lerp(j,k==="iris"?.16:k==="skin"?.35:.55)}},dispose(){l.dispose();let V=new Set,k=new Set,W=new Set([v,x]);for(let[G,j]of[...u,...E]){V.add(G.geometry),W.add(j),G.skeleton&&k.add(G.skeleton);for(let Z of Object.values(j))Z?.isTexture&&f.add(Z)}for(let G of[V,W,f,k])for(let j of G)j.dispose();for(let G of f)ds(G.image)},pose(V,k,W){let[G,j,Z,te,Q,le,de]=V;F.fit&&F.fit(W.profile||{}),F.playing&&!F.hasMotion(W.move)&&(F.stopMotion(),F.playing=!1);let re=W.zoom;if(o.scale.setScalar(re?7:2.4),s.position.y=re?-((F.eye??m)-.035):-.86,o.position.y=.25,W.rig&&!l.parent&&s.add(l),!W.rig&&l.parent&&l.removeFromParent(),S!==W.mode){S=W.mode;for(let[Ve,Be]of A)Ve.material=W.mode==="Clay"?v:W.mode==="Wire"?x:Be}let we=W.shape.join();if(!F.fit&&we!==g){g=we;let[Ve,Be,vt,Xe,Dt]=W.shape;for(let[Lt,jt]of c){for(let Zt=0;Zt<Lt.count;Zt++){let Kt=Zt*3,Y=jt[Kt],Bt=jt[Kt+1],pt=jt[Kt+2],mt=1-ae.smoothstep(Math.abs(Y),.17,.31),pe=(Be*kn((Bt-1.24)/.089)+vt*kn((Bt-1.035)/.085)+Xe*kn((Bt-.88)/.085))*mt,It=Dt*kn((Bt-.51)/.25)*mt;Lt.setXYZ(Zt,Y*(1+pe+Ve*kn((Bt-1.35)/.09)*ae.smoothstep(Math.abs(Y),.06,.15))+It*(Y-Math.sign(Y)*.094),Bt,pt+(pt-.023)*(pe+It))}Lt.needsUpdate=!0}}for(let[Ve,Be,vt,Xe]of M)Ve[Be]=Xe*(vt===7?W.pucker??0:vt===8?W.round??0:vt===9?W.spread??0:vt===10?W.squint??0:V[vt]);for(let Ve of b){let Be=Ve.morphTargetInfluences;Be[0]=j,Be[1]=te,Be[2]=G,Be[3]=Z}let Ce=Math.sin(2*Math.PI*k),Ee=W.move==="Walk"?Ce*.28:0;w("Head",0,(Q-.5)*.72,(le-.5)*.42),w("Spine1",0,W.move==="Sway"?.12*Ce:0,0);for(let[Ve,Be]of[["Left",1],["Right",-1]])w(Ve+"Eye",0,W.gaze,0),w(Ve+"UpLeg",Be*Ee,0,0),w(Ve+"Leg",Math.max(0,-Be*Ee)*.92,0,0),w(Ve+"Arm",-Be*Ee,0,Be*(W.move==="Reach"?de*.85:0)),w(Ve+"ForeArm",0,0,Be*(W.move==="Reach"?de*.57:0)),F.level&&w(Ve+"Hand",0,0,0);if(F.level=W.move==="TPose",F.level&&Sm(s),F.hasMotion?.(W.move)&&(F.playing=!0,F.playMotion(W.move,k,W.dt,W.phase),p.get("Head")[0].rotateY((Q-.5)*.72).rotateZ((le-.5)*.42),W.move==="Sing"&&W.pucker==null))for(let[Be,vt,Xe,Dt]of M)Xe===2&&(Be[vt]=Dt*(.18+.22*Math.sin(15*k)**2));F.seatFit?.(W.move==="SitIdle")}};return typeof i=="string"&&await bm(F,i),F}var Nb=1-27/512;function Db(i){let e=i.geometry.attributes.position,{skinIndex:t,skinWeight:n}=i.geometry.attributes,{bones:s,boneInverses:r}=i.skeleton,o=[],a=new z;for(let l of["Left","Right"]){let c=m=>new z().setFromMatrixPosition(r[s.findIndex(v=>v.name===l+m)].clone().invert()),h=c("Arm"),u=c("ForeArm").sub(h).normalize(),f=[];for(let m=0;m<e.count;m++){let v=0;for(let x=0;x<4;x++)s[t.getComponent(m,x)].name.startsWith(l+"Arm")&&(v+=n.getComponent(m,x));v>.5&&f.push([m,a.fromBufferAttribute(e,m).sub(h).dot(u)])}let d=f.reduce((m,[,v])=>Math.max(m,v),0);for(let[m,v]of f)v>d-.1&&Math.abs(e.getX(m))>.177&&(o[m]=ae.clamp(Nb+(v-d+.042)*4,.8,.995))}return o}function Ub(i,e,t){let n=e%2===0,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=n?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let h of[0,256])r.save(),r.translate(h+128,0),r.font="italic bold 48px Georgia",r.fillText(h?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=n?"#157566":"#c84a31",r.font="bold "+(h?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),h?0:37,h?299:242),r.restore();let o=i.geometry.attributes.position,a=i.geometry.attributes.uv,l=i.geometry.boundingBox,c=t?null:Db(i);for(let h=0;h<o.count;h++){let u=o.getZ(h)>.01,f=o.getX(h),d=(o.getY(h)-l.min.y)/(l.max.y-l.min.y);if(!t&&d<.18&&(o.setY(h,o.getY(h)-.032*(1-d/.18)),o.setX(h,f*1.032),o.setZ(h,o.getZ(h)*1.045)),t){let m=ae.clamp(f,-.23,.23);a.setXY(h,u?.25+m:.75-m,Math.abs(f)>.155?.94:d);continue}a.setXY(h,(u?.25:.75)+ae.clamp(u?f:-f,-.235,.235),c[h]??d)}i.material.map=new Dn(s),i.material.map.colorSpace=yt,i.material.color.set(16777215)}var Qu=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/,Am=(i,e)=>Xu[wn(i)?.id]?.includes(e?.bodyMode)?e.bodyMode:"human";async function vc(i,e,t,n,s){let r=wn(i),{outfit:o,shirt:a,bottom:l,bodyMode:c,...h}=e,[u,f]=await Promise.allSettled([Bn(r[n]),t(i,h)]);if(u.status==="rejected"||f.status==="rejected")throw f.status==="fulfilled"&&f.value.dispose(),u.reason||f.reason;let d=f.value;try{s(d,u.value,r);for(let m of d.model.children)Qu.test(m.name)&&(m.visible=!1);return d}catch(m){throw d.dispose(),m}}function Mc(i,e,{reach:t,end:n=0,sunk:s=0}){let{model:r}=i,o=r.getObjectByName("mesh_body"),a=o.geometry.attributes,{position:l}=a,c=o.geometry.index.array,h=[],u=A=>e(l.getX(A),l.getY(A),l.getZ(A));for(let A=0;A<c.length;A+=3){let E=[c[A],c[A+1],c[A+2]];E.every(I=>Math.abs(l.getX(I))<t)&&E.some(I=>u(I)>-n)&&h.push(...E)}if(!h.length)throw Error("Missing throat");let f=[...new Set(h)],d=new Map(f.map((A,E)=>[A,E])),m=new at;for(let[A,E]of Object.entries(a)){let I=new ke(new E.array.constructor(f.length*E.itemSize),E.itemSize,E.normalized);f.forEach((P,N)=>I.copyAt(N,E,P)),m.setAttribute(A,I)}m.setIndex(h.map(A=>d.get(A)));let v=f.map(A=>n?s*ae.smoothstep(-u(A),n*.35,n):0),x=[],p=A=>[l.getX(A),l.getY(A),l.getZ(A)].map(E=>Math.round(E*1e5)).join(),y=new Map;if(n){for(let I=0;I<h.length;I+=3)for(let P of h.slice(I,I+3))if(!(u(P)>-n))for(let N of h.slice(I,I+3)){let L=y.get(p(P)),B=O=>(u(O)-u(P))/Math.hypot(l.getX(O)-l.getX(P),l.getY(O)-l.getY(P),l.getZ(O)-l.getZ(P));u(N)>-n&&(L===void 0||B(N)>B(L))&&y.set(p(P),N)}f.forEach((I,P)=>{let N=y.get(p(I));N!==void 0&&x.push([P,I,N,(-n-u(I))/(u(N)-u(I))])});let{skinIndex:A,skinWeight:E}=m.attributes;for(let[I,P,N,L]of x){let B=new Map;for(let[V,k]of[[P,1-L],[N,L]])for(let W=0;W<4;W++){let G=a.skinIndex.getComponent(V,W);B.set(G,(B.get(G)||0)+a.skinWeight.getComponent(V,W)*k)}let O=[...B].sort((V,k)=>k[1]-V[1]).slice(0,4),F=O.reduce((V,[,k])=>V+k,0);for(let V=3,k=1;V>=0;V--){let[W,G]=O[V]||[0,0];A.setComponent(I,V,W),V?(E.setComponent(I,V,G/F),k-=E.getComponent(I,V)):E.setComponent(I,0,k)}}}let _=new Wt(m,o.material),{position:w,normal:M}=m.attributes;_.name="mesh_neck",_.frustumCulled=!1,r.add(_),_.bind(o.skeleton,o.bindMatrix),i.addSurface(_),i.strip=()=>{for(let A of[...r.children])A.isSkinnedMesh&&!A.visible&&A.removeFromParent()};let b=r.getObjectByName("mesh_head").geometry.attributes,g=[];f.forEach((A,E)=>{for(let I=0;I<b.position.count;I++)if(Math.abs(b.position.getY(I)-l.getY(A))<1e-5&&Math.hypot(b.position.getX(I)-l.getX(A),b.position.getZ(I)-l.getZ(A))<1e-5){g.push([E,I]);break}});let S=new Map,C=new z,T=new z;f.forEach((A,E)=>{v[E]&&S.set(p(A),[...S.get(p(A))||[],E])});let R=[...S.values()];return _.follow=()=>{f.forEach((A,E)=>{M.copyAt(E,a.normal,A),w.copyAt(E,l,A)});for(let[A,E,I,P]of x)for(let[N,L]of[[w,l],[M,a.normal]])N.setXYZ(A,ae.lerp(L.getX(E),L.getX(I),P),ae.lerp(L.getY(E),L.getY(I),P),ae.lerp(L.getZ(E),L.getZ(I),P));for(let A of R){C.set(0,0,0);for(let E of A)C.add(T.fromBufferAttribute(M,E));C.normalize();for(let E of A)w.setXYZ(E,w.getX(E)-v[E]*C.x,w.getY(E)-v[E]*C.y,w.getZ(E)-v[E]*C.z)}for(let[A,E]of g)M.copyAt(A,b.normal,E);w.needsUpdate=M.needsUpdate=!0,m.computeBoundingBox(),m.computeBoundingSphere()},_}var Fb="hs-android/1";var Cm=[{color:12831444,roughness:.34,metalness:.02},{color:2501684,roughness:.68,metalness:.08},{color:3528424,roughness:.4,metalness:0,emissive:1029323,emissiveIntensity:.55}],Im=1/16e3,Ob="ceramic,joint,accent",wc=["Left","Right"],Pm=["Thumb","Index","Middle","Ring","Pinky"],Bb=["Hips","Spine","Spine1","Spine2",...wc.flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase",...Pm.flatMap(e=>[1,2,3].map(t=>"Hand"+e+t))].map(e=>i+e))],kb=/^(chest|waist|pelvis|neck|(Left|Right)(UpperArm|ForeArm|Thigh|Shin|Hand|Foot|(Thumb|Index|Middle|Ring|Pinky)[1-3]))$/,Lm="Spine2,Neck,Head",Em=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i),n=+t.at(-1);if(/^Hand.+[1-3]$/.test(t))return e+(n>1?t.slice(0,-1)+(n-1):"Hand");let s={Spine:"Hips",Spine1:"Spine",Spine2:"Spine1",Shoulder:"Spine2",UpLeg:"Hips",Arm:"Shoulder",ForeArm:"Arm",Hand:"ForeArm",Leg:"UpLeg",Foot:"Leg",ToeBase:"Foot"}[t];return/^(Hips|Spine)/.test(s)?s:e+s},zb=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i);return{Hips:"pelvis",Spine:"waist",Spine1:"waist",Spine2:"chest",Shoulder:"chest"}[t]??e+({Arm:"UpperArm",UpLeg:"Thigh",Leg:"Shin",ToeBase:"Foot",HandThumb1:"Hand"}[t]??t.replace(/^Hand(?=.)/,""))},zr=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Ws=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,bc=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length;function Vb(i,{id:e,suffix:t},n){let s=i.subarray(0,131072).indexOf(10);if(s<2)throw Error("Broken android body");let r=JSON.parse(new TextDecoder().decode(i.subarray(0,s)));if(r?.format!==Fb||r.id!==e||r.lod!==t||r.bones!==112||n.length!==112)throw Error("Wrong android body");Hb(r,n);let o=r.counts.reduce((f,[d,m])=>f+d*15+m*2,0),a=i.slice(s+1);if(a.length<o)throw Error("Incomplete android body");if(a.length>o)throw Error("Broken android body");let l=r.joints.map(f=>n.indexOf(f)),c=0,h=(f,d)=>new f(a.buffer.slice(c,c+=d*f.BYTES_PER_ELEMENT)),u=r.counts.map(([f,d])=>({position:Float32Array.from(h(Int16Array,f*3),m=>m*Im),index:h(Uint16Array,d),joint:h(Uint8Array,f*4),weight:h(Uint8Array,f*4),blend:h(Uint8Array,f)}));Gb(r,u),Wb(r,u);for(let f of u)f.joint=f.joint.map(d=>l[d]);return{...r,layers:u}}function Hb(i,e){let t=(o,a)=>{throw Error("Wrong android "+o+(a?": "+a:""))};i.unit!==Im&&t("scale"),(!bc(i.joints,112)||i.joints.some(o=>!e.includes(o)))&&t("rig"),(!bc(i.groups,64)||!i.groups.every(o=>kb.test(o)))&&t("groups"),(!Array.isArray(i.materials)||i.materials.join()!==Ob)&&t("materials"),(!Array.isArray(i.counts)||i.counts.length!==Cm.length||!i.counts.every(o=>Array.isArray(o)&&o.length===2&&zr(o[0],3,65535)&&zr(o[1],3,6e5)&&o[1]%3===0))&&t("counts");let{front:n,back:s,reach:r}=i.neck||{};(!Ws(n,1.35,1.6)||!Ws(s,n,n+.05)||!Ws(r,.06,.1))&&t("neck"),(!Array.isArray(i.parts)||!bc(i.parts.map(o=>o?.name),400))&&t("parts");for(let o of i.parts){let{name:a,side:l,kind:c,joints:h,groups:u,ranges:f,rings:d,pivot:m}=o;(!["plate","ball","sleeve"].includes(c)||!["","Left","Right"].includes(l)||!bc(h,3)||!Array.isArray(u)||u.length!==2||!u.every(v=>zr(v,0,i.groups.length-1))||!Array.isArray(f)||!f.length||m!==void 0&&!e.includes(m))&&t("part",a);for(let v of f){let[x,p]=i.counts[v?.[0]]||[];(!Array.isArray(v)||v.length!==5||!v.every(y=>zr(y,0,6e5))||!x||v[1]+v[2]>x||v[3]+v[4]>p||v[4]%3)&&t("range",a)}(c==="sleeve"!=!!d||d&&(!Array.isArray(d)||d.length!==2||!zr(d[0],2,64)||!zr(d[1],3,128)||f.length!==1))&&t("rings",a)}}function Gb(i,e){if(e.some(({joint:r})=>r.some(o=>o>=i.joints.length)))throw Error("Wrong joint");let t=e.map(({blend:r,index:o})=>({points:new Uint8Array(r.length),corners:new Uint8Array(o.length)})),n=new Set;for(let r of i.parts){let o=u=>{throw Error(u+": "+r.name)},a=r.kind!=="sleeve",l=r.joints.map(u=>i.joints.indexOf(u)),c=r.name==="NeckBoot";(l.includes(-1)||(c?a||r.joints.join()!==Lm:r.joints.length!==(a?1:2)||r.joints.includes("Neck")||r.joints.includes("Head")))&&o("Wrong binding"),r.joints.some(u=>/^(Left|Right)/.test(u)&&!u.startsWith(r.side||"-"))&&o("Wrong side");let h=c||r.name==="Collar";r.groups.some((u,f)=>i.groups[u]!==(h?"neck":zb(r.joints[a?0:f])))&&o("Wrong group"),(r.kind==="ball"!=(r.pivot!==void 0)||a&&r.pivot&&Em(r.pivot)!==r.joints[0]||!a&&!c&&Em(r.joints[1])!==r.joints[0])&&o("Wrong neighbour"),r.kind==="plate"&&n.add(r.joints[0]);for(let[u,f,d,m,v]of r.ranges){let{joint:x,weight:p,index:y}=e[u];for(let S=f;S<f+d;S++){t[u].points[S]++&&o("Shared vertex");let C=0;for(let T=S*4;T<S*4+4;T++)C+=p[T],p[T]&&!l.includes(x[T])&&o("Wrong joint");(C!==255||a&&p[S*4]!==255)&&o("Wrong weights")}for(let S=m;S<m+v;S++)(t[u].corners[S]++||y[S]<f||y[S]>=f+d)&&o("Shared triangle");if(a)continue;let[_,w]=r.rings,M=(f+(_-1)*w)*4;(d!==_*w||x[f*4]!==l[0])&&o("Loose sleeve");for(let S=0;S<w*4;S+=4)(p[f*4+S]!==255||x[f*4+S]!==l[0])&&o("Loose sleeve");if(!c){for(let S=0;S<w*4;S+=4)(p[M+S]!==255||x[M+S]!==l[1])&&o("Loose sleeve");continue}let b,g=1;for(let S=0;S<_;S++){b=[0,0,0];for(let C=(f+S*w)*4;C<(f+(S+1)*w)*4;C+=4){let T=[0,0,0];for(let R=C;R<C+4;R++)p[R]&&(T[l.indexOf(x[R])]+=p[R]/255);(T[2]>.85||S===_-1&&T[0]>.85)&&o("Loose throat"),T.forEach((R,A)=>b[A]+=R/w)}(b[0]>g+.05||b[2]>.5)&&o("Loose throat"),g=b[0]}(b[1]<.2||b[0]<.05||b[2]<.02)&&o("Loose throat")}}if(t.some(r=>r.points.includes(0)||r.corners.includes(0)))throw Error("Unnamed geometry");let s=Bb.find(r=>!n.has(r));if(s||!i.parts.some(r=>r.name==="NeckBoot"))throw Error("Missing part: "+(s||"NeckBoot"))}function Wb(i,e){let t=r=>{let o=[1/0,1/0,1/0],a=o.map(l=>-l);for(let[l,c,h]of r)for(let u=c*3;u<(c+h)*3;u++){let f=e[l].position[u];o[u%3]=Math.min(o[u%3],f),a[u%3]=Math.max(a[u%3],f)}return[o,a.map((l,c)=>l-o[c])]},[n,s]=t(e.map(({blend:r},o)=>[o,0,r.length]));if(!Ws(n[1],-.02,.02)||!Ws(s[1],1.2,2)||!Ws(s[0],.6,2)||!Ws(s[2],.12,.6))throw Error("Wrong android size");for(let r of i.parts){let[,o]=t(r.ranges),[a,l,c]=o.sort((h,u)=>h-u);if(!(c<.8&&l>.002&&a>5e-4))throw Error("Flat part: "+r.name)}}function Xb(i,e,t){let n=i.parts.find(d=>d.name==="NeckBoot"),[s,r]=n.ranges[0],[o,a]=n.rings,{position:l,joint:c,weight:h}=i.layers[s],u=Lm.split(","),f=[];for(let d=r+(o-1)*a;d<r+o*a;d++){let m=1/0,v;for(let[M,b,g]of t)for(let S=0;S<M.count;S++){let C=(M.getX(S)-l[d*3])**2+(M.getY(S)-l[d*3+1])**2+(M.getZ(S)-l[d*3+2])**2;C<m&&(m=C,v=[b,g,S])}let x=[0,0,0],p=[0,0,0],[y,_,w]=v;for(let M=0;M<4;M++)h[d*4+M]&&(x[u.indexOf(e[c[d*4+M]])]+=h[d*4+M]/255),p[Math.max(0,u.indexOf(e[y.getComponent(w,M)]))]+=_.getComponent(w,M);f.push(x.reduce((M,b,g)=>M+Math.abs(b-p[g]),0)/2)}return{mean:f.reduce((d,m)=>d+m,0)/a,worst:Math.max(...f)}}var Xs=(i=0,e=0,t=0)=>new z(i,e,t),nf={UpperArm:["Arm","ForeArm"],ForeArm:["ForeArm","Hand"],Thigh:["UpLeg","Leg"],Shin:["Leg","Foot"]},Nm=["Spine","Spine1","Spine2"],qb=.045;for(let i of Pm)for(let e of[1,2,3])nf[i+e]=["Hand"+i+e,"Hand"+i+(e+1)];var Yb=i=>/\d$/.test(i);function jb(i,e){let t=i.model.children.filter(h=>h.isSkinnedMesh&&Qu.test(h.name)),n=t[0].skeleton.bones.map(h=>h.name),s={},r=new Map,o={Left:[],Right:[]},a=[];for(let h of wc)for(let[u,[f]]of Object.entries(nf))s[h+u]=[h+f,[]];let l=new Map(Object.values(s)),c=h=>h.replace(/(Joint|Root|Twist|Tip)$/,"");for(let h of[...t,i.model.getObjectByName("mesh_head")]){let{position:u,skinIndex:f,skinWeight:d}=h.geometry.attributes;for(let m=0;m<u.count;m++){let v={};for(let b=0;b<4;b++){let g=c(n[f.getComponent(m,b)]);v[g]=(v[g]||0)+d.getComponent(m,b)}let x=[u,m],p=u.getY(m),y=Math.abs(u.getX(m));if(p>e.Neck.y-.09&&y<.1&&a.push(x),h.name==="mesh_head")continue;let[_,w]=Object.entries(v).sort((b,g)=>g[1]-b[1])[0];if(w>.6&&l.get(_)?.push(x),h.name.startsWith("mesh_sneakers")&&o[u.getX(m)>0?"Left":"Right"].push(x),["Hips",...Nm].reduce((b,g)=>b+(v[g]||0),0)>.5&&y<e.LeftArm.x*1.05&&p<e.LeftArm.y+.02){let b=Math.round(p/qb);r.has(b)||r.set(b,[]),r.get(b).push(x)}}}return{segments:s,shoes:o,neck:a,bands:[...r].filter(([,h])=>h.length>11).sort(([h],[u])=>h-u).map(([,h])=>h)}}var ef=i=>{let e=new Ue,t={};return i.bones.forEach((n,s)=>{t[n.name]=Xs().setFromMatrixPosition(e.copy(i.boneInverses[s]).invert())}),t},Sc=([i,e],t=Xs())=>t.fromBufferAttribute(i,e),tf=(i,e)=>{let t=i.sort((s,r)=>r-s),n=Math.max(2,Math.ceil(t.length*e));return t.slice(0,n).reduce((s,r)=>s+r,0)/n};function Rm(i,e){let t=Xs(),n={at:e,ends:{},girth:{},shoes:{},trunk:[]};for(let s of wc){for(let[d,[m,v]]of Object.entries(nf)){let x=s+d,p=i.segments[x][1],y=e[s+m],_=e[s+v]||y.clone().multiplyScalar(2).sub(e[s+m.slice(0,-1)+2]),w=_.clone().sub(y).normalize(),M=_.distanceTo(y),b=[0,0],g=[0,0],S=0;for(let T of p){let R=Sc(T,t).sub(y).dot(w),A=t.addScaledVector(w,-R).length(),E=R>M/2?1:0;S=Math.max(S,R),b[E]+=A,g[E]++}let C=(b[0]+b[1])/p.length;n.girth[x]=[C,...b.map((T,R)=>Yb(d)||g[R]<8?C:T/g[R])],n.ends[x]=[y,e[s+v]||y.clone().addScaledVector(w,S)]}let r=e[s+"Foot"],o=e[s+"ToeBase"],a=o.clone().sub(r).setY(0).normalize(),l=Xs(a.z,0,-a.x),c=[],h=[];for(let d of i.shoes[s])Sc(d,t),c.push(t.dot(a)),h.push(t.dot(l));n.shoes[s]={along:a,across:l,u:[Math.min(...c),Math.max(...c)],w:[Math.min(...h),Math.max(...h)],y:r.y};let u=[e[s+"HandIndex1"].clone().sub(e[s+"Hand"]),e[s+"HandPinky1"].clone().sub(e[s+"Hand"])],f=["Index1","Middle1","Ring1","Pinky1"].reduce((d,m)=>d+n.girth[s+m][0]/4,0);n[s+"Palm"]=new Ue().makeBasis(...u,u[0].clone().cross(u[1]).normalize().multiplyScalar(f)).setPosition(e[s+"Hand"])}for(let s of i.bands){let r=[],o=[],a=[],l=0;for(let c of s)Sc(c,t),l+=t.y/s.length,r.push(Math.abs(t.x)),o.push(t.z),a.push(-t.z);n.trunk.push([l,tf(r,.12),tf(o,.12),-tf(a,.12)])}return n.neck=i.neck.map(s=>Sc(s)),n}var Vr=(i,e,t)=>{let n=1;for(;n<e.length-1&&i>e[n];)n++;let s=(i-e[n-1])/(e[n]-e[n-1]);return t[n-1]+(t[n]-t[n-1])*s};function Zb(i,e){let t={},n=p=>[i.at[p],e.at[p]];for(let[p,[y,_]]of Object.entries(i.ends)){let[w,M]=e.ends[p],b=_.clone().sub(y),g=M.clone().sub(w),S=b.length(),C=g.length()/S,[T,R,A]=e.girth[p].map((I,P)=>I/i.girth[p][P]),E=new Ae().setFromUnitVectors(b.normalize(),g.normalize());t[p]=I=>{let P=I.sub(y).dot(b),N=ae.lerp(R,A,ae.clamp(P/S,0,1));return I.addScaledVector(b,P*(C/N-1)).multiplyScalar(N).applyQuaternion(E).add(w)},t[p].scale=T}for(let p of wc){let y=e[p+"Palm"].clone().multiply(i[p+"Palm"].clone().invert());t[p+"Hand"]=b=>b.applyMatrix4(y),t[p+"Hand"].scale=e.girth[p+"Middle1"][0]/i.girth[p+"Middle1"][0];let _=i.shoes[p],w=e.shoes[p],M=(b,[g,S],[C,T])=>C+(b-g)*(T-C)/(S-g);t[p+"Foot"]=b=>{let g=M(b.dot(_.along),_.u,w.u),S=M(b.dot(_.across),_.w,w.w),C=b.y*w.y/_.y;return b.copy(w.along).multiplyScalar(g).addScaledVector(w.across,S).setY(C)}}let s=["LeftUpLeg",...Nm,"LeftArm","Neck"].map(n),[r,o]=[0,1].map(p=>s.map(y=>y[p].y)),a=i.trunk.map(p=>p[0]),l=(p,y)=>p.map(_=>_[y]),c=i.trunk.map((p,y)=>e.trunk[y][1]/p[1]),h=[2,3].map(p=>i.trunk.map((y,_)=>e.trunk[_][p]-y[p])),u=l(i.trunk,2),f=l(i.trunk,3),d=p=>ae.clamp(p,a[0],a.at(-1)),m=i.at.LeftArm,v=e.at.LeftArm,x=p=>{let y=d(p.y),_=Math.abs(p.x),w=Vr(y,a,u),M=Vr(y,a,f),b=ae.smoothstep(_,m.x*.55,m.x*.95)*ae.smoothstep(p.y,m.y-.13,m.y-.03),g=ae.lerp,S=(p.z-M)/(w-M);return p.set(g(p.x*Vr(y,a,c),p.x+Math.sign(p.x)*(v.x-m.x),b),g(Vr(p.y,r,o),p.y+v.y-m.y,b),g(p.z+g(Vr(y,a,h[1]),Vr(y,a,h[0]),S),p.z+v.z-m.z,b))};return t.chest=t.waist=t.pelvis=x,t.neck=(p,y)=>{for(let[_,w]of y)p.addScaledVector(e.neck[_],w).addScaledVector(i.neck[_],-w);return p},t}function Kb(i,e,t=4){let n=[];i.forEach((r,o)=>{let a=r.distanceToSquared(e);(n.length<t||a<n.at(-1)[1])&&(n.push([o,a]),n.sort((l,c)=>l[1]-c[1]),n.length=Math.min(n.length,t))});let s=n.reduce((r,[,o])=>r+1/(o+1e-6),0);return n.map(([r,o])=>[r,1/(o+1e-6)/s])}var Dm=(i,e,t)=>vc(i,e,t,"android",(n,s,r)=>Jb(n,Vb(s,r,n.model.getObjectByName("mesh_body").skeleton.bones.map(o=>o.name))));function Jb(i,e){let{model:t}=i,n=t.getObjectByName("mesh_body"),{skeleton:s}=n;i.fit({});let r=Xb(e,s.bones.map(M=>M.name),["mesh_head","mesh_body"].map(M=>{let{position:b,skinIndex:g,skinWeight:S}=t.getObjectByName(M).geometry.attributes;return[b,g,S]}));if(r.mean>.2||r.worst>.4)throw Error("Loose throat");let o=jb(i,ef(s)),a=Rm(o,ef(s)),l=e.layers.map((M,b)=>{let g=new at;g.setAttribute("position",new ke(M.position.slice(),3)),g.setAttribute("normal",new ke(new Float32Array(M.position.length),3)),g.setAttribute("skinIndex",new ke(M.joint,4)),g.setAttribute("skinWeight",new ke(M.weight,4,!0)),g.setIndex(new ke(M.index,1));let S=new Wt(g,new bt({name:"android-"+e.materials[b],side:ut,...Cm[b]}));return S.name="mesh_android-"+e.materials[b],S.frustumCulled=!1,S.position.copy(n.position),S.quaternion.copy(n.quaternion),S.scale.copy(n.scale),t.add(S),S.bind(s,n.bindMatrix),i.addSurface(S),S}),{front:c,back:h,reach:u}=e.neck,f=a.at.Neck.z+.01,d=Mc(i,(M,b,g)=>b-ae.lerp(h,c,ae.clamp((g-f)/.1+.5,0,1)),{reach:u}),m=new Map,v=i.fit,x=Xs(),p=Xs(),y=Xs(),_;function w(){let M=Rm(o,ef(s)),b=Zb(a,M);for(let g of e.parts){let[S,C]=g.groups.map(T=>b[e.groups[T]]);for(let[T,R,A]of g.ranges){let{position:E,blend:I}=e.layers[T],P=l[T].geometry.attributes.position;for(let N=R;N<R+A;N++){if(x.fromArray(E,N*3),g.pivot)x.sub(a.at[g.pivot]).multiplyScalar(S.scale??1).add(M.at[g.pivot]);else{let L=T*1e6+N;(S===b.neck||C===b.neck)&&!m.has(L)&&m.set(L,Kb(a.neck,x));let B=I[N]/255;p.copy(x),B<1&&S(x,m.get(L)),B&&x.lerp(C(p,m.get(L)),B)}P.setXYZ(N,x.x,x.y,x.z)}}}for(let{geometry:g}of l)g.attributes.position.needsUpdate=!0,g.computeVertexNormals(),g.computeBoundingBox(),g.computeBoundingSphere()}i.fit=M=>{let b=JSON.stringify([M,i.portrait]);b!==_&&(_=b,v(M),w(),d.follow())},i.android={shell:e,meshes:l,neck:d}}var $b="hs-clay/1",Um=1/16e3,rf=2e4,Qb={name:"white-clay",color:13290701,roughness:.86,metalness:0,side:ut},sf=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Fm=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length,Om=i=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(i)?.[1];function e1(i,{id:e,suffix:t},n,s){let r=i.subarray(0,16384).indexOf(10),o=y=>{throw Error("Wrong clay "+y)};if(r<2)throw Error("Broken clay body");let a=JSON.parse(new TextDecoder().decode(i.subarray(0,r)));(a?.format!==$b||a.id!==e||a.lod!==t||a.bones!==112||n.length!==112)&&o("body"),(a.unit!==Um||a.step!==rf)&&o("scale"),(!Fm(a.joints,112)||a.joints.some(y=>!n.includes(y)))&&o("rig"),(!Fm(a.controls,64)||a.controls.join()!==s.join())&&o("sliders");let{points:l,corners:c,rim:h,neck:u}=a;(!sf(l,500,2e4)||!sf(c,3e3,12e4)||c%3||!sf(h,20,200))&&o("counts"),Math.abs(u?.at)<.1&&Array.isArray(u.line)&&u.line.length===5&&u.line[0]>1.2&&u.line[0]<1.7&&u.line.slice(1).every(y=>Math.abs(y)<.1)||o("neck");let f=l*3,d=f*2+c*2+l*8+f*2*2*s.length,m=i.slice(r+1);if(m.length<d)throw Error("Incomplete clay body");if(m.length>d)throw Error("Broken clay body");let v=0,x=(y,_)=>new y(m.buffer.slice(v,v+=_*y.BYTES_PER_ELEMENT)),p={...a,position:Float32Array.from(x(Int16Array,f),y=>y*Um),index:x(Uint16Array,c),joint:x(Uint8Array,l*4),weight:x(Uint8Array,l*4),deltas:x(Int16Array,f*2*s.length)};return t1(p),n1(p),i1(p),p.joint=p.joint.map(y=>n.indexOf(a.joints[y])),p}function t1({position:i,index:e,points:t,rim:n}){let s=y=>{throw Error("Wrong clay surface: "+y)},r=new Map,o=Array.from({length:t},(y,_)=>_),a=y=>{for(;o[y]!==y;)y=o[y]=o[o[y]];return y},l=0;for(let y=0;y<e.length;y+=3){let _=[e[y],e[y+1],e[y+2]];(_.some(g=>g>=t)||new Set(_).size<3)&&s("triangle"),_.some(g=>g<n)!==y>=e.length-n*6&&s("collar");for(let g=0;g<3;g++){let S=_[g]*65536+_[(g+1)%3];r.has(S)&&s("direction"),r.set(S,!0),o[a(_[g])]=a(_[(g+1)%3])}let[w,M,b]=_.map(g=>g*3);l+=i[w]*(i[M+1]*i[b+2]-i[M+2]*i[b+1])+i[w+1]*(i[M+2]*i[b]-i[M]*i[b+2])+i[w+2]*(i[M]*i[b+1]-i[M+1]*i[b])}let c=new Map;for(let y of r.keys()){let _=Math.floor(y/65536),w=y%65536;r.has(w*65536+_)||((_>=n||w>=n||c.has(_))&&s("opening"),c.set(_,w))}let h=0,u=0;do u=c.get(u),h++;while(u&&h<=n);(h!==n||c.size!==n)&&s("neck");let f=a(0);for(let y=0;y<t;y++)a(y)!==f&&s("pieces");let d=[1/0,1/0,1/0],m=d.map(y=>-y);i.forEach((y,_)=>{d[_%3]=Math.min(d[_%3],y),m[_%3]=Math.max(m[_%3],y)});let[v,x,p]=m.map((y,_)=>y-d[_]);Math.abs(d[1])<.001&&x>1.2&&x<2&&v>.6&&v<2&&p>.12&&p<.6&&l>.15&&l<1.2||s("size")}function n1({joint:i,weight:e,joints:t,points:n}){let s=a=>{throw Error("Wrong clay weights: "+a)},r=new Set;i.some(a=>a>=t.length)&&s("joint");for(let a=0;a<n;a++){let l=0,c=new Set,h=new Set;for(let u=a*4;u<a*4+4;u++){if(!e[u])continue;l+=e[u];let f=t[i[u]];if(e[u]>127&&r.add(f),e[u]<13)continue;Om(f)&&c.add(Om(f));let d=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(f);d&&h.add(d[1])}l!==255&&s("sum"),c.size>1&&s("sides"),h.size>1&&s("fingers")}let o=["Left","Right"].flatMap(a=>["Thumb","Index","Middle","Ring","Pinky"].flatMap(l=>[1,2,3].map(c=>a+"Hand"+l+c))).find(a=>!r.has(a));o&&s(o)}function i1({deltas:i,controls:e,points:t}){let n=t*6,s=.08*rf;e.forEach((r,o)=>{let a=0;for(let l=o*n;l<(o+1)*n;l++)a=Math.max(a,Math.abs(i[l]));if(!a||a>s)throw Error("Wrong clay slider: "+r)})}var s1=({at:i,line:e},t,n)=>e.reduce((s,r,o)=>s+r*Math.cos(o*Math.atan2(t,n-i)),0);function r1({position:i,rim:e},t){let{position:n}=t.attributes,s=t.index.array,r=new z,o=new Jn,a=new z,l=[new z,new z,new z],c=new z;for(let h=0;h<e;h++)c.add(r.fromArray(i,h*3).divideScalar(e));for(let h=0;h<e;h++){r.fromArray(i,h*3),o.origin.set(c.x,r.y,c.z),o.direction.set(r.x-c.x+1e-5,0,r.z-c.z);let u=o.direction.length();o.direction.normalize();let f=0;for(let d=0;d<s.length;d+=3)l.forEach((m,v)=>m.fromBufferAttribute(n,s[d+v])),o.intersectTriangle(l[0],l[1],l[2],!1,a)&&(f=Math.max(f,a.distanceTo(o.origin)));if(!(f>u-.002&&f<u+.018))throw Error("Loose collar")}}var Bm=(i,e,t)=>vc(i,e,t,"clay",(n,s,r)=>{let{model:o}=n,a=o.getObjectByName("mesh_body"),{skeleton:l}=a,c=e1(s,r,l.bones.map(b=>b.name),n.sliders),{position:h,deltas:u,rim:f}=c,d=h.length,m=new at,v=new ke(h.slice(),3);m.setAttribute("position",v),m.setAttribute("normal",new ke(new Float32Array(d),3)),m.setAttribute("skinIndex",new ke(c.joint,4)),m.setAttribute("skinWeight",new ke(c.weight,4,!0)),m.setIndex(new ke(c.index,1));let x=new Wt(m,new bt(Qb));x.name="mesh_clay",x.frustumCulled=!1,x.position.copy(a.position),x.quaternion.copy(a.quaternion),x.scale.copy(a.scale),o.add(x),x.bind(l,a.bindMatrix),n.addSurface(x),n.fit({});let p=Mc(n,(b,g,S)=>g-s1(c.neck,b,S),{reach:.13,end:.012,sunk:.0045});p.follow(),r1(c,p.geometry);let{normal:y}=m.attributes,_=new at;_.setAttribute("position",v),_.setAttribute("normal",y),_.setIndex(new ke(c.index.subarray(0,-f*6),1)),x.shade=()=>{_.computeVertexNormals();for(let b=0;b<f;b++)y.setXYZ(b,0,1,0)};let w=n.fit,M;n.fit=b=>{let g=JSON.stringify([b,n.portrait]);if(g===M)return;M=g,w(b);let S=[],C=1+(b.height||0)*75e-5,T=v.array;c.controls.forEach((R,A)=>{let E=b[R];E&&S.push([(A*2+ +(E>0))*d,Math.abs(E)/100/rf])});for(let R=0;R<d;R++){let A=h[R];for(let[E,I]of S)A+=u[E+R]*I;T[R]=A*C}v.needsUpdate=!0,p.follow(),x.shade(),m.computeBoundingBox(),m.computeBoundingSphere()},n.clay={shell:c,mesh:x,neck:p}});var of=.24,km=.007,zm=.022;function Hm(i,e,t){let{model:n}=i,s=e.geometry,{position:r,normal:o}=s.attributes,a=n.getObjectByName("LeftUpLeg"),l=n.getObjectByName("RightUpLeg");if(!a||!l||!i.seatedPose)return null;let c=i.joints.get("LeftUpLeg")[1],h=i.joints.get("RightUpLeg")[1],u,f,d=0;return m=>{if(!m&&!d)return;let v=Math.min(c.angleTo(a.quaternion),h.angleTo(l.quaternion)),x=m?ae.smoothstep(v,.82,1.36):0;if(x!==d){if(!f){u=[r.array.slice(),o.array.slice()];let p=i.seatedPose();try{r.array.set(o1(n,e,t))}finally{p()}sn(s),f=[r.array.slice(),o.array.slice()]}d=x;for(let[p,y]of[r,o].entries()){let _=u[p],w=f[p];if(x===0||x===1)y.array.set(x?w:_);else for(let M=0;M<_.length;M++)y.array[M]=_[M]+x*(w[M]-_[M]);y.needsUpdate=!0}}}}var Vm=new Ue;function af(i,e,t){let{skinIndex:n,skinWeight:s}=i.geometry.attributes,{bones:r,boneInverses:o}=i.skeleton,a=t.elements.fill(0);for(let l=0;l<4;l++){let c=s.getComponent(e,l),h=n.getComponent(e,l);if(c){Vm.multiplyMatrices(r[h].matrixWorld,o[h]);for(let u=0;u<16;u++)a[u]+=c*Vm.elements[u]}}return t.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse)}function o1(i,e,t){i.updateMatrixWorld(!0);let{position:n,normal:s}=e.geometry.attributes,r=n.array,o=r.slice(),a=e.geometry.index.array,l=1/0;for(let C=1;C<r.length;C+=3)l=Math.min(l,r[C]);let c=new Ue,h=new z,u=new z,f=[],d=1/0;for(let[C,T]of t){let{position:R,normal:A}=C.geometry.attributes;for(let E of new Set(C.geometry.index.array)){let I=R.getY(E);I>l+(T?of:0)||I<l-.22||Math.abs(R.getX(E))>.3||(af(C,E,c),h.fromBufferAttribute(R,E).applyMatrix4(c),u.fromBufferAttribute(A,E).transformDirection(c),f.push(h.x,h.y,h.z,u.x,u.y,u.z),T&&(d=Math.min(d,h.y)))}}let m=new Map,v=[],x=[];for(let C=0;C<n.count;C++){let T=[0,1,2].map(R=>Math.round(r[3*C+R]*2e4)).join();m.has(T)||(m.set(T,m.size),x.push(C)),v[C]=m.get(T)}let p=x.map(()=>new Set);for(let C=0;C<a.length;C++){let T=v[a[C]],R=v[a[C%3===2?C-2:C+1]];T!==R&&(p[T].add(R),p[R].add(T))}let y=x.map(C=>1-ae.smoothstep(r[3*C+1]-l,of*.65,of)),_=x.flatMap((C,T)=>y[T]?[T]:[]),w=new Float32Array(3*x.length),M=new Float32Array(3*x.length),b=[];for(let C of _)af(e,x[C],c),h.fromArray(r,3*x[C]).applyMatrix4(c).toArray(w,3*C);function g(C){let T=w[3*C]+M[3*C],R=w[3*C+1]+M[3*C+1],A=w[3*C+2]+M[3*C+2],E=1/0,I=0,P=0;u.set(0,0,0);for(let N of b[C])E=Math.min(E,(T-f[N])**2+(R-f[N+1])**2+(A-f[N+2])**2);for(let N of b[C]){let L=T-f[N],B=R-f[N+1],O=A-f[N+2],F=Math.exp((E-L*L-B*B-O*O)/(zm*zm));F<.002||(I+=F,P+=F*(L*f[N+3]+B*f[N+4]+O*f[N+5]),u.x+=F*f[N+3],u.y+=F*f[N+4],u.z+=F*f[N+5])}return u.normalize(),E>.01?1:P/I}function S(C){let T=g(C);if(T<km)for(let A=0;A<3;A++)M[3*C+A]+=Math.min(km-T,.02)*u.getComponent(A);let R=d+.002-w[3*C+1]-M[3*C+1];R>0&&(M[3*C+1]+=R)}for(let C=0;C<24;C++){if(C%6===0)for(let T of _){let R=w[3*T]+M[3*T],A=w[3*T+1]+M[3*T+1],E=w[3*T+2]+M[3*T+2],I=[],P=.0121;for(let L=0;L<f.length;L+=6)P=Math.min(P,(R-f[L])**2+(A-f[L+1])**2+(E-f[L+2])**2);let N=(Math.sqrt(P)+.03)**2;for(let L=0;L<f.length;L+=6)(R-f[L])**2+(A-f[L+1])**2+(E-f[L+2])**2<N&&I.push(L);b[T]=I}if(C<20){let T=M.slice();for(let R of _)for(let A=0;A<3;A++){let E=0;for(let I of p[R])E+=T[3*I+A];M[3*R+A]=y[R]*(.45*T[3*R+A]+.55*E/p[R].size)}}for(let T of _)S(T)}for(let C=0;C<n.count;C++){let T=v[C];y[T]&&(af(e,C,c).invert(),h.set(w[3*T]+M[3*T],w[3*T+1]+M[3*T+1],w[3*T+2]+M[3*T+2]).applyMatrix4(c).toArray(o,3*C))}return o}var Tc=(i,e,t,n)=>Math.hypot(i[e]-t[n],i[e+1]-t[n+1],i[e+2]-t[n+2]);function Gm({p:i,n:e,index:t}){let n=new Map,s=new Uint16Array(e),r=[];for(let h=0;h<e;h++){let u=[0,1,2].map(f=>Math.round(i[3*h+f]*1e5)).join();n.has(u)||(n.set(u,n.size),r.push(h)),s[h]=n.get(u)}let o=r.map(()=>new Set),a=new Map;for(let h=0;h<t.length;h++){let u=s[t[h]],f=s[t[h%3===2?h-2:h+1]];u!==f&&(o[u].add(f),o[f].add(u),a.delete(f+"/"+u)||a.set(u+"/"+f,[u,f]))}let l=new Map(a.values()),c=[];for(;l.size;){let h=[];for(let u=l.keys().next().value;l.has(u);){let f=l.get(u);l.delete(u),h.push(u),u=f}c.push(h)}return{point:s,first:r,near:o.map(h=>[...h]),loops:c}}function Wm(i,e){let t=s=>s.reduce((r,o)=>r+i.p[3*e.first[o]+1],0)/s.length,n=[...e.loops].sort((s,r)=>t(s)-t(r));if(n.length!==4)throw Error("Invalid tank");return{hem:n[0],rims:n.slice(1)}}var a1=.032,l1=.024,c1=5;function Xm(i,e){let t=Gm(i),{first:n,near:s,point:r}=t,{p:o}=i,a=[],l=new Int8Array(n.length).fill(-1),{hem:c,rims:h}=Wm(i,t),u=new Set(c);for(let v of[c,...h]){let x=v!==c&&v.some(_=>o[3*n[_]]>0)&&v.some(_=>o[3*n[_]]<0)?a1:l1,p=[0];for(let _=0;_<v.length;_++)p.push(p[_]+Tc(o,3*n[v[_]],o,3*n[v[(_+1)%v.length]]));let y=p.pop();v.forEach((_,w)=>{l[_]=0;let M=[],b=0;v.forEach((g,S)=>{let C=Math.abs(p[w]-p[S]),T=Math.min(C,y-C);if(T>3*x)return;let R=p[(S+v.length-1)%v.length],A=S+1<v.length?p[S+1]:y,E=Math.exp(-T*T/(2*x*x))*(A-(S?R:R-y))/2;M.push([g,E]),b+=E});for(let g of M)g[1]/=b;a.push([_,M])})}let f=[];for(let v=1,x=a.map(p=>p[0]);v<c1;v++){let p=[];for(let y of x)for(let _ of s[y])l[_]<0&&(l[_]=v,p.push(_));f.push(...x=p)}let d=n.map(()=>[]);r.forEach((v,x)=>d[v].push(x));let m=new Float32Array(3*n.length);return(v,x,p)=>{m.fill(0);let y=(_,w,M=0)=>{let b=0,g=0,S=0;for(let E of d[_])b+=x[3*E],g+=x[3*E+1],S+=x[3*E+2];let C=Math.hypot(b,g,S)||1,T=3*_,R=(m[T]*b+m[T+1]*g+m[T+2]*S)/(C*C),A=R-Math.max(0,R)*M+w*p/C;m[T]-=A*b,m[T+1]-=A*g,m[T+2]-=A*S};for(let[_,w]of a){for(let M=0;M<3;M++){let b=-v[3*n[_]+M];for(let[g,S]of w)b+=S*v[3*n[g]+M];m[3*_+M]=b}y(_,0,1)}for(let _=0;_<14;_++)for(let w of f)for(let M=0;M<3;M++){let b=0;for(let g of s[w])b+=m[3*g+M];m[3*w+M]=b/s[w].length}for(let _ of f)y(_,0,1);for(let[_]of a)y(_,u.has(_)?0:e,1);for(let _ of[...a.map(w=>w[0]),...f])for(let w of d[_])for(let M=0;M<3;M++)v[3*w+M]+=m[3*_+M]}}var h1=.034,u1=.1;function qm(i,e,t){let n=Gm(t),{hem:s,rims:r}=Wm(t,n),{p:o,normal:a,n:l}=t,c=x=>x.map(p=>3*n.first[p]),h=r.flatMap(c),u=c(s),f=new Uint8Array(e.n),d=1/0,m=-1/0;for(let x=1;x<o.length;x+=3)d=Math.min(d,o[x]),m=Math.max(m,o[x]);for(let x=0;x<e.n;x++){let p=3*x,y=e.p;if(y[p+1]<d||y[p+1]>m)continue;let _=.03,w=-1;for(let M=0;M<3*l;M+=3){if(Math.abs(o[M+1]-y[p+1])>_)continue;let b=Tc(y,p,o,M);b<_&&(_=b,w=M)}w<0||a[w]*e.normal[p]+a[w+1]*e.normal[p+1]+a[w+2]*e.normal[p+2]<.4||h.some(M=>Tc(y,p,o,M)<h1)||u.some(M=>Tc(y,p,o,M)<u1)||(f[x]=1)}let v=[];for(let x=0;x<i.length;x+=3)(!f[i[x]]||!f[i[x+1]]||!f[i[x+2]])&&v.push(i[x],i[x+1],i[x+2]);return Uint16Array.from(v)}function lf(i,e,t,n="body,base-top,shorts-denim,sneakers-white"){let s=i.subarray(0,4096).indexOf(10),r=()=>{throw Error("Invalid sport outfit")};s<=0&&r();let o=JSON.parse(new TextDecoder().decode(i.subarray(0,s)));(o.version!==1||o.key!==e||o.controls.join()!==t.join()||o.parts.map(m=>m[0]).join()!==n)&&r();let a=s+1;function l(m,v){let x=m.BYTES_PER_ELEMENT*v;(!Number.isSafeInteger(v)||v<=0||a+x>i.length)&&r();let p=new m(Uint8Array.from(i.subarray(a,a+x)).buffer);return a+=x,p}let c=o.covered===void 0?[]:l(Uint16Array,o.covered),h=0,u=o.parts.map(([m,v,x])=>{(!Number.isInteger(v)||v>15e3||x%3)&&r();let p=l(Uint16Array,x),y=l(Float32Array,v*3),_=l(Float32Array,v*3),w=l(Float32Array,v*2),M=l(Uint8Array,v*4),b=l(Uint16Array,v*4);(p.some(S=>S>=v)||M.some(S=>S>=112)||![y,w,_].every(S=>S.every(Number.isFinite)))&&r();for(let S=0;S<b.length;S+=4)b[S]+b[S+1]+b[S+2]+b[S+3]!==65535&&r();let g=h;return h+=y.length,{id:m,n:v,start:g,index:p,p:y,normal:_,uv:w,bone:M,weight:b}}),f=l(Int16Array,2*t.length*h);(a!==i.length||c.length%3||c.some(m=>m>=u[0].n))&&r();let{seam:d}=o;return(!d?.length||d.some(([m,v])=>!Number.isInteger(m)||m<0||m>=u[0].n||!Number.isInteger(v)||v<0))&&r(),{covered:c,parts:u,deltas:f,stride:h,seam:d}}function f1(i,e){let t=i.attributes.position.array,n=i.index.array,s=new Float32Array(t.length),r=new Uint16Array(t.length/3);for(let o=0;o<3;o++){s.fill(0),r.fill(0);for(let a=0;a<n.length;a++){let l=n[a],c=n[a%3===2?a-2:a+1];r[l]++,r[c]++;for(let h=0;h<3;h++)s[l*3+h]+=t[c*3+h],s[c*3+h]+=t[l*3+h]}for(let a=0;a<t.length;a+=3){let l=Math.abs(t[a])/e,c=t[a+1]/e,h=t[a+2]/e;if(!r[a/3]||h<.08||l>.154||c<1.07||c>1.36)continue;let u=.69*ae.smoothstep(h,.08,.135)*(1-ae.smoothstep(Math.abs(c-1.219),.061,.092))*(1-ae.smoothstep(l,.112,.154));for(let f=a;f<a+3;f++)t[f]+=u*(s[f]/r[a/3]-t[f])}}}async function Ym(i,e,t){let n=e.id+e.suffix,s=i.sliders,{parts:r,covered:o,deltas:a,stride:l,seam:c}=lf(await Bn(n+".sport"),n,s),{model:h}=i,u=h.getObjectByName("mesh_body"),f=t.footwear==="bare",d=h.getObjectByName("mesh_sneakers-white"),m=ti(new bt({side:ut,roughness:.79})),v=ti(new bt({side:ut,roughness:.83})),x=h.getObjectByName("mesh_head"),p=x.geometry.attributes,y=[u.material,m,v,d.material];if(c.some(([,P])=>P>=p.position.count))throw Error("Wrong head");for(let P of[...h.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(P.name)&&(P.removeFromParent(),(i.unworn??=new Set).add(P.geometry));let _=r.slice(0,f?3:4),w=[],M=qm(f?r[0].index:o,r[0],r[1]),b=Xm(r[1],e.suffix?0:.0015);for(let[P,N]of _.entries()){let{index:L,p:B,normal:O,uv:F,bone:V,weight:k}=N,W=N.geo=new at;W.setIndex(new ke(P?L:M,1)),W.setAttribute("position",new ke(B.slice(),3)),W.setAttribute("normal",new ke(O.slice(),3)),Or(W,B,O),W.setAttribute("uv",new ke(F,2)),W.setAttribute("skinIndex",new ke(new Uint16Array(V),4)),W.setAttribute("skinWeight",new ke(k,4,!0));let G=new Wt(W,y[P]);G.name="mesh_"+N.id,G.frustumCulled=!1,G.bind(u.skeleton,u.bindMatrix),h.add(G),i.addSurface(G),w.push(G)}let g=i.fit,S=i.applyStyle;i.applyStyle=P=>{S(P),m.color.set(P.shirt||e.color||2452344),v.color.set(P.bottom||2371659)};let C=r[0].geo.attributes,T=r[2].p.reduce((P,N,L)=>L%3===1?Math.min(P,N):P,1/0);for(let[P,N]of c)for(let L of["skinIndex","skinWeight"])for(let B=0;B<4;B++)C[L].setComponent(P,B,p[L].getComponent(N,B));let R=new Map,A=P=>[0,1,2].map(N=>Math.round(p.position.getComponent(P,N)*2e4)).join();for(let[P,N]of c)(R.get(A(N))??R.set(A(N),[]).get(A(N))).push([1,3*P]);for(let P=0;P<p.position.count;P++)R.get(A(P))?.push([0,3*P]);let E=[...R.values()],I;return i.fit=P=>{g(P);let N=JSON.stringify([P,i.portrait]);if(N===I)return;I=N,P=Zo(P);let L=[];s.forEach((k,W)=>{let G=P[k];G&&L.push([(2*W+ +(G>0))*l,Math.abs(G)/2e6])});let B=1+(P.height||0)*75e-5;for(let{geo:k,p:W,start:G,normal:j}of _){let Z=k.attributes.position;if(Ko(Z.array,W,a,G,L,B),Z===C.position)for(let[te,Q]of c)Z.copyAt(te,p.position,Q);if(Z===C.position)for(let te=0;te<W.length;te+=3){let Q=W[te],le=W[te+1],de=W[te+2],re=Math.sign(Q);if(Math.abs(Q)>.215)continue;let we=(1-ae.smoothstep(Math.abs(Q),.107,.137))*(1-ae.smoothstep(Math.abs(le-1.211),.049,.092))*ae.smoothstep(de,.046,.103);Z.array[te+2]-=.016*we*B;let Ce=le-T,Ee=ae.smoothstep(Ce,-.005,.069)*(1-ae.smoothstep(Ce,.13,.18));Z.array[te]-=.14*(Q-re*.1)*Ee*B,Z.array[te+2]-=.13*(de-.018)*Ee*B;let Ve=ae.smoothstep(Ce,.115,.157)*(1-ae.smoothstep(Ce,.266,.35));Z.array[te]-=.158*Q*Ve*B,Z.array[te+2]-=.173*(de-.012)*Ve*B}if(k===r[1].geo)for(let te=0;te<W.length;te+=3){let Q=ae.smoothstep(W[te+1]-T,.21,.28),le=ae.smoothstep(Math.abs(W[te]),.075,.134)*(1-ae.smoothstep(Math.abs(W[te+1]-1.2),.065,.12)),de=e.suffix?ae.smoothstep(-W[te+2],.03,.06)*ae.smoothstep(Math.abs(W[te]),.06,.1)*ae.smoothstep(W[te+1],1.18,1.24):0,re=((e.suffix?.005:.0022)*Q-.01*(1-Q)+le*.007+de*.004)*B;for(let we=te;we<te+3;we++)Z.array[we]+=j[we]*re}k===r[1].geo&&ju(Z.array,B,P.support,!0),Z.needsUpdate=!0,sn(k),Xi(k),Z===C.position&&fs(E,p.normal.array,C.normal.array)}f1(r[1].geo,B),b(r[1].geo.attributes.position.array,r[1].geo.attributes.normal.array,B),Br(r[1].geo,r[2].geo,B),i.refreshSeat();let[O,F,V]=w;i.seatFit=Hm(i,F,[[O,!1],[V,!0]])},i.applyStyle(t),i.fit({}),i}var ps=(i,e,t,n,s,r)=>{i.fillStyle=e,i.fillRect(t,n,s,r)},Et=(i,e,t,...n)=>{i.strokeStyle=e,i.lineWidth=t,i.beginPath(),n.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.stroke()},Zi=(i,e,...t)=>{i.fillStyle=e,i.beginPath(),t.forEach(([n,s],r)=>r?i.lineTo(n,s):i.moveTo(n,s)),i.closePath(),i.fill()},Gr=(i,e,t,n,s)=>{i.fillStyle=e,i.beginPath(),i.arc(t,n,s,0,7),i.fill()},d1=(i,e,t,n,s)=>Zi(i,e,...Array.from({length:10},(r,o)=>{let a=o*Math.PI/5,l=o%2?s*.42:s;return[t+l*Math.sin(a),n-l*Math.cos(a)]})),cf=(i,e,t,n,s)=>{for(let r=0;r<5;r++){let o=r*Math.PI*.4;Gr(i,e,t+s*.62*Math.sin(o),n-s*.62*Math.cos(o),s*.46)}Gr(i,"#f3cf62",t,n,s*.3)},Qo=(i,e,t,n,s,r,o=.055)=>{for(let a=0;a<r;a++)Gr(i,e,t,n+(s-n)*a/(r-1),o)},Nt="#d9a531",Ac="#4a2f20",ji="#f3f1ea",Hr={color:"#f6f4ee",kind:"fur"},wi={hero:{label:"Superhero",legs:[[-1,"#17766f"],[.6,"#f0a63a"]],shoes:"#f0a63a",top:{base:"#17766f",sleeve:[[-1,"#17766f"],[.72,"#f0a63a"]],front(i,e){Zi(i,"#5b3a9c",[-1.6,0],[1.6,0],[1.6,.42],[0,1.3],[-1.6,.42]),d1(i,"#ffe9a8",0,.72,.36),Et(i,"#f0a63a",.07,[-1.6,.42],[0,1.3],[1.6,.42])},back(i){}},extras:[{name:"cape",color:"#6a3fb5",make:i=>i.cape(4.1*i.s)},{name:"belt",color:"#f0a63a",make:i=>i.belt(i.waist,.2*i.s)},{name:"cuff-left",color:"#5b3a9c",make:i=>i.band("Left",.55*i.s,.09*i.s)},{name:"cuff-right",color:"#5b3a9c",make:i=>i.band("Right",.55*i.s,.09*i.s)}]},santa:{label:"Santa",legs:[[-1,"#b3202a"],[.74,"#221d1d"]],shoes:"#221d1d",top:{base:"#b3202a",sleeve:[[-1,"#b3202a"]],front(i,e){ps(i,ji,-.13,0,.26,e),Qo(i,"#2b2323",0,.75,1.5,3)},back(){}},extras:[{name:"coat",color:"#b3202a",make:i=>i.skirt(i.waist,i.hem-.55*i.s,.12)},{name:"hem",...Hr,make:i=>i.hemFur(i.hem-.55*i.s,.12,i.waist)},{name:"belt",color:"#221d1d",kind:"leather",make:i=>i.belt()},{name:"buckle",color:Nt,kind:"metal",make:i=>i.buckle()},{name:"collar",...Hr,make:i=>i.collar(.13*i.s)},{name:"cuff-left",...Hr,make:i=>i.cuff("Left")},{name:"cuff-right",...Hr,make:i=>i.cuff("Right")},{name:"hat",color:"#b3202a",make:i=>i.droop(i.dome(i.brow+.05*i.s,2.1*i.s,{point:.8}),i.scalp-.1*i.s,.85*i.s)},{name:"hat-fur",...Hr,make:i=>i.headFur(i.brow+.05*i.s,.15*i.s)},{name:"pompom",...Hr,make:i=>{let e=i.brow+2.15*i.s;return i.ball(.85*i.s,e-.527*i.s,i.skull.o.z-.21*i.s,.2*i.s,.14)}}]},pirate:{label:"Pirate",legs:[[-1,"#ded3b8"],[.52,"#33241c"]],shoes:"#33241c",top:{base:"#8f2430",sleeve:[[-1,"#8f2430"],[.76,Nt],[.79,"#25304f"]],front(i,e){Zi(i,ji,[-.36,0],[.36,0],[.24,e],[-.24,e]),Et(i,Nt,.07,[-.42,0],[-.28,e]),Et(i,Nt,.07,[.42,0],[.28,e]),Qo(i,Nt,-.52,.75,2.3,5),Qo(i,Nt,.52,.75,2.3,5),Et(i,"#c9c2b2",.03,[0,.4],[0,e]),Et(i,Ac,.17,[-.9,.25],[.85,2.5])},back(i,e){Et(i,Ac,.17,[.9,.25],[-.85,2.5]),Et(i,Nt,.05,[0,1.2],[0,e])}},extras:[{name:"coat",make:i=>i.skirt(i.waist,i.hem-1.1*i.s,.2,11),draw(i,e,t){i.fillStyle="#8f2430",i.fillRect(0,0,e,t),i.fillStyle=Nt,i.fillRect(0,t*.93,e,t*.035);for(let n of[0,e-e*.045])i.fillStyle=ji,i.fillRect(n,0,e*.045,t);for(let n of[e*.045,e*.947])i.fillStyle=Nt,i.fillRect(n,0,e*.008,t)}},{name:"belt",color:Ac,kind:"leather",make:i=>i.belt()},{name:"buckle",color:Nt,kind:"metal",make:i=>i.buckle()},{name:"hat",color:"#2a2226",make:i=>i.dome(i.brow+.05*i.s,1.05*i.s)},{name:"brim",color:"#2a2226",make:i=>i.brim(i.brow+.06*i.s,.52*i.s,(e,t)=>i.s*t**1.2*(.42-.4*Math.cos(3*e)))},{name:"hat-band",color:Nt,kind:"metal",make:i=>i.headband(i.brow+.13*i.s,.1*i.s,.035*i.s,.045*i.s)}]},chef:{label:"Chef",legs:[[-1,"#3b3d46"]],shoes:"#26262a",top:{base:ji,sleeve:[[-1,ji],[.8,"#c23b3b"],[.83,ji]],front(i,e){Et(i,"#c9c6bd",.035,[.42,.3],[.42,e]),Qo(i,"#2f2f36",-.36,.7,2,5,.065),Qo(i,"#2f2f36",.36,.7,2,5,.065),Zi(i,"#c23b3b",[-.33,.2],[.33,.2],[.12,.55],[-.12,.55]),Zi(i,"#a52f30",[-.1,.45],[.1,.45],[.17,.82],[-.17,.82])},back(){}},extras:[{name:"apron",make:i=>i.skirt(i.waist,i.hem-1.2*i.s,.07,10),draw(i,e,t){for(let n=0;n<24;n++)for(let s=0;s<8;s++)i.fillStyle=(n+s)%2?"#f5f2ec":"#c8413f",i.fillRect(n*e/24,s*t/8,e/24+1,t/8+1)}},{name:"belt",color:ji,make:i=>i.belt(i.waist,.16*i.s,.03*i.s)},{name:"hat-band",color:ji,make:i=>i.headband(i.brow+.25*i.s,.42*i.s,.03*i.s,.04*i.s)},{name:"hat",color:"#fbfaf5",make:i=>i.puff(i.brow+.44*i.s,1.05*i.s)}]},knight:{label:"Knight",legs:[[-1,"#8d949e"],[.45,"#c5ccd6"],[.53,"#8d949e"]],shoes:"#8d949e",top:{base:"#8d949e",sleeve:[[-1,"#c5ccd6"],[.22,"#8d949e"],[.47,"#c5ccd6"],[.56,"#8d949e"],[.78,"#c5ccd6"]],front(i,e){Zi(i,"#e9ebee",[-.8,.2],[.8,.2],[.86,e],[-.86,e]),ps(i,"#b72b33",-.13,.75,.26,1.25),ps(i,"#b72b33",-.48,1.05,.96,.26),Et(i,Nt,.06,[-.8,.2],[-.86,e]),Et(i,Nt,.06,[.8,.2],[.86,e])},back(i,e){Zi(i,"#e9ebee",[-.8,.1],[.8,.1],[.86,e],[-.86,e])}},extras:[{name:"tabard",make:i=>i.skirt(i.waist,i.hem-.85*i.s,.1),draw(i,e,t){i.fillStyle="#e9ebee",i.fillRect(0,0,e,t),i.fillStyle=Nt,i.fillRect(0,t*.92,e,t*.04)}},{name:"belt",color:Ac,kind:"leather",make:i=>i.belt()},{name:"buckle",color:Nt,kind:"metal",make:i=>i.buckle()},{name:"helmet",color:"#c3cad4",kind:"metal",make:i=>i.dome(i.brow,.8*i.s)},{name:"helmet-band",color:Nt,kind:"metal",make:i=>i.headband(i.brow+.05*i.s,.14*i.s,.03*i.s,.045*i.s)},{name:"plume",color:"#b72b33",kind:"fur",make:i=>i.plume(i.brow,.8*i.s)}]},space:{label:"Astronaut",legs:[[-1,"#eef0f2"],[.5,"#e8792c"],[.55,"#eef0f2"]],shoes:"#d5d9de",top:{base:"#eef0f2",sleeve:[[-1,"#eef0f2"],[.3,"#2f78c4"],[.36,"#eef0f2"],[.8,"#e8792c"]],front(i,e){ps(i,"#c9ced5",-.45,1.05,.9,.62),ps(i,"#28344a",-.4,1.1,.8,.52),Gr(i,"#e84e3c",-.23,1.24,.07),Gr(i,"#f2c23a",0,1.24,.07),Gr(i,"#4fc06a",.23,1.24,.07),ps(i,"#7fd3ef",-.28,1.4,.56,.12),Et(i,"#e8792c",.09,[-.75,.2],[-.62,e]),Et(i,"#e8792c",.09,[.75,.2],[.62,e])},back(i,e){Et(i,"#e8792c",.09,[-.75,.2],[-.62,e]),Et(i,"#e8792c",.09,[.75,.2],[.62,e])}},extras:[{name:"ring",color:"#c3cad4",kind:"metal",make:i=>i.collar(.1*i.s)},{name:"belt",color:"#c9ced5",make:i=>i.belt(i.waist,.2*i.s)},{name:"pack",color:"#dfe3e8",make:i=>i.pack()},{name:"cuff-left",color:"#c3cad4",kind:"metal",make:i=>i.band("Left")},{name:"cuff-right",color:"#c3cad4",kind:"metal",make:i=>i.band("Right")}]},wolf:{label:"Wolf",legs:[[-1,"#6f7b92"],[.8,"#dfe3ea"]],shoes:"#59647a",top:{base:"#6f7b92",sleeve:[[-1,"#6f7b92"],[.82,"#dfe3ea"]],front(i,e){i.fillStyle="#dfe3ea",i.beginPath(),i.ellipse(0,e*.62,.55,e*.42,0,0,7),i.fill()},back(){}},extras:[{name:"collar",color:"#dfe3ea",kind:"fur",make:i=>i.collar(.19*i.s)},{name:"cuff-left",color:"#dfe3ea",kind:"fur",make:i=>i.cuff("Left",.11*i.s)},{name:"cuff-right",color:"#dfe3ea",kind:"fur",make:i=>i.cuff("Right",.11*i.s)},{name:"ears",color:"#6f7b92",kind:"fur",make:i=>i.ears()},{name:"tail",color:"#6f7b92",kind:"fur",make:i=>i.tail()}]},angel:{label:"Angel",legs:[[-1,"#f4f2ec"]],shoes:"#e8dcb4",top:{base:"#f7f5ef",sleeve:[[-1,"#f7f5ef"],[.84,Nt]],front(i,e){Et(i,"#8fc3e8",.24,[-.85,.25],[.7,2.6]),Et(i,Nt,.05,[-.98,.33],[.57,2.68])},back(i,e){Et(i,"#8fc3e8",.24,[.85,.25],[-.7,2.6])}},extras:[{name:"robe",make:i=>i.skirt(i.waist,i.hem-1.5*i.s,.2,12),draw(i,e,t){i.fillStyle="#f7f5ef",i.fillRect(0,0,e,t),i.fillStyle=Nt,i.fillRect(0,t*.93,e,t*.03)}},{name:"belt",color:Nt,kind:"metal",make:i=>i.belt(i.waist,.12*i.s,.035*i.s)},{name:"wings",make:i=>i.wings(),draw(i,e,t){let n=i.createLinearGradient(0,t,0,0);n.addColorStop(0,"#ffffff"),n.addColorStop(1,"#bcd0ea"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#a9bdd8",i.lineWidth=5,i.beginPath(),i.moveTo(e/2,0),i.lineTo(e/2,t),i.stroke()}},{name:"halo",color:"#ffd75e",kind:"glow",make:i=>i.halo()}]},kimono:{label:"Kimono",legs:[[-1,"#f1e6e4"]],shoes:"#7c2b45",top:{base:"#c63a6b",sleeve:[[-1,"#c63a6b"]],front(i,e){for(let[t,n]of[[-.75,.8],[.72,1.25],[-.6,1.7]])cf(i,"#fbd9e4",t,n,.17);Zi(i,ji,[-.42,0],[.42,0],[0,1.05]),Et(i,"#f6e3b6",.15,[.42,0],[-.35,1.75]),Et(i,"#f6e3b6",.15,[-.42,0],[.02,1.05])},back(i,e){for(let[t,n]of[[-.5,.7],[.55,1],[0,1.5]])cf(i,"#fbd9e4",t,n,.2)}},extras:[{name:"robe",make:i=>i.skirt(i.waist,i.floor+.6*i.s,.025,14),draw(i,e,t){i.fillStyle="#c63a6b",i.fillRect(0,0,e,t);for(let n=0;n<16;n++)cf(i,"#fbd9e4",n*.381966%1*e,t*(.25+.62*(n/16)),t*.055);i.fillStyle="#f6e3b6",i.fillRect(0,t*.96,e,t*.04),i.fillRect(e*.035,0,e*.012,t)}},{name:"obi",color:Nt,make:i=>i.belt(i.waist+.12*i.s,.62*i.s,.06*i.s)},{name:"cord",color:"#8a2546",make:i=>i.belt(i.waist+.12*i.s,.08*i.s,.1*i.s)},{name:"sleeve-left",color:"#c63a6b",make:i=>i.bell("Left")},{name:"sleeve-right",color:"#c63a6b",make:i=>i.bell("Right")}]},hoodie:{label:"Hoodie",legs:[[-1,"#3a4252"]],shoes:"#eceff2",top:{base:"#e07b2e",sleeve:[[-1,"#e07b2e"],[.86,"#bd6222"]],front(i,e){Zi(i,"#cb6c26",[-.5,e-1.35],[.5,e-1.35],[.74,e-.72],[.74,e-.35],[-.74,e-.35],[-.74,e-.72]),Et(i,"#b45d20",.03,[-.5,e-1.35],[-.74,e-.72]),Et(i,"#b45d20",.03,[.5,e-1.35],[.74,e-.72]),Et(i,"#fbf4ea",.05,[-.17,.42],[-.2,1.15]),Et(i,"#fbf4ea",.05,[.17,.42],[.2,1.05]),ps(i,"#bd6222",-1.5,e-.2,3,.3)},back(i,e){ps(i,"#bd6222",-1.5,e-.2,3,.3)}},extras:[{name:"hood",color:"#e07b2e",make:i=>i.collar(.2*i.s)}]}};var Pe=40,ea=ae.smoothstep,qs=ae.clamp,p1=/^(Left|Right)(Arm|ForeArm|Hand|Finger|Wrist)/,hf=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)};function m1(i,e){let{bones:t,boneInverses:n}=e.top.skeleton,s=new Map(t.map((f,d)=>[f.name,d])),r=f=>new z().setFromMatrixPosition(n[s.get(f)].clone().invert()),o=t.map(f=>{for(let d=f;d;d=d.parent)if(p1.test(d.name))return d.name.startsWith("Left")?1:-1;return 0}),a=(f,d)=>{let m=0;for(let v=0;v<4;v++)m+=o[f.skinIndex.getComponent(d,v)]*f.skinWeight.getComponent(d,v);return m},l=r("LeftArm").x,c=r("Hips"),h=-1/0,u=1/0;{let f=e.top.geometry.attributes,d=f.position;for(let m=0;m<d.count;m++)Math.abs(a(f,m))<.3&&(h=Math.max(h,d.getY(m)),u=Math.min(u,d.getY(m)))}return{index:s,joint:r,armOf:a,s:l,hips:c,top:h,hem:u,length:(h-u)/l,floor:Math.min(r("LeftToeBase").y,r("LeftFoot").y)}}function ta(i,{o:e,a:t,u:n,v:s},r,o){let a=new Float32Array(Pe),l=new z,c=[0,1,2].map(()=>[0,0,0]);for(let u of i){let f=u.geometry.attributes,d=u.geometry.index.array;for(let m=0;m<d.length;m+=3){let v=0,x=!1;for(let g=0;g<3;g++){let S=d[m+g];l.fromBufferAttribute(f.position,S).sub(e);let C=c[g];C[0]=l.dot(t)-r,C[0]>0&&v++,C[1]=l.dot(n),C[2]=l.dot(s),o&&!o(f,S)&&(x=!0)}if(x||v===0||v===3)continue;let p=[];for(let g=0;g<3;g++){let S=c[g],C=c[(g+1)%3];if(S[0]>0!=C[0]>0){let T=S[0]/(S[0]-C[0]);p.push([S[1]+(C[1]-S[1])*T,S[2]+(C[2]-S[2])*T])}}if(p.length<2)continue;let[[y,_],[w,M]]=p,b=Math.ceil(Math.hypot(w-y,M-_)/.004)+1;for(let g=0;g<=b;g++){let S=y+(w-y)*g/b,C=_+(M-_)*g/b,T=Math.round(Math.atan2(S,C)/(2*Math.PI)*Pe+Pe)%Pe;a[T]=Math.max(a[T],Math.hypot(S,C))}}}let h=a.reduce((u,f)=>u+(f>0),0);if(a.some(u=>u)){let u=Array.from(a);for(let f=0;f<Pe;f++)if(!u[f]){let d=1,m=1;for(;!u[(f-d+Pe)%Pe];)d++;for(;!u[(f+m)%Pe];)m++;a[f]=(u[(f-d+Pe)%Pe]*m+u[(f+m)%Pe]*d)/(d+m)}}return Object.assign(a,{hits:h})}function g1(i,e){let t=i.attributes.position,n=i.index.array,s=a=>[t.getX(a),t.getY(a),t.getZ(a)].map(l=>Math.round(l*1e5)).join(),r=new Map;for(let a=0;a<n.length;a+=3)for(let l=0;l<3;l++){let c=n[a+l],h=n[a+(l+1)%3],u=[s(c),s(h)].sort().join("/");r.set(u,r.has(u)?null:[c,h])}let o=[];for(let a of r.values())if(a){let[l,c]=a.map(h=>[t.getX(h),t.getY(h),t.getZ(h)]);if(e(l)&&e(c))for(let h=0;h<4;h++)o.push(l.map((u,f)=>u+(c[f]-u)*h/4))}return o}var Ec=(i,e=1)=>{for(;e--;)i=i.map((t,n)=>Math.max(t,(i[(n+Pe-1)%Pe]+i[(n+1)%Pe])/2));return i};function Tn(i,e,{jitter:t=0}={}){let n=[],s=[],r=[],o=e.length,a=Pe+1;for(let[l,[c,h]]of e.entries())for(let u=0;u<=Pe;u++){let f=u%Pe,d=f/Pe*2*Math.PI,m=(typeof h=="number"?h:h[f])*(1+t*(hf(l*Pe+f)-.5)),v=c+t*.02*(hf(l*Pe+f+911)-.5);for(let x of"xyz")n.push(i.o[x]+i.a[x]*v+i.u[x]*m*Math.sin(d)+i.v[x]*m*Math.cos(d));s.push(u/Pe,1-l/(o-1))}for(let l=0;l<o-1;l++)for(let c=0;c<Pe;c++){let h=l*a+c,u=h+1,f=h+a,d=f+1;r.push(h,f,u,u,f,d)}return{p:n,uv:s,index:r}}function jm(i,e,t=0){let n={o:i,a:new z(0,1,0),u:new z(1,0,0),v:new z(0,0,1)};return Tn(n,Array.from({length:10},(s,r)=>{let o=Math.PI*r/9;return[e*Math.cos(o),e*Math.sin(o)+1e-4]}),{jitter:t})}var Rc=i=>{let e={p:[],uv:[],index:[]};for(let t of i){let n=e.p.length/3;e.p.push(...t.p),e.uv.push(...t.uv),e.index.push(...t.index.map(s=>s+n))}return e};function Zm(i,e){let t=m1(i,e),{s:n,hips:s,joint:r}=t,o=new z(0,1,0),a=new z(1,0,0),l=new z(0,0,1),c=s.z,h={o:new z(0,0,c),a:o,u:a,v:l},u=[e.top,e.bottom].filter(Boolean),f=(T,R)=>Math.abs(t.armOf(T,R))<.35,d=[e.head,e.hair].filter(Boolean),m={o:new z(0,0,r("Head").z+.02*n/.16),a:o,u:a,v:l},v=(T,R=0)=>Ec(ta(u,h,T,f)).map(A=>A+R),x=T=>{let R=Ec(ta(d,m,T),2),A=Math.max(R[Pe/4],R[3*Pe/4]);return R.map(E=>Math.min(E,A*1.38))},p=(T,R=0)=>{let A=x(T);if(T>C.brow){let E=x(C.brow);A=A.map((I,P)=>Math.max(I,E[P]))}return A.map(E=>E+R)},y=r("LeftEye").y,_=Math.max(...d.map(T=>{let R=T.geometry.attributes.position,A=-9;for(let E=0;E<R.count;E++)A=Math.max(A,R.getY(E));return A})),w=(T,R,A,E,I)=>Tn(T,[[R-E/2,A],[R-E/2,A.map(P=>P+I)],[R+E/2,A.map(P=>P+I)],[R+E/2,A]]),M=(T,R,A,E,I=.12)=>Tn(T,Array.from({length:8},(P,N)=>{let L=2*Math.PI*N/7;return[R-E*Math.cos(L),A.map(B=>B+E*.55-E*Math.sin(L)*1)]}),{jitter:I}),b=(T,R)=>{let A=r(T+"ForeArm"),E=R?A.clone().sub(r(T+"Arm")):r(T+"Hand").sub(A),I=E.length();E.normalize();let P=new z(0,0,1).addScaledVector(E,-E.z).normalize(),N=new z().crossVectors(E,P);return{frame:{o:A,a:E,u:N,v:P},long:I,sign:T==="Left"?1:-1}},g=T=>{for(let R of[0,1]){let{frame:A,long:E,sign:I}=b(T,R),P=(O,F)=>t.armOf(O,F)*I>.6,N=O=>Ec(ta([e.top],A,O,P)),L=R?-.8*E:0,B=R?0:E;for(;B>L&&ta([e.top],A,B,P).hits<.7*Pe;)B-=.03*E;if(B>L||R)return{frame:A,long:E,end:B,ringAt:N,short:!!R}}},S=T=>t.top-T*n,C={...t,at:S,waist:qs(r("Spine").y,t.hem+.25*n,t.top),eye:y,scalp:_,torso:h,skull:m,belt:(T=C.waist,R=.24*n,A=.05*n)=>({...w(h,T,v(T,.012*n),R,A),rule:"near"}),buckle(T=C.waist,R=.16*n,A=.17*n){let E=v(T)[0]+.075*n,I=c+E,P=.045*n,N=(L,B,O,F)=>({p:[L,O,I,B,O,I,B,F,I,L,F,I],uv:[0,0,1,0,1,1,0,1],index:[0,1,2,0,2,3]});return{...Rc([N(-R,R,T+A-P,T+A),N(-R,R,T-A,T-A+P),N(-R,-R+P,T-A+P,T+A-P),N(R-P,R,T-A+P,T+A-P)]),rule:"near"}},skirt(T,R,A,E=9){let I=[],P=null;for(let N=0;N<E;N++){let L=N/(E-1),B=ae.lerp(T,R,L),O=v(B,.055*n),F=I[0]?.[1],V=Ec(O,3);F&&(V=V.map((k,W)=>Math.max(k,F[W]+A*(T-B),P[W]))),I.push([B,V]),P=V}return{...Tn(h,I.map(([N,L],B)=>[N,L.map((O,F)=>O+.035*n*(B/(E-1))**1.5*Math.sin(F/Pe*2*Math.PI*10))])),rule:"skirt",y0:T,y1:R}},hemFur:(T,R,A,E=.12*n)=>{let I=C.skirt(A,T,R),P=new Float32Array(Pe),N=(Pe+1)*8;for(let L=0;L<Pe;L++)P[L]=Math.hypot(I.p[3*(N+L)],I.p[3*(N+L)+2]-c);return{...M(h,T,P,E),rule:"skirt",y0:A,y1:T}},cuff:(T,R=.13*n)=>{let{frame:A,end:E,ringAt:I}=g(T),P=E-R*.6;return{...M(A,P,I(P),R),rule:"near"}},band:(T,R=.12*n,A=.12*n)=>{let{frame:E,end:I,ringAt:P,short:N}=g(T),L=I-(N?A*.7:R);return{...w(E,L,P(L).map(B=>B+.01*n),A,.035*n),rule:"near"}},bell(T,R=.75*n){let{frame:A,long:E,end:I,ringAt:P}=g(T),N=Math.min(-.1*E,I-.3*E),L=new z(0,-1,0).addScaledVector(A.a,A.a.y).normalize(),B=L.dot(A.u),O=L.dot(A.v),F=[];for(let V=0;V<8;V++){let k=V/7,W=ae.lerp(N,I-.02*n,k),G=P(W);F.push([W,G.map((j,Z)=>{let te=Z/Pe*2*Math.PI,Q=Math.max(0,Math.sin(te)*B+Math.cos(te)*O);return j+.03*n+R*k*Q**3+.08*n*k})])}return{...Tn(A,F),rule:"near"}},collar(T=.16*n){let R=new z(0,0,r("Neck").z),A=new Float32Array(Pe),E=new Float32Array(Pe),I=new Float32Array(Pe);for(let[F,V,k]of g1(e.top.geometry,W=>Math.abs(W[0])<.8*n&&W[1]>r("Neck").y-.9*n)){let W=Math.round(Math.atan2(F,k-R.z)/(2*Math.PI)*Pe+Pe)%Pe;A[W]+=Math.hypot(F,k-R.z),E[W]+=V,I[W]++}for(let F=0;F<Pe;F++)I[F]&&(A[F]/=I[F],E[F]/=I[F]);let P=F=>{let V=F.slice();for(let k=0;k<Pe;k++)if(!I[k]){let W=1,G=1;for(;!I[(k-W+Pe)%Pe]&&W<Pe;)W++;for(;!I[(k+G)%Pe]&&G<Pe;)G++;V[k]=(F[(k-W+Pe)%Pe]*G+F[(k+G)%Pe]*W)/(W+G)}return V},N=P(A),L=P(E),B=[];for(let F=0;F<8;F++){let V=2*Math.PI*F/7;B.push([-T*.8*Math.cos(V)+T*.25,N.map(k=>k+T*.45-T*.8*Math.sin(V))])}let O=Tn({o:R,a:o,u:a,v:l},B,{jitter:.05});for(let F=0;F<B.length;F++)for(let V=0;V<=Pe;V++)O.p[3*(F*(Pe+1)+V)+1]+=(L[(V+Pe-1)%Pe]+2*L[V%Pe]+L[(V+1)%Pe])/4;return{...O,rule:"near"}},cape(T,R=1){let I=[],P=[],N=[],L=e.top.geometry.attributes,B=j=>{let Z=-9,te=0;for(let Q=0;Q<L.position.count;Q++)Math.abs(L.position.getX(Q)-j)<.16*n&&L.position.getY(Q)>Z&&(Z=L.position.getY(Q),te=L.position.getZ(Q));return[Z,te]},O=[...u,e.hair].filter(Boolean),F=j=>{let Z=9;for(let te of O){let Q=te.geometry.attributes;for(let le=0;le<Q.position.count;le++)Math.abs(Q.position.getY(le)-j)<.12*n&&Math.abs(Q.position.getX(le))<.9*n&&f(Q,le)&&(Z=Math.min(Z,Q.position.getZ(le)))}return Z},V=t.top,k=V-.3*n,W=0,G=Array.from({length:16},(j,Z)=>{if(!Z)return 0;let te=ae.lerp(k,k-T,(Z-1)/14),Q=F(te);return W=Z===1?Q:Math.min(W,Q===9?W:Q),W-.07*n});for(let j=0;j<16;j++)for(let Z=0;Z<15;Z++){let te=Z/14*2-1,Q=j?(j-1)/14:0,le=te*n*(.86+.32*Q)*R;if(j)I.push(le,k-T*Q-.12*n*te*te*(1-Q),G[j]+.22*n*te*te*(1-Q)-.1*n*Q+.05*n*Q*Math.cos(te*13));else{let[de,re]=B(le*.9);I.push(le*.9,de+.02*n,re+.05*n)}P.push(Z/14,1-j/15)}for(let j=0;j<15;j++)for(let Z=0;Z<14;Z++){let te=j*15+Z;N.push(te,te+1,te+15,te+1,te+15+1,te+15)}return{p:I,uv:P,index:N,rule:"chest",hinge:{bone:"Spine2",y:k,z:G[1],drop:T}}},tail(T=2.1*n){let R=t.hem+.35*n,A=v(R)[Pe/2],E=new z(0,R,c-A*.92),I=new z(0,-.86,-.5).normalize(),P=a,N=new z().crossVectors(I,P),L=Array.from({length:12},(B,O)=>{let F=O/11;return[F*T,n*(.09+.24*Math.sin(Math.PI*Math.min(1,F*1.02))**.8*(1-.25*F))*(O===11?.05:1)]});return{...Tn({o:E,a:I,u:P,v:N},L,{jitter:.08}),rule:"hips",hinge:{bone:"Hips",y:R,z:E.z,drop:T*.86,wag:.22}}},wings(T=2.7*n){let R=[],A=C.back(1.15)-.12*n,E=S(1.05);for(let I of[-1,1])for(let P=0;P<2;P++)for(let N=0;N<9-P;N++){let L=N/(8-P),B=ae.lerp(1.12,-1.05,L),O=T*(P?.5:.95)*(1-.42*L),F=.27*n*(P?.9:1.1),V=6,k=[],W=[],G=[],j=I*(.16+.5*(1-L))*n,Z=E+(.7-.95*L)*n,te=Math.cos(B)*I,Q=Math.sin(B);for(let le=0;le<=V;le++){let de=le/V,re=F*Math.sin(Math.PI*Math.min(1,.18+de*.82))**.7;for(let we of[-1,0,1])k.push(j+te*O*de-Q*re*we,Z+Q*O*de+te*re*we,A-.025*n*N-.3*n*de*de-(P?.1*n:0)-(we?0:.04*n)),W.push(we*.5+.5,de)}for(let le=0;le<V;le++)for(let de=0;de<2;de++){let re=le*3+de;G.push(re,re+1,re+3,re+1,re+4,re+3)}R.push({p:k,uv:W,index:G})}return{...Rc(R),rule:"chest"}},back:T=>{let R=ta(u,h,S(T),f);return c-R[Pe/2]},pack(){let T=C.back(1.1),R=S(1.25),A=.55*n,E=.68*n,I=.42*n,P=[[-E,.001],[-E,.93],[-E*.93,1],[E*.93,1],[E,.93],[E,.001]],N=Array.from({length:Pe},(L,B)=>{let O=B/Pe*2*Math.PI,F=Math.sin(O),V=Math.cos(O),k=(Math.abs(F)**5+Math.abs(V)**5)**(-1/5);return Math.hypot(F*k*A,V*k*I/2)});return{...Tn({o:new z(0,R,T-I/2+.02*n),a:o,u:a,v:l},P.map(([L,B])=>[L,Float32Array.from(N,O=>O*B)])),rule:"chest"}},brow:y+.27*n,dome(T,R,{shrink:A=0,extra:E=.075*n,point:I=0}={}){let P=p(T,E),N=Math.max(_+.05*n,T+R),L=[[T,P]];for(let B=1;B<=9;B++){let O=B/9,F=T+(N-T)*(I?O:Math.sin(O*Math.PI/2)),V=x(Math.min(F,_-.02*n)).map(W=>W+E),k=I?(1-O)**I:Math.max(0,1-O**2.6)**.5;L.push([F,B===9?1e-4:P.map((W,G)=>F<_-.02*n?Math.max(W*k*(1-A*O),V[G]):W*k)])}return{...Tn(m,L),rule:"head",top:N}},headband:(T,R,A=.05*n,E=.03*n)=>({...w(m,T,p(T,E),R,A),rule:"head"}),headFur:(T,R=.13*n)=>({...M(m,T,p(T,0),R),rule:"head"}),brim(T,R,A){let E=p(T,.03*n),I=[];for(let N=0;N<5;N++){let L=N/4;I.push([T,E.map((B,O)=>B+R*L)])}let P=Tn(m,I);for(let N=0;N<5;N++)for(let L=0;L<=Pe;L++)P.p[3*(N*(Pe+1)+L)+1]+=A(L/Pe*2*Math.PI,N/4);return{...P,rule:"head"}},puff(T,R){let A=p(T,.03*n),E=[];for(let I=0;I<=10;I++){let P=I/10,N=1+.42*Math.sin(Math.PI*Math.min(1,P*1.05))**.8;E.push([T+R*P,I===10?1e-4:A.map((L,B)=>L*N*(P>.75?Math.sqrt(Math.max(.02,1-((P-.75)/.25)**2)):1)*(1+.045*Math.sin(B/Pe*2*Math.PI*8)*P))])}return{...Tn(m,E),rule:"head"}},droop(T,R,A){for(let E=0;E<T.p.length;E+=3){let I=Math.max(0,(T.p[E+1]-R)/(T.top-R));T.p[E]+=A*I*I,T.p[E+1]-=A*.62*I**3,T.p[E+2]-=A*.25*I*I}return T},ball:(T,R,A,E,I=0,P="head")=>({...jm(new z(T,R,A),E,I),rule:P}),ears(){let T=[];for(let R of[-1,1]){let A=_-.16*n,E=new z(R*.38*n,A,m.o.z+.02*n),I=new z(R*.28,1,.05).normalize(),P=new z(1,0,0).addScaledVector(I,-I.x).normalize(),N=new z().crossVectors(P,I);T.push(Tn({o:E,a:I,u:P,v:N},Array.from({length:6},(L,B)=>{let O=B/5;return[.55*n*O,Float32Array.from({length:Pe},(F,V)=>{let k=V/Pe*2*Math.PI;return n*(.24*Math.abs(Math.sin(k))+.09)*(1-O)**.75*(Math.cos(k)>0?.75:1)+1e-4})]})))}return{...Rc(T),rule:"head"}},halo(){let T=.62*n,R=.05*n,A={o:new z(0,_+.38*n,m.o.z),a:o,u:a,v:l};return{...Tn(A,Array.from({length:9},(E,I)=>{let P=2*Math.PI*I/8;return[R*Math.sin(P),T+R*Math.cos(P)]})),rule:"head"}},plume(T,R){let A=[],E=Math.max(_+.05*n,T+R)-T,I=p(T,.04*n)[Pe/2];for(let P=0;P<9;P++){let N=ae.lerp(.5,-1.25,P/8);A.push(jm(new z(0,T+(E+.1*n)*Math.cos(N),m.o.z+(I+.06*n)*Math.sin(N)),.16*n*(1-.3*Math.abs(P/8-.4)),.25))}return{...Rc(A),rule:"head"}}};return C}function x1(i,e,t){let n=i.p.length/3,s=new Uint16Array(4*n),r=new Float32Array(4*n),{index:o}=e,a={head:"Head",chest:"Spine2",hips:"Hips"}[i.rule],l=t.top.geometry.attributes,c=t.bottom?.geometry.attributes;for(let h=0;h<n;h++){let u=i.p[3*h],f=i.p[3*h+1],d=i.p[3*h+2];if(a){s[4*h]=o.get(a),r[4*h]=1;continue}let m=1/0,v,x=0;for(let M of i.rule==="skirt"?[l]:[l,c])if(M)for(let b=0;b<M.position.count;b++){let g=(M.position.getX(b)-u)**2+(M.position.getY(b)-f)**2+(M.position.getZ(b)-d)**2;g<m&&(m=g,v=M,x=b)}let p=new Map,y=(M,b)=>{b>0&&p.set(M,(p.get(M)||0)+b)};if(i.rule==="skirt"){let M=qs((i.y0-f)/(i.y0-Math.min(i.y1,e.hips.y-.9*e.s)),0,1),b=ea(d,e.hips.z-.2*e.s,e.hips.z+.35*e.s),g=(.72+.26*b)*ea(M,.22-.12*b,.95-.4*b),S=ea(u,-.55*e.s,.55*e.s),C=e.joint("LeftLeg").y,T=.8*ea(C-f,-.12*e.s,.7*e.s),R=1-ea(M,0,.3);for(let A=0;A<4;A++)y(v.skinIndex.getComponent(x,A),v.skinWeight.getComponent(x,A)*R);y(o.get("Hips"),(1-R)*(1-g));for(let[A,E]of[["Left",S],["Right",1-S]])y(o.get(A+"UpLeg"),(1-R)*g*E*(1-T)),y(o.get(A+"Leg"),(1-R)*g*E*T)}else for(let M=0;M<4;M++)y(v.skinIndex.getComponent(x,M),v.skinWeight.getComponent(x,M));let _=[...p].sort((M,b)=>b[1]-M[1]).slice(0,4),w=_.reduce((M,[,b])=>M+b,0);_.forEach(([M,b],g)=>{s[4*h+g]=M,r[4*h+g]=b/w})}return[s,r]}var uf=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function y1(i,e,t,n){let s=i.geometry,{position:r,uv:o,normal:a}=s.attributes,l=s.index.array,c=!t.front,h=n>1024?300:150,u=uf(n,n),f=u.getContext("2d"),d=f.createImageData(n,n),m=d.data,v=c?[]:[t.front,t.back||t.front].map(S=>{let C=uf(3*h,Math.ceil(e.length*h)+4),T=C.getContext("2d",{willReadFrequently:!0});return T.fillStyle=t.base,T.fillRect(0,0,C.width,C.height),T.scale(h,h),T.translate(1.5,0),T.lineCap=T.lineJoin="round",S(T,e.length),T.getImageData(0,0,C.width,C.height)}),x=S=>{let C=new Re(S).getHex();return[C>>16,C>>8&255,C&255]},p=(c?t.legs:t.sleeve).map(([S,C])=>[S,x(C)]),y=S=>{let C=p[0][1];for(let[T,R]of p)S>=T&&(C=R);return C},_=e.joint("LeftFoot").y,w=["Left","Right"].map(S=>{let C=e.joint(S+"Arm"),T=e.joint(S+"Hand").sub(C);return[C,T.divideScalar(T.lengthSq())]}),M=new z,b=Array.from({length:r.count},(S,C)=>{let T=r.getX(C),R=r.getY(C),A=r.getZ(C),E=c?0:e.armOf(s.attributes,C),[I,P]=w[E<0?1:0];return[T,R,a.getZ(C),c?(e.hips.y-R)/(e.hips.y-_):M.set(T,R,A).sub(I).dot(P),Math.abs(E)]});for(let S=0;S<l.length;S+=3){let[C,T,R]=[l[S],l[S+1],l[S+2]],A=o.getX(C)*n,E=o.getY(C)*n,I=o.getX(T)*n,P=o.getY(T)*n,N=o.getX(R)*n,L=o.getY(R)*n,B=(I-A)*(L-E)-(N-A)*(P-E);if(Math.abs(B)<1e-6)continue;let O=2.5*Math.max(Math.hypot(I-A,P-E),Math.hypot(N-I,L-P),Math.hypot(A-N,E-L))/Math.abs(B),F=b[C][2]+b[T][2]+b[R][2]<0?1:0;for(let V=Math.max(0,Math.floor(Math.min(E,P,L))-2);V<=Math.min(n-1,Math.max(E,P,L)+2);V++)for(let k=Math.max(0,Math.floor(Math.min(A,I,N))-2);k<=Math.min(n-1,Math.max(A,I,N)+2);k++){let W=((k+.5-A)*(L-E)-(N-A)*(V+.5-E))/B,G=((I-A)*(V+.5-E)-(k+.5-A)*(P-E))/B,j=1-W-G;if(j<-O||W<-O||G<-O)continue;let Z=4*(V*n+k),te=j>=0&&W>=0&&G>=0;if(m[Z+3]===255&&!te)continue;let Q=re=>j*b[C][re]+W*b[T][re]+G*b[R][re],le;if(c||Q(4)>.5)le=y(Q(3));else{let re=v[F],we=qs(Math.round((Q(0)/e.s*(F?-1:1)+1.5)*h),0,re.width-1),Ce=qs(Math.round((e.top-Q(1))/e.s*h),0,re.height-1),Ee=4*(Ce*re.width+we);le=[re.data[Ee],re.data[Ee+1],re.data[Ee+2]]}let de=.965+.05*hf(Z)+.012*((k+V)%4<2?1:-1);for(let re=0;re<3;re++)m[Z+re]=le[re]*de;m[Z+3]=te?255:254}}for(let S=3;S<m.length;S+=4)m[S]=255;f.putImageData(d,0,0);let g=new Dn(u);return g.colorSpace=yt,g.flipY=!1,g.anisotropy=4,g}function _1(i,e=512,t=256){let n=uf(e,t),s=n.getContext("2d");i(s,e,t);let r=new Dn(n);return r.colorSpace=yt,r.anisotropy=4,r}var v1={cloth:{roughness:.84},fur:{roughness:1},leather:{roughness:.55},metal:{roughness:.32,metalness:.75},glow:{roughness:.5,emissiveIntensity:.8}};function Cc(i,e,t,{small:n=!1}={}){let s=Zm(i,t),r=[t.top,t.bottom].map(M=>M?.geometry.index),{skeleton:o,bindMatrix:a}=t.top,l=[],c=[],h=n?1024:2048;for(let[M,b]of[[t.top,e.top],[t.bottom,e.legs&&{legs:e.legs}]])if(M&&b){let g=y1(M,s,b,b.front?h:Math.min(h,1024));l.push(g),Object.assign(M.material,{map:g}),M.material.color.set(16777215),b.metal&&Object.assign(M.material,{metalness:b.metal,roughness:.5}),M.material.needsUpdate=!0}t.shoes&&e.shoes&&(t.shoes.material.color.set(e.shoes),t.shoes.material.map=null,t.shoes.material.needsUpdate=!0);let u=e.extras.map(({make:M,color:b,kind:g="cloth",draw:S,name:C})=>{let T=M(s),R=new at,[A,E]=x1(T,s,t);R.setIndex(T.index),R.setAttribute("position",new ct(T.p,3)),R.setAttribute("uv",new ct(T.uv,2)),R.setAttribute("skinIndex",new ke(A,4)),R.setAttribute("skinWeight",new ke(E,4)),R.setAttribute("normal",new ke(new Float32Array(T.p.length),3));let I=ti(new bt({side:ut,color:S?"#ffffff":b,...v1[g]}));g==="glow"&&I.emissive.set(b),S&&(I.map=_1(S),l.push(I.map));let P=new Wt(R,I);P.name="mesh_costume-"+C,P.frustumCulled=!1,P.bind(o,a);let N={mesh:P,make:M,part:T,rest:Float32Array.from(T.p),swing:T.hinge&&{x:0,z:0,vx:0,vz:0}};return d(N),c.push(P),N}),f=u.find(M=>M.part.rule==="skirt"&&M.part.index.length>Pe*18*3)?.part;if(f){for(let[M,b,g]of[[t.top,-9,f.y0-.1*s.s],[t.bottom,f.y1<s.joint("LeftLeg").y-.5*s.s?f.y1-.15*s.s:f.y1+.2*s.s,9]])if(M){let S=M.geometry,C=S.attributes.position,T=S.index.array,R=[];for(let A=0;A<T.length;A+=3)[0,1,2].every(I=>{let P=C.getY(T[A+I]);return P>b&&P<g&&Math.abs(s.armOf(S.attributes,T[A+I]))<.35})||R.push(T[A],T[A+1],T[A+2]);S.setIndex(new ke(new T.constructor(R),1))}}function d({mesh:M}){sn(M.geometry),M1(M.geometry),Xi(M.geometry)}let m=new Ae,v=new Ae,x=new z,p=new z,y=new Map,_=!0,w=M=>(y.has(M)||y.set(M,new Ae().setFromRotationMatrix(new Ue().extractRotation(o.boneInverses[s.index.get(M)]))),y.get(M));return{meshes:c,textures:l,kit:()=>s,refit(){let M=[t.top,t.bottom].map((b,g)=>{let S=b?.geometry.index;return b?.geometry.setIndex(r[g]),S});s=Zm(i,t),y.clear(),_=!0;for(let b of u)b.part=b.make(s),b.rest.set(b.part.p),b.mesh.geometry.attributes.position.array.set(b.rest),b.mesh.geometry.attributes.position.needsUpdate=!0,d(b);[t.top,t.bottom].forEach((b,g)=>b?.geometry.setIndex(M[g]))},flow(M){for(let b of u)if(b.swing){let{hinge:g}=b.part,S=b.swing,C=o.bones[s.index.get(g.bone)];C.updateWorldMatrix(!0,!1),C.getWorldQuaternion(v);let T=C.getWorldScale(p).x;p.setFromMatrixPosition(C.matrixWorld).divideScalar(T),m.copy(v).multiply(w(g.bone)).invert(),x.set(0,-1,0);let R=0;if(M>0&&S.last){let O=p.clone().sub(S.last).divideScalar(M).clampLength(0,3);R=O.length(),x.addScaledVector(O,-.42)}S.air=M>0?(S.air||0)+(R-(S.air||0))*Math.min(1,M*4):0,S.last=(S.last||new z).copy(p),x.applyQuaternion(m);let A=Math.min(.5,.75*S.air)*(.8+.2*Math.sin((S.time||0)*9)),E=Math.max(.15,-x.y),I=qs(Math.max(0,Math.atan2(-x.z,E))+A,0,1.25),P=qs(Math.atan2(x.x,E),-.6,.6);if(!(M>0)||M>.2)S.x=I,S.z=P,S.vx=S.vz=0,S.time=0;else{S.time=(S.time||0)+M;let O=g.wag?g.wag*Math.sin(S.time*5):0,F=Math.ceil(M*90),V=M/F;for(let k=0;k<F;k++)S.vx+=((I-S.x)*46-S.vx*7)*V,S.vz+=((P+O-S.z)*46-S.vz*7)*V,S.x+=S.vx*V,S.z+=S.vz*V;S.x=qs(S.x,-.02,1.3)}if(Math.abs(S.x-(S.sx??9))+Math.abs(S.z-(S.sz??9))<8e-4)continue;S.sx=S.x,S.sz=S.z;let N=b.mesh.geometry.attributes.position,L=N.array,B=b.rest;for(let O=0;O<L.length;O+=3){let F=g.y-B[O+1];if(F<=0){L[O]=B[O],L[O+1]=B[O+1],L[O+2]=B[O+2];continue}let V=Math.min(1,.7+.9*F/g.drop),k=S.x*V,W=S.z*V,G=B[O+2]-g.z,j=F*Math.cos(k),Z=-F*Math.sin(k)+G;L[O]=B[O]+j*Math.sin(W),L[O+1]=g.y-j*Math.cos(W),L[O+2]=g.z+Z}N.needsUpdate=!0,d(b)}},play(M,b,g){let S=M-this.time;S<0&&b>0&&(S+=b),this.time=M,!(g&&S===0&&!_)&&(_=!1,this.flow(g&&S>0&&S<=.2?S:0))},rest(){for(let M of u)M.swing&&(M.mesh.geometry.attributes.position.array.set(M.rest),M.mesh.geometry.attributes.position.needsUpdate=!0,M.swing.sx=9,d(M))},dispose(){for(let M of l)M.dispose();for(let M of c)M.geometry.dispose(),M.material.dispose()}}}function M1(i){let{position:e,normal:t}=i.attributes,n=i.userData.twins??=(()=>{let s=new Map,r=[];for(let o=0;o<e.count;o++){let a=[e.getX(o),e.getY(o),e.getZ(o)].map(l=>Math.round(l*2e5)).join();s.has(a)?r.push([s.get(a),o]):s.set(a,o)}return r})();for(let[s,r]of n){let o=t.getX(s)+t.getX(r),a=t.getY(s)+t.getY(r),l=t.getZ(s)+t.getZ(r),c=Math.hypot(o,a,l)||1;t.setXYZ(s,o/c,a/c,l/c)}for(let[s,r]of n)t.setXYZ(r,t.getX(s),t.getY(s),t.getZ(s));t.needsUpdate=!0}var b1="body,sweater-print,jeans-straight,sneakers-white";async function Km(i,e,t){let n=e.id+e.suffix,s=i.sliders,{model:r}=i,{parts:o,deltas:a,stride:l,seam:c}=lf(await Bn(n+".costume"),n,s,b1),h=r.getObjectByName("mesh_body"),u=r.getObjectByName("mesh_head").geometry.attributes;if(c.some(([,R])=>R>=u.position.count))throw Error("Wrong head");for(let R of[...r.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|jeans-|sneakers-)/.test(R.name)&&(R.removeFromParent(),(i.unworn??=new Set).add(R.geometry));let f=R=>ti(new bt({side:ut,roughness:R})),d=[h.material,f(.84),f(.86),f(.6)],m=o.map((R,A)=>{let E=R.geo=new at,{index:I,p:P,normal:N,uv:L,bone:B,weight:O}=R;E.setIndex(new ke(I,1)),E.setAttribute("position",new ke(P.slice(),3)),E.setAttribute("normal",new ke(N.slice(),3)),Or(E,P,N),E.setAttribute("uv",new ke(L,2)),E.setAttribute("skinIndex",new ke(new Uint16Array(B),4)),E.setAttribute("skinWeight",new ke(O,4,!0));let F=new Wt(E,d[A]);return F.name="mesh_"+R.id,F.frustumCulled=!1,F.bind(h.skeleton,h.bindMatrix),r.add(F),i.addSurface(F),F}),[v,x,p,y]=m,_=v.geometry.attributes;for(let[R,A]of c)for(let E of["skinIndex","skinWeight"])for(let I=0;I<4;I++)_[E].setComponent(R,I,u[E].getComponent(A,I));let w=R=>[0,1,2].map(A=>Math.round(u.position.getComponent(R,A)*2e4)).join(),M=new Map;for(let[R,A]of c)(M.get(w(A))??M.set(w(A),[]).get(w(A))).push([1,3*R]);for(let R=0;R<u.position.count;R++)M.get(w(R))?.push([0,3*R]);let b=[...M.values()],g=i.fit,S=i.dispose,C,T;i.fit=R=>{g(R);let A=JSON.stringify([R,i.portrait]);if(A===C)return;C=A,R=Zo(R);let E=[],I=1+(R.height||0)*75e-5;s.forEach((P,N)=>{let L=R[P];L&&E.push([(2*N+ +(L>0))*l,Math.abs(L)/2e6])});for(let{geo:P,p:N,start:L}of o){let B=P.attributes.position;if(Ko(B.array,N,a,L,E,I),B===_.position)for(let[O,F]of c)B.copyAt(O,u.position,F);B.needsUpdate=!0,sn(P),Xi(P),B===_.position&&fs(b,u.normal.array,_.normal.array)}Br(x.geometry,p.geometry,I),T?.refit(),i.refreshSeat()},i.fit({}),T=Cc(i,wi[t],{top:x,bottom:p,shoes:y,body:v,head:r.getObjectByName("mesh_head"),hair:r.children.find(R=>R.name.startsWith("mesh_hair-"))},{small:!!e.suffix});for(let R of T.meshes)r.add(R),i.addSurface(R);return i.costume=T,i.dispose=()=>{for(let R of T.textures)R.dispose();S()},i}function S1(i,e,t,n,s,{gap:r=.0015,deep:o=.016}={}){let a=(p,y)=>new z(p[3*y],p[3*y+1],p[3*y+2]),l=new Jn,c=new z,h=[];for(let p=0;p<n.length;p+=3){let y=[0,1,2].map(w=>a(t,n[p+w])),_=y[0].clone().add(y[1]).add(y[2]).divideScalar(3);h.push({t:y,mid:_,size:Math.max(...y.map(w=>w.distanceTo(_)))+.03})}let u=({x:p,y,z:_})=>{let w=y-s.y,M=Math.abs(p-s.x)<.078;return w>.025||M&&(w>.008||w>-.055&&_<s.z-.012)},f=new Map,d=p=>{let y=p.toArray().map(w=>Math.round(w*1e5)).join();if(f.has(y))return f.get(y);let _=null;if(u(p)){l.direction.copy(p).sub(s).normalize(),l.origin.copy(p).addScaledVector(l.direction,-o);for(let{t:w,mid:M,size:b}of h){if(M.distanceToSquared(p)>b*b||!l.intersectTriangle(...w,!1,c))continue;let g=c.distanceTo(l.origin)-o;g<.03&&(_===null||g>_)&&(_=g)}}return f.set(y,_),_},m=new Map,v=p=>[0,1,2].map(y=>Math.round(i[3*p+y]*1e5)).join();for(let p=0;p<e.length;p+=3){let y=[e[p],e[p+1],e[p+2]],[_,w,M]=y.map(g=>a(i,g)),b=0;for(let g of[_,w,M,_.clone().lerp(w,.5),w.clone().lerp(M,.5),M.clone().lerp(_,.5),_.clone().add(w).add(M).divideScalar(3)]){let S=d(g);S!==null&&(b=Math.max(b,r-S))}b&&y.forEach((g,S)=>{d([_,w,M][S])!==null&&m.set(v(g),Math.max(m.get(v(g))||0,b))})}let x=new Float32Array(i.length);for(let p=0;p<i.length/3;p++){let y=m.get(v(p));if(!y)continue;let _=a(i,p).sub(s).normalize().multiplyScalar(-y);x.set(_.toArray(),3*p)}return x}function Jm(i,e){if(!e?.suffix||e.family!=="male"||!i.moveParts)return;let t=a=>i.model.children.find(l=>l.name.startsWith(a))?.geometry,n=t("mesh_head"),s=t("mesh_hair-short"),r=t("mesh_eyes");if(!n||!s||!r)return;let o=r.boundingBox.getCenter(new z);o.x=0,o.z-=.09,i.moveParts({head:S1(n.attributes.position.array,n.index.array,s.attributes.position.array,s.index.array,o)})}var Ki=(i,e,t)=>Math.min(t,Math.max(e,i)),et=(i,e,t)=>{let n=Ki((t-i)/(e-i),0,1);return n*n*(3-2*n)},Ys=(i,e)=>Math.exp(-i*i-e*e);var $m=(i,e)=>Object.fromEntries(Object.entries(i).map(([t,n])=>[t,Array.isArray(n)?n.map(s=>s*e):n*e])),T1=i=>[(1-i)**3/6,(4-6*i*i+3*i**3)/6,(1+3*i+3*i*i-3*i**3)/6,i**3/6],ff=(i,e,t,n)=>{let s=Ki((i-e)/t,0,n-1),r=Math.floor(s);return T1(s-r).map((o,a)=>[Ki(r+a-1,0,n-1),o])};function A1(i){let e=[];for(let t=0;t<13;t++)for(let n=0;n<6;n++)for(let s=0;s<5;s++){let r=n*18,o=s*43-43,a=t*15.75-81.9,l=et(15,70,r),c=et(-45,80,o),h=l*i.arc[t]*(.12+.88*c),u=i.arc[t]*.19*Ys((a-30)/32,(r-48)/26)*c;e.push([h,u])}return(t,n,s)=>{let r=0,o=0,a=ff(Math.abs(t),0,18,6),l=ff(n,-81.9,15.75,13),c=ff(s,-43,43,5);for(let[h,u]of a)for(let[f,d]of l)for(let[m,v]of c){let[x,p]=e[(f*6+h)*5+m],y=u*d*v;r+=x*y,o+=p*y}return[Math.sign(t)*r,o]}}function Qm(i){let e=A1(i);return(t,n,s,r)=>{let o=Math.abs(t),a=Math.sign(t);if(n>=115||s<-44)return[0,0,0];let l=(1-et(98,115,n))*et(12,80,s),[c,h]=e(t,n,s),u=et(80,122,s),f=Ys((n-72)/16,t/34),d=Ys((n-38)/15,t/22),m=Ys(n/13,(o-32)/24),v=Ys((n+13)/13,(o-32)/25),x=1-.96*Ys(n/11,(o-32)/19),p=et(16,45,n),y=1-et(105,115,n),_=y*et(-44,-5,s)*(1-et(72,105,n)*(1-l)),w=Ys((n-95)/21,o/48),M=r.startsWith("mesh_brows"),b=c*_*x;b+=u*(i.nose*t/14*d*1.22+i.mouth*t/23*f*1.45+i.eye*a*(o-32)/13*m*1.24);let g=(i.noseY*d+i.lipY*f+i.lips*(n-72)/10*f*1.2)*p*u;g+=u*m*(i.tilt*(o-32)/15+i.lid*Math.tanh(n/4)),g+=(i.brow+i.arch*(1-2*Ki(Math.abs(o-34)/20,0,1)))*(M?1:v*.23*et(2,12,-n))*u,g+=i.chin*et(71,99,n)*l*(1-.22*et(26,58,o));let S=h*_*x+i.tip*.45*w*l;return[b,g*y,S]}}function df(i,e=2){return .001*Ki(e,0,6)*et(.054,.099,i)}function eg(i,e,t){let n=i.attributes.position;for(let s=0;s<n.count;s++)n.setY(s,n.getY(s)+df(n.getY(s)-e,t));n.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}function tg(i,e,t,n){let{position:s,skinIndex:r,skinWeight:o}=i.geometry.attributes,a=i.skeleton.bones.findIndex(x=>x.name==="Head"),l=i.skeleton.bones.findIndex(x=>x.name==="Neck"),c=i.skeleton.bones.findIndex(x=>x.name==="Spine2"),{center:h,spread:u,crown:f,length:d,pulled:m}=t,v=e.eye;for(let x=0;x<s.count;x++){let p=s.getX(x),y=s.getZ(x),_=s.getY(x),w=v-_,M=et(-.032,-.096,w),b=et(-.075,.012,w),g=!m&&d<.39,S=g?et(0,.1,w):0,C=1-.19*S*et(.075,.14,w),T=m?et(-.012,-.055,w):0,R=p*(1+(u-1)*b*(m?.22:.85)+.046*T)*C+h*b,A=y+(y-.04)*(.022*M+.015*b)+S*.027*et(-.042,.05,y),E=g?et(d-.075,d+.02,w)*et(.24,.17,d):0,I=R*(1-.1*E),P=A+E*.16*Math.max(0,-.02-A);if(s.setXYZ(x,ae.lerp(p,I,n),_+n*(f*M+df(-w,t.lift)-.008*T*et(.065,.108,y)),ae.lerp(y,P,n)),n>0&&g){let N=v-s.getY(x),L=et(.069,.205,N),B=et(.155,.285,N),O=et(.15,.23,d),F=[0,0,0];for(let k=0;k<4;k++){let W=r.getComponent(x,k);F[W===a?0:W===l?1:2]+=o.getComponent(x,k)}let V=[1-L,L*(1-B),L*B].map((k,W)=>ae.lerp(k,F[W],O));r.setXYZW(x,a,l,c,0),o.setXYZW(x,...V,0)}}for(let x of[s,r,o])x.needsUpdate=!0;!m&&d<.39&&R1(i,v,d),i.geometry.computeBoundingSphere(),i.geometry.computeBoundingBox()}function ng(i,e,t){if(e.cover<.1&&!e.pulled)return;let n=new at,s=[],r=[],o=[],a=[],l=[],c=i.model.getObjectByName("mesh_head"),h=c.skeleton,u=h.bones.findIndex(p=>p.name==="Head"),f=72,d=()=>(f=1664525*f+1013904223>>>0)/4294967296,m=e.cover<.1?0:260;for(let p=0;p<m;p++){let y=(p+d())/m,_=Math.floor(32*y),w=32*y-_,M=ae.lerp(e.fringe[_],e.fringe[_+1],w);if(M<-.94)continue;let b=(y-.5)*(e.pulled?.132:.116),g=Ki(-M*.065-.003+.009*d(),.01,.06),S=(d()-.5)*.004+.003*Math.sin(16*y),C=(21e-5+d()*88e-5)*(.72+.4*e.cover),T=.6+d()*.9,R=d()*.003;for(let A=0;A<=12;A++){let E=A/12,I=e.pulled?.111:.094,P=I+(g-I)*E,N=b*(.61+.39*Math.sin(E*1.57))+S*Math.sin(E*3.14)+e.center*(1-E),L=.141+(e.pulled?.004:0)-.036*(N/.068)**2-.034*((P-.028)/.07)**2+.003*Math.sin(E*3.14)+R,B=C*(.27+.73*Math.sin(E*2.75))*(1-.96*et(.56,1,E)),O=s.length/3;for(let F of[-1,1])s.push(N+F*B,i.eye+P+df(P,e.lift),L-F*B*.25),o.push(T,T,T),a.push(u,0,0,0),l.push(1,0,0,0);A&&r.push(O-2,O,O-1,O-1,O,O+1)}}if(e.pulled)for(let[p,y]of e.curtains.entries()){if(!y)continue;let _=p?1:-1,w=h.bones.findIndex(g=>g.name==="Neck"),M=h.bones.findIndex(g=>g.name==="Spine2"),b=Math.ceil(150*Ki((y-.04)/.05,.28,1));for(let g=0;g<b;g++){let S=d()*6.28,C=d(),T=.55+d()*.65,R=Ki(e.lower*.08,.113,.204)*(.92+.2*d()),A=38e-5+72e-5*d(),E=.012*d(),I=.054+.019*C;for(let P=0;P<=18;P++){let N=P/18,L=-.042+(.042+R)*N,B=et(-.015,.098,L),O=_*(I+(y*(.54+.55*C)-I)*B+.002*Math.sin(N*6+S)),F=i.eye-L,V=.013-E-.033*et(-.046,.034,L)-.042*et(.07,.19,L)+.002*Math.sin(S+N*7),k=A*(1-.97*et(.65,1,N)),W=et(.043,.14,L),G=et(.105,.19,L),j=s.length/3;for(let Z of[-1,1])s.push(O+Z*k,F,V+Z*k*Math.sin(S)),o.push(T,T,T),a.push(u,w,M,0),l.push(1-W,W*(1-G),W*G,0);P&&r.push(j-2,j,j-1,j-1,j,j+1)}}}if(!r.length)return;for(let[p,y,_]of[["position",s,3],["color",o,3],["skinWeight",l,4]])n.setAttribute(p,new ct(y,_));n.setAttribute("skinIndex",new os(a,4)),n.setIndex(r),n.computeVertexNormals();let v=Fr(new bt({color:t.color.clone().multiplyScalar(.46),vertexColors:!0,side:ut})),x=new Wt(n,v);return x.name="mesh_fringe",x.frustumCulled=!1,i.model.add(x),x.bind(h,c.bindMatrix),x}function R1(i,e,t){let n=i.geometry,s=n.attributes,r=n.index.array,o=Object.keys(s),a=Object.fromEntries(o.map(m=>[m,[]])),l=new Map,c=[],h=[],u=Array.from({length:s.position.count},(m,v)=>{let x=s.position.getX(v),p=s.position.getZ(v),y=Math.atan2(x,-p-.02),_=(M,b)=>{let g=y*M/Math.PI+b;return Math.abs(2*(g-Math.floor(g))-1)},w=.02*_(7,20.3)+.012*_(17,40.7)+.006*Math.sin(5*y+1)+.0017*Math.sin(295*x+47*p);return s.position.getY(v)-e+t+.01*et(.006,.094,p)-.009*et(.06,.112,Math.abs(x))-w+.012});function f(m,v=m){m>v&&([m,v]=[v,m]);let x=m===v?0:u[m]/(u[m]-u[v]);x<1e-6?v=m:x>.999999&&(m=v);let p=m*s.position.count+v;if(l.has(p))return l.get(p);let y=l.size;for(let _ of o){let w=s[_];for(let M=0;M<w.itemSize;M++)a[_].push(_==="skinIndex"?w.getComponent(m,M):ae.lerp(w.getComponent(m,M),w.getComponent(v,M),x))}return h.push([m,v,x]),l.set(p,y),y}for(let m=0;m<r.length;m+=3){let v=[];for(let x=0;x<3;x++){let p=r[m+x],y=r[m+(x+1)%3];u[p]>=0&&v.push(f(p)),u[p]>=0!=u[y]>=0&&v.push(f(p,y))}for(let x=2;x<v.length;x++)new Set([v[0],v[x-1],v[x]]).size===3&&c.push(v[0],v[x-1],v[x])}let d=new at;for(let m of o){let v=s[m];d.setAttribute(m,v.normalized?new ct(a[m],v.itemSize):new ke(new v.array.constructor(a[m]),v.itemSize))}d.setIndex(c),d.normalizeNormals(),i.geometry=d,i.normalizeSkinWeights(),i.trimmed={source:n,follow(){for(let m of["position","normal"]){let v=d.attributes[m];v&&h.forEach(([x,p,y],_)=>{for(let w=0;w<3;w++)v.setComponent(_,w,ae.lerp(s[m].getComponent(x,w),s[m].getComponent(p,w),y))})}d.normalizeNormals()}}}var Ti=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pf=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));var ig=i=>.2126*i[0]+.7152*i[1]+.0722*i[2];var An=(i,e,t)=>i+(e-i)*t,mf={skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}};function gf(i,{gain:e,gloss:t}){let n=new Re(...i.map(s=>s/255)).convertSRGBToLinear().toArray();return new Re(...n.map((s,r)=>Math.max(0,e[r]*s-t[r]))).convertLinearToSRGB().toArray().map(s=>255*s)}function js(i){return i=Ti(i),i*i*(3-2*i)}function sg(i,e,t){if(!i)return 0;let{n,values:s}=i,r=(e+1)*(n-1)*.5,o=(t+1)*(n-1)*.5,a=Math.floor(r),l=Math.floor(o),c=l*n+a;return a<0||l<0||a>=n-1||l>=n-1?0:An(An(s[c],s[c+1],r-a),An(s[c+n],s[c+n+1],r-a),o-l)}function rg({skin:i},e){let t=gf(i,mf.skin),n=Math.min(1,251/Math.max(...t)),s=[237,191,166].map((r,o)=>{let a=Ti(t[o]*n/r,.08,1.55);return Uint8ClampedArray.from({length:256},(l,c)=>{let h=c*a;return h<241?h:241+14*(1-Math.exp((241-h)/14))})});return{full:s,exposure:n,table:e===1?s:s.map(r=>r.map((o,a)=>An(a,o,e)))}}function C1(i,e,t,n,s){if(e!==2048||t!==2048)throw Error("Unrecognized A06 skin map");let{amount:r,makeup:o,detail:a,patches:l}=s,c=n.skin,{full:h,table:u,exposure:f}=rg(n,r),d={upper:gf(n.upper,mf.upper),lower:gf(n.lower,mf.lower)},m=4*(1010*e+1716+114),v=260,x=r>0&&r<1?new Uint8ClampedArray(97*v):null;if(x)for(let y=0;y<97;y++){let _=m+y*e*4;x.set(i.subarray(_,_+v),y*v)}let p=new Uint8ClampedArray(2);for(let y=0;y<i.length;y+=4)i[y]=u[0][i[y]],i[y+1]=u[1][i[y+1]],i[y+2]=u[2][i[y+2]];for(let y=-166;y<=166;y++)for(let _=-152;_<=181;_++){let g=function(S,C,T,R){let A=js(1-T*T-R*R);if(!A)return;let E=sg(l[S],T,R)*a*1.65;for(let I=0;I<3;I++)i[w+I]+=A*(E+r*Ti(n[C][I]-c[I],-55,55))},w=4*((1058-y)*e+1716+_),M=Math.abs(y),b=y<0?"left":"right";if(_>28&&g(b,"cheek",(M-99)/67,(_-78)/50),_<-25&&g("forehead","forehead",y/120,(_+88)/62),M<28&&_>0&&g("nose","nose",y/27,(_-47)/44),_>=114&&_<179&&M<49){let S=M/48,C=140+1.5*S,T=_<C,R=T?17+5*Math.exp(-(((M-12)/10)**2)):33,A=js((1-(S*S+((_-C)/R)**2))/.48);if(!A)continue;let E=T?"upper":"lower",I=n[E],P=T?[189,97,86]:[215,123,110],N=sg(l[E],y/42,(_-C+(T?9:-13))/(T?9:13))*a;for(let L=0;L<3;L++){let B=d[E][L]*f-h[L][P[L]],O=(I[L]-ig(I))*.32-7,F=N+o*O;if(x){let V=x[(48-y)*v+4*(_-114)+L];p[0]=V+A*F,p[1]=h[L][V]+A*(B*.82+F),i[w+L]=An(p[0],p[1],r)}else i[w+L]+=A*(r*B*.82+F)}}if(o&&M>31&&M<125&&_<8&&_>-39){let S=(M-78)/41,C=_+6-10*S*S+2*S,T=js((1-S*S)/.27)*js(1-Math.abs(C)/4),R=js(1-S*S-((C+10)/18)**2);for(let A=0;A<3;A++){let E=Ti(n.shadow[A]-c[A],-100,0);i[w+A]=An(i[w+A]+E*.54*R*o,n.liner[A],.78*T*o)}}}}function I1(i,e,t,n,{amount:s}){if(e!==512||t!==512)throw Error("Unrecognized A06 iris map");for(let[r,o]of[[360.5,152.5],[147.5,363.5]])for(let a=-58;a<=58;a++)for(let l=-58;l<=58;l++){let c=Math.hypot(a,l),h=s*js((c-20)/6)*js((58-c)/7);if(!h)continue;let u=4*((o+l-.5)*e+r+a-.5),f=.3*i[u]+.6*i[u+1]+.1*i[u+2],d=Ti((f-38)*.9,-28,65);for(let m=0;m<3;m++)i[u+m]=An(i[u+m],n.iris[m]+d,h)}}function P1(i,e,t,n,{density:s,contrast:r,amount:o},a){let l=.76+s*.34+r*.28;for(let c=0;c<i.length;c+=4){let h=i[c];for(let u=0;u<3;u++)i[c+u]=An(h*a[u],n.brow[u]+.54*(h-86),o);i[c+3]*=An(1,l,o)}}function L1(i,e,t,n,{amount:s},r){let o=[0,1,2].map(a=>Uint8ClampedArray.from({length:256},(l,c)=>{let h=c<140?An(n.root[a],n.hair[a],Ti((c-77)/63)):An(n.hair[a],n.shine[a],.72*Ti((c-140)/68));return An(c*r[a],h+.19*(c-140),s)}));for(let a=0;a<i.length;a+=4){if(!i[a+3])continue;let l=i[a];for(let c=0;c<3;c++)i[a+c]=o[c][l]}}var og={skin:[C1,"skin cheek forehead nose upper lower liner shadow"],eyes:[I1,"iris"],brow:[P1,"brow"],hair:[L1,"root hair shine"]};function N1(i,e,t,n,s){let r=i.map,o=s?.image||document.createElement("canvas"),{width:a,height:l}=r.image;s||(o.width=a,o.height=l);let c=e==="skin"&&a===1024&&l===1024,h=c?2048:a,u=c?2048:l,f=c?document.createElement("canvas"):o;c&&(f.width=f.height=2048);let d=f.getContext("2d",{willReadFrequently:!0});d.clearRect(0,0,h,u),r.isDataTexture?d.putImageData(new ImageData(r.image.data,h,u),0,0):d.drawImage(r.image,0,0,h,u);let m=d.getImageData(0,0,h,u);if(!m?.data)return null;let v=i.tint.clone().convertLinearToSRGB().toArray();if(og[e][0](m.data,h,u,t,n,v),d.putImageData(m,0,0),c){let p=o.getContext("2d");p.clearRect(0,0,a,l),p.imageSmoothingQuality="high",p.drawImage(f,0,0,a,l),f.width=f.height=1}if(s)return s.needsUpdate=!0,s;let x=new Dn(o);for(let p of["flipY","colorSpace","wrapS","wrapT","minFilter","magFilter","channel","anisotropy"])x[p]=r[p];return x.name="Portrait "+e,x}function ag(i){let e=Object.fromEntries(Object.entries({...i.palette,...i.overrides}).map(([t,n])=>[t,pf(n)]));if(i.overrides.skin){let t=pf(i.palette.skin);for(let n of["cheek","nose","forehead"])i.overrides[n]||(e[n]=e[n].map((s,r)=>s+e.skin[r]-t[r]))}return e}function lg(i,e){let t=ag(e),{table:n}=rg(t,e.amount);return i.map((s,r)=>Ti(n[r][s]+e.amount*Ti(t.cheek[r]-t.skin[r],-55,55),1,255))}function cg(i,e){let t=ag(e),n=i.baked??={};for(let s of i.parts){let{o:r,material:o,map:a,tint:l}=s,c=/^mesh_(head|body)$/.test(r.name)?"skin":r.name==="mesh_eyes"?"eyes":r===i.hair?"hair":r.name.startsWith("mesh_brows-")?"brow":null;if(!c||!a)continue;let h=c==="eyes"&&!e.hasIris&&!e.overrides.iris,u=c==="hair"&&!e.hasHair&&!["root","hair","shine"].some(m=>e.overrides[m]);if(h||u||!e.amount&&(c!=="skin"||!e.makeup&&!e.detail)){o.map=a,o.color.copy(l);continue}let f=[e.amount,...og[c][1].split(" ").map(m=>t[m]),...c==="skin"?[e.detail,e.makeup]:[]].join("/"),d=n[c];if(d?.look!==e||d.key!==f){let m=N1(s,c,t,e,d?.tex);if(!m)continue;n[c]={key:f,tex:m,look:e}}o.map=n[c].tex,o.color.set(16777215)}if(i.fringe){let s=i.parts.find(a=>a.o===i.hair),r=s.material.map===s.map?0:e.amount,o=new Re(...t.hair.map(a=>a/255)).convertSRGBToLinear();i.fringe.material.color.copy(s.tint).lerp(o,r).multiplyScalar(An(.46,.85,r))}}var hg={left:51,right:51,forehead:61,nose:29,upper:21,lower:21},g2="skin cheek forehead nose upper lower iris brow root hair shine liner shadow".split(" ");function D1(i,e){if(typeof i!="string"||i.length>5600)throw Error("Invalid face fit");let t=Int8Array.from(atob(i),n=>n.charCodeAt(0));if(t.length!==e*e||t.some(n=>Math.abs(n)>8))throw Error("Invalid face fit");return t}function ug(i){let e=Object.fromEntries(Object.entries(i.look.patches).map(([t,n])=>[t,{n:hg[t],values:D1(n,hg[t])}]));return{c:structuredClone(i.shape),hair:structuredClone(i.hair),ref:{fit:{...i.basic},colors:{...i.colors}},appearance:{...i.look,palette:{...i.look.palette},overrides:{...i.look.overrides},patches:e}}}var U1=/^mesh_(head|brows-|lashes-|tongue|teeth)/;function F1(i,e,t,n,s,r,o,a){let l=Qm($m(s,r)),c=new Float32Array(e.length/3);for(let h=0;h<e.length;h+=3){let u=t[h]*1e3,f=(n-t[h+1])*1e3,d=t[h+2]*1e3,[m,v,x]=l(u,f,d,i);if(s.retain&&o){let p=s.retain*Math.max(et(28,55,Math.abs(u)),et(72,94,f),s.retainCore||0)*(1-et(98,115,f));m+=(r*o[h]-m)*p,v+=(-r*o[h+1]-v)*p,x+=(r*o[h+2]-x)*p}if(a){let p=a[h/3];m*=p,v*=p,x*=p}if(!Number.isFinite(m+v+x))throw Error("Invalid displacement");e[h]+=m/1e3,e[h+1]-=v/1e3,e[h+2]+=x/1e3,c[h/3]=et(0,.9,Math.hypot(m,v,x))}return c}var O1=(i,e,t,n)=>i==="mesh_head"?fc(e,t.index.array,n,.012):null;function B1(i,e,t){sn(i);let n=i.attributes.normal,s=new z,r=new z;for(let o=0;o<n.count;o++)t[o]?(r.fromArray(e,3*o).lerp(s.fromBufferAttribute(n,o),t[o]*.65).normalize(),n.setXYZ(o,r.x,r.y,r.z)):n.array.set(e.subarray(3*o,3*o+3),3*o)}function fg(i,e){let{c:t,hair:n,ref:s,appearance:r}=ug(e),{strength:o}=e,a=i.model.children.filter(k=>k.isMesh),l=k=>a.find(W=>k.test(W.name)),c=l(/^mesh_hair-/),h=l(/^mesh_eyes$/),u=a.filter(k=>U1.test(k.name)),f=k=>i.tint(k)??k.color.clone(),d=k=>k.geometry.attributes.position.array,m=()=>h.geometry.boundingBox.getCenter(new z),v=k=>{i.applyStyle(k?{portrait:k}:{}),i.fit({})};v();let x=m(),p=u.map(k=>d(k).slice()),y=u.map(k=>k.geometry.attributes.normal.array.slice()),_=[];t.retain&&(v(s.fit),_=u.map((k,W)=>d(k).map((G,j)=>(G-p[W][j])*1e3)));let w={},M={};u.forEach((k,W)=>{let G=k.name.slice(5),j=d(k);if(j.set(p[W]),k.geometry.attributes.normal.array.set(y[W]),!o)return;let Z=F1(k.name,j,p[W],x.y,t,o,_[W],O1(k.name,p[W],k.geometry,x.y));B1(k.geometry,y[W],Z),w[G]=j.map((te,Q)=>te-p[W][Q]),M[G]=k.geometry.attributes.normal.array.slice()}),i.moveParts(w,M),v({width:0,length:0,brows:0});let b=c.name===(n.pulled?"mesh_hair-ponytail01":"mesh_hair-long01"),g=c.geometry,S=d(c).slice(),C,T,R;if(b){let k={eye:x.y,model:i.model};n.valid?(c.material.color.set(n.color).multiplyScalar(1.15),tg(c,k,n,1),C=ng(k,n,c.material)):eg(g,x.y,n.lift),R=g.attributes.position.array.map((W,G)=>W-S[G])}C&&(T=d(C).slice(),i.addSurface(C));let A=i.fit,E;i.fit=k=>{let W=JSON.stringify([k,i.portrait]);if(W===E||(E=W,A(k),!b))return;let G=1+(k.height||0)*75e-5,j=g.attributes.position;for(let te=0;te<R.length;te++)j.array[te]+=R[te]*G;c.trimmed&&c.trimmed.follow();let Z=c.geometry;if(j.needsUpdate=Z.attributes.position.needsUpdate=Z.attributes.normal.needsUpdate=!0,Z.computeBoundingBox(),Z.computeBoundingSphere(),C){let te=m(),Q=C.geometry.attributes.position,le=x.toArray(),de=te.toArray();for(let re=0;re<T.length;re++)Q.array[re]=(T[re]-le[re%3])*G+de[re%3];Q.needsUpdate=!0,C.geometry.computeBoundingBox(),C.geometry.computeBoundingSphere()}};let I=a.filter(k=>/^mesh_(head|body$|eyes|brows-)/.test(k.name)||k===c);(!b||!n.valid)&&c.material.color.copy(f(c.material));let P={hair:c,fringe:C,baked:{},parts:I.map(k=>({o:k,material:k.material,map:k.material.map,tint:f(k.material)}))};r.enabled&&(cg(P,r),i.skinBase&&(i.skinBase=lg(i.skinBase,r)));for(let{material:k}of P.parts)i.recolor(k);let N=r.enabled?null:{width:0,length:0,...s.colors};N&&delete N.hair;let L=P.parts.find(k=>k.o===c),B=c.material.map,O=C?.material.color.clone(),F=i.applyStyle;i.applyStyle=(k={})=>{F(N?{...k,portrait:N}:k),c.material.map=k.hair?L.map:B,C&&(k.hair?C.material.color.set(k.hair).multiplyScalar(.46):C.material.color.copy(O))};let V=i.dispose;i.dispose=()=>{for(let k of[...Object.values(P.baked).map(W=>W.tex),...P.parts.map(W=>W.map)])k&&(k.dispose(),ds(k.image));V()}}function k1(i,e){let t=(r,o)=>[r.getX(o),r.getY(o),r.getZ(o)].join("/"),n=new Map,s=[];for(let r=0;r<i.count;r++)n.set(t(i,r),r);for(let r=0;r<e.count;r++){let o=n.get(t(e,r));o!=null&&s.push([r,o])}return s}function z1(i,e){let t=new Set(e.filter(n=>n.isMesh).flatMap(n=>Object.values(n.material)).filter(n=>n?.isTexture).map(n=>n.source));for(let{material:n}of i.filter(s=>s.isMesh))for(let[s,r]of Object.entries(n))!r?.isTexture||t.has(r.source)||(r.dispose(),ds(r.image),n[s]=null)}var V1={"white-clay":Bm,android:Dm};async function dg(i,e={}){let t=await(V1[Am(i,e)]?.(i,e,Ic)??Ic(i,e));try{return gm(t),Jm(t,wn(i)),e.fit&&fg(t,e.fit),t.finished=!0,t.applyStyle(e),t}catch(n){throw t.dispose(),n}}async function Ic(i,e){let{id:t,suffix:n,alt:s,kit:r,family:o,hair:a}=wn(i);if(o==="female"&&e.outfit==="tank"){let{outfit:v,footwear:x,...p}=e,y=await Ic(i,p);try{return await Ym(y,wn(i),e)}catch(_){throw y.dispose(),_}}if(Object.hasOwn(wi,e.outfit||"")){let{outfit:v,footwear:x,shirt:p,bottom:y,..._}=e,w=await Ic(i,_);try{return await Km(w,wn(i),v)}catch(M){throw w.dispose(),M}}if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let v=await _c(s+n+".glb");return v.applyStyle(e),v}let l=await _c(i),c=e.outfit||r,h=e.haircut||l.model.children.find(v=>v.name.startsWith("mesh_hair-")).name.slice(10);if(c===r&&l.model.getObjectByName("mesh_hair-"+h))return l.applyStyle(e),l;let u=new Map,f=[];async function d(v){return v===t?l:(u.has(v)||u.set(v,await _c(v+n+".glb")),u.get(v))}let m=l.dispose;l.dispose=()=>{for(let v of u.values())v.dispose();m()};try{let v=await d(c===r?t:s),x=await d(l.model.getObjectByName("mesh_hair-"+h)?t:s),p=l.model.getObjectByName("mesh_body"),y=p.skeleton,_=[],w=new Map;for(let[T,R]of[[v,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[x,/^mesh_hair-/]])if(T!==l)for(let A of T.model.children.filter(E=>R.test(E.name))){let E=A.clone();if(E.name==="mesh_body"){E.material=p.material;let N=T.model.getObjectByName("mesh_head").geometry.attributes.position;w.set(E,k1(N,E.geometry.attributes.position))}let I=E.name.split("-")[0],P=l.model.children.find(N=>N.name.split("-")[0]===I||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(E.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(N.name));if(!P||E.skeleton.bones.some((N,L)=>y.bones[L].name!==N.name))throw Error("Incompatible wardrobe");f.push([E,A]),l.replaceSurface(P,E),l.model.remove(P),l.model.add(E),_.push(P),E.bind(y,P.bindMatrix)}z1([..._,...Array.from(u.values(),T=>T.model.children).flat()],l.model.children);let M=l.fit,b=l.applyStyle,g;l.fit=T=>{let R=JSON.stringify([T,l.portrait]);if(g!==R){g=R;for(let A of u.values())A.fit(T);M(T);for(let[A,E]of f){if(o==="male")continue;let I=E.skeleton,P=y.boneInverses.map((j,Z)=>new z().setFromMatrixPosition(j.clone().invert()).sub(new z().setFromMatrixPosition(I.boneInverses[Z].clone().invert()))),N=A.geometry,{position:L,skinIndex:B,skinWeight:O}=N.attributes,F=new z,V=l.model.getObjectByName("mesh_head").geometry.boundingBox,k=A.name==="mesh_body",W=A.name.startsWith("mesh_hair-"),G=V.min.y;for(let j=0;j<L.count;j++){F.fromBufferAttribute(L,j);for(let Z=0;Z<4;Z++)F.addScaledVector(P[B.getComponent(j,Z)],O.getComponent(j,Z));if(W){let Z=ae.smoothstep(F.y-G,.05,.18);F.x*=1+.035*Z,F.y+=.006*Z,F.z+=(F.z-.04)*.035*Z}L.setXYZ(j,F.x,F.y,F.z)}if(k){let j=l.model.getObjectByName("mesh_head").geometry.attributes;for(let[Z,te]of w.get(A))L.copyAt(Z,j.position,te);sn(N);for(let[Z,te]of w.get(A))for(let Q of["normal","skinIndex","skinWeight"])N.attributes[Q].copyAt(Z,j[Q],te),N.attributes[Q].needsUpdate=!0}L.needsUpdate=!0,N.computeBoundingBox(),N.computeBoundingSphere()}l.refreshSeat()}};let{tint:S,recolor:C}=l;return l.tint=T=>{for(let R of[{tint:S},...u.values()]){let A=R.tint(T);if(A)return A}},l.recolor=T=>{C(T);for(let R of u.values())R.recolor(T)},l.applyStyle=T=>{b(T);for(let R of u.values())R.applyStyle(T)},l.applyStyle(e),l}catch(v){throw l.dispose(),v}}var pg=new WeakMap,H1=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),xg={off:0,natural:1,extra:1.7},yg=null;try{let i=globalThis.localStorage?.getItem("bounce");Object.hasOwn(xg,i)&&(yg=i)}catch{}var xf=()=>yg??(H1?.matches?"off":"natural");var G1={cloth:`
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
 `};function Pc(i,e,t,n){let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"/secondary/"+e,i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.hsFollow={value:t},o.uniforms.hsLocks={value:n},o.vertexShader=`uniform vec4 hsFollow;
uniform vec2 hsLocks;
`+o.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>"+G1[e])},i.needsUpdate=!0}function mg(i){let e=new z,t=new z,n=new z,s=new z,r=new z,o=new ot(0,0,0,1);return{uniform:o,advance(a,l,c,h,u=0){if(!l)return e.copy(a),t.setScalar(0),r.setScalar(0),s.setScalar(0),o.set(0,0,0,1),s;n.subVectors(a,e).multiplyScalar(1/l),n.x+=u,n.clampLength(0,2).sub(t),e.copy(a);let f=Math.ceil(l*120),d=l/f;n.multiplyScalar(1-Math.exp(-l*45)),t.add(n);for(let m=0;m<f;m++)r.addScaledVector(n,-1/f).addScaledVector(s,-c*c*d).multiplyScalar(Math.exp(-2*h*c*d)).clampLength(0,c*i),s.addScaledVector(r,d).clampLength(0,i);return s}}}var gg=new Set(["Walk","Run","Idle"]);function W1(i){let e=i.model.children.find(A=>/^mesh_hair-(long01|ponytail01)$/.test(A.name));if(!e)return;let t=i.model.children.find(A=>A.visible&&/^mesh_(tee-|base-top)/.test(A.name)),n=i.joints.get("Head")[0],s=[];for(let A=n;A&&A!==i.model;A=A.parent)s.unshift(A);let r=new z,o=new Ae,a=new z,l=new z,c=new z,h=mg(.03),u=mg(.115),f=new Ye,d=e.name.endsWith("ponytail01");Pc(e.material,"locks",u.uniform,f);let m=i.model.getObjectByName("mesh_fringe");m&&Pc(m.material,"locks",u.uniform,f),t&&(Pc(t.material,"cloth",h.uniform,f),Pc(i.model.getObjectByName("mesh_body").material,"cloth",h.uniform,f));let v=[],x=s.map(()=>new Ae);for(let A of s)v.push((v.at(-1)?.clone()??new Ae).multiply(i.joints.get(A.name)?.[1]??A.quaternion));for(let A of v)A.invert();function p(A,E){let{position:I,skinIndex:P,skinWeight:N}=A.geometry.attributes,L=s.map(()=>0);for(let B=0;B<I.count;B++){let O=E(I.getX(B),I.getY(B),I.getZ(B));if(O)for(let F=0;F<4;F++){let V=A.skeleton.bones[P.getComponent(B,F)];for(;V&&!s.includes(V);)V=V.parent;V&&(L[s.indexOf(V)]+=O*N.getComponent(B,F))}}return L.map((B,O)=>[O,B]).filter(B=>B[1])}let y=new Ae;function _(A){y.set(0,0,0,0);let E=x[A[0][0]];for(let[I,P]of A){let N=x[I],L=N.dot(E)<0?-P:P;y.set(y.x+L*N.x,y.y+L*N.y,y.z+L*N.z,y.w+L*N.w)}return y.normalize().invert()}let w=e.geometry.boundingBox,M=i.height*.01,b=p(e,(A,E)=>ae.clamp((i.eye-.05*M-E)/(i.eye-w.min.y),0,1)**2),g=t?p(t,(A,E,I)=>+(I>.06*M&&Math.abs(A)<.13*M&&Math.abs(E/M-.736)<.07)):b,S,C,T,R;return(A,E,I,P,N)=>{let{move:L,profile:B}=E,O=A-S;O<0&&N>0&&(O+=N);let F=e.geometry.attributes.position.version,V=!P||L==="Still"||L==="TPose"||L!==C&&!(E.phase!==void 0&&gg.has(L)&&gg.has(C))||T!==F||!Number.isFinite(O)||O<0||O>.14;if(!V&&O===0)return;S=A,T=F,C=L,r.setScalar(0),o.identity();for(let[Ve,Be]of s.entries())r.add(a.copy(Be.position).applyQuaternion(o)),o.multiply(Be.quaternion),x[Ve].copy(o).multiply(v[Ve]),Be.name==="Spine2"&&l.set(0,-.04,.13).applyQuaternion(o).add(r);c.set(0,.074,-.115).applyQuaternion(o).add(r);let k=V?0:-.11*Math.sin(I-R)/O;R=I;let W=(B?.cupsize||0)/100,G=B?.support?1:0,j=ae.clamp(.86+.8*W,.12,1.5)*(G?.8:1),Z=h.advance(l,V?0:O,(31-4.5*W)*(1+.06*G),.42+.06*G),te=e.geometry.boundingBox.min.y,Q=i.height*.01,le=i.eye-te,de=ae.clamp(le/Q/.5,.3,1),re=u.advance(c,V?0:O,17-7*de,.36,k),we=xg[xf()];a.set(Z.x*.32*j*we,Z.y*.62*j*we,Z.z*.16*j*we).applyQuaternion(_(g)),h.uniform.set(a.x,a.y,a.z,1/Q);let Ce=i.eye-(d?.032*Q:Math.min(.094*Q,.3*le));f.set(Ce,1/Math.max(.06,Ce-te));let Ee=(d?.9:.75)*(d?1:.35+.65*de)*Math.min(1.35,we);a.set(re.x*Ee,re.y*.14*we,Math.min(.003,re.z*.45*we)-.1*Math.abs(re.x)).applyQuaternion(_(b)),u.uniform.set(a.x,a.y,a.z,1)}}function _g(i,e,t,n=0,s=0){if(i.costume?.play(e,s,xf()!=="off"&&t.move!=="Still"&&t.move!=="TPose"),!i.sliders?.includes("cupsize"))return;let r=xf()!=="off"&&Number.isFinite(e),o=pg.get(i);if(!o){if(!r||t.mode==="Clay"||t.mode==="Wire"||(o=W1(i),!o))return;pg.set(i,o)}o(e,t,n,r,s)}var Ai=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Lc=i=>{let e=Ai(i);return e*e*(3-2*e)},na={calm:{smile:.35,brow:.08},happy:{smile:.95,brow:.2},surprised:{smile:.4,brow:.95},worried:{smile:0,brow:.7}},X1=1.6,vg=.55,q1=2.2,Y1=/[aeiouyàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵ]+/giu,j1=/^[ouwôơưóòỏõọốồổỗộớờởỡợúùủũụứừửữự]/iu;function Mg(i){let e=[];for(let t of i.trim().split(/\s+/)){let n=t.match(/[가-힣]/gu),s=n||(t.match(Y1)??(/\p{L}/u.test(t)?["a"]:[])),r=!n&&s.length>1&&/[^aeiouy]e[.,!?]*$/i.test(t)?s.slice(0,-1):s;for(let o of r)e.push({beat:1,round:!n&&j1.test(o)});e.length&&/[,;:.!?…]$/.test(t)&&e.push({beat:1.4,rest:!0})}for(;e.at(-1)?.rest;)e.pop();return e}var Z1=i=>{let e=Mg(i).reduce((t,n)=>t+n.beat,0);return Math.max(.6,e*.205)};function bg(i,e,t){if(e<=0||e>=t)return{open:0,round:0};let n=Mg(i),s=n.reduce((c,h)=>c+h.beat,0),r=e/t*s,o=0;for(;o<n.length-1&&r>=n[o].beat;)r-=n[o++].beat;let a=n[o];if(!a||a.rest)return{open:0,round:0};let l=Math.sin(Math.PI*Ai(r))**.8*(.62+.38*Math.abs(Math.sin(o*2.4+1)));return{open:l,round:a.round?l*.8:l*.1}}function Sg(i,e){let t=Math.round(e/50),n=new Float32Array(Math.ceil(i.length/t));for(let o=0;o<n.length;o++){let a=0,l=0;for(let c=o*t;c<Math.min(i.length,(o+1)*t);c++,l++)a+=i[c]**2;n[o]=Math.sqrt(a/(l||1))}let s=Float32Array.from(n).sort()[Math.floor(n.length*.95)]||0,r=Math.max(.002,s*.07);return n.map(o=>s<.004?0:Ai((o-r)/(s-r))**.7)}function wg(i,e){let t=e*50,n=Math.floor(t);if(n<0||n>=i.length)return{open:0,round:0};let s=a=>i[Ai(a,0,i.length-1)],r=a=>(s(a-1)+2*s(a)+s(a+1))/4,o=r(n)*(1-t+n)+r(n+1)*(t-n);return{open:o*.9,round:o*(.25+.25*Math.sin(e*9))}}function yf(i){let e=X1;return{rows:i.map(n=>{let s=n.voice?.seconds??Z1(n.text),r={...n,start:e,seconds:s};return e+=s+vg,r}),seconds:e-vg+q1}}function Tg({rows:i,seconds:e},t){let n=i.findIndex(o=>t>=o.start-.05&&t<o.start+o.seconds+.05),s=i.findLastIndex(o=>t>=o.start-.3),r=s<0?"wide":s===i.length-1&&t>i[s].start+i[s].seconds+.35?"together":i[s].who;return{line:n,shot:r,near:s,over:t>=e}}function Ag(i,e=0){let t=3.1+e*.7,n=(i+e*1.9)%t;return Math.max(0,1-Math.abs(n-.12)/.09)}function Eg(i,e){let t=structuredClone(e),n=(s,r)=>typeof r=="string"&&s.includes(r);if(!i||typeof i!="object")return t;n(["c06","m01"],i.parent)&&(t.parent=i.parent),n(["k04f","k04m","k07f","k07m","k11f","k11m"],i.child)&&(t.child=i.child);for(let s of[0,1])(i.dress?.[s]===""||Object.hasOwn(wi,String(i.dress?.[s])))&&(t.dress[s]=i.dress[s]);return t.lines.forEach((s,r)=>{let o=i.lines?.[r];typeof o?.text=="string"&&(s.text=o.text.slice(0,160)),Object.hasOwn(na,String(o?.feel))&&(s.feel=o.feel)}),t}var Pg=[["k04f","Girl, 4"],["k04m","Boy, 4"],["k07f","Girl, 7"],["k07m","Boy, 7"],["k11f","Girl, 11"],["k11m","Boy, 11"]].map(([i,e])=>({id:i,label:e,girl:i.endsWith("f")})),Lg=[{id:"c06",label:"Mother"},{id:"m01",label:"Father"}],Rg,Ng=()=>Rg??=Bn("story.moves").then(xc).catch(i=>{throw Rg=null,i}),K1=["eyeBlinkLeft","eyeBlinkRight","jawOpen","mouthOpenLips","mouthPucker","mouthFunnel","mouthStretchLeft","mouthStretchRight","mouthSmileLeft","mouthSmileRight","browInnerUp","browOuterUpLeft","browOuterUpRight"];function J1({open:i=0,round:e=0,smile:t=0,brow:n=0,blink:s=0}){let r=i*(1-e);return[s,s,.58*i,.3*i,.5*e,.28*e,.14*r,.14*r,.62*t,.62*t,.85*n,.35*n,.35*n]}var $1=new z,Ji=new z,Cg=new bn,_f=new Ae,Ig=new Ae,ms=new Ae,Wr=new Ae;function Dg(i,e,t){let{joints:n,model:s}=i,r=c=>n.get(c)[0];s.updateWorldMatrix(!0,!0);let o=c=>r("Head").getWorldQuaternion(c).multiply(i.level);Ji.copy(e).sub(i.eyes()),o(ms).invert(),Ji.applyQuaternion(ms);let a=Ai(Math.atan2(Ji.x,Ji.z),-.95,.95)*t*.8,l=Ai(-Math.atan2(Ji.y,Math.hypot(Ji.x,Ji.z)),-.5,.62)*t*.75;for(let[c,h]of[["Neck",.4],["Head",.6]]){let u=r(c);o(ms),Ig.setFromEuler(Cg.set(l*h,a*h,0,"YXZ")).premultiply(ms).multiply(ms.invert()),u.parent.getWorldQuaternion(Wr),u.quaternion.premultiply(_f.copy(Wr).invert().multiply(Ig).multiply(Wr)),u.updateWorldMatrix(!1,!0)}o(ms).invert();for(let c of["LeftEye","RightEye"]){let[h,u]=n.get(c);Ji.copy(e).sub($1.setFromMatrixPosition(h.matrixWorld)).applyQuaternion(ms),_f.setFromEuler($u(Ji,Cg)),h.parent.getWorldQuaternion(Wr).premultiply(ms).normalize(),h.quaternion.copy(Wr).invert().multiply(_f).multiply(Wr).multiply(u)}}var Ug=i=>(i.model.updateWorldMatrix(!0,!0),i.joints.get("Head")[0].getWorldQuaternion(new Ae).invert().multiply(i.model.getWorldQuaternion(new Ae)));function Fg(i){let{model:e,joints:t}=i;e.traverse(r=>{r.isMesh&&(r.castShadow=!/lashes|brows|cornea|teeth|tongue|eyes/.test(r.name),r.receiveShadow=!0,r.frustumCulled=!1)});let n=new z,s=new z;return i.eyes=()=>n.setFromMatrixPosition(t.get("LeftEye")[0].matrixWorld).add(s.setFromMatrixPosition(t.get("RightEye")[0].matrixWorld)).multiplyScalar(.5),i}async function Og(i,e=""){let t=(await new Ur().loadAsync("kids/"+i+(e&&i==="k04f"?"-costume":"")+".glb")).scene,n=t.getObjectByName("mesh_body").skeleton.bones,s=new Map(n.map(f=>[f.name,[f,f.quaternion.clone()]])),r=[],o=new wt;o.add(t),t.traverse(f=>{f.isMesh&&(ti(f.material),f.name==="mesh_cornea"&&f.material.color.set(0),f.name.startsWith("mesh_hair-")&&Fr(f.material),f.morphTargetDictionary&&r.push(K1.map(d=>[f.morphTargetInfluences,f.morphTargetDictionary[d]])))});let a;if(e){a=Cc({model:t},wi[e],{top:l(/^mesh_(tee|sweater)-/),bottom:l(/^mesh_jeans-/),shoes:l(/^mesh_(sneakers|shoes)-/),head:l(/^mesh_head$/),body:l(/^mesh_body$/),hair:l(/^mesh_hair-/)},{small:!0});for(let f of a.meshes)l(/^mesh_head$/).parent.add(f)}function l(f){let d;return t.traverse(m=>{!d&&m.isMesh&&f.test(m.name)&&(d=m)}),d}let c={root:o,model:t,joints:s,home:s.get("Hips")[0].position.clone()};c.level=Ug(c);let h=Bg(c,await Ng()),u=$o(c);return c.pose=({list:f,face:d,point:m,amount:v=1})=>{h(f),u?.apply(),m&&Dg(c,m,v);let x=J1(d);for(let p of r)p.forEach(([y,_],w)=>{_!=null&&(y[_]=x[w])})},c.hair=(f,d)=>a?.play(f,d?1e6:0,d),c.dispose=()=>{a?.dispose(),Q1(t)},Fg(c)}function Q1(i){let e=new Set;i.traverse(t=>{if(t.isMesh){e.add(t.geometry),e.add(t.material),t.skeleton&&e.add(t.skeleton);for(let n of Object.values(t.material))n?.isTexture&&e.add(n)}});for(let t of e)t.dispose()}function Bg(i,e){let t=yc(i,e),n=i.joints.get("Hips")[0],s=[...i.joints.values()].filter(([x])=>!x.name.endsWith("Eye")).map(([x])=>[x,new Ae]),r=new z,o=new Ae,a=eS(i),l=new Map,c=i.joints.get("Spine2")[0],h=new Ae,u=new Ae,f=new z,d=new z(0,1,0);i.model.updateWorldMatrix(!0,!0);let m=c.getWorldQuaternion(new Ae).invert().multiply(i.model.getWorldQuaternion(new Ae));for(let[x,p]of Object.entries(e.clips)){let y=new Ye;for(let _=0;_<12;_++)t(x,p.seconds*_/12),c.updateWorldMatrix(!0,!1),f.set(0,0,1).applyQuaternion(c.getWorldQuaternion(h).multiply(m)),i.model.getWorldQuaternion(u).invert(),f.applyQuaternion(u),y.x+=f.x,y.y+=f.z;l.set(x,Math.atan2(y.x,y.y))}let v=x=>{n.parent.getWorldQuaternion(h),i.model.getWorldQuaternion(u).invert().multiply(h);let p=new Ae().setFromAxisAngle(f.copy(d).applyQuaternion(h.copy(u).invert()),-l.get(x));n.quaternion.premultiply(p),n.position.sub(i.home).applyQuaternion(p).add(i.home)};return x=>{let p=0;for(let[y,_,w]of x)if(!(_<=0)){for(let[M,b]of s)b.copy(M.quaternion);if(r.copy(n.position),t(y,w),v(y),p+=_,p!==_){for(let[M,b]of s)M.quaternion.copy(b.slerp(o.copy(M.quaternion),_/p));n.position.copy(r.lerp(n.position,_/p))}}a()}}function eS(i){let{joints:e,model:t}=i,n=["Hips","Spine","Spine1","Spine2",...["Left","Right"].flatMap(h=>["UpLeg","Leg","Foot"].map(u=>h+u))].map(h=>e.get(h)),s=e.get("Hips")[0],r=["LeftFoot","LeftToeBase","RightFoot","RightToeBase"].map(h=>e.get(h)[0]),o=new z,a=()=>r.map(h=>t.worldToLocal(o.setFromMatrixPosition(h.matrixWorld)).y),l=kr(i);t.updateWorldMatrix(!0,!0);let c=a();return()=>{for(let[h,u]of n)h.quaternion.slerp(u,.5);l(),t.updateWorldMatrix(!0,!0),s.position.y-=Math.min(...a().map((h,u)=>h-c[u]))}}async function kg(i,e=""){let t=matchMedia("(max-width:900px), (pointer:coarse)").matches,n=await dg(i+(t?"-lite":"")+".glb",{face:{brows:45,open:18},...e&&{outfit:e}}),s=new wt;n.root.position.y=.86*2.4-.25,s.add(n.root),s.scale.setScalar(1/2.4);let r={root:new wt,model:n.model,joints:n.joints,studio:n};r.root.add(s);let o={mode:"Studio",rig:!1,shape:[0,0,0,0,0],gaze:0,profile:{}},a=(h,u,f)=>{let{open:d=0,round:m=0,smile:v=0,brow:x=0,blink:p=0}=f;n.pose([.8*v,p,.8*d,x,.5,.5,.3],u,{...o,move:h,round:m,pucker:.58*m,spread:d*(1-m),squint:0})};a("Still",0,{}),r.level=Ug(r),r.home=n.home;let l=Bg(r,await Ng()),c=$o(r);return r.pose=({list:h,time:u,face:f,point:d,amount:m=1})=>{a("Still",u,f),l(h),c?.apply(),d&&Dg(r,d,m)},r.dispose=()=>n.dispose(),r.hair=(h,u)=>_g(n,h,{...o,move:"Talk"},0,u?1e6:0),Fg(r)}var ia=new z;function zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ia.copy(e),ia[n]=0,ia.normalize();let c=.5*o/(o+a),h=1-ia.angleTo(i)/l;return Math.sign(ia[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Nc=class i extends Sn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new z,x=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[y+0]=zn(v,c,"z","y",r,n),d[y+1]=1-zn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-zn(v,c,"z","y",r,n),d[y+1]=1-zn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-zn(v,c,"x","z",r,e),d[y+1]=zn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-zn(v,c,"x","z",r,e),d[y+1]=1-zn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-zn(v,c,"x","y",r,e),d[y+1]=1-zn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=zn(v,c,"x","y",r,e),d[y+1]=1-zn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Dc=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Dn(n);return s.colorSpace=yt,s.anisotropy=8,s};function zg(){let i=new wt,e=(_,w)=>new bt({color:_,roughness:.85,...w}),t=(_,w,M,b,g,{cast:S=!0,ry:C=0}={})=>{let T=new Gt(_,w);return T.position.set(M,b,g),T.rotation.y=C,T.castShadow=S,T.receiveShadow=!0,i.add(T),T},n=(_,w,M,b=.02)=>new Nc(_,w,M,3,Math.min(b,_/2.1,w/2.1,M/2.1)),s=Dc(1024,1024,(_,w,M)=>{for(let b=0;b<8;b++){let g=b*w/8;for(let S=-1;S<3;S++){let C=(S+b*.37%1)*M/2,T=56+(b*7+S*13+8)%5*3;_.fillStyle=`hsl(29 38% ${T}%)`,_.fillRect(g,C,w/8,M/2),_.strokeStyle="#00000012";for(let R=0;R<9;R++){_.beginPath();let A=g+6+R*14;_.moveTo(A,C),_.bezierCurveTo(A+5,C+M/6,A-5,C+M/3,A+2,C+M/2),_.stroke()}_.strokeStyle="#5a3a2255",_.lineWidth=2,_.strokeRect(g,C,w/8,M/2),_.lineWidth=1}}});s.wrapS=s.wrapT=li,s.repeat.set(5,5),t(new mn(9,9).rotateX(-Math.PI/2),e(16777215,{map:s,roughness:.6}),0,0,0,{cast:!1});let r=e(15327184);t(new mn(9,3.2),r,0,1.6,-2.1,{cast:!1}),t(new mn(9,3.2),r,-3.2,1.6,0,{cast:!1,ry:Math.PI/2}),t(new mn(9,3.2),r,3.2,1.6,0,{cast:!1,ry:-Math.PI/2}),t(new Sn(9,.11,.03),e(16447214),0,.055,-2.08,{cast:!1});let o=Dc(512,512,(_,w,M)=>{let b=_.createLinearGradient(0,0,0,M);b.addColorStop(0,"#8ecbf0"),b.addColorStop(.7,"#e4f4fb"),_.fillStyle=b,_.fillRect(0,0,w,M),_.fillStyle="#fff";for(let[g,S,C]of[[120,120,34],[160,110,44],[205,125,32],[360,190,26],[392,182,34]])_.beginPath(),_.arc(g,S,C,0,7),_.fill();for(let[g,S,C]of[[350,30,"#a9cf9a"],[400,-26,"#83b878"],[450,18,"#649f62"]]){_.fillStyle=C,_.beginPath(),_.moveTo(0,M);for(let T=0;T<=w;T+=16)_.lineTo(T,g+S*Math.sin(T/90+g));_.lineTo(w,M),_.fill()}});t(new mn(1.5,1.3),new pn({map:o}),-.95,1.62,-2.085,{cast:!1});let a=e(16644852);for(let[_,w,M,b]of[[1.66,.08,-.95,2.3],[1.66,.08,-.95,.94],[.08,1.4,-1.74,1.62],[.08,1.4,-.16,1.62],[.04,1.3,-.95,1.62],[1.5,.04,-.95,1.72]])t(new Sn(_,w,.06),a,M,b,-2.05);let l=e(14258026,{side:ut});for(let _ of[-1.98,.08]){let w=new mn(.52,1.9,26,1),M=w.attributes.position;for(let b=0;b<M.count;b++)M.setZ(b,.035*Math.sin(M.getX(b)*48));w.computeVertexNormals(),t(w,l,_,1.5,-1.97)}t(new Bi(.016,.016,2.7).rotateZ(Math.PI/2),e(8017464),-.95,2.47,-1.97);let c=e(6261395),h=new wt;for(let[_,w,M,b,g,S]of[[1.75,.24,.8,0,.3,0],[1.75,.62,.2,0,.58,-.32],[.2,.5,.8,-.9,.37,0],[.2,.5,.8,.9,.37,0],[.78,.15,.62,-.4,.46,.05],[.78,.15,.62,.4,.46,.05]]){let C=new Gt(n(_,w,M,.07),c);C.position.set(b,g,S),C.castShadow=C.receiveShadow=!0,h.add(C)}for(let[_,w,M]of[[-.6,15777897,.25],[.62,15043435,-.3]]){let b=new Gt(n(.38,.38,.13,.06),e(w));b.position.set(_,.68,-.12),b.rotation.set(-.25,M,M),b.castShadow=!0,h.add(b)}h.position.set(1.75,0,-1.5),h.rotation.y=-.22,i.add(h);let u=Dc(512,512,_=>{for(let[w,M]of[[256,"#c9795c"],[238,"#f3e3c8"],[196,"#dc9b72"],[180,"#f3e3c8"],[110,"#6d98a0"],[96,"#f3e3c8"]])_.fillStyle=M,_.beginPath(),_.arc(256,256,w,0,7),_.fill()});t(new Mo(1.45,64).rotateX(-Math.PI/2),e(16777215,{map:u,roughness:1}),0,.006,.05,{cast:!1});let f=e(12159580);for(let _ of[.05,.5,.95,1.4])t(n(.95,.035,.3),f,-2.6,_,-1.88);for(let _ of[-3.07,-2.13])t(n(.035,1.42,.3),f,_,.7,-1.88);let d=[12999502,5210011,14725199,7182955,9071260,15129800],m=0;for(let _ of[.52,.97])for(let w=-3;w<-2.3;){let M=.035+m*7%4*.009,b=.22+m*5%5*.022;t(new Sn(M,b,.18),e(d[m++%6]),w+M/2,_+b/2,-1.88),w+=M+.004}t(new bo(.12,24,16),e(14725199),-2.3,.19,-1.85),t(new Bi(.13,.17,.24,28,1,!0),e(16773327,{emissive:16767385,emissiveIntensity:.7,side:ut}),2.88,1.42,-1.75,{cast:!1}),t(new Bi(.013,.013,1.4),e(5588026),2.88,.7,-1.75),t(new Bi(.13,.14,.03,28),e(5588026),2.88,.015,-1.75),t(new Bi(.15,.11,.27,24),e(15261906),.52,.135,-1.8);let v=e(5212757,{side:ut});for(let _=0;_<11;_++){let w=new mn(.11,.66,2,8),M=w.attributes.position;for(let b=0;b<M.count;b++){let g=(M.getY(b)+.33)/.66;M.setXYZ(b,M.getX(b)*Math.sin(Math.PI*(.1+.88*g)),g*.6,.3*g*g+Math.abs(M.getX(b))*.3)}w.computeVertexNormals(),t(w,v,.52,.25,-1.8,{ry:_*2.4}).rotation.x=-.02*(_%4)}let x=(_,w,M,b,g)=>{t(new Sn(M+.06,b+.06,.03),f,_,w,-2.075),t(new mn(M,b),new bt({map:Dc(256,Math.round(256*b/M),g),roughness:.9}),_,w,-2.055,{cast:!1})};x(1.15,1.62,.44,.56,(_,w,M)=>{_.fillStyle="#f6ecd8",_.fillRect(0,0,w,M),_.fillStyle="#e58b6b",_.beginPath(),_.arc(w/2,M*.38,58,0,7),_.fill(),_.fillStyle="#5f8a93",_.beginPath(),_.moveTo(0,M),_.quadraticCurveTo(w*.3,M*.45,w*.62,M*.8),_.quadraticCurveTo(w*.8,M*.6,w,M*.76),_.lineTo(w,M),_.fill()}),x(1.86,1.72,.56,.4,(_,w,M)=>{_.fillStyle="#fdf8ec",_.fillRect(0,0,w,M),_.lineWidth=5,_.lineCap="round";for(let[b,g,S]of[[60,1,"#c65b4e"],[128,.62,"#e0a63f"],[190,.95,"#4f7f9b"]]){let C=M-22;_.strokeStyle=S,_.beginPath(),_.arc(b,C-98*g,17*g,0,7),_.moveTo(b,C-80*g),_.lineTo(b,C-34*g),_.moveTo(b-22*g,C-60*g),_.lineTo(b+22*g,C-60*g),_.moveTo(b-15*g,C),_.lineTo(b,C-34*g),_.lineTo(b+15*g,C),_.stroke()}});let p=new ls(16770756,2.1);p.position.set(-2.2,3.6,3.2),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.2,near:.5,far:10}),p.shadow.bias=-4e-4,p.shadow.normalBias=.018,p.shadow.radius=5;let y=new ls(14478335,.8);return y.position.set(3,2.2,4),i.add(new Ao(16774890,14268311,1.7),p,p.target,y),i}var Ke=i=>document.getElementById(i),ra=Ke("stage"),Oc=Ke("view"),Gg={parent:"c06",child:"k04f",dress:["",""],lines:[{who:"child",text:"Mom, can we bake cookies today?",feel:"happy"},{who:"parent",text:"Of course! What shape would you like?",feel:"happy"},{who:"child",text:"A really big star, for Grandma!",feel:"surprised"},{who:"parent",text:"She will love it. Let us start together.",feel:"calm"}]},yn=structuredClone(Gg);try{let i=localStorage.getItem("hs-story");i&&(yn=Eg(JSON.parse(i),Gg))}catch{}var wf=()=>{try{localStorage.setItem("hs-story",JSON.stringify({...yn,lines:yn.lines.map(({who:i,text:e,feel:t})=>({who:i,text:e,feel:t}))}))}catch{}},Vn=i=>{Ke("status").textContent=i},xs=new rc({canvas:Oc,antialias:!0,powerPreference:"high-performance"});xs.shadowMap.enabled=!0;xs.shadowMap.type=Us;xs.toneMapping=Un;var Bc=new uo,ii=new zt(30,16/9,.05,40);Bc.background=new Re(15327184);Bc.add(zg());var En={},Ct=yf(yn.lines),Rt=0,Hn=!1,Rn=null,oa=null,Mf=0,gs=0,tS=0,nS={parent:[-.42,.02,.2],child:[.38,.2,-.16]};async function Ri(i){let e=++tS,t=i==="parent"?0:1,n=yn[i],s=yn.dress[t];ra.dataset.busy="",Ke("play").disabled=Ke("save").disabled=!0,(Ri.latest??={})[i]=e;try{let r=await(i==="parent"?kg:Og)(n,s);if(Ri.latest[i]!==e){r.dispose();return}En[i]&&(En[i].root.removeFromParent(),En[i].dispose());let[o,a,l]=nS[i];r.root.position.set(o,0,a),r.root.rotation.y=l,En[i]=r,Bc.add(r.root),Vn("")}catch(r){console.error(r),Ri.latest[i]===e&&Vn("This person could not load. Check the connection and choose again.")}finally{Ri.latest[i]===e&&delete Ri.latest[i],!Object.keys(Ri.latest).length&&En.parent&&En.child&&(delete ra.dataset.busy,Ke("play").disabled=Ke("save").disabled=!1),Cn()}}var qr={parent:new z,child:new z},Ei={at:new z,to:new z},Xr={at:new z,to:new z},Vg="";function vf(i){let e=Tg(Ct,i),t=Ct.rows[e.line];for(let[n,s]of["parent","child"].entries()){let r=En[s];if(!r)continue;let o=s==="parent"?"child":"parent",a=0,l=0;for(let y of Ct.rows)if(y.who===s){let _=Lc((i-y.start+.25)/.5)*Lc((y.start+y.seconds+.35-i)/.6);_>a&&(a=_,l=i-y.start)}let c=t?.who===s,h=t?i-t.start:0,u=c?t.voice?wg(t.voice.curve,h):bg(t.text,gs?gs%t.seconds:h,t.seconds):{open:0,round:0},f=Ct.rows.findLast(y=>y.who===s&&i>=y.start-.2),d=na[f?.feel||"calm"],m=c?1:.7,v=t&&!c?na[t.feel]:na.calm,x={...u,smile:Ai(d.smile*m+v.smile*.25-u.open*.12),brow:Ai(d.brow*m+v.brow*.2+(c?.12*Math.sin(h*2.3):0)),blink:Ag(i,n)},p=s==="parent"?"Explain":"Talk";r.pose({list:[["Listen",1-a*.92,i*.8+n*1.7],[p,a*.92,l+.4+n]],time:i,face:x,point:En[o]?qr[o]:null,amount:.8}),r.hair(i,Hn)}for(let n in En)qr[n].copy(En[n].eyes());return e}function iS(i,e){let t=qr.parent,n=qr.child,s=ii.aspect>1.2,r=(t.y+n.y)/2;if(i==="parent"||i==="child"){let a=qr[i],l=qr[i==="parent"?"child":"parent"],c=i==="parent"?1:-1,h=s?1.55:1.85;Ei.at.set(a.x+(l.x-a.x)*.62,a.y+(l.y-a.y)*.2+.02,a.z+h),Ei.to.set(a.x+c*.03,a.y-.07,a.z)}else{let a=(i==="wide"?3.9:2.9)*(s?1:Math.min(2,1.25/ii.aspect));Ei.at.set(i==="wide"?.35:-.05,r+(i==="wide"?.25:.1),a),Ei.to.set(0,i==="wide"?r-.38:r-.22,0)}(e||i!==Vg)&&(Xr.at.copy(Ei.at),Xr.to.copy(Ei.to),Vg=i);let o=1-.035*Lc(Rt%6/6)*Number(Hn);ii.position.copy(Xr.to).add(Ei.at.clone().sub(Ei.to).multiplyScalar(o)),Xr.to.lerp(Ei.to,.08),ii.lookAt(Xr.to)}function Cn(){if(!En.parent||!En.child)return;let i=vf(Rt);vf.first??=(vf(Rt),1),iS(Ke("shot").value==="auto"?i.shot:Ke("shot").value,!Hn),xs.render(Bc,ii);let e=Ct.rows[i.line];sS(e&&Ke("captions").checked?e:null),Ke("time").value=Math.round(Rt/Ct.seconds*1e3),Ke("clock").textContent=Rt.toFixed(1)+" / "+Ct.seconds.toFixed(1)+" s",document.querySelectorAll(".line").forEach((t,n)=>t.classList.toggle("now",n===i.line&&Hn)),Rn&&lS(e)}var bf;function sS(i){let e=i?.text||"";e!==bf&&(bf=e,Ke("caption").hidden=!e,Ke("caption").textContent=e)}function Tf(){let i=ra.clientWidth,e=ra.clientHeight;!i||Rn||(xs.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.75:2)),xs.setSize(i,e,!1),ii.aspect=i/e,ii.updateProjectionMatrix(),Cn())}new ResizeObserver(Tf).observe(ra);var Uc,Af=()=>(Uc??=new AudioContext,Uc.resume(),Uc),rS={c06:1.08,m01:.72,k04f:1.75,k04m:1.65,k07f:1.55,k07m:1.45,k11f:1.35,k11m:1.2},oS=i=>/[가-힣]/.test(i)?"ko":/[ぁ-んァ-ン]/.test(i)?"ja":/[\u4e00-\u9fff]/.test(i)?"zh":/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(i)?"vi":"en",$i=globalThis.speechSynthesis;$i?.getVoices();function aS(i,e){if(Ef(),i.voice){let l=Af().createBufferSource();l.buffer=i.voice.buffer,l.connect(Uc.destination),Rn?.sink&&l.connect(Rn.sink),l.start(0,Math.max(0,e)),oa={stop(){try{l.stop()}catch{}},busy:()=>!1};return}if(!$i||!Ke("voices").checked||e>.4||Rn)return;let t=new SpeechSynthesisUtterance(i.text),n=oS(i.text),s=yn[i.who],r=$i.getVoices().filter(l=>l.lang.toLowerCase().startsWith(n)),o=s==="m01";t.lang=r[0]?.lang||n,t.voice=r.find(l=>o?/david|mark|male|guy|daniel|nam/i.test(l.name)&&!/female/i.test(l.name):/zira|female|jenny|aria|samantha|an\b/i.test(l.name))||r[0]||null,t.pitch=rS[s],t.rate=1;let a=!0;t.onend=t.onerror=()=>{a=!1},$i.speak(t),oa={stop(){a=!1,$i.cancel()},busy:()=>a&&$i.speaking}}function Ef(){oa?.stop(),oa=null}var Sf=-1;function Wg(i){if(!Hn)return;let e=Math.min(.1,(i-Mf)/1e3);Mf=i;let t=Ct.rows.findIndex(s=>Rt>=s.start&&Rt<s.start+s.seconds);t>=0&&oa?.busy()&&Rt+e>=Ct.rows[t].start+Ct.rows[t].seconds&&gs<7?gs=(gs||Ct.rows[t].seconds)+e:(Rt+=e,gs=0);let n=Ct.rows.findIndex(s=>Rt>=s.start&&Rt<s.start+s.seconds);if(n>=0&&n!==Sf&&(Sf=n,aS(Ct.rows[n],Rt-Ct.rows[n].start)),Rt>=Ct.seconds){Rt=Ct.seconds,Cn(),Ot(),Rt=0,Ot.saving||Cn();return}Cn(),requestAnimationFrame(Wg)}function Xg(){Hn||Ke("play").disabled||(Rt>=Ct.seconds-.05&&(Rt=0),Hn=!0,Sf=-1,gs=0,Ke("play").textContent="Pause",Mf=performance.now(),requestAnimationFrame(Wg))}function Ot(){Hn=!1,Ef(),gs=0,Ke("play").textContent="Play",Rn?.finish()}Ke("play").onclick=()=>Hn?Ot():Xg();Ke("time").oninput=()=>{Rn||(Hn&&Ot(),Rt=Ke("time").value/1e3*Ct.seconds,Cn())};Ke("shot").onchange=Cn;Ke("captions").onchange=()=>{bf=null,Cn()};Ke("voices").onchange=()=>{!Ke("voices").checked&&$i&&$i.cancel()};function lS(i){let{pen:e,flat:t}=Rn,{width:n,height:s}=t;if(e.drawImage(Oc,0,0,n,s),!i||!Ke("captions").checked)return;let r=Math.round(s*.042);e.font=`600 ${r}px system-ui`,e.textAlign="center",e.textBaseline="middle";let o=[""];for(let h of i.text.split(/\s+/)){let u=(o.at(-1)+" "+h).trim();e.measureText(u).width>n*.84&&o.at(-1)?o.push(h):o[o.length-1]=u}let a=Math.max(...o.map(h=>e.measureText(h).width))+r*1.4,l=o.length*r*1.35+r*.6,c=s-r*1.2-l;e.fillStyle="#101318cc",e.beginPath(),e.roundRect((n-a)/2,c,a,l,r*.5),e.fill(),e.fillStyle="#fff",o.forEach((h,u)=>e.fillText(h,n/2,c+r*.98+u*r*1.35))}var cS=!!window.MediaRecorder&&!!Oc.captureStream;Ke("save").hidden=!cS;Ke("save").onclick=()=>{if(Rn){Ot.cancel=!0,Ot();return}Ot(),Ef();let i=document.createElement("canvas");i.width=1280,i.height=720;let e=i.getContext("2d"),t=i.captureStream(30),n=yn.lines.some(c=>c.voice),s;n&&(s=Af().createMediaStreamDestination(),t.addTrack(s.stream.getAudioTracks()[0]));let r=(n?["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/webm;codecs=vp8,opus"]:["video/mp4;codecs=avc1.42E01F","video/webm;codecs=vp8"]).concat("video/webm").find(c=>MediaRecorder.isTypeSupported(c)),o=[],a=new MediaRecorder(t,{...r&&{mimeType:r},videoBitsPerSecond:6e6}),l=[ii.aspect];xs.setPixelRatio(1),xs.setSize(1280,720,!1),ii.aspect=16/9,ii.updateProjectionMatrix(),a.ondataavailable=c=>{c.data.size&&o.push(c.data)},a.onstop=()=>{t.getTracks().forEach(f=>f.stop());let c=Ot.cancel;if(Ot.cancel=!1,c||!o.length)return Vn("Video stopped. Nothing was saved.");let h=a.mimeType.includes("mp4")?"mp4":"webm",u=document.createElement("a");u.href=URL.createObjectURL(new Blob(o,{type:a.mimeType})),u.download="family-story."+h,u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),6e4),Vn("Video saved \xB7 "+h.toUpperCase()+(n?"":" \xB7 without sound. Add your own voices to hear them in the video."))},Rn={pen:e,flat:i,sink:s,finish(){Rn=null,Ot.saving=!1,Ke("save").textContent="Save video",document.body.classList.remove("filming"),a.state!=="inactive"&&setTimeout(()=>a.stop(),120),ii.aspect=l[0],Tf()}},Ke("save").textContent="Stop",document.body.classList.add("filming"),Vn("Recording. Keep this tab open."),Rt=0,a.start(1e3),Xg()};document.addEventListener("visibilitychange",()=>{document.hidden&&Hn&&(Rn&&(Ot.cancel=!0),Ot())});for(let[i,e]of[["parent",Lg],["child",Pg]]){for(let t of e)Ke(i).add(new Option(t.label,t.id));Ke(i).value=yn[i],Ke(i).onchange=()=>{Ot(),yn[i]=Ke(i).value,wf(),Ri(i)}}for(let[i,e]of["dressParent","dressChild"].entries()){Ke(e).add(new Option("Everyday clothes",""));for(let[t,n]of Object.entries(wi))Ke(e).add(new Option(n.label,t));Ke(e).value=yn.dress[i],Ke(e).onchange=()=>{Ot(),yn.dress[i]=Ke(e).value,wf(),Ri(i?"child":"parent")}}var hS={calm:"Calm",happy:"Happy",surprised:"Surprised",worried:"Worried"};function Fc(){Ct=yf(yn.lines),Rt=Math.min(Rt,Ct.seconds),wf(),Cn()}var sa;async function Hg(i,e,t){let n=await Af().decodeAudioData(e);if(n.duration>30)throw Error("Use a voice of up to 30 seconds.");if(n.duration<.2)throw Error("This recording is too short.");i.voice={buffer:n,seconds:n.duration,curve:Sg(n.getChannelData(0),n.sampleRate)},Fc(),t()}yn.lines.forEach((i,e)=>{let t=Ke("lineOf").content.firstElementChild.cloneNode(!0),n=d=>t.querySelector(d),s=i.who==="parent"?"Parent":"Child";n("b").textContent=e+1+" \xB7 "+s;let r=n("input[type=text]"),o=n("select"),a=n("input[type=file]"),l=n(".record"),c=n(".file"),h=n(".drop"),u=n("small");r.value=i.text,r.setAttribute("aria-label",s+" says"),o.setAttribute("aria-label","Feeling of line "+(e+1));for(let[d,m]of Object.entries(hS))o.add(new Option(m,d));o.value=i.feel;let f=()=>{h.hidden=!i.voice,u.textContent=i.voice?"Own voice \xB7 "+i.voice.seconds.toFixed(1)+" s":""};r.oninput=()=>{i.text=r.value,Fc()},o.onchange=()=>{i.feel=o.value,Fc()},r.onfocus=()=>{!Hn&&!Rn&&(Rt=Ct.rows[e].start+Ct.rows[e].seconds*.4,Cn())},c.onclick=()=>a.click(),a.onchange=async()=>{let d=a.files[0];if(a.value="",!!d){Ot();try{if(d.size>2e7)throw Error("Use a file of up to 20 MB.");await Hg(i,await d.arrayBuffer(),f),Vn("")}catch(m){Vn(m.name==="EncodingError"?"This file has no sound the browser can read.":m.message)}}},h.onclick=()=>{Ot(),delete i.voice,Fc(),f()},l.hidden=!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder,l.onclick=async()=>{if(sa){sa.stop();return}Ot(),l.disabled=!0;try{let d=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(d),v=[];m.ondataavailable=p=>v.push(p.data);let x=setTimeout(()=>sa?.stop(),3e4);m.onstop=async()=>{clearTimeout(x),sa=null,d.getTracks().forEach(p=>p.stop()),l.textContent="Record",l.classList.remove("on");try{await Hg(i,await new Blob(v).arrayBuffer(),f),Vn("")}catch(p){Vn(p.message)}},sa={stop(){m.state!=="inactive"&&m.stop()}},m.start(),l.textContent="Stop",l.classList.add("on"),Vn("Say the line, then press Stop.")}catch{Vn("The microphone is not available. Choose a sound file instead.")}l.disabled=!1},f(),Ke("lines").append(t)});Ke("reset").onclick=()=>{Ot();try{localStorage.removeItem("hs-story")}catch{}location.reload()};Ke("voices").parentElement.hidden=!$i;Oc.addEventListener("webglcontextlost",i=>{i.preventDefault(),Ot(),Vn("The 3D view stopped. Reload the page.")});window.story={at(i){Ot(),Rt=i,Xr.to.copy(Ei.to),Cn(),Cn()},plan:()=>Ct,people:En};await Promise.all([Ri("parent"),Ri("child")]);Tf();Cn();window.story.ready=!0;
