/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ap=0,Wh=1,Ep=2;var Fo=1,Rp=2,Dr=3,di=0,un=1,_t=2,Is=0,Ur=1,Xh=2,qh=3,Yh=4,Cp=5;var Ps=100,Ip=101,Pp=102,Lp=103,Np=104,Dp=200,Up=201,Op=202,Fp=203,jh=204,Zh=205,Bp=206,kp=207,zp=208,Hp=209,Vp=210,Gp=211,Wp=212,Xp=213,qp=214,Ja=0,$a=1,Qa=2,gr=3,ec=4,tc=5,nc=6,ic=7,Kh=0,Yp=1,jp=2,pi=0,Jh=1,$h=2,Qh=3,eu=4,tu=5,nu=6,iu=7,Uh="attached",Zp="detached",su=300,Fi=301,ss=302,Bo=303,ko=304,oi=1e3,pn=1001,Ji=1002,pt=1003,rs=1004;var Ls=1005;var It=1006,Or=1007;var kn=1008;var _n=1009,ru=1010,ou=1011,Fr=1012,vc=1013,Jn=1014,fn=1015,$n=1016,bc=1017,Sc=1018,Ns=1020,au=35902,cu=35899,lu=1021,hu=1022,Mn=1023,ai=1026,mi=1027,wc=1028,Tc=1029,os=1030,Ac=1031;var Ec=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,Rc=35840,Cc=35841,Ic=35842,Pc=35843,Lc=36196,Nc=37492,Dc=37496,Uc=37488,Oc=37489,Wo=37490,Fc=37491,Bc=37808,kc=37809,zc=37810,Hc=37811,Vc=37812,Gc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,jc=37818,Zc=37819,Kc=37820,Jc=37821,$c=36492,Qc=36494,el=36495,tl=36283,nl=36284,Xo=36285,il=36286,Kp=2200,Jp=2201,$p=2202,Ci=2300,Ii=2301,Za=2302,Oh=2303,vs=2400,bs=2401,uo=2402,sl=2500,Qp=2501,uu=0,qo=1,Br=2,em=3200;var rl=0,tm=1,Qn="",Tt="srgb",on="srgb-linear",fo="linear",ft="srgb";var Ka=7680;var nm=519,im=512,sm=513,rm=514,fu=515,om=516,am=517,du=518,pu=519,mu=35044;var gu="300 es",On=2e3,xr=2001;function tx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nx.Float16Array=Float16Array);function ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=yr("canvas");return i.style.display="block",i}var Fd={},_r=null;function po(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function lm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=lm(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=lm(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fn(...i){let e=i.join(" ");e in Fd||(Fd[e]=!0,Ue(...i))}function hm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var um={[Ja]:Ja,[Qa]:nc,[ec]:ec,[gr]:tc,[$a]:$a,[nc]:Qa,[ic]:ic,[tc]:gr},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,lo=Math.PI/180,Ss=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function xu(i,e){return(i%e+e)%e}function sx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rx(i,e,t){return i!==e?(t-i)/(e-i):0}function ho(i,e,t){return(1-t)*i+t*e}function ox(i,e,t,n){return ho(i,e,1-Math.exp(-t*n))}function ax(i,e=1){return e-Math.abs(xu(i,e*2)-e)}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ux(i,e){return i+Math.random()*(e-i)}function fx(i){return i*(.5-Math.random())}function dx(i){i!==void 0&&(Bd=i);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(i){return i*lo}function mx(i){return i*Ss}function gx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _u(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ae={DEG2RAD:lo,RAD2DEG:Ss,generateUUID:gi,clamp:Je,euclideanModulo:xu,mapLinear:sx,inverseLerp:rx,lerp:ho,damp:ox,pingpong:ax,smoothstep:cx,smootherstep:lx,randInt:hx,randFloat:ux,randFloatSpread:fx,seededRandom:dx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:yx,normalize:_u,denormalize:yu},Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(u!==y||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*y;m<0&&(f=-f,d=-d,p=-p,y=-y,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+y*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+y*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new k,kd=new je,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],_=s[1],v=s[4],M=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*y+a*_+c*b,r[3]=o*m+a*v+c*S,r[6]=o*g+a*M+c*x,r[1]=l*y+h*_+u*b,r[4]=l*m+h*v+u*S,r[7]=l*g+h*M+u*x,r[2]=f*y+d*_+p*b,r[5]=f*m+d*v+p*S,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new We,zd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:zd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var Qe=_x();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Mr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=yr("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mx=0,mn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var vx=0,uh=new k,Dt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pn,s=pn,r=It,o=kn,a=Mn,c=_n,l=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=gi(),this.name="",this.source=new mn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case Ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case Ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=su;Dt.DEFAULT_ANISOTROPY=1;var ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(d+1)/2,b=(g+1)/2,S=(h+f)/4,x=(u+y)/4,w=(p+m)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,y=l*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bx,e,Sx)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Xi.crossVectors(n,Tn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Xi.crossVectors(n,Tn)),Xi.normalize(),ya.crossVectors(Tn,Xi),s[0]=Xi.x,s[4]=ya.x,s[8]=Tn.x,s[1]=Xi.y,s[5]=ya.y,s[9]=Tn.y,s[2]=Xi.z,s[6]=ya.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],_=n[3],v=n[7],M=n[11],b=n[15],S=s[0],x=s[4],w=s[8],A=s[12],T=s[1],I=s[5],P=s[9],C=s[13],N=s[2],L=s[6],O=s[10],U=s[14],X=s[3],B=s[7],V=s[11],F=s[15];return r[0]=o*S+a*T+c*N+l*X,r[4]=o*x+a*I+c*L+l*B,r[8]=o*w+a*P+c*O+l*V,r[12]=o*A+a*C+c*U+l*F,r[1]=h*S+u*T+f*N+d*X,r[5]=h*x+u*I+f*L+d*B,r[9]=h*w+u*P+f*O+d*V,r[13]=h*A+u*C+f*U+d*F,r[2]=p*S+y*T+m*N+g*X,r[6]=p*x+y*I+m*L+g*B,r[10]=p*w+y*P+m*O+g*V,r[14]=p*A+y*C+m*U+g*F,r[3]=_*S+v*T+M*N+b*X,r[7]=_*x+v*I+M*L+b*B,r[11]=_*w+v*P+M*O+b*V,r[15]=_*A+v*C+M*U+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15],_=c*d-l*f,v=a*d-l*u,M=a*f-c*u,b=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return t*(y*_-m*v+g*M)-n*(p*_-m*b+g*S)+s*(p*v-y*b+g*x)-r*(p*M-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],_=t*a-n*o,v=t*c-s*o,M=t*l-r*o,b=n*c-s*a,S=n*l-r*a,x=s*l-r*c,w=h*y-u*p,A=h*m-f*p,T=h*g-d*p,I=u*m-f*y,P=u*g-d*y,C=f*g-d*m,N=_*C-v*P+M*I+b*T-S*A+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/N;return e[0]=(a*C-c*P+l*I)*L,e[1]=(s*P-n*C-r*I)*L,e[2]=(y*x-m*S+g*b)*L,e[3]=(f*S-u*x-d*b)*L,e[4]=(c*T-o*C-l*A)*L,e[5]=(t*C-s*T+r*A)*L,e[6]=(m*M-p*x-g*v)*L,e[7]=(h*x-f*M+d*v)*L,e[8]=(o*P-a*T+l*w)*L,e[9]=(n*T-t*P-r*w)*L,e[10]=(p*S-y*M+g*_)*L,e[11]=(u*M-h*S-d*_)*L,e[12]=(a*A-o*I-c*w)*L,e[13]=(t*I-n*A+s*w)*L,e[14]=(y*v-p*b-m*_)*L,e[15]=(h*b-u*v+f*_)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,y=o*h,m=o*u,g=a*u,_=c*l,v=c*h,M=c*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(y+g))*b,s[1]=(d+M)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+v)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=nr.set(s[0],s[1],s[2]).length(),a=nr.set(s[4],s[5],s[6]).length(),c=nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let l=1/o,h=1/a,u=1/c;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=On,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,y;if(c)p=r/(o-r),y=o*r/(o-r);else if(a===On)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===xr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,y;if(c)p=1/(o-r),y=o/(o-r);else if(a===On)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===xr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new k,Xn=new Pe,bx=new k(0,0,0),Sx=new k(1,1,1),Xi=new k,ya=new k,Tn=new k,Vd=new Pe,Gd=new je,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wx=0,Wd=new k,ir=new je,bi=new Pe,_a=new k,Qr=new k,Tx=new k,Ax=new je,Xd=new k(1,0,0),qd=new k(0,1,0),Yd=new k(0,0,1),jd={type:"added"},Ex={type:"removed"},sr={type:"childadded",child:null},fh={type:"childremoved",child:null},dh=!0,ph=!0,wt=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Zn,n=new je,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new We}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=dh,this.matrixWorldAutoUpdate=ph,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(qd,e)}rotateZ(e){return this.rotateOnAxis(Yd,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(qd,e)}translateZ(e){return this.translateOnAxis(Yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Qr,_a,this.up):bi.lookAt(_a,Qr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(bi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),sr.child=e,this.dispatchEvent(sr),sr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ex),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,Tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ph=e}};wt.DEFAULT_UP=new k(0,1,0);var $t=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=xu(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mh(o,r,e+1/3),this.g=mh(o,r,e),this.b=mh(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.workingToColorSpace(Jt.copy(this),e),Math.round(Je(Jt.r*255,0,255))*65536+Math.round(Je(Jt.g*255,0,255))*256+Math.round(Je(Jt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Tt){Qe.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(gs),qn.s===0&&(qn.h=gs.h),gs.s===0&&(gs.h=qn.h);let n=ho(qn.h,gs.h,t),s=ho(qn.s,gs.s,t),r=ho(qn.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ae;Ae.NAMES=fm;var $i=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new k,Si=new k,gh=new k,wi=new k,rr=new k,or=new k,Zd=new k,xh=new k,yh=new k,_h=new k,Mh=new ct,vh=new ct,bh=new ct,xo=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Si.subVectors(n,t),gh.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Si),c=Yn.dot(gh),l=Si.dot(Si),h=Si.dot(gh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mh.setScalar(0),vh.setScalar(0),bh.setScalar(0),Mh.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),bh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(vh,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Si.subVectors(e,t),Yn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Yn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),xh.subVectors(e,n);let c=rr.dot(xh),l=or.dot(xh);if(c<=0&&l<=0)return t.copy(n);yh.subVectors(e,s);let h=rr.dot(yh),u=or.dot(yh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(rr,o);_h.subVectors(e,r);let d=rr.dot(_h),p=or.dot(_h);if(p>=0&&d<=p)return t.copy(r);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(or,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Zd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Zd,a);let g=1/(m+y+f);return o=y*g,a=f*g,t.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},an=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),va.subVectors(this.max,eo),ar.subVectors(e.a,eo),cr.subVectors(e.b,eo),lr.subVectors(e.c,eo),!Sh(Cx,ar,cr,lr,va)))return!1;qi.subVectors(cr,ar),Yi.subVectors(lr,cr),xs.subVectors(ar,lr);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return Sh(t,ar,cr,lr,va)?(ba.crossVectors(qi,Yi),t=[ba.x,ba.y,ba.z],Sh(t,ar,cr,lr,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,Ma=new an,ar=new k,cr=new k,lr=new k,qi=new k,Yi=new k,xs=new k,eo=new k,va=new k,ba=new k,ys=new k,Cx=[1,0,0,0,1,0,0,0,1];function Sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Lt=new k,Sa=new Fe,Ix=0,ke=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.array)}};var Qi=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var br=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Px=new an,to=new k,wh=new k,Qt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Px.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(wh)),this.expandByPoint(to.copy(e.center).sub(wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lx=0,Un=new Pe,Th=new wt,hr=new k,An=new an,no=new an,ii=new k,wa=new k,Ta=new k,yt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tx(e)?br:Qi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,An.min),Ta.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(wa.addVectors(An.min,no.min),Ta.addVectors(An.max,no.max),An.expandByPoint(wa),An.expandByPoint(Ta)):(An.expandByPoint(no.min),An.expandByPoint(no.max))}An.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ii.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),ii.add(hr)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;let h=new k,u=new k,f=new k,d=new Fe,p=new Fe,y=new Fe,m=new k,g=new k;function _(A,T,I){l[A]=l[T]=l[I]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),y.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),y.sub(d);let P=1/(p.x*y.y-y.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(P),a[A].add(m),a[T].add(m),a[I].add(m),c[A].add(g),c[T].add(g),c[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,T=v.length;A<T;++A){let I=v[A],P=I.start,C=I.count;for(let N=P,L=Math.min(e.count,P+C);N<L;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new k,b=new k,S=new k,x=new k;function w(A){S.fromBufferAttribute(s,A),x.copy(S);let T=a[A];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),b.crossVectors(x,T);let P=b.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,T=n.count;A<T;++A)l[A]&&w(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new ke(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mu,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new k,wr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ol(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_u(e,this.data.array)}},Ah=new k,Nx=new k,Dx=new We,En=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ah.subVectors(n,t).cross(Nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dx.getNormalMatrix(e),s=this.coplanarPoint(Ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ux=0,gn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Ur,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Zh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ai=new k,Eh=new k,Aa=new k,Ea=new k,Cn=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Eh.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ea.dot(this.direction),c=-Ea.dot(Aa),l=Ea.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eh).addScaledVector(Aa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,v=n.z-o.z,M=Math.abs(c),b=Math.abs(l),S=Math.abs(h),x,w,A,T,I,P,C,N,L,O,U,X;if(M>=b&&M>=S?(A=c,P=u,L=p,X=g,c>=0?(x=l,w=h,T=f,I=d,C=y,N=m,O=_,U=v):(x=h,w=l,T=d,I=f,C=m,N=y,O=v,U=_)):b>=S?(A=l,P=f,L=y,X=_,l>=0?(x=h,w=c,T=d,I=u,C=m,N=p,O=v,U=g):(x=c,w=h,T=u,I=d,C=p,N=m,O=g,U=v)):(A=h,P=d,L=m,X=v,h>=0?(x=c,w=l,T=u,I=f,C=p,N=y,O=g,U=_):(x=l,w=c,T=f,I=u,C=y,N=p,O=_,U=g)),A===0)return null;let B=x/A,V=w/A,F=1/A,z=T-B*P,q=I-V*P,G=C-B*L,$=N-V*L,K=O-B*X,ie=U-V*X,oe=K*$-ie*G,we=z*ie-q*K,Be=G*q-$*z;if(s){if(oe<0||we<0||Be<0)return null}else if((oe<0||we<0||Be<0)&&(oe>0||we>0||Be>0))return null;let se=oe+we+Be;if(se===0)return null;let Me=F*(oe*P+we*L+Be*X);return(se>0?Me<0:Me>0)?null:this.at(Me/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jd=new Pe,_s=new Cn,Ra=new Qt,$d=new k,Ca=new k,Ia=new k,Pa=new k,Qd=new k,ep=new k,tp=new k,La=new Fe,Na=new Fe,Da=new Fe,Rh=new ct,Ua=new ct,np=new k,Oa=new k,cn=class extends wt{constructor(e=new yt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Ua.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(Rh.fromBufferAttribute(o[l],t),a?Ua.addScaledVector(Rh,u):Ua.addScaledVector(Rh.sub(n),u))}n.add(Ua)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(Ra.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ra,$d)===null||_s.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=v;M<b;M+=3){let S=a.getX(M),x=a.getX(M+1),w=a.getX(M+2);s=Fa(this,g,e,n,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Fa(this,o,e,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,b=v;M<b;M+=3){let S=M,x=M+1,w=M+2;s=Fa(this,g,e,n,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let _=m,v=m+1,M=m+2;s=Fa(this,o,e,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ox(i,e,t,n,s,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===di,a),c===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ca),i.getVertexAttribute("position",c,Ia),i.getVertexAttribute("position",l,Pa);let h=Ox(i,e,t,n,Ca,Ia,Pa,np);if(h){let u=new k;xo.getBarycoord(np,Ca,Ia,Pa,u),s&&(i.getVertexAttribute("uv",a,La),i.getVertexAttribute("uv",c,Na),i.getVertexAttribute("uv",l,Da),h.uv=new Fe().addScaledVector(La,u.x).addScaledVector(Na,u.y).addScaledVector(Da,u.z)),r&&(i.getVertexAttribute("uv1",a,La),i.getVertexAttribute("uv1",c,Na),i.getVertexAttribute("uv1",l,Da),h.uv1=new Fe().addScaledVector(La,u.x).addScaledVector(Na,u.y).addScaledVector(Da,u.z)),o&&(i.getVertexAttribute("normal",a,Qd),i.getVertexAttribute("normal",c,ep),i.getVertexAttribute("normal",l,tp),h.normal=new k().addScaledVector(Qd,u.x).addScaledVector(ep,u.y).addScaledVector(tp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};xo.getNormal(Ca,Ia,Pa,f.normal),h.face=f,h.barycoord=u}return h}var io=new ct,ip=new ct,sp=new ct,rp=new ct,so=new ct,Ba=new k,Ch=new Qt,op=new Pe,Ih=new Cn,ln=class extends cn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(s),e.ray.intersectsSphere(Ch)!==!1&&(op.copy(s).invert(),Ih.copy(e.ray).applyMatrix4(op),!(this.boundingBox!==null&&Ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ih)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(so.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,so),n.x=so.x,n.y=so.y,n.z=so.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,e),sp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(io.copy(t),t.set(0,0,0,0)):(io.set(t.x,t.y,t.z,1),t.set(0,0,0)),io.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=sp.getComponent(r);if(o!==0){let a=ip.getComponent(r);rp.copy(io).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(rp,o)}}return t.isVector4&&(t.w=io.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pt,h=pt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new Pe,Fx=new Pe,yo=class i{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fx;ap.multiplyMatrices(a,t[r]),ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,Mn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ue("Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Pi=class extends ke{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new Pe,cp=new Pe,ka=[],lp=new an,Bx=new Pe,ro=new cn,oo=new Qt,_o=class extends cn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),lp.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),oo.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),cp.multiplyMatrices(n,ur),ro.matrixWorld=cp,ro.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,wc,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Qt,kx=new Fe(.5,.5),za=new k,es=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-p,b-_).normalize(),s[1].setComponents(l+o,d+h,g+p,b+_).normalize(),s[2].setComponents(l+a,d+u,g+y,b+v).normalize(),s[3].setComponents(l-a,d-u,g-y,b-v).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,g-m,b-M).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-M).normalize(),t===On)s[5].setComponents(l+c,d+f,g+m,b+M).normalize();else if(t===xr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=kx.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new Pe,oc=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ws=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new k,cc=new k,up=new Pe,ao=new Cn,Ha=new Qt,Ph=new k,fp=new k,Ts=class extends wt{constructor(e=new yt,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(cc);e.setAttribute("lineDistance",new Nt(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;up.copy(s).invert(),ao.copy(e.ray).applyMatrix4(up);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=h.getX(y),_=h.getX(y+1),v=Va(this,e,ao,c,g,_,y);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=Va(this,e,ao,c,y,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,m=p-1;y<m;y+=l){let g=Va(this,e,ao,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Va(this,e,ao,c,p-1,d,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ac.fromBufferAttribute(a,s),cc.fromBufferAttribute(a,r),t.distanceSqToSegment(ac,cc,Ph,fp)>n)return;Ph.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ph);if(!(l<e.near||l>e.far))return{distance:l,point:fp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dp=new k,pp=new k,Er=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)dp.fromBufferAttribute(t,s),pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dp.distanceTo(pp);e.setAttribute("lineDistance",new Nt(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mo=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rr=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new Pe,Fh=new Cn,Ga=new Qt,Wa=new k,vo=class extends wt{constructor(e=new yt,t=new Rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;mp.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(mp);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let m=l.getX(p);Wa.fromBufferAttribute(u,m),gp(Wa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)Wa.fromBufferAttribute(u,p),gp(Wa,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gp(i,e,t,n,s,r,o){let a=Fh.distanceSqToPoint(i);if(a<t){let c=new k;Fh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ts=class extends Dt{constructor(e=[],t,n,s,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var bo=class extends Dt{constructor(e=[],t=Fi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends Dt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Dt{constructor(e,t,n=Jn,s,r,o,a=pt,c=pt,l,h=ai,u=1){if(h!==ai&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends Li{constructor(e,t=Jn,n=Fi,s,r,o=pt,a=pt,c,l=ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cr=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(u,2));function p(y,m,g,_,v,M,b,S,x,w,A){let T=M/x,I=b/w,P=M/2,C=b/2,N=S/2,L=x+1,O=w+1,U=0,X=0,B=new k;for(let V=0;V<O;V++){let F=V*I-C;for(let z=0;z<L;z++){let q=z*T-P;B[y]=q*_,B[m]=F*v,B[g]=N,l.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[g]=S>0?1:-1,h.push(B.x,B.y,B.z),u.push(z/x),u.push(1-V/w),U+=1}}for(let V=0;V<w;V++)for(let F=0;F<x;F++){let z=f+F+L*V,q=f+F+L*(V+1),G=f+(F+1)+L*(V+1),$=f+(F+1)+L*V;c.push(z,q,$),c.push(q,G,$),X+=6}a.addGroup(d,X,A),d+=X,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var To=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let v=0;v<l;v++){let M=v*u-r;p.push(M,-_,0),y.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let v=_+l*g,M=_+l*(g+1),b=_+1+l*(g+1),S=_+1+l*g;d.push(v,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xp(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var dm={clone:Ds,merge:en},Hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lc=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends Ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Wx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fc=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vs,endingEnd:vs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bs:r=e,a=2*t-n;break;case uo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bs:o=e,c=2*n-t;break;case uo:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*y+.5*p,M=d*m-d*y;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[l+b]+v*o[c+b]+M*o[u+b];return r}},Ao=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},dc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends li{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let y=o[l+p],m=o[c+p],g=d*f+p*2,_=u[g],v=u[g+1],M=e*f+p*2,b=h[M],S=h[M+1],x=qx(n,t,_,b,s);r[p]=pm(x,y,v,S,m)}return r}};function pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Xx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),co(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ci:t=this.InterpolantFactoryMethodDiscrete;break;case Ii:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case Oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ci;case this.InterpolantFactoryMethodLinear:return Ii;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;co(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;co(this.settings)&&(Mp(this.settings.inTangents,e),Mp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ve("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ve("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ix(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ii;var Ni=class extends yn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ci;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="color";var Di=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="number";var mc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kn=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends yn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ci;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};hi.prototype.ValueTypeName="vector";var ui=class{constructor(e="",t=-1,n=[],s=sl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Gx(c);c=yp(c,1,h),l=yp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return Eo;case"quaternion":return Kn;case"bool":case"boolean":return Ni;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yx(i.type);if(i.times===void 0){let n=[],s=[];Wx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),co(i.settings)&&(t.settings={inTangents:Ki(i.settings.inTangents,Float32Array),outTangents:Ki(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new gc,fi=class{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ei={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ei[e]!==void 0){Ei[e].push({onLoad:t,onProgress:n,onError:s});return}Ei[e]=[],Ei[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ei[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,m=new ReadableStream({start(g){_();function _(){u.read().then(({done:v,value:M})=>{if(v)g.close();else{y+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let S=0,x=h.length;S<x;S++){let w=h[S];w.onProgress&&w.onProgress(b)}g.enqueue(M),_()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Bh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ri.add(`file:${e}`,l);let h=Ei[e];delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ei[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ei[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,xc=class extends fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=fr.get(o);u===void 0&&(u=[],fr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=yr("img");function c(){h(),t&&t(this);let u=fr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}fr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ri.remove(`image:${e}`);let f=fr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ro=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,o=new xc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Es=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lh=new Pe,bp=new k,Sp=new k,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xa=new k,qa=new je,si=new k,Io=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,qa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Xa,qa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new k,wp=new Fe,Tp=new Fe,Ct=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Tp),t.subVectors(Tp,wp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kh=class extends Pr{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Po=class extends Es{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},zh=class extends Pr{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}},Lo=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hh=class extends Pr{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Hh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nh=new WeakMap,No=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Nh.has(o)===!0?(s&&s(Nh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ri.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Nh.set(c,l),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,pr=1,Lr=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(dr,pr,e,t);s.layers=this.layers,this.add(s);let r=new Ct(dr,pr,e,t);r.layers=this.layers,this.add(r);let o=new Ct(dr,pr,e,t);o.layers=this.layers,this.add(o);let a=new Ct(dr,pr,e,t);a.layers=this.layers,this.add(a);let c=new Ct(dr,pr,e,t);c.layers=this.layers,this.add(c);let l=new Ct(dr,pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yc=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _c=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){je.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;je.multiplyQuaternionsFlat(e,o,e,t,e,n),je.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},vu="\\[\\]\\.:\\/",Zx=new RegExp("["+vu+"]","g"),bu="[^"+vu+"]",Kx="[^"+vu.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",bu),$x=/(WCOD+)?/.source.replace("WCOD",Kx),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),ty=new RegExp("^"+Jx+$x+Qx+ey+"$"),ny=["material","materials","bones","map"],Ya=["__proto__","constructor","prototype"],Vh=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zx,"")}static parseTrackName(e){let t=ty.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ny.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ya.includes(n)||Ya.includes(t.objectIndex)||Ya.includes(s)||Ya.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Vh;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:vs,endingEnd:vs};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Qp:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case sl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===$p;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Kp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=bs,s.endingEnd=bs):(e?s.endingStart=this.zeroSlopeAtStart?bs:vs:s.endingStart=uo,t?s.endingEnd=this.zeroSlopeAtEnd?bs:vs:s.endingEnd=uo),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},iy=new Float32Array(1),Do=class extends Bn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;p=new _c(at.create(n,d,y),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ao(new Float32Array(2),new Float32Array(2),1,iy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?ui.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=sl),c!==void 0){let u=c.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Mc(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ui.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Nr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Zi=new k,ja=new Pe,Dh=new Pe,Uo=class extends Er{constructor(e){let t=gm(e),n=new yt,s=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Nt(s,3)),n.setAttribute("color",new Nt(r,3));let o=new ws({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ae(255),c=new Ae(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Dh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(ja.multiplyMatrices(Dh,a.matrixWorld),Zi.setFromMatrixPosition(ja),s.setXYZ(o,Zi.x,Zi.y,Zi.z),ja.multiplyMatrices(Dh,a.parent.matrixWorld),Zi.setFromMatrixPosition(ja),s.setXYZ(o+1,Zi.x,Zi.y,Zi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function gm(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...gm(i.children[t]));return e}var Oo=class extends Bn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Su(i,e,t,n){let s=sy(n);switch(t){case lu:return i*e;case wc:return i*e/s.components*s.byteLength;case Tc:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Ec:return i*e*4/s.components*s.byteLength;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:case Pc:return Math.max(i,16)*Math.max(e,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Nc:case Uc:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Wo:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $c:case Qc:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sy(i){switch(i){case _n:case ru:return{byteLength:1,components:1};case Fr:case ou:case $n:return{byteLength:2,components:1};case bc:case Sc:return{byteLength:2,components:4};case Jn:case vc:case fn:return{byteLength:4,components:1};case au:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ry(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let y=f[d],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ay=`#ifdef USE_ALPHAHASH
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
#endif`,cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fy=`#ifdef USE_AOMAP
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
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,py=`#ifdef USE_BATCHING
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
#endif`,my=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_y=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cy=`#define PI 3.141592653589793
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
} // validated`,Iy=`vec3 transformedNormal = objectNormal;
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
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fy=`#ifdef USE_ENVMAP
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
#endif`,By=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ky=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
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
}`,Yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ky=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jy=`#ifdef USE_ANISOTROPY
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
#endif`,$y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,s_=`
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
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
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,b_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,eM=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oM=`uniform sampler2D t2D;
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`uniform float backgroundBlurriness;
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`#include <common>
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
}`,fM=`#if DEPTH_PACKING == 3200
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
}`,dM=`#define DISTANCE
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
}`,pM=`#define DISTANCE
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`uniform float scale;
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
}`,yM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,MM=`uniform vec3 diffuse;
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
}`,vM=`#define LAMBERT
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
}`,bM=`#define LAMBERT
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
}`,SM=`#define MATCAP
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
}`,wM=`#define MATCAP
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
}`,TM=`#define NORMAL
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
}`,AM=`#define NORMAL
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
}`,EM=`#define PHONG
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
}`,RM=`#define PHONG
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
}`,CM=`#define STANDARD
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
}`,IM=`#define STANDARD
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
}`,PM=`#define TOON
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
}`,LM=`#define TOON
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
}`,NM=`uniform float size;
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
}`,DM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,OM=`uniform vec3 color;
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
}`,FM=`uniform float rotation;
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
}`,BM=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:oy,alphahash_pars_fragment:ay,alphamap_fragment:cy,alphamap_pars_fragment:ly,alphatest_fragment:hy,alphatest_pars_fragment:uy,aomap_fragment:fy,aomap_pars_fragment:dy,batching_pars_vertex:py,batching_vertex:my,begin_vertex:gy,beginnormal_vertex:xy,bsdfs:yy,iridescence_fragment:_y,bumpmap_pars_fragment:My,clipping_planes_fragment:vy,clipping_planes_pars_fragment:by,clipping_planes_pars_vertex:Sy,clipping_planes_vertex:wy,color_fragment:Ty,color_pars_fragment:Ay,color_pars_vertex:Ey,color_vertex:Ry,common:Cy,defaultnormal_vertex:Iy,displacementmap_pars_vertex:Py,displacementmap_vertex:Ly,emissivemap_fragment:Ny,emissivemap_pars_fragment:Dy,colorspace_fragment:Uy,colorspace_pars_fragment:Oy,envmap_fragment:Fy,envmap_common_pars_fragment:By,envmap_pars_fragment:ky,envmap_pars_vertex:zy,envmap_physical_pars_fragment:Jy,envmap_vertex:Hy,fog_vertex:Vy,fog_pars_vertex:Gy,fog_fragment:Wy,fog_pars_fragment:Xy,gradientmap_pars_fragment:qy,lightmap_pars_fragment:Yy,lights_lambert_fragment:jy,lights_lambert_pars_fragment:Zy,lights_pars_begin:Ky,lights_toon_fragment:$y,lights_toon_pars_fragment:Qy,lights_phong_fragment:e_,lights_phong_pars_fragment:t_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,lightprobes_pars_fragment:a_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:f_,map_pars_fragment:d_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:y_,morphcolor_vertex:__,morphnormal_vertex:M_,morphtarget_pars_vertex:v_,morphtarget_vertex:b_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:E_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:N_,packing:D_,premultiplied_alpha_fragment:U_,project_vertex:O_,dithering_fragment:F_,dithering_pars_fragment:B_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:V_,shadowmap_vertex:G_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:j_,specularmap_fragment:Z_,specularmap_pars_fragment:K_,tonemapping_fragment:J_,tonemapping_pars_fragment:$_,transmission_fragment:Q_,transmission_pars_fragment:eM,uv_pars_fragment:tM,uv_pars_vertex:nM,uv_vertex:iM,worldpos_vertex:sM,background_vert:rM,background_frag:oM,backgroundCube_vert:aM,backgroundCube_frag:cM,cube_vert:lM,cube_frag:hM,depth_vert:uM,depth_frag:fM,distance_vert:dM,distance_frag:pM,equirect_vert:mM,equirect_frag:gM,linedashed_vert:xM,linedashed_frag:yM,meshbasic_vert:_M,meshbasic_frag:MM,meshlambert_vert:vM,meshlambert_frag:bM,meshmatcap_vert:SM,meshmatcap_frag:wM,meshnormal_vert:TM,meshnormal_frag:AM,meshphong_vert:EM,meshphong_frag:RM,meshphysical_vert:CM,meshphysical_frag:IM,meshtoon_vert:PM,meshtoon_frag:LM,points_vert:NM,points_frag:DM,shadow_vert:UM,shadow_frag:OM,sprite_vert:FM,sprite_frag:BM},Ko=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Is});r.uniforms.tEquirect.value=t;let o=new cn(s,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=It),new Lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ll=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new cn(new Cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hl(i,e,t){return new Ko(i,{minFilter:kn,generateMipmaps:e,type:$n,colorSpace:on,depthBuffer:t})}function Hr(i,e,t){return new ci({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:un,blending:Is,depthTest:!1,depthWrite:!1})}function xm(i){return Hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(i){return Hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kM=256,_m=256,zM=512,Au=class{constructor(e){this._cubeMapGenerator=new ll(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Yo(6/r),16),kM),a=Math.min(2*o,_m),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hl(o,!1,!1),n.texture.minFilter=It);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=HM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fi||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),_m),zM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function HM(){return Hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},yi={basic:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:en([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:en([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:en([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ae(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:en([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:en([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:en([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:en([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:en([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:en([Se.common,Se.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:en([Se.lights,Se.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};yi.physical={uniforms:en([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var al={r:0,b:0,g:0},VM=new Pe,km=new We;km.set(-1,0,0,0,1,0,0,0,1);function GM(i,e,t,n,s,r){let o=new Ae(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function y(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Fi||x===ss||x===Bo||x===ko)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=e.get(S)}return S}function m(b){let S=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Au(i)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(b){let S=!1,x=y(b);x===null?v(o,a):x&&x.isColor&&(v(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let x=y(S);x&&x.isCubeTexture?(l===void 0&&(l=new cn(new Cr(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ds(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(VM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(km),l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ft,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new cn(new To(2,2),new ci({name:"BackgroundMaterial",uniforms:Ds(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function v(b,S){b.getRGB(al,Mu(i)),t.buffers.color.setClear(al.r,al.g,al.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,v(o,a)},render:g,addToRenderList:_,dispose:M}}function WM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,P,C,N,L){let O=!1,U=u(I,N,C,P);r!==U&&(r=U,l(r.object)),O=d(I,N,C,L),O&&p(I,N,C,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(I,P,C,N),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,P,C,N){let L=N.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let U=I.isInstancedMesh===!0?I.id:0,X=O[U];X===void 0&&(X={},O[U]=X);let B=X[C.id];B===void 0&&(B={},X[C.id]=B);let V=B[L];return V===void 0&&(V=f(c()),B[L]=V),V}function f(I){let P=[],C=[],N=[];for(let L=0;L<t;L++)P[L]=0,C[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,P,C,N){let L=r.attributes,O=P.attributes,U=0,X=C.getAttributes();for(let B in X)if(X[B].location>=0){let F=L[B],z=O[B];if(z===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),F===void 0||F.attribute!==z||z&&F.data!==z.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function p(I,P,C,N){let L={},O=P.attributes,U=0,X=C.getAttributes();for(let B in X)if(X[B].location>=0){let F=O[B];F===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(F=I.instanceColor));let z={};z.attribute=F,F&&F.data&&(z.data=F.data),L[B]=z,U++}r.attributes=L,r.attributesNum=U,r.index=N}function y(){let I=r.newAttributes;for(let P=0,C=I.length;P<C;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){let C=r.newAttributes,N=r.enabledAttributes,L=r.attributeDivisors;C[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),L[I]!==P&&(i.vertexAttribDivisor(I,P),L[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let C=0,N=P.length;C<N;C++)P[C]!==I[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function v(I,P,C,N,L,O,U){U===!0?i.vertexAttribIPointer(I,P,C,L,O):i.vertexAttribPointer(I,P,C,N,L,O)}function M(I,P,C,N){y();let L=N.attributes,O=C.getAttributes(),U=P.defaultAttributeValues;for(let X in O){let B=O[X];if(B.location>=0){let V=L[X];if(V===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let F=V.normalized,z=V.itemSize,q=e.get(V);if(q===void 0)continue;let G=q.buffer,$=q.type,K=q.bytesPerElement,ie=$===i.INT||$===i.UNSIGNED_INT||V.gpuType===vc;if(V.isInterleavedBufferAttribute){let oe=V.data,we=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Be=V.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let se=0;se<B.locationSize;se++)g(B.location+se,oe.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let se=0;se<B.locationSize;se++)m(B.location+se);i.bindBuffer(i.ARRAY_BUFFER,G);for(let se=0;se<B.locationSize;se++)v(B.location+se,z/B.locationSize,$,F,we*K,(Be+z/B.locationSize*se)*K,ie)}else{if(V.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)g(B.location+oe,V.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let oe=0;oe<B.locationSize;oe++)m(B.location+oe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let oe=0;oe<B.locationSize;oe++)v(B.location+oe,z/B.locationSize,$,F,z*K,z/B.locationSize*oe*K,ie)}}else if(U!==void 0){let F=U[X];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(B.location,F);break;case 3:i.vertexAttrib3fv(B.location,F);break;case 4:i.vertexAttrib4fv(B.location,F);break;default:i.vertexAttrib1fv(B.location,F)}}}}_()}function b(){A();for(let I in n){let P=n[I];for(let C in P){let N=P[C];for(let L in N){let O=N[L];for(let U in O)h(O[U].object),delete O[U];delete N[L]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let C in P){let N=P[C];for(let L in N){let O=N[L];for(let U in O)h(O[U].object),delete O[U];delete N[L]}}delete n[I.id]}function x(I){for(let P in n){let C=n[P];for(let N in C){let L=C[N];if(L[I.id]===void 0)continue;let O=L[I.id];for(let U in O)h(O[U].object),delete O[U];delete L[I.id]}}}function w(I){for(let P in n){let C=n[P],N=I.isInstancedMesh===!0?I.id:0,L=C[N];if(L!==void 0){for(let O in L){let U=L[O];for(let X in U)h(U[X].object),delete U[X];delete L[O]}delete C[N],Object.keys(C).length===0&&delete n[P]}}}function A(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function XM(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Mn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_n&&x!==fn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ue("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:S}}function YM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new En,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,v=_*4,M=g.clippingState||null;c.value=M,M=h(p,f,v,d);for(let b=0;b!==v;++b)M[b]=t[b];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==y;++v,M+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Mm=256,jM=3,ZM=20,zm=256,Hm=16,KM=3,JM=new k,$M=new Ae,ul=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ll(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=JM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor($M));let m=new Lr(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mm,Yo(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===ss?this._setSize(e.image.length===0?Mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hl(e,!1,!1),n=Math.log2(e)-jM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=QM(),this._integrationMaterial=ev());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-KM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(zm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function QM(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zm}u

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
	`)}function ev(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function tv(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ZM}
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
	`)}function nv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Bo||d===ko)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Ko(p.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Bo||d===ko,y=d===Fi||d===ss;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ul(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new ul(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Bo?f.mapping=Fi:d===ko&&(f.mapping=ss),f}function c(f){let d=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,v=m.count>=65535?br:Qi,M=new v(Math.ceil(_/3)*6,1),b=M.array;if(y!==null){let x=y.array;g=y.version;for(let w=0,A=0;w<_;w+=3){let T=x[w+0],I=x[w+1],P=x[w+2];b[A++]=T,b[A++]=I,b[A++]=I,b[A++]=P,b[A++]=P,b[A++]=T}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let A=x+0,T=x+1,I=x+2;b[w++]=A,b[w++]=T,b[w++]=T,b[w++]=I,b[w++]=I,b[w++]=A}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function f(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function rv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let m=0;m<d;m++)y+=f[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ov(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function av(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),y===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*b*4*u),x=new mo(S,M,b,u);x.type=fn,x.needsUpdate=!0;let w=v*4;for(let T=0;T<u;T++){let I=m[T],P=g[T],C=_[T],N=M*b*4*T;for(let L=0;L<I.count;L++){let O=L*w;d===!0&&(s.fromBufferAttribute(I,L),S[N+O+0]=s.x,S[N+O+1]=s.y,S[N+O+2]=s.z,S[N+O+3]=0),p===!0&&(s.fromBufferAttribute(P,L),S[N+O+4]=s.x,S[N+O+5]=s.y,S[N+O+6]=s.z,S[N+O+7]=0),y===!0&&(s.fromBufferAttribute(C,L),S[N+O+8]=s.x,S[N+O+9]=s.y,S[N+O+10]=s.z,S[N+O+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Fe(M,b)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cv(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var lv={[Jh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function hv(i,e,t,n,s,r){let o=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new yt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let u=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cn(h,u),d=new Rs(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,v=[],M=!1,b=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),c!==null&&c.setSize(S,x);for(let w=0;w<v.length;w++){let A=v[w];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let x=o.width,w=o.height;v.length>0&&a===null&&(a=new Rn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(x,w,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&v.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&l===null&&(l=new Li(x,w),r===!0&&(l.format=mi,l.type=Ns)),o.dispose(),o.depthTexture=A?l:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<v.length;T++){let I=v[T];I.setSize&&I.setSize(x,w),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===pi&&v.length===0)return!1;if(_=x,x!==null){let w=x.width,A=x.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let A=o,T=a;for(let I=0;I<v.length;I++){let P=v[I];P.enabled!==!1&&(P.render(S,T,A,w),P.needsSwap!==!1&&(A=T,T=T===a?c:a))}if(p!==S.outputColorSpace||y!==S.toneMapping){p=S.outputColorSpace,y=S.toneMapping,u.defines={},Qe.getTransfer(p)===ft&&(u.defines.SRGB_TRANSFER="");let I=lv[y];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vm=new Dt,Gm=new Li(1,1),Wm=new So(1),Xm=new mo,qm=new rc,Ym=new bo,vm=[],bm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=bm[e];t===void 0&&(t=new Int32Array(e),bm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Tm.set(n),i.uniformMatrix2fv(this.addr,!1,Tm),Ht(t,n)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;wm.set(n),i.uniformMatrix3fv(this.addr,!1,wm),Ht(t,n)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),Ht(t,n)}}function yv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function dl(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function Av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(Gm):r=Vm,t.setTexture2D(e||r,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qm,s)}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(Wm):r=Ym,t.setTextureCube(e||r,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xm,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return _v;case 35668:case 35672:return Mv;case 35669:case 35673:return vv;case 5125:return bv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Nv(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dv(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ov(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function kv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function Hv(i,e){i.uniform4iv(this.addr,e)}function Vv(i,e){i.uniform1uiv(this.addr,e)}function Gv(i,e){i.uniform2uiv(this.addr,e)}function Wv(i,e){i.uniform3uiv(this.addr,e)}function Xv(i,e){i.uniform4uiv(this.addr,e)}function qv(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dl(Gm):o=Vm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yv(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qm,r[o])}function jv(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dl(Wm):o=Ym;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Zv(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xm,r[o])}function Kv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Nv;case 35666:return Dv;case 35674:return Uv;case 35675:return Ov;case 35676:return Fv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Gv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function Am(i,e){i.seq.push(e),i.map[e.id]=e}function Jv(i,e,t){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Am(t,l===void 0?new Eu(a,i,e):new Ru(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cu(a),Am(t,u)),t=u}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Jv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Em(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,Qv=0;function eb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rm=new We;function tb(i){Qe._getMatrix(Rm,Qe.workingColorSpace,i);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case fo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eb(i.getShaderSource(e),a)}else return r}function nb(i,e){let t=tb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ib={[Jh]:"Linear",[$h]:"Reinhard",[Qh]:"Cineon",[eu]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[tu]:"Custom"};function sb(i,e){let t=ib[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new k;function rb(){Qe.getLuminanceCoefficients(cl);let i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ob(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function ab(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zo(i){return i!==""}function Im(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(lb,hb)}function hb(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Iu(t)}var ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(i){return i.replace(ub,fb)}function fb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var db={[Fo]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function pb(i){return db[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mb={[ss]:"ENVMAP_MODE_REFRACTION"};function gb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xb={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function yb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xb[i.combine]||"ENVMAP_BLENDING_NONE"}function _b(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=pb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gb(t),u=yb(t),f=ob(t),d=ab(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Zo).join(`
`),m.length>0&&(m+=`
`)):(y=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),m=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==pi?sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,nb("linearToOutputTexel",t.outputColorSpace),rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Iu(o),o=Im(o,t),o=Pm(o,t),a=Iu(a),a=Im(a,t),a=Pm(a,t),o=Lm(o),a=Lm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,v=g+m+a,M=Em(s,s.VERTEX_SHADER,_),b=Em(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(b)||"",N=I.trim(),L=P.trim(),O=C.trim(),U=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let B=Cm(s,M,"vertex"),V=Cm(s,b,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+B+`
`+V)}else N!==""?Ue("WebGLProgram: Program Info Log:",N):(L===""||O==="")&&(X=!1);X&&(T.diagnostics={runnable:U,programLog:N,vertexShader:{log:L,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new kr(s,p),w=cb(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,$v)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}var Mb=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Mb++,this.code=e,this.usedTimes=0}};function vb(i){return i===os||i===Wo||i===Xo}function bb(i,e,t,n,s,r){let o=new go,a=new Pu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,A,T,I,P){let C=T.fog,N=I.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||L,O),X=f[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,F=V!==void 0?V.length:0,z=0;N.morphAttributes.position!==void 0&&(z=1),N.morphAttributes.normal!==void 0&&(z=2),N.morphAttributes.color!==void 0&&(z=3);let q,G,$,K;if(X){let be=yi[X];q=be.vertexShader,G=be.fragmentShader}else{q=x.vertexShader,G=x.fragmentShader;let be=a.getVertexShaderStage(x),Ke=a.getFragmentShaderStage(x);a.update(x,be,Ke),$=be.id,K=Ke.id}let ie=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),we=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,se=!!x.map,Me=!!x.matcap,De=!!U,Re=De&&U.isPMREMTexture===!0,Ye=!!x.aoMap,Xe=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,qt=!!x.displacementMap,St=!!x.emissiveMap,Ot=!!x.metalnessMap,vt=!!x.roughnessMap,Ft=x.anisotropy>0,Y=x.clearcoat>0,Bt=x.diffuseRoughness>0,mt=x.dispersion>0,gt=x.retroreflectivity>0,de=x.iridescence>0,Et=x.sheen>0,ze=x.transmission>0,qe=Ft&&!!x.anisotropyMap,D=Y&&!!x.clearcoatMap,E=Y&&!!x.clearcoatNormalMap,j=Y&&!!x.clearcoatRoughnessMap,ce=Bt&&!!x.diffuseRoughnessMap,re=de&&!!x.iridescenceMap,pe=de&&!!x.iridescenceThicknessMap,ge=Et&&!!x.sheenColorMap,te=Et&&!!x.sheenRoughnessMap,ne=!!x.specularMap,me=!!x.specularColorMap,Ee=!!x.specularIntensityMap,H=ze&&!!x.transmissionMap,ee=ze&&!!x.thicknessMap,le=!!x.gradientMap,ue=!!x.alphaMap,_e=x.alphaTest>0,ve=!!x.alphaHash,He=!!x.extensions,he=pi;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ze=Re?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ne={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:G,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:we,instancingColor:we&&I.instanceColor!==null,instancingMorph:we&&I.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:Me,envMap:De,envMapMode:De&&U.mapping,envMapPMREM:Re,envMapMaxLod:Re?Ze.length-1:null,envMapSize:Re?Ze[0].width:null,aoMap:Ye,lightMap:Xe,bumpMap:dt,normalMap:lt,displacementMap:qt,emissiveMap:St,normalMapObjectSpace:lt&&x.normalMapType===tm,normalMapTangentSpace:lt&&x.normalMapType===rl,packedNormalMap:lt&&x.normalMapType===rl&&vb(x.normalMap.format),metalnessMap:Ot,roughnessMap:vt,anisotropy:Ft,anisotropyMap:qe,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:Bt,diffuseRoughnessMap:ce,dispersion:mt,retroreflection:gt,iridescence:de,iridescenceMap:re,iridescenceThicknessMap:pe,sheen:Et,sheenColorMap:ge,sheenRoughnessMap:te,specularMap:ne,specularColorMap:me,specularIntensityMap:Ee,transmission:ze,transmissionMap:H,thicknessMap:ee,gradientMap:le,opaque:x.transparent===!1&&x.blending===Ur&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:_e,alphaHash:ve,combine:x.combine,mapUv:se&&d(x.map.channel),aoMapUv:Ye&&d(x.aoMap.channel),lightMapUv:Xe&&d(x.lightMap.channel),bumpMapUv:dt&&d(x.bumpMap.channel),normalMapUv:lt&&d(x.normalMap.channel),displacementMapUv:qt&&d(x.displacementMap.channel),emissiveMapUv:St&&d(x.emissiveMap.channel),metalnessMapUv:Ot&&d(x.metalnessMap.channel),roughnessMapUv:vt&&d(x.roughnessMap.channel),anisotropyMapUv:qe&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&d(x.sheenRoughnessMap.channel),specularMapUv:ne&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:Ee&&d(x.specularIntensityMap.channel),transmissionMapUv:H&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:ue&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||Ft),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(se||ue),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)w.push(A),w.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],A;if(w){let T=yi[w];A=dm.clone(T.uniforms)}else A=x.uniforms;return A}function v(x,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new _b(i,w,x,s),l.push(A),h.set(w,A)),A}function M(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:S}}function Sb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Um(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,y,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function c(f,d,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let v=a(f,d,p,y,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function l(f,d,p,y,m,g){let _=a(f,d,p,y,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||wb),n.length>1&&n.sort(d||Dm),s.length>1&&s.sort(d||Dm)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Tb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Um,i.set(n,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ab(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ae};break;case"SpotLight":t={position:new k,direction:new k,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Eb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rb=0;function Cb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ib(i){let e=new Ab,t=Eb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Pe,o=new Pe;function a(l){let h=0,u=0,f=0,d=0,p=0,y=0,m=0,g=0,_=0,v=0,M=0,b=0,S=0,x=0,w=0,A=0;l.sort(Cb);for(let I=0,P=l.length;I<P;I++){let C=l[I],N=C.color,L=C.intensity,O=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===os?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*L,u+=N.g*L,f+=N.b*L;else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=U;let F=B.getViewportCount();for(let z=0;z<F;z++)n.sunShadowMatrix[y+z]=B.getMatrix(z),n.sunShadowCascade[y+z]=B._cascadeData[z];y+=F,p++}n.sun[d]=X,d++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=C.shadow.matrix,b++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(L),X.distance=O,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;let B=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,B.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=B.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=U,x++}_++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(N).multiplyScalar(L),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=X,v++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(L),X.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[M]=X,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=w,n.version=Rb++)}function c(l,h){let u=0,f=0,d=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let M=l[_];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Om(i){let e=new Ib(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Pb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Om(i),e.set(s,[a])):r>=o.length?(a=new Om(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`,Db=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ub=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Fm=new Pe,jo=new k,Tu=new k;function Ob(i,e,t){let n=new es,s=new Fe,r=new Fe,o=new ct,a=new hc,c=new uc,l={},h=t.maxTextureSize,u={[di]:un,[un]:di,[_t]:_t},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Lb,fragmentShader:Nb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new cn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Rp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fo);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Is),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=g!==this.type;C&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(L=>L.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,L=S.length;N<L;N++){let O=S[N],U=O.shadow;if(U===void 0){Ue("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Dr){if(O.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Rn(s.x,s.y,{format:os,type:$n,minFilter:It,magFilter:It,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new Li(s.x,s.y,fn),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=ai,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pt,U.map.depthTexture.magFilter=pt}else O.isPointLight?(U.map=new Ko(s.x),U.map.depthTexture=new So(s.x,Jn)):(U.map=new Rn(s.x,s.y),U.map.depthTexture=new Li(s.x,s.y,Jn)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=ai,this.type===Fo?(U.map.depthTexture.compareFunction=B?du:fu,U.map.depthTexture.minFilter=It,U.map.depthTexture.magFilter=It):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pt,U.map.depthTexture.magFilter=pt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,w);let F=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let z=0;z<V;z++){let q=U.getCamera(z);if(O.isPointLight){let G=U.camera,$=U.matrix,K=O.distance||G.far;K!==G.far&&(G.far=K,G.updateProjectionMatrix()),jo.setFromMatrixPosition(O.matrixWorld),G.position.copy(jo),Tu.copy(G.position),Tu.add(Db[z]),G.up.copy(Ub[z]),G.lookAt(Tu),G.updateMatrixWorld(),$.makeTranslation(-jo.x,-jo.y,-jo.z),Fm.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fm,G.coordinateSystem,G.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,z),i.clear();else{z===0&&(i.setRenderTarget(U.map),i.clear());let G=U.getViewport(z);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),P.viewport(o)}n=U.getFrustum(z),M(x,w,q,O,F,this.type)}U.isPointLightShadow!==!0&&this.type===Dr&&_(U,w),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,T,I)};function _(S,x){let w=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(s.x,s.y,{format:os,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,d,y,null)}function v(S,x,w,A){let T=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=T.uuid,C=x.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let L=N[C];L===void 0&&(L=T.clone(),N[C]=L,x.addEventListener("dispose",b)),T=L}if(T.visible=x.visible,T.wireframe=x.wireframe,A===Dr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=w}return T}function M(S,x,w,A,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let N=e.update(S),L=S.material;if(Array.isArray(L)){let O=N.groups;for(let U=0,X=O.length;U<X;U++){let B=O[U],V=L[B.materialIndex];if(V&&V.visible){let F=v(S,V,A,I);S.onBeforeShadow(i,S,x,w,N,F,B),i.renderBufferDirect(w,null,N,F,S,B),S.onAfterShadow(i,S,x,w,N,F,B)}}}else if(L.visible){let O=v(S,L,A,I);S.onBeforeShadow(i,S,x,w,N,O,null),i.renderBufferDirect(w,null,N,O,S,null),S.onAfterShadow(i,S,x,w,N,O,null)}}let C=S.children;for(let N=0,L=C.length;N<L;N++)M(C[N],x,w,A,T,I)}function b(S){S.target.removeEventListener("dispose",b);for(let w in l){let A=l[w],T=S.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Fb(i,e){function t(){let H=!1,ee=new ct,le=null,ue=new ct(0,0,0,0);return{setMask:function(_e){le!==_e&&!H&&(i.colorMask(_e,_e,_e,_e),le=_e)},setLocked:function(_e){H=_e},setClear:function(_e,ve,He,he,Ze){Ze===!0&&(_e*=he,ve*=he,He*=he),ee.set(_e,ve,He,he),ue.equals(ee)===!1&&(i.clearColor(_e,ve,He,he),ue.copy(ee))},reset:function(){H=!1,le=null,ue.set(-1,0,0,0)}}}function n(){let H=!1,ee=!1,le=null,ue=null,_e=null;return{setReversed:function(ve){if(ee!==ve){let He=e.get("EXT_clip_control");ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;let he=_e;_e=null,this.setClear(he)}},getReversed:function(){return ee},setTest:function(ve){ve?oe(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ve){le!==ve&&!H&&(i.depthMask(ve),le=ve)},setFunc:function(ve){if(ee&&(ve=um[ve]),ue!==ve){switch(ve){case Ja:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ve}},setLocked:function(ve){H=ve},setClear:function(ve){_e!==ve&&(_e=ve,ee&&(ve=1-ve),i.clearDepth(ve))},reset:function(){H=!1,le=null,ue=null,_e=null,ee=!1}}}function s(){let H=!1,ee=null,le=null,ue=null,_e=null,ve=null,He=null,he=null,Ze=null;return{setTest:function(Ne){H||(Ne?oe(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ne){ee!==Ne&&!H&&(i.stencilMask(Ne),ee=Ne)},setFunc:function(Ne,be,Ke){(le!==Ne||ue!==be||_e!==Ke)&&(i.stencilFunc(Ne,be,Ke),le=Ne,ue=be,_e=Ke)},setOp:function(Ne,be,Ke){(ve!==Ne||He!==be||he!==Ke)&&(i.stencilOp(Ne,be,Ke),ve=Ne,He=be,he=Ke)},setLocked:function(Ne){H=Ne},setClear:function(Ne){Ze!==Ne&&(i.clearStencil(Ne),Ze=Ne)},reset:function(){H=!1,ee=null,le=null,ue=null,_e=null,ve=null,He=null,he=null,Ze=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,v=null,M=null,b=null,S=null,x=null,w=new Ae(0,0,0),A=0,T=!1,I=null,P=null,C=null,N=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=X>=2);let V=null,F={},z=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),G=new ct().fromArray(z),$=new ct().fromArray(q);function K(H,ee,le,ue){let _e=new Uint8Array(4),ve=i.createTexture();i.bindTexture(H,ve),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<le;He++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ee+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ve}let ie={};ie[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(gr),lt(!1),qt(Wh),oe(i.CULL_FACE),Xe(Is);function oe(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function we(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Be(H,ee){return H===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ee&&f[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),f[i.DRAW_FRAMEBUFFER]=ee,f[i.READ_FRAMEBUFFER]=ee,!0):f[H]===ee?!1:(i.bindFramebuffer(H,ee),f[H]=ee,!0)}function se(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),f[H]||null}function Me(H,ee){let le=p,ue=!1;if(H){le=d.get(ee),le===void 0&&(le=[],d.set(ee,le));let _e=H.textures;if(le.length!==_e.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,He=_e.length;ve<He;ve++)le[ve]=i.COLOR_ATTACHMENT0+ve;le.length=_e.length,ue=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ue=!0);ue&&i.drawBuffers(le)}function De(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let Re={[Ps]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};Re[Lp]=i.MIN,Re[Np]=i.MAX;let Ye={[Dp]:i.ZERO,[Up]:i.ONE,[Op]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(H,ee,le,ue,_e,ve,He,he,Ze,Ne){if(H===Is){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),H!==Cp){if(H!==g||Ne!==T){if((_!==Ps||b!==Ps)&&(i.blendEquation(i.FUNC_ADD),_=Ps,b=Ps),Ne)switch(H){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xh:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",H);break}else switch(H){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",H);break}v=null,M=null,S=null,x=null,w.set(0,0,0),A=0,g=H,T=Ne}return}_e=_e||ee,ve=ve||le,He=He||ue,(ee!==_||_e!==b)&&(i.blendEquationSeparate(Re[ee],Re[_e]),_=ee,b=_e),(le!==v||ue!==M||ve!==S||He!==x)&&(i.blendFuncSeparate(Ye[le],Ye[ue],Ye[ve],Ye[He]),v=le,M=ue,S=ve,x=He),(he.equals(w)===!1||Ze!==A)&&(i.blendColor(he.r,he.g,he.b,Ze),w.copy(he),A=Ze),g=H,T=!1}function dt(H,ee){H.side===_t?we(i.CULL_FACE):oe(i.CULL_FACE);let le=H.side===un;ee&&(le=!le),lt(le),H.blending===Ur&&H.transparent===!1?Xe(Is):Xe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ue=H.stencilWrite;a.setTest(ue),ue&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function qt(H){H!==Ap?(oe(i.CULL_FACE),H!==P&&(H===Wh?i.cullFace(i.BACK):H===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),P=H}function St(H){H!==C&&(U&&i.lineWidth(H),C=H)}function Ot(H,ee,le){H?(oe(i.POLYGON_OFFSET_FILL),(N!==ee||L!==le)&&(N=ee,L=le,o.getReversed()&&(ee=-ee,le=-le),i.polygonOffset(ee,le))):we(i.POLYGON_OFFSET_FILL)}function vt(H){H?oe(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ft(H){H===void 0&&(H=i.TEXTURE0+O-1),V!==H&&(i.activeTexture(H),V=H)}function Y(H,ee,le){le===void 0&&(V===null?le=i.TEXTURE0+O-1:le=V);let ue=F[le];ue===void 0&&(ue={type:void 0,texture:void 0},F[le]=ue),(ue.type!==H||ue.texture!==ee)&&(V!==le&&(i.activeTexture(le),V=le),i.bindTexture(H,ee||ie[H]),ue.type=H,ue.texture=ee)}function Bt(){let H=F[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function de(){try{i.texSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function Et(){try{i.texSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function D(){try{i.texStorage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function E(){try{i.texStorage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function j(){try{i.texImage2D(...arguments)}catch(H){Ve("WebGLState:",H)}}function ce(){try{i.texImage3D(...arguments)}catch(H){Ve("WebGLState:",H)}}function re(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function pe(H,ee){u[H]!==ee&&(i.pixelStorei(H,ee),u[H]=ee)}function ge(H){G.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),G.copy(H))}function te(H){$.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),$.copy(H))}function ne(H,ee){let le=l.get(ee);le===void 0&&(le=new WeakMap,l.set(ee,le));let ue=le.get(H);ue===void 0&&(ue=i.getUniformBlockIndex(ee,H.name),i.uniformBlockBinding(ee,ue,ue),le.set(H,ue))}function me(H,ee,le){let _e=l.get(ee).get(H);c[_e]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,le),c[_e]=le)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,F={},f={},c={},d=new WeakMap,p=[],y=null,m=!1,g=null,_=null,v=null,M=null,b=null,S=null,x=null,w=new Ae(0,0,0),A=0,T=!1,I=null,P=null,C=null,N=null,L=null,G.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:we,bindFramebuffer:Be,getBoundFramebuffer:se,drawBuffers:Me,useProgram:De,setBlending:Xe,setMaterial:dt,setFlipSided:lt,setCullFace:qt,setLineWidth:St,setPolygonOffset:Ot,setScissorTest:vt,activeTexture:Ft,bindTexture:Y,unbindTexture:Bt,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:j,texImage3D:ce,pixelStorei:pe,getParameter:re,updateUBOMapping:ne,uniformBlockBinding:me,texStorage2D:D,texStorage3D:E,texSubImage2D:de,texSubImage3D:Et,compressedTexSubImage2D:ze,compressedTexSubImage3D:qe,scissor:ge,viewport:te,reset:Ee}}function Bb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,y=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):yr("canvas")}function _(D,E,j){let ce=1,re=qe(D);if((re.width>j||re.height>j)&&(ce=j/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pe=Math.floor(ce*re.width),ge=Math.floor(ce*re.height);f===void 0&&(f=g(pe,ge));let te=E?g(pe,ge):f;return te.width=pe,te.height=ge,te.getContext("2d").drawImage(D,0,0,pe,ge),Ue("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+pe+"x"+ge+")."),te}else return"data"in D&&Ue("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function v(D){return D.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,E,j,ce,re,pe=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge;ce&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===i.RED&&(j===i.FLOAT&&(te=i.R32F),j===i.HALF_FLOAT&&(te=i.R16F),j===i.UNSIGNED_BYTE&&(te=i.R8),j===i.UNSIGNED_SHORT&&ge&&(te=ge.R16_EXT),j===i.SHORT&&ge&&(te=ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(te=i.R8UI),j===i.UNSIGNED_SHORT&&(te=i.R16UI),j===i.UNSIGNED_INT&&(te=i.R32UI),j===i.BYTE&&(te=i.R8I),j===i.SHORT&&(te=i.R16I),j===i.INT&&(te=i.R32I)),E===i.RG&&(j===i.FLOAT&&(te=i.RG32F),j===i.HALF_FLOAT&&(te=i.RG16F),j===i.UNSIGNED_BYTE&&(te=i.RG8),j===i.UNSIGNED_SHORT&&ge&&(te=ge.RG16_EXT),j===i.SHORT&&ge&&(te=ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(te=i.RG8UI),j===i.UNSIGNED_SHORT&&(te=i.RG16UI),j===i.UNSIGNED_INT&&(te=i.RG32UI),j===i.BYTE&&(te=i.RG8I),j===i.SHORT&&(te=i.RG16I),j===i.INT&&(te=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(te=i.RGB8UI),j===i.UNSIGNED_SHORT&&(te=i.RGB16UI),j===i.UNSIGNED_INT&&(te=i.RGB32UI),j===i.BYTE&&(te=i.RGB8I),j===i.SHORT&&(te=i.RGB16I),j===i.INT&&(te=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),j===i.UNSIGNED_INT&&(te=i.RGBA32UI),j===i.BYTE&&(te=i.RGBA8I),j===i.SHORT&&(te=i.RGBA16I),j===i.INT&&(te=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_SHORT&&ge&&(te=ge.RGB16_EXT),j===i.SHORT&&ge&&(te=ge.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),E===i.RGBA){let ne=pe?fo:Qe.getTransfer(re);j===i.FLOAT&&(te=i.RGBA32F),j===i.HALF_FLOAT&&(te=i.RGBA16F),j===i.UNSIGNED_BYTE&&(te=ne===ft?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&ge&&(te=ge.RGBA16_EXT),j===i.SHORT&&ge&&(te=ge.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(D,E){let j;return D?E===null||E===Jn||E===Ns?j=i.DEPTH24_STENCIL8:E===fn?j=i.DEPTH32F_STENCIL8:E===Fr&&(j=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jn||E===Ns?j=i.DEPTH_COMPONENT24:E===fn?j=i.DEPTH_COMPONENT32F:E===Fr&&(j=i.DEPTH_COMPONENT16),j}function w(D,E){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==pt&&D.minFilter!==It?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),y.register(D,E,E)}function T(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function I(D){C(D.target)}function P(D){N(D.target)}function C(D){D.removeEventListener("dispose",I),T(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",P),T(D),X(D)}function L(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):C(E))}p.clear(),u.clear()}function O(D){let E=n.get(D);if(E.__webglInit===void 0)return;let j=D.source,ce=d.get(j);if(ce){let re=ce[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(D),Object.keys(ce).length===0&&d.delete(j)}n.remove(D)}function U(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let j=D.source,ce=d.get(j);delete ce[E.__cacheKey],o.memory.textures--}function X(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&C(j),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let pe=0;pe<E.__webglFramebuffer[re].length;pe++)i.deleteFramebuffer(E.__webglFramebuffer[re][pe]);else i.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)i.deleteFramebuffer(E.__webglFramebuffer[re]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=D.textures;for(let re=0,pe=ce.length;re<pe;re++){let ge=n.get(ce[re]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(ce[re])}n.remove(D)}let B=0;function V(){B=0}function F(){return B}function z(D){B=D}function q(){let D=B;return D>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,D}function G(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function $(D,E){let j=n.get(D);if(D.isVideoTexture&&Et(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let ce=D.image;if(ce===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(j,D,E);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function K(D,E){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){Xe(j,D,E);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function ie(D,E){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){Xe(j,D,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function oe(D,E){let j=n.get(D);if(D.version>0&&j.__version!==D.version){dt(j,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let we={[oi]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[Ji]:i.MIRRORED_REPEAT},Be={[pt]:i.NEAREST,[rs]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},se={[im]:i.NEVER,[pu]:i.ALWAYS,[sm]:i.LESS,[fu]:i.LEQUAL,[rm]:i.EQUAL,[du]:i.GEQUAL,[om]:i.GREATER,[am]:i.NOTEQUAL};function Me(D,E){let j=E.magFilter,ce=E.minFilter;if(E.type===fn&&E.format!==ai&&E.format!==mi&&e.has("OES_texture_float_linear")===!1&&((j!==pt||ce!==pt&&ce!==rs)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=pt,ce=ce!==pt&&ce!==It&&E.mipmaps.length>0?rs:pt),i.texParameteri(D,i.TEXTURE_WRAP_S,we[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,we[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,we[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Be[j]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Be[ce]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pt||E.minFilter!==Ls&&E.minFilter!==kn||E.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function De(D,E){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I),A(E));let ce=E.source,re=d.get(ce);re===void 0&&(re={},d.set(ce,re));let pe=G(E);if(pe!==D.__cacheKey){re[pe]===void 0&&(re[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),re[pe].usedTimes++;let ge=re[D.__cacheKey];ge!==void 0&&(re[D.__cacheKey].usedTimes--,ge.usedTimes===0&&U(E)),D.__cacheKey=pe,D.__webglTexture=re[pe].texture}return j}function Re(D,E,j){return Math.floor(Math.floor(D/j)/E)}function Ye(D,E,j,ce){let pe=D.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,ce,E.data);else{pe.sort((Ee,H)=>Ee.start-H.start);let ge=0;for(let Ee=1;Ee<pe.length;Ee++){let H=pe[ge],ee=pe[Ee],le=H.start+H.count,ue=Re(ee.start,E.width,4),_e=Re(H.start,E.width,4);ee.start<=le+1&&ue===_e&&Re(ee.start+ee.count-1,E.width,4)===ue?H.count=Math.max(H.count,ee.start+ee.count-H.start):(++ge,pe[ge]=ee)}pe.length=ge+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ee=0,H=pe.length;Ee<H;Ee++){let ee=pe[Ee],le=Math.floor(ee.start/4),ue=Math.ceil(ee.count/4),_e=le%E.width,ve=Math.floor(le/E.width),He=ue,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,_e,ve,He,he,j,ce,E.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Xe(D,E,j){let ce=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=i.TEXTURE_3D);let re=De(D,E),pe=E.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+j);let ge=n.get(pe);if(pe.version!==ge.__version||re===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=Qe.getPrimaries(Qe.workingColorSpace),Ze=E.colorSpace===Qn?null:Qe.getPrimaries(E.colorSpace),Ne=E.colorSpace===Qn||he===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=_(E.image,!1,s.maxTextureSize);ne=ze(E,ne);let me=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),H=S(E.internalFormat,me,Ee,E.normalized,E.colorSpace,E.isVideoTexture);Me(ce,E);let ee,le=E.mipmaps,ue=E.isVideoTexture!==!0,_e=ge.__version===void 0||re===!0,ve=pe.dataReady,He=w(E,ne);if(E.isDepthTexture)H=x(E.format===mi,E.type),_e&&(ue?t.texStorage2D(i.TEXTURE_2D,1,H,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,H,ne.width,ne.height,0,me,Ee,null));else if(E.isDataTexture)if(le.length>0){ue&&_e&&t.texStorage2D(i.TEXTURE_2D,He,H,le[0].width,le[0].height);for(let he=0,Ze=le.length;he<Ze;he++)ee=le[he],ue?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,me,Ee,ee.data):t.texImage2D(i.TEXTURE_2D,he,H,ee.width,ee.height,0,me,Ee,ee.data);E.generateMipmaps=!1}else ue?(_e&&t.texStorage2D(i.TEXTURE_2D,He,H,ne.width,ne.height),ve&&Ye(E,ne,me,Ee)):t.texImage2D(i.TEXTURE_2D,0,H,ne.width,ne.height,0,me,Ee,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,H,le[0].width,le[0].height,ne.depth);for(let he=0,Ze=le.length;he<Ze;he++)if(ee=le[he],E.format!==Mn)if(me!==null)if(ue){if(ve)if(E.layerUpdates.size>0){let Ne=Su(ee.width,ee.height,E.format,E.type);for(let be of E.layerUpdates){let Ke=ee.data.subarray(be*Ne/ee.data.BYTES_PER_ELEMENT,(be+1)*Ne/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,be,ee.width,ee.height,1,me,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ne.depth,me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,H,ee.width,ee.height,ne.depth,0,ee.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ne.depth,me,Ee,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,H,ee.width,ee.height,ne.depth,0,me,Ee,ee.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ue&&_e&&t.texStorage2D(i.TEXTURE_2D,He,H,le[0].width,le[0].height);for(let he=0,Ze=le.length;he<Ze;he++)ee=le[he],E.format!==Mn?me!==null?ue?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,H,ee.width,ee.height,0,ee.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,me,Ee,ee.data):t.texImage2D(i.TEXTURE_2D,he,H,ee.width,ee.height,0,me,Ee,ee.data)}else if(E.isDataArrayTexture)if(ue){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,H,ne.width,ne.height,ne.depth),ve)if(E.layerUpdates.size>0){let he=Su(ne.width,ne.height,E.format,E.type);for(let Ze of E.layerUpdates){let Ne=ne.data.subarray(Ze*he/ne.data.BYTES_PER_ELEMENT,(Ze+1)*he/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ne.width,ne.height,1,me,Ee,Ne)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ee,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,ne.width,ne.height,ne.depth,0,me,Ee,ne.data);else if(E.isData3DTexture)ue?(_e&&t.texStorage3D(i.TEXTURE_3D,He,H,ne.width,ne.height,ne.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ee,ne.data)):t.texImage3D(i.TEXTURE_3D,0,H,ne.width,ne.height,ne.depth,0,me,Ee,ne.data);else if(E.isFramebufferTexture){if(_e)if(ue)t.texStorage2D(i.TEXTURE_2D,He,H,ne.width,ne.height);else{let he=ne.width,Ze=ne.height;for(let Ne=0;Ne<He;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,H,he,Ze,0,me,Ee,null),he>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==he){he.appendChild(ne),u.add(E),he.onpaint=Ke=>{let Pt=Ke.changedElements;for(let Gn of u)Pt.includes(Gn.image)&&(Gn.needsUpdate=!0)},he.requestPaint();return}let Ze;try{Ze=he.getElementImageDefaultSize(ne)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;he.requestPaint();return}let Ne=Math.ceil(Ze.width),be=Math.ceil(Ze.height);if(Ne===0||be===0)return;(_e||D.__width!==Ne||D.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,be,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ne,D.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:Ne,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ue&&_e){let he=qe(le[0]);t.texStorage2D(i.TEXTURE_2D,He,H,he.width,he.height)}for(let he=0,Ze=le.length;he<Ze;he++)ee=le[he],ue?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,me,Ee,ee):t.texImage2D(i.TEXTURE_2D,he,H,me,Ee,ee);E.generateMipmaps=!1}else if(ue){if(_e){let he=qe(ne);t.texStorage2D(i.TEXTURE_2D,He,H,he.width,he.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ee,ne)}else t.texImage2D(i.TEXTURE_2D,0,H,me,Ee,ne);v(E)&&E.mipmapsAutoUpdate===!0&&M(ce),ge.__version=pe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function dt(D,E,j){if(E.image.length!==6)return;let ce=De(D,E),re=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let pe=n.get(re);if(re.version!==pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+j);let ge=Qe.getPrimaries(Qe.workingColorSpace),te=E.colorSpace===Qn?null:Qe.getPrimaries(E.colorSpace),ne=E.colorSpace===Qn||ge===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,H=[];for(let be=0;be<6;be++)!me&&!Ee?H[be]=_(E.image[be],!0,s.maxCubemapSize):H[be]=Ee?E.image[be].image:E.image[be],H[be]=ze(E,H[be]);let ee=H[0],le=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),_e=S(E.internalFormat,le,ue,E.normalized,E.colorSpace),ve=E.isVideoTexture!==!0,He=pe.__version===void 0||ce===!0,he=re.dataReady,Ze=w(E,ee);Me(i.TEXTURE_CUBE_MAP,E);let Ne;if(E.isDepthTexture){if(_e=x(E.format===mi,E.type),He)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ee.width,ee.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,ee.width,ee.height,0,le,ue,null)}else if(me){ve&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,_e,ee.width,ee.height);for(let be=0;be<6;be++){Ne=H[be].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){let Pt=Ne[Ke];E.format!==Mn?le!==null?ve?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,0,0,Pt.width,Pt.height,le,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,_e,Pt.width,Pt.height,0,Pt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,0,0,Pt.width,Pt.height,le,ue,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke,_e,Pt.width,Pt.height,0,le,ue,Pt.data)}}}else{if(Ne=E.mipmaps,ve&&He){Ne.length>0&&Ze++;let be=qe(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,_e,be.width,be.height)}for(let be=0;be<6;be++)if(Ee){ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,H[be].width,H[be].height,le,ue,H[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,H[be].width,H[be].height,0,le,ue,H[be].data);for(let Ke=0;Ke<Ne.length;Ke++){let Gn=Ne[Ke].image[be].image;ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,0,0,Gn.width,Gn.height,le,ue,Gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,_e,Gn.width,Gn.height,0,le,ue,Gn.data)}}else{ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le,ue,H[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,_e,le,ue,H[be]);for(let Ke=0;Ke<Ne.length;Ke++){let Pt=Ne[Ke];ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,0,0,le,ue,Pt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ke+1,_e,le,ue,Pt.image[be])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=re.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function lt(D,E,j,ce,re,pe){let ge=r.convert(j.format,j.colorSpace),te=r.convert(j.type),ne=S(j.internalFormat,ge,te,j.normalized,j.colorSpace),me=n.get(E),Ee=n.get(j);if(Ee.__renderTarget=E,!me.__hasExternalTextures){let H=Math.max(1,E.width>>pe),ee=Math.max(1,E.height>>pe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,pe,ne,H,ee,E.depth,0,ge,te,null):t.texImage2D(re,pe,ne,H,ee,0,ge,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,Ee.__webglTexture,0,gt(E)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,Ee.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(D,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ce=E.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,pe=x(E.stencilBuffer,re),ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(E),pe,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(E),pe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,D)}else{let ce=E.textures;for(let re=0;re<ce.length;re++){let pe=ce[re],ge=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),ne=S(pe.internalFormat,ge,te,pe.normalized,pe.colorSpace);de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(E),ne,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(E),ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(D,E,j){let ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(E.depthTexture);re.__renderTarget=E;let pe=ce?E.depthTexture.image[0]:E.depthTexture.image;(!re.__webglTexture||pe.width!==E.width||pe.height!==E.height)&&(pe.width=E.width,pe.height=E.height,E.depthTexture.needsUpdate=!0),ce?oe(E.depthTexture,0):$(E.depthTexture,0);let ge=re.__webglTexture,te=gt(E),ne=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,me=E.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ai)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,ge,0);else if(E.depthTexture.format===mi)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ne,ge,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,me,ne,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(D){let E=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ce=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=ce}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let ce=0;ce<6;ce++)St(E.__webglFramebuffer[ce],D,ce);else D.texture.mipmaps.length>0?St(E.__webglFramebuffer[0],D,0):St(E.__webglFramebuffer,D,0);else if(j){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=i.createRenderbuffer(),qt(E.__webglDepthbuffer[ce],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),qt(E.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(D,E,j){let ce=n.get(D);E!==void 0&&lt(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ot(D)}function Ft(D){let E=D.texture,j=n.get(D),ce=n.get(E);D.addEventListener("dispose",P),A(D);let re=D.textures,pe=D.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=E.version,o.memory.textures++),pe){j.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){j.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)j.__webglFramebuffer[te][ne]=i.createFramebuffer()}else j.__webglFramebuffer[te]=i.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)j.__webglFramebuffer[te]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ge)for(let te=0,ne=re.length;te<ne;te++){let me=n.get(re[te]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&de(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let te=0;te<re.length;te++){let ne=re[te];j.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[te]);let me=r.convert(ne.format,ne.colorSpace),Ee=r.convert(ne.type),H=S(ne.internalFormat,me,Ee,ne.normalized,ne.colorSpace,D.isXRRenderTarget===!0),ee=gt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,H,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,j.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(j.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Me(i.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)lt(j.__webglFramebuffer[te][ne],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else lt(j.__webglFramebuffer[te],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);v(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let te=0,ne=re.length;te<ne;te++){let me=re[te],Ee=n.get(me),H=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Ee.__webglTexture),Me(H,me),lt(j.__webglFramebuffer,D,me,i.COLOR_ATTACHMENT0+te,H,0),v(me)&&M(H)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),Me(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)lt(j.__webglFramebuffer[ne],D,E,i.COLOR_ATTACHMENT0,te,ne);else lt(j.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,te,0);v(E)?M(te):E.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ot(D)}function Y(D){let E=D.textures;for(let j=0,ce=E.length;j<ce;j++){let re=E[j];if(v(re)&&re.mipmapsAutoUpdate===!0){let pe=b(D),ge=n.get(re).__webglTexture;t.bindTexture(pe,ge),M(pe),t.unbindTexture()}}}let Bt=[];function mt(D){if(D.samples>0){if(de(D)===!1){let E=D.textures,j=D.width,ce=D.height,re=i.COLOR_BUFFER_BIT,pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(D),te=E.length>1;if(te)for(let me=0;me<E.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<E.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ee=n.get(E[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,j,ce,0,0,j,ce,re,i.NEAREST),c===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Bt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let me=0;me<E.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Ee=n.get(E[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function gt(D){return Math.min(s.maxSamples,D.samples)}function de(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ze(D,E){let j=D.colorSpace,ce=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==on&&j!==Qn&&(Qe.getTransfer(j)===ft?(ce!==Mn||re!==_n)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",j)),E}function qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=V,this.getTextureUnits=F,this.setTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=oe,this.rebindTextures=vt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=de,this.dispose=L}function kb(i,e){function t(n,s=Qn){let r,o=Qe.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===ou)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Mn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===os)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===zo||n===Ho||n===Vo||n===Go)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Wo||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Nc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Zc||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Qc||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Xo||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:zb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,y=typeof XRWebGLBinding<"u",m=new Nu,g={},_=t.getContextAttributes(),v=null,M=null,b=[],S=[],x=new Fe,w=null,A=null,T=new Ct;T.viewport=new ct;let I=new Ct;I.viewport=new ct;let P=[T,I],C=new yc,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=b[G];return $===void 0&&($=new vr,b[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=b[G];return $===void 0&&($=new vr,b[G]=$),$.getGripSpace()},this.getHand=function(G){let $=b[G];return $===void 0&&($=new vr,b[G]=$),$.getHandSpace()};function O(G){let $=S.indexOf(G.inputSource);if($===-1)return;let K=b[$];K!==void 0&&(K.update(G.inputSource,G.frame,l||o),K.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let G=0;G<b.length;G++){let $=S[G];$!==null&&(S[G]=null,b[G].disconnect($))}N=null,L=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(v),d=null,f=null,u=null,s=null,M=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ie=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?mi:ai,ie=_.stencil?Ns:Jn);let we={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Rn(f.textureWidth,f.textureHeight,{format:Mn,type:_n,depthTexture:new Li(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(G){for(let $=0;$<G.removed.length;$++){let K=G.removed[$],ie=S.indexOf(K);ie>=0&&(S[ie]=null,b[ie].disconnect(K))}for(let $=0;$<G.added.length;$++){let K=G.added[$],ie=S.indexOf(K);if(ie===-1){for(let we=0;we<b.length;we++)if(we>=S.length){S.push(K),ie=we;break}else if(S[we]===null){S[we]=K,ie=we;break}if(ie===-1)break}let oe=b[ie];oe&&oe.connect(K)}}function B(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let $=G.near,K=G.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(K=m.depthFar)),C.near=I.near=T.near=$,C.far=I.far=T.far=K,(N!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,L=C.far),C.layers.mask=G.layers.mask|6,T.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;let ie=G.parent,oe=C.cameras;B(C,ie);for(let we=0;we<oe.length;we++)B(oe[we],ie);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),V(G,C,ie)};function V(G,$,K){K===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(K.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(G){return g[G]};let F=null;function z(G,$){if(h=$.getViewerPose(l||o),p=$,h!==null){let K=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ie=!1;K.length!==C.cameras.length&&(C.cameras.length=0,ie=!0);for(let se=0;se<K.length;se++){let Me=K[se],De=null;if(d!==null)De=d.getViewport(Me);else{let Ye=u.getViewSubImage(f,Me);De=Ye.viewport,se===0&&(e.setRenderTargetTextures(M,Ye.colorTexture,Ye.depthStencilTexture),e.setRenderTarget(M))}let Re=P[se];Re===void 0&&(Re=new Ct,Re.layers.enable(se),Re.viewport=new ct,P[se]=Re),Re.matrix.fromArray(Me.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Me.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(De.x,De.y,De.width,De.height),se===0&&(C.matrix.copy(Re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ie===!0&&C.cameras.push(Re)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let se=u.getDepthInformation(K[0]);se&&se.isValid&&se.texture&&m.init(se,s.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let se=0;se<K.length;se++){let Me=K[se].camera;if(Me){let De=g[Me];De||(De=new wo,g[Me]=De);let Re=u.getCameraImage(Me);De.sourceTexture=Re}}}}for(let K=0;K<b.length;K++){let ie=S[K],oe=b[K];ie!==null&&oe!==void 0&&oe.update(ie,$,l||o)}F&&F(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let q=new Bm;q.setAnimationLoop(z),this.setAnimationLoop=function(G){F=G},this.dispose=function(){}}},Vb=new Pe,jm=new We;jm.set(-1,0,0,0,1,0,0,0,1);function Gb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Vb.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wb(i,e,t,n){let s={},r={};function o(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,v){let M=s[_.id];M===void 0&&(p(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let v=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let A=0,T=w.length;A<T;A++)h(w[A],S,A,b);else h(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,M,b){if(f(_,v,M,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let A=0;A<x.length;A++){let T=x[A],I=y(T,!0);u(T,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function f(_,v,M,b){let S=_.value,x=v+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],A=!1;for(let T=0;T<S.length;T++)d(S[T],w,T)===!0&&(A=!0);return A}return d(S,b,x)}function d(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let b=v[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,b=16;for(let x=0,w=v.length;x<w;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let T=0,I=A.length;T<I;T++){let P=A[T],C=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(v[x])||Array.isArray(P.value),L=M;for(let U=0,X=C.length;U<X;U++){let B=C[U],V=y(B,N),F=M%b,z=F%V.boundary,q=F+z;M+=z,q!==0&&b-q<V.storage&&(M+=b-q),U===0&&(L=M),M+=V.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((M-L)/Float32Array.BYTES_PER_ELEMENT),P.__offset=L}}let S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function y(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let v=_.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function qb(){return xi===null&&(xi=new Ar(Xb,16,16,os,$n),xi.name="DFG_LUT",xi.minFilter=It,xi.magFilter=It,xi.wrapS=pn,xi.wrapT=pn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var zr=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=d,m=new Set([Ec,Ac,Tc]),g=new Set([_n,Jn,Fr,Ns,bc,Sc]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],w=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,P=null,C=null,N=null,L=null;this._outputColorSpace=Tt;let O=0,U=0,X=null,B=-1,V=null,F=new ct,z=new ct,q=null,G=new Ae(0),$=0,K=t.width,ie=t.height,oe=1,we=null,Be=null,se=new ct(0,0,K,ie),Me=new ct(0,0,K,ie),De=!1,Re=new es,Ye=new oc,Xe=!1,dt=!1,lt=new Pe,qt=new k,St=new ct,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Ft(){return X===null?oe:1}let Y=n;function Bt(R,W){return t.getContext(R,W)}let mt,gt,de,Et,ze,qe,D,E,j,ce,re,pe,ge,te,ne,me,Ee,H,ee,le,ue,_e,ve;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",be,!1),Y===null){let W="webgl2";if(Y=Bt(W,R),Y===null)throw Bt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(R){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ve("WebGLRenderer: "+R.message),R}function He(){mt=new iv(Y),mt.init(),ue=new kb(Y,mt),gt=new qM(Y,mt,e,ue),de=new Fb(Y,mt),gt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),C=Y.createFramebuffer(),N=Y.createFramebuffer(),L=Y.createFramebuffer(),Et=new ov(Y),ze=new Sb,qe=new Bb(Y,mt,de,ze,gt,ue,Et),D=new nv(T),E=new ry(Y),_e=new WM(Y,E),j=new sv(Y,E,Et,_e),ce=new cv(Y,j,E,_e,Et),H=new av(Y,gt,qe),ne=new YM(ze),re=new bb(T,D,mt,gt,_e,ne),pe=new Gb(T,ze),ge=new Tb,te=new Pb(mt),Ee=new GM(T,D,de,ce,p,c),me=new Ob(T,ce,gt),ve=new Wb(Y,Et,gt,de),ee=new XM(Y,mt,Et),le=new rv(Y,mt,Et),Et.programs=re.programs,T.capabilities=gt,T.extensions=mt,T.properties=ze,T.renderLists=ge,T.shadowMap=me,T.state=de,T.info=Et}y!==_n&&(A=new hv(y,t.width,t.height,a,s,r));let he=new Du(T,Y);this.xr=he,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R===void 0||R===oe||(oe=R,this.setSize(K,ie,!1))},this.getSize=function(R){return R.set(K,ie)},this.setSize=function(R,W,Q=!0){if(he.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,ie=W,t.width=Math.floor(R*oe),t.height=Math.floor(W*oe),Q===!0&&(t.style.width=R+"px",t.style.height=W+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(K*oe,ie*oe).floor()},this.setDrawingBufferSize=function(R,W,Q){K=R,ie=W,oe=Q,t.width=Math.floor(R*Q),t.height=Math.floor(W*Q),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(y===_n){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,W,Q,Z){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,W,Q,Z),de.viewport(F.copy(se).multiplyScalar(Ft()).round())},this.getScissor=function(R){return R.copy(Me)},this.setScissor=function(R,W,Q,Z){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,W,Q,Z),de.scissor(z.copy(Me).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){de.setScissorTest(De=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){Be=R},this.getClearColor=function(R){return R.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Q=!0){let Z=0;if(R){let J=!1;if(X!==null){let xe=X.texture.format;J=m.has(xe)}if(J){let xe=X.texture.type,Ce=g.has(xe),ye=Ee.getClearColor(),Te=Ee.getClearAlpha(),Oe=ye.r,Ge=ye.g,st=ye.b;Ce?(_[0]=Oe,_[1]=Ge,_[2]=st,_[3]=Te,Y.clearBufferuiv(Y.COLOR,0,_)):(v[0]=Oe,v[1]=Ge,v[2]=st,v[3]=Te,Y.clearBufferiv(Y.COLOR,0,v))}else Z|=Y.COLOR_BUFFER_BIT}W&&(Z|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&Y.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),A!==null&&A.dispose(),Ee.dispose(),ge.dispose(),te.dispose(),qe.dispose(),ze.dispose(),D.dispose(),ce.dispose(),j.dispose(),_e.dispose(),ve.dispose(),re.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ed),he.removeEventListener("sessionend",Rd),ds.stop()};function Ze(R){R.preventDefault(),po("WebGLRenderer: Context Lost."),I=!0}function Ne(){po("WebGLRenderer: Context Restored."),I=!1;let R=Et.autoReset,W=me.enabled,Q=me.autoUpdate,Z=me.needsUpdate,J=me.type;He(),Et.autoReset=R,me.enabled=W,me.autoUpdate=Q,me.needsUpdate=Z,me.type=J}function be(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ke(R){let W=R.target;W.removeEventListener("dispose",Ke),Pt(W)}function Pt(R){Gn(R),ze.remove(R)}function Gn(R){let W=ze.get(R).programs;W!==void 0&&(W.forEach(function(Q){re.releaseProgram(Q)}),(R.isShaderMaterial||R.isNodeMaterial)&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Q,Z,J,xe){W===null&&(W=Ot);let Ce=J.isMesh&&J.matrixWorld.determinantAffine()<0,ye=$0(R,W,Q,Z,J);de.setMaterial(Z,Ce);let Te=Q.index,Oe=1;if(Z.wireframe===!0){if(Te=j.getWireframeAttribute(Q),Te===void 0)return;Oe=2}let Ge=Q.drawRange,st=Q.attributes.position,Le=Ge.start*Oe,tt=(Ge.start+Ge.count)*Oe;xe!==null&&(Le=Math.max(Le,xe.start*Oe),tt=Math.min(tt,(xe.start+xe.count)*Oe)),Te!==null?(Le=Math.max(Le,0),tt=Math.min(tt,Te.count)):st!=null&&(Le=Math.max(Le,0),tt=Math.min(tt,st.count));let Rt=tt-Le;if(Rt<0||Rt===1/0)return;_e.setup(J,Z,ye,Q,Te);let Mt,xt=ee;if(Te!==null&&(Mt=E.get(Te),xt=le,xt.setIndex(Mt)),J.isMesh)Z.wireframe===!0?(de.setLineWidth(Z.wireframeLinewidth*Ft()),xt.setMode(Y.LINES)):xt.setMode(Y.TRIANGLES);else if(J.isLine){let jt=Z.linewidth;jt===void 0&&(jt=1),de.setLineWidth(jt*Ft()),J.isLineSegments?xt.setMode(Y.LINES):J.isLineLoop?xt.setMode(Y.LINE_LOOP):xt.setMode(Y.LINE_STRIP)}else J.isPoints?xt.setMode(Y.POINTS):J.isSprite&&xt.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let jt=J._multiDrawStarts,Ie=J._multiDrawCounts,sn=J._multiDrawCount,ht=Te?E.get(Te).bytesPerElement:1,ps=ze.get(Z).currentProgram.getUniforms();for(let Zt=0;Zt<sn;Zt++)ps.setValue(Y,"_gl_DrawID",Zt),xt.render(jt[Zt]/ht,Ie[Zt])}else if(J.isInstancedMesh)xt.renderInstances(Le,Rt,J.count);else if(Q.isInstancedBufferGeometry){let jt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ie=Math.min(Q.instanceCount,jt);xt.renderInstances(Le,Rt,Ie)}else xt.render(Le,Rt)};function Ad(R,W,Q,Z){P!==null&&R.isNodeMaterial&&P.setObject(Z,R),Xe===!0&&ne.setState(R,Q,!1),R.transparent===!0&&R.side===_t&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,$r(R,W,Z),R.side=di,R.needsUpdate=!0,$r(R,W,Z),R.side=_t):$r(R,W,Z)}this.compile=function(R,W,Q=null){Q===null&&(Q=R),P!==null&&P.renderStart(R,W,Q),S=te.get(Q),S.init(W),w.push(S),Q.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),R!==Q&&R.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,Xe=ne.init(this.clippingPlanes,dt),Xe===!0&&ne.setGlobalState(this.clippingPlanes,W),P!==null&&me.render(S.state.shadowsArray,Q,W);let Z=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ye=xe[Ce];Ad(ye,Q,W,J),Z.add(ye)}else Ad(xe,Q,W,J),Z.add(xe)}),S=w.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(R,W,Q=null){let Z=this.compile(R,W,Q);return new Promise(J=>{function xe(){if(Z.forEach(function(Ce){let Te=ze.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&Z.delete(Ce)}),Z.size===0){J(R);return}setTimeout(xe,10)}mt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let oh=null;function K0(R){oh&&oh(R)}function Ed(){ds.stop()}function Rd(){ds.start()}let ds=new Bm;ds.setAnimationLoop(K0),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(R){oh=R,he.setAnimationLoop(R),R===null?ds.stop():ds.start()},he.addEventListener("sessionstart",Ed),he.addEventListener("sessionend",Rd),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,W);let Q=he.enabled===!0&&he.isPresenting===!0,Z=A!==null&&(X===null||Q)&&A.begin(T,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,W,X),S=te.get(R,w.length),S.init(W),S.state.textureUnits=qe.getTextureUnits(),w.push(S),lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ye.setFromArrayCamera(W):Re.setFromProjectionMatrix(lt,On,W.reversedDepth),dt=this.localClippingEnabled,Xe=ne.init(this.clippingPlanes,dt),b=ge.get(R,x.length),b.init(),x.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ce=T.xr.getDepthSensingMesh();Ce!==null&&ah(Ce,W,-1/0,T.sortObjects)}ah(R,W,0,T.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(we,Be),vt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,vt&&Ee.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ne.beginShadows();let J=S.state.shadowsArray;if(me.render(J,R,W),Xe===!0&&ne.endShadows(),(Z&&A.hasRenderPass())===!1){let Ce=b.opaque,ye=b.transmissive;if(S.setupLights(),W.isArrayCamera){let Te=W.cameras;if(ye.length>0)for(let Oe=0,Ge=Te.length;Oe<Ge;Oe++){let st=Te[Oe];Id(Ce,ye,R,st)}vt&&Ee.render(R);for(let Oe=0,Ge=Te.length;Oe<Ge;Oe++){let st=Te[Oe];Cd(b,R,st,st.viewport)}}else ye.length>0&&Id(Ce,ye,R,W),vt&&Ee.render(R),Cd(b,R,W)}X!==null&&U===0&&(qe.updateMultisampleRenderTarget(X),qe.updateRenderTargetMipmap(X)),Z&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,W),_e.resetDefaultState(),B=-1,V=null,w.pop(),w.length>0?(S=w[w.length-1],qe.setTextureUnits(S.state.textureUnits),Xe===!0&&ne.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,P!==null&&P.renderEnd()};function ah(R,W,Q,Z){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ce=W.isArrayCamera?Ye:Re;if(!R.frustumCulled||R.intersectsFrustum(Ce)){Z&&St.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);let ye=ce.update(R),Te=R.material;Te.visible&&b.push(R,ye,Te,Q,St.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ce=W.isArrayCamera?Ye:Re;if(!R.frustumCulled||R.intersectsFrustum(Ce)){let ye=ce.update(R),Te=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),St.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),St.copy(ye.boundingSphere.center)),St.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Te)){let Oe=ye.groups;for(let Ge=0,st=Oe.length;Ge<st;Ge++){let Le=Oe[Ge],tt=Te[Le.materialIndex];tt&&tt.visible&&b.push(R,ye,tt,Q,St.z,Le,W)}}else Te.visible&&b.push(R,ye,Te,Q,St.z,null,W)}}}let xe=R.children;for(let Ce=0,ye=xe.length;Ce<ye;Ce++)ah(xe[Ce],W,Q,Z)}function Cd(R,W,Q,Z){let{opaque:J,transmissive:xe,transparent:Ce}=R;S.setupLightsView(Q),Xe===!0&&ne.setGlobalState(T.clippingPlanes,Q),Z&&de.viewport(F.copy(Z)),J.length>0&&ga(J,W,Q),xe.length>0&&ga(xe,W,Q),Ce.length>0&&ga(Ce,W,Q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Id(R,W,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Le=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Rn(1,1,{generateMipmaps:!0,type:Le?$n:_n,minFilter:kn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let xe=S.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||F;xe.setSize(Ce.z*T.transmissionResolutionScale,Ce.w*T.transmissionResolutionScale);let ye=T.getRenderTarget(),Te=T.getActiveCubeFace(),Oe=T.getActiveMipmapLevel();T.setRenderTarget(xe),T.getClearColor(G),$=T.getClearAlpha(),$<1&&T.setClearColor(16777215,.5),T.clear(),vt&&Ee.render(Q);let Ge=T.toneMapping;T.toneMapping=pi;let st=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Xe===!0&&ne.setGlobalState(T.clippingPlanes,Z),ga(R,Q,Z),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let tt=0,Rt=W.length;tt<Rt;tt++){let Mt=W[tt],{object:xt,geometry:jt,material:Ie,group:sn}=Mt;if(Ie.side===_t&&xt.layers.test(Z.layers)){let ht=Ie.side;Ie.side=un,Ie.needsUpdate=!0,Pd(xt,Q,Z,jt,Ie,sn),Ie.side=ht,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}T.setRenderTarget(ye,Te,Oe),T.setClearColor(G,$),st!==void 0&&(Z.viewport=st),T.toneMapping=Ge}function ga(R,W,Q){let Z=W.isScene===!0?W.overrideMaterial:null;for(let J=0,xe=R.length;J<xe;J++){let Ce=R[J],{object:ye,geometry:Te,group:Oe}=Ce,Ge=Ce.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),ye.layers.test(Q.layers)&&Pd(ye,W,Q,Te,Ge,Oe)}}function Pd(R,W,Q,Z,J,xe){P!==null&&J.isNodeMaterial&&P.setObject(R,J),R.onBeforeRender(T,W,Q,Z,J,xe),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(T,W,Q,Z,R,xe),J.transparent===!0&&J.side===_t&&J.forceSinglePass===!1?(J.side=un,J.needsUpdate=!0,T.renderBufferDirect(Q,W,Z,J,R,xe),J.side=di,J.needsUpdate=!0,T.renderBufferDirect(Q,W,Z,J,R,xe),J.side=_t):T.renderBufferDirect(Q,W,Z,J,R,xe),R.onAfterRender(T,W,Q,Z,J,xe)}function Ld(R){let W=0;for(let Q of R)Q.texture!==null&&W++;return W}function $r(R,W,Q){W.isScene!==!0&&(W=Ot);let Z=ze.get(R),J=S.state.lights,xe=S.state.shadowsArray,Ce=J.state.version,ye=re.getParameters(R,J.state,xe,W,Q,S.state.lightProbeGridArray),Te=re.getProgramCacheKey(ye),Oe=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;let Ge=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=D.get(R.envMap||Z.environment,Ge),Z.envMapRotation=Z.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",Ke),Oe=new Map,Z.programs=Oe,Z.programVariants=new Map);let st=Oe.get(Te);if(st!==void 0){if(Z.currentProgram===st&&Z.lightsStateVersion===Ce)return Dd(R,ye),st}else ye.uniforms=re.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,Q,ye),R.onBeforeCompile(ye,T),st=re.acquireProgram(ye,Te),Oe.set(Te,st),Z.uniforms=ye.uniforms;let Le=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=ne.uniform),Dd(R,ye),Z.needsLights=ex(R),Z.lightsStateVersion=Ce,Z.needsLights&&(Le.ambientLightColor.value=J.state.ambient,Le.sunLights.value=J.state.sun,Le.sunLightShadows.value=J.state.sunShadow,Le.directionalLights.value=J.state.directional,Le.directionalLightShadows.value=J.state.directionalShadow,Le.spotLights.value=J.state.spot,Le.spotLightShadows.value=J.state.spotShadow,Le.rectAreaLights.value=J.state.rectArea,Le.ltc_1.value=J.state.rectAreaLTC1,Le.ltc_2.value=J.state.rectAreaLTC2,Le.pointLights.value=J.state.point,Le.pointLightShadows.value=J.state.pointShadow,Le.hemisphereLights.value=J.state.hemi,Le.sunShadowMatrix.value=J.state.sunShadowMatrix,Le.sunShadowCascade.value=J.state.sunShadowCascade,Le.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Le.spotLightMatrix.value=J.state.spotLightMatrix,Le.spotLightMap.value=J.state.spotLightMap,Le.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Ld(S.state.lightProbeGridArray),Z.currentProgram=st,Z.uniformsList=null,st}function J0(R,W,Q,Z,J){let xe=ze.get(R),Ce=xe.currentProgram.id+","+Z+","+J,ye=xe.programVariants.get(Ce);return ye===void 0?(ye=$r(R,W,Q),xe.programVariants.set(Ce,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=Z,xe.toneMapping=J),ye}function Nd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=kr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Dd(R,W){let Q=ze.get(R);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function $0(R,W,Q,Z,J){W.isScene!==!0&&(W=Ot),qe.resetTextureUnits();let xe=W.fog,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,ye=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Qe.workingColorSpace,Te=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Oe=D.get(Z.envMap||Ce,Te),Ge=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,st=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Le=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,Rt=!!Q.morphAttributes.color,Mt=pi;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Mt=T.toneMapping);let xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,jt=xt!==void 0?xt.length:0,Ie=ze.get(Z),sn=S.state.lights;if(Xe===!0&&(dt===!0||R!==V)){let bt=R===V&&Z.id===B;ne.setState(Z,R,bt)}let ht=!1,ps=!1;Z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==sn.state.version||J.isBatchedMesh&&Ie.batching===!1||!J.isBatchedMesh&&Ie.batching===!0||J.isBatchedMesh&&Ie.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ie.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ie.instancing===!1||!J.isInstancedMesh&&Ie.instancing===!0||J.isSkinnedMesh&&Ie.skinning===!1||!J.isSkinnedMesh&&Ie.skinning===!0||J.isInstancedMesh&&Ie.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ie.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ie.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ie.instancingMorph===!1&&J.morphTexture!==null||Ie.envMap!==Oe||Z.fog===!0&&Ie.fog!==xe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==Ge||Ie.vertexTangents!==st||Ie.morphTargets!==Le||Ie.morphNormals!==tt||Ie.morphColors!==Rt||Ie.morphTargetsCount!==jt||Ie.numLightProbeGrids!==Ld(S.state.lightProbeGridArray)?ht=!0:(Ie.outputColorSpace!==ye||Ie.toneMapping!==Mt)&&(ps=!0):(ht=!0,Ie.__version=Z.version);let Zt=Ie.currentProgram;(ht===!0||ps===!0)&&(Zt=ps===!0?J0(Z,W,J,ye,Mt):$r(Z,W,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,Zt,Ie));let xa=!1,Wi=!1,ms=!1,ot=Zt.getUniforms(),Gt=Ie.uniforms;if(de.useProgram(Zt.program)&&(xa=!0,Wi=!0,ms=!0),Z.id!==B&&(B=Z.id,Wi=!0),xa||V!==R){de.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ot.setValue(Y,"projectionMatrix",R.projectionMatrix),ot.setValue(Y,"viewMatrix",R.matrixWorldInverse);let kt=ot.map.cameraPosition;kt!==void 0&&kt.setValue(Y,qt.setFromMatrixPosition(R.matrixWorld)),gt.logarithmicDepthBuffer&&ot.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ot.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,Wi=!0,ms=!0)}if(Ie.needsLights&&(sn.state.sunShadowMap.length>0&&ot.setValue(Y,"sunShadowMap",sn.state.sunShadowMap,qe),sn.state.directionalShadowMap.length>0&&ot.setValue(Y,"directionalShadowMap",sn.state.directionalShadowMap,qe),sn.state.spotShadowMap.length>0&&ot.setValue(Y,"spotShadowMap",sn.state.spotShadowMap,qe),sn.state.pointShadowMap.length>0&&ot.setValue(Y,"pointShadowMap",sn.state.pointShadowMap,qe)),J.isSkinnedMesh){ot.setOptional(Y,J,"bindMatrix"),ot.setOptional(Y,J,"bindMatrixInverse");let bt=J.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ot.setValue(Y,"boneTexture",bt.boneTexture,qe))}J.isBatchedMesh&&(ot.setOptional(Y,J,"batchingTexture"),ot.setValue(Y,"batchingTexture",J._matricesTexture,qe),ot.setOptional(Y,J,"batchingIdTexture"),ot.setValue(Y,"batchingIdTexture",J._indirectTexture,qe),ot.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&ot.setValue(Y,"batchingColorTexture",J._colorsTexture,qe));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&H.update(J,Q,Zt),(Wi||Ie.receiveShadow!==J.receiveShadow)&&(Ie.receiveShadow=J.receiveShadow,ot.setValue(Y,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(Gt.envMapIntensity.value=W.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=qb()),Wi){if(ot.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ie.needsLights&&Q0(Gt,ms),xe&&Z.fog===!0&&pe.refreshFogUniforms(Gt,xe),pe.refreshMaterialUniforms(Gt,Z,oe,ie,S.state.transmissionRenderTarget[R.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let bt=M,kt=0;for(let ni of S.state.lightProbeGridArray)ni.texture!==null&&(bt.textures[kt]=ni.texture,bt.min[kt]=ni.boundingBox.min,bt.max[kt]=ni.boundingBox.max,bt.resolution[kt]=ni.resolution,bt.intensity[kt]=ni.intensity,kt++);for(let ni in bt)bt[ni].length=kt;Gt.probesSH.value=bt.textures,Gt.probesMin.value=bt.min,Gt.probesMax.value=bt.max,Gt.probesResolution.value=bt.resolution,Gt.probesIntensity.value=bt.intensity}kr.upload(Y,Nd(Ie),Gt,qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(kr.upload(Y,Nd(Ie),Gt,qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ot.setValue(Y,"center",J.center),ot.setValue(Y,"modelViewMatrix",J.modelViewMatrix),ot.setValue(Y,"normalMatrix",J.normalMatrix),ot.setValue(Y,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let bt=Z.uniformsGroups;for(let kt=0,ni=bt.length;kt<ni;kt++){let Od=bt[kt];ve.update(Od,Zt),ve.bind(Od,Zt)}}return Zt}function Q0(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ex(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,W,Q){let Z=ze.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ze.get(R.texture).__webglTexture=W,ze.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let Q=ze.get(R);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,Q=0){X=R,O=W,U=Q;let Z=null,J=!1,xe=!1;if(R){let ye=ze.get(R);if(ye.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(Y.FRAMEBUFFER,ye.__webglFramebuffer),F.copy(R.viewport),z.copy(R.scissor),q=R.scissorTest,de.viewport(F),de.scissor(z),de.setScissorTest(q),B=-1;return}else if(ye.__webglFramebuffer===void 0)qe.setupRenderTarget(R);else if(ye.__hasExternalTextures)qe.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(ye.__boundDepthTexture!==Ge){if(Ge!==null&&ze.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Oe=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[W])?Z=Oe[W][Q]:Z=Oe[W],J=!0):R.samples>0&&qe.useMultisampledRTT(R)===!1?Z=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[Q]:Z=Oe,F.copy(R.viewport),z.copy(R.scissor),q=R.scissorTest}else F.copy(se).multiplyScalar(oe).round(),z.copy(Me).multiplyScalar(oe).round(),q=De;if(Q!==0&&(Z=C),de.bindFramebuffer(Y.FRAMEBUFFER,Z)&&de.drawBuffers(R,Z),de.viewport(F),de.scissor(z),de.setScissorTest(q),J){let ye=ze.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,ye.__webglTexture,Q)}else if(xe){let ye=W;for(let Te=0;Te<R.textures.length;Te++){let Oe=ze.get(R.textures[Te]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Te,Oe.__webglTexture,Q,ye)}}else if(R!==null&&Q!==0){let ye=ze.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ye.__webglTexture,Q)}B=-1};function Ud(R){let W=ze.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=gt.textureFormatReadable(R.format),W.__typeReadable=gt.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,Q,Z,J,xe,Ce,ye=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te){let Oe=de.getBoundFramebuffer(Y.READ_FRAMEBUFFER);de.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);try{let Ge=R.textures[ye],st=Ge.format,Le=Ge.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ye);let tt=Ud(Ge);if(tt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Z&&Q>=0&&Q<=R.height-J&&Y.readPixels(W,Q,Z,J,ue.convert(st),ue.convert(Le),xe)}finally{de.bindFramebuffer(Y.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,W,Q,Z,J,xe,Ce,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te)if(W>=0&&W<=R.width-Z&&Q>=0&&Q<=R.height-J){let Oe=de.getBoundFramebuffer(Y.READ_FRAMEBUFFER);de.bindFramebuffer(Y.READ_FRAMEBUFFER,Te);let Ge=R.textures[ye],st=Ge.format,Le=Ge.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ye);let tt=Ud(Ge);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Rt),Y.bufferData(Y.PIXEL_PACK_BUFFER,xe.byteLength,Y.STREAM_READ),Y.readPixels(W,Q,Z,J,ue.convert(st),ue.convert(Le),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(Y.READ_FRAMEBUFFER,Oe);let Mt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await hm(Y,Mt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Rt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,xe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Rt),Y.deleteSync(Mt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(R.image.width*Z),xe=Math.floor(R.image.height*Z),Ce=W!==null?W.x:0,ye=W!==null?W.y:0;qe.setTexture2D(R,0),de.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Q,0,0,Ce,ye,J,xe),de.unbindTexture()},this.copyTextureToTexture=function(R,W,Q=null,Z=null,J=0,xe=0){let Ce,ye,Te,Oe,Ge,st,Le,tt,Rt,Mt=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(Q!==null)Ce=Q.max.x-Q.min.x,ye=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,Ge=Q.min.y,st=Q.isBox3?Q.min.z:0;else{let ot=Math.pow(2,-J);Ce=Math.floor(R.width*ot),ye=Math.floor(R.height*ot),R.isDataArrayTexture?Te=Mt.depth:R.isData3DTexture?Te=Math.floor(Mt.depth*ot):Te=1,Oe=0,Ge=0,st=0}Z!==null?(Le=Z.x,tt=Z.y,Rt=Z.z):(Le=0,tt=0,Rt=0);let xt=ue.convert(W.format),jt=ue.convert(W.type),Ie;W.isData3DTexture?(qe.setTexture3D(W,0),Ie=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),Ie=Y.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),Ie=Y.TEXTURE_2D),de.activeTexture(Y.TEXTURE0),de.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),de.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),de.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);let sn=de.getParameter(Y.UNPACK_ROW_LENGTH),ht=de.getParameter(Y.UNPACK_IMAGE_HEIGHT),ps=de.getParameter(Y.UNPACK_SKIP_PIXELS),Zt=de.getParameter(Y.UNPACK_SKIP_ROWS),xa=de.getParameter(Y.UNPACK_SKIP_IMAGES);de.pixelStorei(Y.UNPACK_ROW_LENGTH,Mt.width),de.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Mt.height),de.pixelStorei(Y.UNPACK_SKIP_PIXELS,Oe),de.pixelStorei(Y.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(Y.UNPACK_SKIP_IMAGES,st);let Wi=R.isDataArrayTexture||R.isData3DTexture,ms=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let ot=ze.get(R),Gt=ze.get(W),Wn=ze.get(ot.__renderTarget),bt=ze.get(Gt.__renderTarget);de.bindFramebuffer(Y.READ_FRAMEBUFFER,Wn.__webglFramebuffer),de.bindFramebuffer(Y.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let kt=0;kt<Te;kt++)Wi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ze.get(R).__webglTexture,J,st+kt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,xe,Rt+kt)),Y.blitFramebuffer(Oe,Ge,Oe+Ce,Ge+ye,Le,tt,Le+Ce,tt+ye,Y.DEPTH_BUFFER_BIT,Y.NEAREST);de.bindFramebuffer(Y.READ_FRAMEBUFFER,null),de.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||ze.has(R)){let ot=ze.get(R),Gt=ze.get(W);de.bindFramebuffer(Y.READ_FRAMEBUFFER,N),de.bindFramebuffer(Y.DRAW_FRAMEBUFFER,L);for(let Wn=0;Wn<Te;Wn++)Wi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ot.__webglTexture,J,st+Wn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ot.__webglTexture,J),ms?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Gt.__webglTexture,xe,Rt+Wn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Gt.__webglTexture,xe),J!==0?Y.blitFramebuffer(Oe,Ge,Oe+Ce,Ge+ye,Le,tt,Le+Ce,tt+ye,Y.COLOR_BUFFER_BIT,Y.NEAREST):ms?Y.copyTexSubImage3D(Ie,xe,Le,tt,Rt+Wn,Oe,Ge,Ce,ye):Y.copyTexSubImage2D(Ie,xe,Le,tt,Oe,Ge,Ce,ye);de.bindFramebuffer(Y.READ_FRAMEBUFFER,null),de.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ms?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Ie,xe,Le,tt,Rt,Ce,ye,Te,xt,jt,Mt.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ie,xe,Le,tt,Rt,Mt.width,Mt.height,Te,xt,Mt.data):Y.texSubImage3D(Ie,xe,Le,tt,Rt,Ce,ye,Te,xt,jt,Mt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,xe,Le,tt,Ce,ye,xt,jt,Mt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,xe,Le,tt,Mt.width,Mt.height,xt,Mt.data):Y.texSubImage2D(Y.TEXTURE_2D,xe,Le,tt,Ce,ye,xt,jt,Mt);de.pixelStorei(Y.UNPACK_ROW_LENGTH,sn),de.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ht),de.pixelStorei(Y.UNPACK_SKIP_PIXELS,ps),de.pixelStorei(Y.UNPACK_SKIP_ROWS,Zt),de.pixelStorei(Y.UNPACK_SKIP_IMAGES,xa),xe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ie),de.unbindTexture()},this.initRenderTarget=function(R){ze.get(R).__webglFramebuffer===void 0&&qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qe.setTextureCube(R,0):R.isData3DTexture?qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qe.setTexture2DArray(R,0):qe.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){O=0,U=0,X=null,de.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};function Yb(i=globalThis){return typeof i.WeakRef=="function"&&typeof i.FinalizationRegistry=="function"}function Zm(i){try{if(!Yb())throw Error("Missing weak-reference support");return new zr(i)}catch(e){throw location.replace("reel.html"),e}}var Km={type:"change"},Fu={type:"start"},$m={type:"end"},pl=new Cn,Jm=new En,jb=Math.cos(70*ae.DEG2RAD),Vt=new k,vn=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ou=1e-6,ml=class extends Oo{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new je,this._lastTargetPosition=new k,this._quat=new je().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new k,this._rotateStart=new Fe,this._rotateEnd=new Fe,this._rotateDelta=new Fe,this._panStart=new Fe,this._panEnd=new Fe,this._panDelta=new Fe,this._dollyStart=new Fe,this._dollyEnd=new Fe,this._dollyDelta=new Fe,this._dollyDirection=new k,this._mouse=new Fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kb.bind(this),this._onPointerDown=Zb.bind(this),this._onPointerUp=Jb.bind(this),this._onContextMenu=sS.bind(this),this._onMouseWheel=eS.bind(this),this._onKeyDown=tS.bind(this),this._onTouchStart=nS.bind(this),this._onTouchMove=iS.bind(this),this._onMouseDown=$b.bind(this),this._onMouseMove=Qb.bind(this),this._interceptControlDown=rS.bind(this),this._interceptControlUp=oS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Km),this.update(),this.state=ut.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pl.origin.copy(this.object.position),pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pl.direction))<jb?this.object.lookAt(this.target):(Jm.setFromNormalAndCoplanarPoint(this.object.up,this.target),pl.intersectPlane(Jm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ou||this._lastTargetPosition.distanceToSquared(this.target)>Ou?(this.dispatchEvent(Km),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Kb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Jb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($m),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $b(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ut.DOLLY;break;case ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}break;case ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Fu)}function Qb(i){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function eS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(i.preventDefault(),this.dispatchEvent(Fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($m))}function tS(i){this.enabled!==!1&&this._handleKeyDown(i)}function nS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(i),this.state=ut.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(i),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ut.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Fu)}function iS(i){switch(this._trackPointer(i),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ut.NONE}}function sS(i){this.enabled!==!1&&i.preventDefault()}function rS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aS([i,e,t,n,s]){let r=e.x-i.x,o=e.y-i.y,a=r*r+o*o,c=d=>((d.x-i.x)*r+(d.y-i.y)*o)/a,l=d=>((d.y-i.y)*r-(d.x-i.x)*o)/a,h=c(n)-c(t),u=l(s);if(!(r>10&&Math.abs(o)<r*.45&&h>1.6&&h<2.9&&u>1.15&&u<2.25&&c(t)<-.2&&c(n)>1.2&&Math.abs(c(s)-.5)<.32&&[t,n].every(d=>l(d)>-.15&&l(d)<.95)))return null;let f=d=>Math.min(.065,Math.max(-.065,d));return{width:f(.55*(h/2.16-1)),length:f(.5*(u/1.65-1))}}var Bu=["jaw","nose","mouth","eyes","brows","lips"],Jo=["skin","hair","brow","iris"],cS=(i,e)=>Math.max(-e,Math.min(e,i));function gl(i){if(![i?.width,i?.length].every(t=>Number.isFinite(t)&&Math.abs(t)<=.065))throw Error("Invalid portrait");let e={width:i.width,length:i.length};for(let t of Bu)if(Object.hasOwn(i,t)){if(!Number.isFinite(i[t])||Math.abs(i[t])>1)throw Error("Invalid face measurement");e[t]=i[t]}for(let t of Jo)if(Object.hasOwn(i,t)){if(typeof i[t]!="string"||!/^#[a-f0-9]{6}$/i.test(i[t]))throw Error("Invalid portrait color");e[t]=i[t]}return e}function Qm(i){if(i.length<478||i.some(p=>!Number.isFinite(p.x+p.y)))return null;let e=i[468],t=i[473],n=t.x-e.x,s=t.y-e.y,r=n*n+s*s;if(n<42||Math.abs(s)>.35*n)return null;let o=p=>((i[p].x-e.x)*n+(i[p].y-e.y)*s)/r,a=p=>((i[p].y-e.y)*n-(i[p].x-e.x)*s)/r,c=(p,y)=>o(y)-o(p),l=aS([e,t,i[234],i[454],i[152]]);if(!l||Math.abs(o(1)-.5)>.19||Math.abs(o(10)-.5)>.25||a(1)<.3||a(1)>.97)return null;let h=a(14)-a(13)>.07,u=(c(33,133)+c(362,263))/2;if(u<.26||u>.75||Math.min(a(145)-a(159),a(374)-a(386))<.055)return null;let f=(p,y,m)=>cS((p-y)/m,1),d={...l,jaw:f(c(172,397)/c(234,454),.81,.12),nose:f(c(98,327),.55,.14),eyes:f(u,.46,.11),brows:f(-(a(105)+a(334))/2,.31,.14)};return h?d.length=0:(d.mouth=f(c(61,291),.79,.2),d.lips=f(a(17)-a(0),.31,.14)),{fit:d,distance:Math.sqrt(r),mouthOpen:h}}function eg(i,e,t){let n=i.canvas.width,s=i.canvas.height;function r(y,m,g){let _=[];for(let M of y){let{x:b,y:S}=e[M],x=Math.max(1,Math.round(m*t));if(b<x||S<x||b+x>=n||S+x>=s)continue;let w=i.getImageData(Math.round(b)-x,Math.round(S)-x,2*x,2*x).data;for(let A=0;A<w.length;A+=4){let T=(w[A]+w[A+1]+w[A+2])/3;w[A+3]>245&&T>10&&T<246&&(g!=="iris"||T<165)&&_.push([w[A],w[A+1],w[A+2]])}}return _.length<3?void 0:(_.sort((M,b)=>M[1]-b[1]),"#"+_[Math.floor(_.length*(g==="brow"?.25:.5))].map(M=>M.toString(16).padStart(2,"0")).join(""))}let o=e[10],a=[.19,.32,.45].flatMap(y=>[-.45,0,.45].map(m=>({x:o.x+m*t,y:o.y-y*t}))),c={skin:r([50,280,101,330],.065,"skin"),brow:r([105,334,66,296],.04,"brow")},l=[468,473].flatMap(y=>[-1,1].map(m=>({x:e[y].x+m*.052*t,y:e[y].y})));e=e.concat(a,l);let h=e.length,u=y=>[1,3,5].map(m=>parseInt(y.slice(m,m+2),16)),f=(y,m)=>Math.hypot(...u(y).map((g,_)=>g-u(m)[_])),d=a.map((y,m)=>r([h-4-a.length+m],.05,"hair")).filter(y=>y&&c.skin&&f(y,c.skin)>68&&u(y)[1]<200),p=y=>d.filter(m=>f(y,m)<45).length;return d.sort((y,m)=>p(m)-p(y)),d.length&&p(d[0])>=3&&(c.hair=d[0]),c.iris=r([h-4,h-3,h-2,h-1],.014,"iris"),Object.fromEntries(Object.entries(c).filter(([,y])=>y))}var Gr,lS=0;async function Qo(i,e=!1){let t=await createImageBitmap(i),n=++lS;try{Gr??=new Worker("fit-worker.js?v=face6")}catch(r){throw t.close(),r}let s=Gr;return new Promise((r,o)=>{let a=()=>{clearTimeout(c),s.terminate(),Gr===s&&(Gr=null),o(Error("Detection failed or timed out. Check your connection and try again."))},c=setTimeout(a,45e3);s.onerror=s.onmessageerror=a,s.onmessage=({data:l})=>{if(l.job!==n)return;if(clearTimeout(c),l.error)return o(Object.assign(Error(l.error),{view:!!l.view}));let h=Qm(l.p);if(!h)return o(Object.assign(Error("Try a closer front view with eyes open and a relaxed mouth."),{view:!0}));let u=hS(l.p);r({...l,points:u,metrics:zu(u),fit:h.fit,open:h.mouthOpen})};try{s.postMessage({image:t,segment:e,job:n},[t])}catch{t.close(),a()}})}function ku(){Gr?.terminate(),Gr=null}async function yl(i){let e=i.getContext("2d",{willReadFrequently:!0}),t=await Qo(i,!0),n=eg(e,t.p,Wr(t.p).d);return{...t,colors:n,canvas:i}}function Wr(i){let e=i[468],t=i[473],n=t.x-e.x,s=t.y-e.y,r=Math.hypot(n,s);return{dx:n,dy:s,d:r,cx:(e.x+t.x)/2,cy:(e.y+t.y)/2}}function hS(i){let{cx:e,cy:t,dx:n,dy:s,d:r}=Wr(i);return i.map(({x:o,y:a})=>[((o-e)*n+(a-t)*s)/r**2,((a-t)*n-(o-e)*s)/r**2])}var as=i=>i.reduce((e,t)=>e+t,0)/i.length;function zu(i){let e=(n,s)=>i[s][0]-i[n][0],t=(n,s)=>i[s][1]-i[n][1];return[e(234,454),e(172,397),t(468,152),e(98,327),e(61,291),t(0,17),(e(33,133)+e(362,263))/2,(t(105,468)+t(334,473))/2]}var cs=(i,e)=>100*as(i.metrics.map((t,n)=>Math.abs(t-e.metrics[n]))),xl={left:[10,109,67,103,54,21,162,127,234,93,132,58,172,136,150,149,176,148,152],right:[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152],upperL:[33,246,161,160,159,158,157,173,133],lowerL:[33,7,163,144,145,153,154,155,133],upperR:[263,466,388,387,386,385,384,398,362],lowerR:[263,249,390,373,374,380,381,382,362],browL:[70,63,105,66,107],browR:[300,293,334,296,336],nose:[98,97,2,326,327],bridge:[168,6,197,195,5,4,1,2],upperLip:[61,185,40,39,37,0,267,269,270,409,291],lowerLip:[61,146,91,181,84,17,314,405,321,375,291],seam:[78,191,80,81,82,13,312,311,310,415,308]};function Us(i,e){let t=Math.max(0,Math.min(1,e))*(i.length-1),n=Math.floor(t),s=t-n,r=[(1-s)**3,4-6*s*s+3*s**3,1+3*s+3*s*s-3*s**3,s**3];return[0,1].map(o=>r.reduce((a,c,l)=>a+c*i[Math.max(0,Math.min(i.length-1,n+l-1))][o]/6,0))}function $o(i){return xl.left.map((e,t)=>{let n=i.points[e],s=i.points[xl.right[t]];return[(s[0]-n[0])/2,(n[1]+s[1])/2]})}function Bi(i,e){let t=$o(i),n=$o(e);return 100*as(Array.from({length:31},(s,r)=>{let o=(7+11*r/30)/18,a=Us(t,o),c=Us(n,o);return Math.hypot(a[0]-c[0],a[1]-c[1])}))}function Xr(i){let e=i.expression,t=s=>Math.max(e[s+"Left"],e[s+"Right"]),n=Math.asin(Math.min(1,Math.abs(i.matrix[8])))*180/Math.PI;return{jaw:!i.open&&e.jawOpen<.18&&t("mouthSmile")<.28,eye:t("eyeBlink")<.25&&t("eyeSquint")<.48,yaw:n,supported:n<14&&Math.abs(i.points[1][0])<.17}}var tn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Os=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),ea=i=>"#"+i.map(e=>Math.round(tn(e,0,255)).toString(16).padStart(2,"0")).join(""),Yt=i=>.2126*i[0]+.7152*i[1]+.0722*i[2];function ei(i,e=.5){if(!i.length)return null;let t=i.slice().sort((r,o)=>Yt(r)-Yt(o)),n=Math.floor((i.length-1)*e),s=Math.min(n,t.length-1-n,Math.floor(i.length*.07));return[0,1,2].map(r=>{let o=0;for(let a=n-s;a<=n+s;a++)o+=t[a][r];return o/(2*s+1)})}function tg(i,e,t,n,s){let r=Math.min(s.width/t,s.height/n);if(!(r>0))return null;let o=Math.floor((i-s.left-s.width/2)/r+t/2),a=Math.floor((e-s.top-s.height/2)/r+n/2);return o>=0&&o<t&&a>=0&&a<n?[o,a]:null}function uS(i,e){let t=new Int8Array(e*e);for(let n=2;n<e-2;n++)for(let s=2;s<e-2;s++){let r=n*e+s,o=0,a=0;for(let l=-2;l<=2;l++)for(let h=-2;h<=2;h++){let u=i[r+l*e+h];Number.isFinite(u)&&(o+=u,a++)}let c=i[r]-o/25;a===25&&Math.abs(c)<18&&(t[r]=Math.round(tn(c,-8,8)))}return t}var _l=()=>({enabled:!0,amount:1,detail:.7,makeup:0,overrides:{}});function Hu({p:i,canvas:e,mask:t,colors:n,expression:s={}}){let{width:r,height:o}=e,a=e.getContext("2d").getImageData(0,0,r,o).data,{d:c,dx:l,dy:h,cx:u,cy:f}=Wr(i),d=(F,z)=>t?.[Math.floor(480*z/o)*384+Math.floor(384*F/r)];function p(F,z){if(F=Math.floor(F),z=Math.floor(z),F<0||F>=r||z<0||z>=o)return null;let q=(z*r+F)*4;if(a[q+3]<245)return null;let G=[a[q],a[q+1],a[q+2]];return Yt(G)>4&&Yt(G)<250?G:null}let y=(F,z)=>({x:(i[F].x+i[z].x)/2,y:(i[F].y+i[z].y)/2});function m(F,z,q=!1,G=0,$=null){let K=[],ie=Math.max(1,z*c);for(let oe of F){let{x:we,y:Be}=typeof oe=="number"?i[oe]:oe;for(let se=Math.floor(Be-ie);se<=Be+ie;se++)for(let Me=Math.floor(we-ie);Me<=we+ie;Me++){let De=((Me+.5-we)**2+(se+.5-Be)**2)/(ie*ie);if(De>1||De<G*G||q&&t&&d(Me,se)!==3||$&&!$(Me+.5,se+.5))continue;let Re=p(Me,se);Re&&K.push(Re)}}return K}let _=[m([50,101,205],.065,!0),m([280,330,425],.065,!0)].flat(),v=m([67,297,151],.068,!0),M=m([6,197,5],.034,!0),b=ei([..._,...v,...M])||Os(n.skin||"#dcab93"),S=Yt(b),x=(F,z)=>{let q=ei(F)||b,G=tn(S-Yt(q),-30,30);return q.map(($,K)=>b[K]+tn($+.85*G-b[K],-z,z))},w=[y(37,82),y(0,13),y(267,312)],A=[y(84,87),y(17,14),y(314,317)],T=(F,z)=>{let q=ei(m(F,.016));return q&&Yt(q)>S*.25&&Yt(q)<S*1.17?q:b.map((G,$)=>G*z[$])},I=[];for(let[F,z,q,G]of[[468,159,145,"Right"],[473,386,374,"Left"]]){if(s["eyeBlink"+G]>.28)continue;let K=[1,2,3,4].map(se=>Math.hypot(i[F+se].x-i[F].x,i[F+se].y-i[F].y)).reduce((se,Me)=>se+Me,0)/4,ie=(se,Me)=>((Me-i[F].y)*l-(se-i[F].x)*h)/c,oe=ie(i[z].x,i[z].y),we=ie(i[q].x,i[q].y);if(K<2||K>=.14*c||we-oe<.78*K||oe>=0||we<=0)continue;let Be=(se,Me)=>{let De=ie(se,Me);return De>Math.max(oe+.19*K,-.45*K)&&De<Math.min(we-.08*K,.68*K)};I.push(...m([F],.83*K/c,!1,.54,Be).filter(se=>Yt(se)<tn(.91*S,130,186)))}let P=m([y(105,52),y(334,282),y(66,65),y(296,295),y(107,55),y(336,285)],.032),C=tn(1-Yt(ei(P,.23)||b)/Math.max(1,S)),N=P.filter(F=>Yt(F)<.72*S).length/Math.max(1,P.length),L=[],O=[];if(t)for(let F=3;F<477;F+=3)for(let z=3;z<381;z+=3){let q=F*384+z;if(t[q]!==1||t[q-2]!==1||t[q+2]!==1||t[q-768]!==1||t[q+768]!==1)continue;let G=(z+.5)*r/384,$=(F+.5)*o/480,K=p(G,$);K&&(L.push(K),Math.abs(G-u)<.8*c&&$<f-.55*c&&$>f-1.6*c&&O.push(K))}L.length<=40&&(L.length=0,O.length=0);let U=L.length?ei(L,.54):Os(n.hair||"#332b32"),X={skin:b,cheek:x(_,22),forehead:x(v,14),nose:x(M,13),upper:T(w,[.88,.62,.64]),lower:T(A,[.96,.74,.74]),iris:I.length>=5?ei(I,.52):[96,67,54],brow:ei(P,.2)||U,root:ei(O.length>=12?O:L,.18)||U.map(F=>F*.76),hair:U,shine:ei(L,.91)||U.map(F=>F*1.3),liner:ei(m([159,386,160,385,158,387],.013),.18)||U,shadow:ei(m([y(159,52),y(386,282),y(160,53),y(387,283)],.024),.35)||b},B={};function V(F,{x:z,y:q},G,$,K){if($*c<3||G*c<4)return;let ie=[];for(let oe=0;oe<K;oe++)for(let we=0;we<K;we++){let Be=(2*we/(K-1)-1)*G,se=(2*oe/(K-1)-1)*$,Me=z+Be*l-se*h,De=q+Be*h+se*l,Re=p(Me,De);ie.push(Re&&(!t||d(Me,De)===3)&&Yt(Re)>.45*S?Yt(Re):NaN)}B[F]={n:K,values:uS(ie,K)}}return V("left",i[50],.3,.23,51),V("right",i[280],.3,.23,51),V("forehead",i[151],.48,.22,61),V("nose",i[5],.105,.18,29),V("upper",w[1],.23,.033,21),V("lower",A[1],.23,.038,21),{..._l(),palette:Object.fromEntries(Object.entries(X).map(([F,z])=>[F,ea(z)])),density:N,contrast:C,patches:B,hasHair:L.length>40,hasIris:I.length>=5}}var Ml=5,ta=i=>{let e=i.slice().sort((n,s)=>n-s),t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2},fS=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e)));function ig(i,e){let t=new Float32Array(e*e),n=0,s=0;for(let c=0;c<t.length;c++)t[c]=Yt([i[4*c],i[4*c+1],i[4*c+2]]),n+=t[c],(t[c]>250||t[c]<4)&&s++;n/=t.length;let r=0,o=0,a=0;for(let c=1;c<e-1;c++)for(let l=1;l<e-1;l++){let h=c*e+l;r+=(4*t[h]-t[h-1]-t[h+1]-t[h-e]-t[h+e])**2,o+=(t[h]-n)**2,a++}return{sharp:Math.sqrt(r/Math.max(1,o)),light:n,clipped:s/t.length,count:a}}var qr=(i,e)=>Math.max(i.expression[e+"Left"]||0,i.expression[e+"Right"]||0);function vl(i){let e=(t,n)=>{let s=i.map(r=>qr(r,t)).sort((r,o)=>r-o);return Math.min(n,s[Math.floor(s.length*.2)]??0)};return{blink:e("eyeBlink",.3),squint:e("eyeSquint",.75)}}function bl(i,e=vl([i])){let t=Xr(i),n=Math.asin(Math.min(1,Math.abs(i.matrix[9])))*180/Math.PI;return i.size<55?"closer":i.light<38?"light":i.clipped>.3||i.light>232?"bright":!t.supported||t.yaw>9||n>22?"front":qr(i,"eyeBlink")>Math.max(.25,e.blink+.12)||qr(i,"eyeSquint")>Math.max(.48,e.squint+.15)?"eyes":t.jaw?null:"mouth"}function ng(i,e){let t=Math.asin(Math.min(1,Math.abs(i.matrix[8])))*180/Math.PI,n=Math.asin(Math.min(1,Math.abs(i.matrix[9])))*180/Math.PI;return t/9+n/22+1.5*(1-Math.min(1,i.sharp/e))+qr(i,"eyeBlink")+qr(i,"eyeSquint")+(i.expression.jawOpen||0)*2+qr(i,"mouthSmile")*1.5+(1-fS(i.size,55,160))*.8}var dS=(i,e)=>i.reduce((t,n,s)=>t+Math.hypot(n[0]-e[s][0],n[1]-e[s][1]),0)/i.length;function Sl(i,e=Ml,t=.12){let n=vl(i),s=i.filter(h=>h.canvas!==null&&!bl(h,n));if(!s.length)return[];let r=Math.max(...s.map(h=>h.sharp)),o=s.filter(h=>h.sharp>.45*r).sort((h,u)=>ng(h,r)-ng(u,r)),a=h=>o.filter(u=>dS(h.points,u.points)<.055),c=[];for(let h of o){let u=a(h);u.length>c.length&&(c=u)}let l=[];for(let h of c)l.length<e&&l.every(u=>Math.abs(u.time-h.time)>=t)&&l.push(h);return l}function sg(i){let[e]=i;if(i.length<2)return e;let t=e.points.map((s,r)=>[0,1].map(o=>ta(i.map(a=>a.points[r][o])))),n=s=>Object.fromEntries(Object.keys(e[s]).filter(r=>i.every(o=>Number.isFinite(o[s][r]))).map(r=>[r,ta(i.map(o=>o[s][r]))]));return{...e,points:t,metrics:zu(t),fit:{...e.fit,...n("fit")},expression:{...e.expression,...n("expression")}}}function rg(i){let[e]=i,t={};for(let n of Object.keys(e.palette)){let s=n==="iris"?i.filter(o=>o.hasIris):["root","hair","shine"].includes(n)?i.filter(o=>o.hasHair):i,r=(s.length?s:i).map(o=>Os(o.palette[n]));t[n]=ea([0,1,2].map(o=>ta(r.map(a=>a[o]))))}return{...e,palette:t,density:ta(i.map(n=>n.density)),contrast:ta(i.map(n=>n.contrast)),hasHair:i.some(n=>n.hasHair),hasIris:i.some(n=>n.hasIris)}}var og=(i,e)=>Array.from({length:e},(t,n)=>i*(n+.5)/e),Vu={closer:"Move a little closer",light:"More light on your face",bright:"Less light on your face",front:"Look straight at the camera",eyes:"Keep your eyes open",mouth:"Close your mouth and relax",none:"Show one face to the camera",good:"Good \xB7 hold still"};var In=(i,e,t)=>i+(e-i)*t,Gu={skin:{gain:[1.299,1.393,1.492],gloss:[.0142,.008,.0071]},upper:{gain:[1.726,1.696,1.649],gloss:[.0028,.0023,.0018]},lower:{gain:[1.11,1.148,1.183],gloss:[.0117,.0115,.0101]}};function Wu(i,{gain:e,gloss:t}){let n=new Ae(...i.map(s=>s/255)).convertSRGBToLinear().toArray();return new Ae(...n.map((s,r)=>Math.max(0,e[r]*s-t[r]))).convertLinearToSRGB().toArray().map(s=>255*s)}function Fs(i){return i=tn(i),i*i*(3-2*i)}function ag(i,e,t){if(!i)return 0;let{n,values:s}=i,r=(e+1)*(n-1)*.5,o=(t+1)*(n-1)*.5,a=Math.floor(r),c=Math.floor(o),l=c*n+a;return a<0||c<0||a>=n-1||c>=n-1?0:In(In(s[l],s[l+1],r-a),In(s[l+n],s[l+n+1],r-a),o-c)}function cg({skin:i},e){let t=Wu(i,Gu.skin),n=Math.min(1,251/Math.max(...t)),s=[237,191,166].map((r,o)=>{let a=tn(t[o]*n/r,.08,1.55);return Uint8ClampedArray.from({length:256},(c,l)=>{let h=l*a;return h<241?h:241+14*(1-Math.exp((241-h)/14))})});return{full:s,exposure:n,table:e===1?s:s.map(r=>r.map((o,a)=>In(a,o,e)))}}function pS(i,e,t,n,s){if(e!==2048||t!==2048)throw Error("Unrecognized A06 skin map");let{amount:r,makeup:o,detail:a,patches:c}=s,l=n.skin,{full:h,table:u,exposure:f}=cg(n,r),d={upper:Wu(n.upper,Gu.upper),lower:Wu(n.lower,Gu.lower)},p=4*(1010*e+1716+114),y=260,m=r>0&&r<1?new Uint8ClampedArray(97*y):null;if(m)for(let _=0;_<97;_++){let v=p+_*e*4;m.set(i.subarray(v,v+y),_*y)}let g=new Uint8ClampedArray(2);for(let _=0;_<i.length;_+=4)i[_]=u[0][i[_]],i[_+1]=u[1][i[_+1]],i[_+2]=u[2][i[_+2]];for(let _=-166;_<=166;_++)for(let v=-152;v<=181;v++){let x=function(w,A,T,I){let P=Fs(1-T*T-I*I);if(!P)return;let C=ag(c[w],T,I)*a*1.65;for(let N=0;N<3;N++)i[M+N]+=P*(C+r*tn(n[A][N]-l[N],-55,55))},M=4*((1058-_)*e+1716+v),b=Math.abs(_),S=_<0?"left":"right";if(v>28&&x(S,"cheek",(b-99)/67,(v-78)/50),v<-25&&x("forehead","forehead",_/120,(v+88)/62),b<28&&v>0&&x("nose","nose",_/27,(v-47)/44),v>=114&&v<179&&b<49){let w=b/48,A=140+1.5*w,T=v<A,I=T?17+5*Math.exp(-(((b-12)/10)**2)):33,P=Fs((1-(w*w+((v-A)/I)**2))/.48);if(!P)continue;let C=T?"upper":"lower",N=n[C],L=T?[189,97,86]:[215,123,110],O=ag(c[C],_/42,(v-A+(T?9:-13))/(T?9:13))*a;for(let U=0;U<3;U++){let X=d[C][U]*f-h[U][L[U]],B=(N[U]-Yt(N))*.32-7,V=O+o*B;if(m){let F=m[(48-_)*y+4*(v-114)+U];g[0]=F+P*V,g[1]=h[U][F]+P*(X*.82+V),i[M+U]=In(g[0],g[1],r)}else i[M+U]+=P*(r*X*.82+V)}}if(o&&b>31&&b<125&&v<8&&v>-39){let w=(b-78)/41,A=v+6-10*w*w+2*w,T=Fs((1-w*w)/.27)*Fs(1-Math.abs(A)/4),I=Fs(1-w*w-((A+10)/18)**2);for(let P=0;P<3;P++){let C=tn(n.shadow[P]-l[P],-100,0);i[M+P]=In(i[M+P]+C*.54*I*o,n.liner[P],.78*T*o)}}}}function mS(i,e,t,n,{amount:s}){if(e!==512||t!==512)throw Error("Unrecognized A06 iris map");for(let[r,o]of[[360.5,152.5],[147.5,363.5]])for(let a=-58;a<=58;a++)for(let c=-58;c<=58;c++){let l=Math.hypot(a,c),h=s*Fs((l-20)/6)*Fs((58-l)/7);if(!h)continue;let u=4*((o+c-.5)*e+r+a-.5),f=.3*i[u]+.6*i[u+1]+.1*i[u+2],d=tn((f-38)*.9,-28,65);for(let p=0;p<3;p++)i[u+p]=In(i[u+p],n.iris[p]+d,h)}}function gS(i,e,t,n,{density:s,contrast:r,amount:o},a){let c=.76+s*.34+r*.28;for(let l=0;l<i.length;l+=4){let h=i[l];for(let u=0;u<3;u++)i[l+u]=In(h*a[u],n.brow[u]+.54*(h-86),o);i[l+3]*=In(1,c,o)}}function xS(i,e,t,n,{amount:s},r){let o=[0,1,2].map(a=>Uint8ClampedArray.from({length:256},(c,l)=>{let h=l<140?In(n.root[a],n.hair[a],tn((l-77)/63)):In(n.hair[a],n.shine[a],.72*tn((l-140)/68));return In(l*r[a],h+.19*(l-140),s)}));for(let a=0;a<i.length;a+=4){if(!i[a+3])continue;let c=i[a];for(let l=0;l<3;l++)i[a+l]=o[l][c]}}var lg={skin:[pS,"skin cheek forehead nose upper lower liner shadow"],eyes:[mS,"iris"],brow:[gS,"brow"],hair:[xS,"root hair shine"]};function yS(i,e,t,n,s){let r=i.map,o=s?.image||document.createElement("canvas"),{width:a,height:c}=r.image;s||(o.width=a,o.height=c);let l=e==="skin"&&a===1024&&c===1024,h=l?2048:a,u=l?2048:c,f=l?document.createElement("canvas"):o;l&&(f.width=f.height=2048);let d=f.getContext("2d",{willReadFrequently:!0});d.clearRect(0,0,h,u),r.isDataTexture?d.putImageData(new ImageData(r.image.data,h,u),0,0):d.drawImage(r.image,0,0,h,u);let p=d.getImageData(0,0,h,u);if(!p?.data)return null;let y=i.tint.clone().convertLinearToSRGB().toArray();if(lg[e][0](p.data,h,u,t,n,y),d.putImageData(p,0,0),l){let g=o.getContext("2d");g.clearRect(0,0,a,c),g.imageSmoothingQuality="high",g.drawImage(f,0,0,a,c),f.width=f.height=1}if(s)return s.needsUpdate=!0,s;let m=new As(o);for(let g of["flipY","colorSpace","wrapS","wrapT","minFilter","magFilter","channel","anisotropy"])m[g]=r[g];return m.name="Portrait "+e,m}function _S(i){i.dispose(),i.image.width=i.image.height=1}function Yr(i,e=!1){for(let{material:t,map:n}of i.parts)t.map=n;if(e){for(let t of Object.values(i.baked||{}))_S(t.tex);i.baked={}}}function hg(i){let e=Object.fromEntries(Object.entries({...i.palette,...i.overrides}).map(([t,n])=>[t,Os(n)]));if(i.overrides.skin){let t=Os(i.palette.skin);for(let n of["cheek","nose","forehead"])i.overrides[n]||(e[n]=e[n].map((s,r)=>s+e.skin[r]-t[r]))}return e}function ug(i,e){let t=hg(e),{table:n}=cg(t,e.amount);return i.map((s,r)=>tn(n[r][s]+e.amount*tn(t.cheek[r]-t.skin[r],-55,55),1,255))}function Bs(i,e){let t=hg(e),n=i.baked??={};for(let s of i.parts){let{o:r,material:o,map:a,tint:c}=s,l=/^mesh_(head|body)$/.test(r.name)?"skin":r.name==="mesh_eyes"?"eyes":r===i.hair?"hair":r.name.startsWith("mesh_brows-")?"brow":null;if(!l||!a)continue;let h=l==="eyes"&&!e.hasIris&&!e.overrides.iris,u=l==="hair"&&!e.hasHair&&!["root","hair","shine"].some(p=>e.overrides[p]);if(h||u||!e.amount&&(l!=="skin"||!e.makeup&&!e.detail)){o.map=a,o.color.copy(c);continue}let f=[e.amount,...lg[l][1].split(" ").map(p=>t[p]),...l==="skin"?[e.detail,e.makeup]:[]].join("/"),d=n[l];if(d?.look!==e||d.key!==f){let p=yS(s,l,t,e,d?.tex);if(!p)continue;n[l]={key:f,tex:p,look:e}}o.map=n[l].tex,o.color.set(16777215)}if(i.fringe){let s=i.parts.find(a=>a.o===i.hair),r=s.material.map===s.map?0:e.amount,o=new Ae(...t.hair.map(a=>a/255)).convertSRGBToLinear();i.fringe.material.color.copy(s.tint).lerp(o,r).multiplyScalar(In(.46,.85,r))}}var fg={female:{haircut:{long01:"Long hair",ponytail01:"Ponytail"},outfit:{c:"Tee & leggings",s:"Jersey & shorts",tank:"Tank top & shorts"}},male:{haircut:{short01:"Short crop",short04:"Slicked back"},outfit:{casual:"Tee & straight jeans",sport:"Jersey & sport shorts"}}},jr=[{id:"c06",skin:15514525,route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",skin:14990241,route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",skin:14990498,route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",skin:15448732,route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",skin:14002318,route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",skin:6241320,lips:1.34,stubble:!0,route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",skin:15644824,route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",skin:14990240,route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],Xu=jr.map(i=>i.id),MS=[...jr,{...ia("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...jr.filter(i=>i.family==="male").map(i=>({...i,id:i.alt,motion:i.id,kit:i.kit==="sport"?"casual":"sport",jersey:i.kit==="sport"?0:i.number||1,color:9127738}))],na=Object.assign(Object.create(null),{c06:["white-clay","android"],m01:["white-clay","android"]}),qu=new Map;for(let i of MS)for(let e of["","-lite"]){let t=i.id+e;qu.set(t+".glb",{...i,suffix:e,body:t+".body",moves:(i.motion||i.id)+".moves",public:Xu.includes(i.id),...na[i.id]?{clay:t+".clay",android:t+".android"}:{}})}var vS=[...new Set(Array.from(qu,([i,e])=>[i,e.body,e.moves,e.clay,e.android]).flat().filter(Boolean))];for(let i of jr)i.family==="female"&&vS.push(i.id+".sport",i.id+"-lite.sport");var Pn=i=>qu.get(i);function ia(i){return jr.find(e=>e.id===i)}function bS(i,e,t,{position:n,uv:s,index:r}){let o=n,a=o.length/3,c=Array.from({length:a},()=>new Set),l=new Float32Array(a*4),h=_=>o[3*_+1]<.9;for(let _=0;_<r.length;_+=3){let v=[r[_],r[_+1],r[_+2]];if(!v.every(h))continue;let M=(s[2*v[0]]+s[2*v[1]]+s[2*v[2]])/3,b=(s[2*v[0]+1]+s[2*v[1]+1]+s[2*v[2]+1])/3;for(let[S,x]of v.entries()){c[x].add(v[(S+1)%3]).add(v[(S+2)%3]);for(let w of[.3,.6]){let A=Math.min(e-1,Math.max(0,Math.floor((s[2*x]*(1-w)+M*w)*e))),I=4*(Math.min(t-1,Math.max(0,Math.floor((s[2*x+1]*(1-w)+b*w)*t)))*e+A);for(let P=0;P<3;P++)l[4*x+P]+=i[I+P];l[4*x+3]++}}}let u=new Map,f=new Float32Array(a*3),d=new Float32Array(a).fill(1/0),p=[];for(let _=0;_<a;_++)if(l[4*_+3]){let v=[0,1,2].map(M=>Math.round(o[3*_+M]*2e4)).join();(u.get(v)??u.set(v,[]).get(v)).push(_)}for(let _ of u.values()){let v=_.filter((M,b)=>!_.slice(0,b).some(S=>Math.hypot(s[2*M]-s[2*S],s[2*M+1]-s[2*S+1])<.004));if(!(v.length<2)){for(let M=0;M<3;M++){let b=v.reduce((S,x)=>S+l[4*x+M]/l[4*x+3],0)/v.length;for(let S of _)f[3*S+M]=Math.max(-46,Math.min(46,b-l[4*S+M]/l[4*S+3]))}for(let M of _)d[M]=0,p.push(M)}}if(!p.length)return null;let y=p.slice(),m=(_,v)=>Math.hypot(o[3*_]-o[3*v],o[3*_+1]-o[3*v+1],o[3*_+2]-o[3*v+2]);for(let _=0;_<3;_++){let v=f.slice();for(let M of y){let b=[M,M,...[...c[M]].filter(S=>d[S]===0)];for(let S=0;S<3;S++)f[3*M+S]=b.reduce((x,w)=>x+v[3*w+S],0)/b.length}}for(let _=0;_<p.length;_++){let v=p[_];for(let M of c[v]){let b=d[v]+m(v,M);b<d[M]-1e-6&&b<.075&&(d[M]=b,p.push(M))}}let g=[...new Set(p)].filter(_=>d[_]>0);for(let _=0;_<40;_++)for(let v of g){let M=1-.5*(d[v]/.075)**2;for(let b=0;b<3;b++){let S=0;for(let x of c[v])S+=f[3*x+b];f[3*v+b]=M*S/c[v].size}}for(let _ of g){let v=1-d[_]/.075,M=Math.min(1,v*2.5);for(let b=0;b<3;b++)f[3*_+b]*=M}return f}function dg(i,e,t,n){let s=bS(i,e,t,n);if(!s)return!1;let{uv:r,index:o}=n,a=new Uint8Array(e*t),c=l=>s[3*l]||s[3*l+1]||s[3*l+2];for(let l of[0,3])for(let h=0;h<o.length;h+=3){let u=o[h],f=o[h+1],d=o[h+2];if(!c(u)&&!c(f)&&!c(d))continue;let p=r[2*u]*e-.5,y=r[2*u+1]*t-.5,m=r[2*f]*e-.5,g=r[2*f+1]*t-.5,_=r[2*d]*e-.5,v=r[2*d+1]*t-.5,M=(m-p)*(v-y)-(_-p)*(g-y);if(Math.abs(M)<1e-6)continue;let b=l*Math.hypot(_-m,v-g)/Math.abs(M),S=l*Math.hypot(p-_,y-v)/Math.abs(M),x=l*Math.hypot(m-p,g-y)/Math.abs(M),w=Math.max(0,Math.ceil(Math.min(p,m,_)-l)),A=Math.min(e-1,Math.floor(Math.max(p,m,_)+l)),T=Math.max(0,Math.ceil(Math.min(y,g,v)-l)),I=Math.min(t-1,Math.floor(Math.max(y,g,v)+l));for(let P=T;P<=I;P++)for(let C=w;C<=A;C++){let N=P*e+C;if(a[N])continue;let L=((m-C)*(v-P)-(_-C)*(g-P))/M,O=((_-C)*(y-P)-(p-C)*(v-P))/M,U=1-L-O;if(!(L<-b-1e-6||O<-S-1e-6||U<-x-1e-6)){if(a[N]=1,l){L=Math.max(0,L),O=Math.max(0,O),U=Math.max(0,U);let X=L+O+U;L/=X,O/=X,U/=X}for(let X=0;X<3;X++)i[4*N+X]+=L*s[3*u+X]+O*s[3*f+X]+U*s[3*d+X]}}}return!0}function sa(...i){let e=new Map,t=[];i.forEach(([n,s],r)=>{for(let o=0;o<n.length;o+=3){let a=Math.round(n[o]*2e4)+","+Math.round(n[o+1]*2e4)+","+Math.round(n[o+2]*2e4),c=[r,o,s[o],s[o+1],s[o+2]];(e.get(a)??e.set(a,[]).get(a)).push(c)}});for(let n of e.values())for(;n.length>1;){let s=n.shift(),r=n.filter(o=>s[2]*o[2]+s[3]*o[3]+s[4]*o[4]>.97);if(r.length){for(let o of r)n.splice(n.indexOf(o),1);t.push([s,...r].map(o=>[o[0],o[1]]))}}return t}function ks(i,...e){for(let t of i){let n=0,s=0,r=0;for(let[a,c]of t){let l=e[a];n+=l[c],s+=l[c+1],r+=l[c+2]}let o=Math.hypot(n,s,r);if(!(o<1e-6))for(let[a,c]of t){let l=e[a];l[c]=n/o,l[c+1]=s/o,l[c+2]=r/o}}}var pg=new WeakMap,wl=(i,e,t)=>pg.set(i,{position:e,normal:t});function zn(i){i.computeVertexNormals();let e=pg.get(i);e&&ks(e.joins??=sa([e.position,e.normal]),i.attributes.normal.array)}function Tl(i,e,t,n=1){let s=i.attributes.position,r=e.attributes.position,o=i.boundingBox.min.y,a=e.boundingBox.max.y,c=Array.from({length:64},()=>[]),l=.022*t,h=(u,f)=>Math.floor((Math.atan2(f,u)/Math.PI+1)*32)&63;for(let u=0;u<r.count;u++){let f=r.getY(u),d=r.getX(u),p=r.getZ(u)-l,y=Math.hypot(d,p);f>=o-.095*t&&y>.05&&c[h(d,p)].push([d/y,p/y,f,y])}for(let u=0;u<s.count;u++){let f=s.getX(u),d=s.getZ(u)-l,p=(s.getY(u)-o)/t;if(p>=.175)continue;let y=s.getY(u)-.05*n*t*(1-ae.smoothstep(p,.022,.175)),m=Math.hypot(f,d);if(!m)continue;let g=m,_=h(f,d);for(let S=_-6;S<=_+6;S++)for(let[x,w,A,T]of c[S&63]){let I=(f*x+d*w)/m;I<.86||(g=Math.max(g,T+.015*n*t-.36*t*(1-I)-.32*Math.abs(A-y)))}let v=1+(g/m-1)*(1-ae.smoothstep(y,a,a+.081*t)),M=(1-ae.smoothstep(Math.abs(f),.013,.064))*ae.smoothstep(-d,.055,.1),b=1-ae.smoothstep(p,.053,.175);s.setXYZ(u,f*v*(1+.012*n*b),y,l+d*v-.024*n*t*M*b)}s.needsUpdate=!0,zn(i),ra(i)}var SS={Face:{width:"Face width",length:"Face length",jaw:"Jaw width",round:"Jaw roundness",chin:"Chin length"},Eyes:{eyes:"Eye width",open:"Eye opening",brows:"Brow height"},Nose:{nose:"Nose width",bridge:"Nose bridge"},Mouth:{mouth:"Mouth width",lips:"Lip fullness"}},wS=Object.values(SS).flatMap(i=>Object.keys(i)),ti=ae.smoothstep,mg=ae.clamp;function xg(i){if(!i||typeof i!="object"||Array.isArray(i))throw Error("Invalid face");let e={};for(let[t,n]of Object.entries(i)){if(!wS.includes(t)||!Number.isFinite(n)||Math.abs(n)>100)throw Error("Invalid face");n&&(e[t]=n)}return e}function yg(i,e){if(!e||!Object.values(e).some(Boolean))return i;let t=s=>(e[s]||0)/100,n={...i};for(let s of["width","length"])n[s]=mg((i?.[s]||0)+.05*t(s),-.08,.08);for(let s of["nose","mouth","eyes","lips","brows"])n[s]=mg((i?.[s]||0)+t(s),-1.3,1.3);return n.form=Object.fromEntries(["jaw","round","chin","bridge","open"].map(s=>[s,t(s)])),n}function Yu(i,e){let t=0;for(let n=0;n<i.length;n+=3){let s=e-i[n+1];Math.abs(i[n])<.012&&i[n+2]>.108&&s>t&&s<.15&&(t=s)}return t}function TS(i,e,t){let n=new Map,s=[],r=new Map;for(let a=0;a<i.length;a+=3){let c=[0,1,2].map(l=>Math.round(i[a+l]*1e5)).join();n.has(c)||n.set(c,a),s.push(n.get(c))}for(let a=0;a<e.length;a+=3)for(let c=0;c<3;c++){let l=s[e[a+c]],h=s[e[a+(c+1)%3]];if(l===h)continue;let u=l<h?l+"/"+h:h+"/"+l;r.set(u,(r.get(u)||0)+1)}let o=new Set;for(let[a,c]of r)if(c===1)for(let l of a.split("/").map(Number)){let h=t-i[l+1];(h>.1||h>.06&&i[l+2]<.06)&&o.add(l)}return[...o]}function Al(i,e,t,n=.025){let s=TS(i,e,t),r=new Float32Array(i.length/3).fill(1);for(let o=0;o<i.length;o+=3){if(t-i[o+1]<.03)continue;let a=1;for(let c of s)a=Math.min(a,(i[o]-i[c])**2+(i[o+1]-i[c+1])**2+(i[o+2]-i[c+2])**2);r[o/3]=ti(Math.sqrt(a),0,n)}return r}function _g(i,e,t,n,s,r){let o=Math.abs(e),a=Math.sign(e);if(r[0]=r[1]=r[2]=0,i.jaw||i.round){let c=ti(n,-.01,.03),l=h=>1-(1-Math.min(o/h,1))**2;r[0]+=a*i.jaw*.0045*l(.06)*ti(t,.036,.07)*(1-ti(t,s-.012,s+.045))*c,r[0]+=a*i.round*.004*l(.038)*ti(t,s-.045,s-.014)*(1-ti(t,s,s+.045))*c}if(i.chin&&(r[1]-=i.chin*.0035*ti(t,.084,s-.002)*(1-ti(t,s+.002,s+.034))*(1-ti(o,.02,.07))*ti(n,.03,.09)),i.bridge){let c=e/.0125,l=(t-.012)/.026,h=Math.max(0,1-c*c-l*l)**2;r[2]+=i.bridge*.0024*h*ti(n,.1,.135)}return r}var gg=.12;function Mg(i,e,t){for(let{rest:n,attr:s}of e){for(let r=0;r<n.length;r++)i[r]-=t*gg*n[r],s.array[r]=n[r]*(1+t*gg);s.needsUpdate=!0}}var AS={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},BE=Object.values(AS).join(" ").split(" ");function ju(i){if(!i.support)return i;let e=(t,n)=>Math.round((i[t]||0)*(1-Math.abs(n)/100)+n);return{...i,firmness:45,bustHeight:e("bustHeight",35),bustSpacing:e("bustSpacing",-38)}}function Zu(i,e,t,n){if(!t&&!n)return;let s=[],r=-1/0,o=0;for(let _=0;_<i.length;_+=3){let v=Math.abs(i[_])/e,M=i[_+1]/e,b=i[_+2]/e;v>.185||M<1.02||M>1.43||b<.045||(s.push({i:_,x:v,y:M,z:b}),v>.045&&v<.135&&M>1.145&&M<1.32&&b>r&&(r=b,o=M))}if(!Number.isFinite(r))return;let a=ae.smoothstep,c=.035,l=.028,h=s.filter(_=>_.x>.043&&_.x<.123&&_.z>r-.018&&Math.abs(_.y-o)<.056),u=ae.clamp(h.reduce((_,v)=>_+v.x,0)/h.length,.071,.096)-(t?.005:0),f=h.reduce((_,v)=>_+v.y,0)/h.length,d=h.reduce((_,v)=>_+v.z,0)/h.length,p=ae.clamp(.088+.32*(d-.14),.082,.11)*(t?1.065:1),y=l*Math.sqrt(5),m=new Map,g=_=>Math.floor(_/y);for(let _ of s){let v=g(_.y);(m.get(v)??m.set(v,[]).get(v)).push(_)}for(let{i:_,x:v,y:M,z:b}of s){let S=a(b,.055,.115)*(1-a(v,.117,.166))*(1-a(Math.abs(M-o),.075,.153));if(!S)continue;let x=0,w=0;for(let X=g(M)-1;X<=g(M)+1;X++)for(let B of m.get(X)??[]){let V=((v-B.x)/c)**2+((M-B.y)/l)**2;if(V>=5)continue;let F=Math.exp(-V)*a(B.z,.045,.09);x+=F*B.z,w+=F}let A=x/w,T=(1-a(v,.01,.091))*(1-a(Math.abs(M-o),.03,.115)),I=(t?.91:.72)*(A-b),P=A+.004+T*.003,C=((v-u)/p)**2+((M-f)/(p*1.02))**2,N=d+(t?.01:.004)-p*(.43*C+.06*C*C),L=N+.5*(P-N+Math.hypot(P-N,.008)),O=1-a(C,.34,1.33),U=ae.lerp(b+I+.004+T*.003,L,O);i[_+2]+=e*S*(U-b)}}var HE=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100,H:118});async function zs(i){let e=await fetch(i);if(!e.ok)throw Error(i);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Ku(i){let e=i.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,n=[];for(let l of[e,i.getObjectByName("mesh_body").geometry]){let h=l.attributes.position,u=[];for(let f=0;f<h.count;f++){let d=h.getX(f),p=h.getY(f),y=h.getZ(f),m=t-p;if(Math.abs(d)>.23||m>.18||m<-.11)continue;let g=ae.smoothstep(y,-.07,.06),v=ae.smoothstep(.18-m,0,.135)*ae.smoothstep(m+.105,0,.085)*g*(l===e?1:-1);if(!v)continue;let M=l===e;u.push([3*f,d,p,y,(M?.018:.13)*d*v,(M?.012:.008)*v,(M?.009:.045)*v])}n.push({attr:h,edits:u})}let s=i.getObjectByName("LeftUpLeg"),r=i.getObjectByName("RightUpLeg"),o=s.quaternion.clone(),a=r.quaternion.clone(),c=0;return l=>{if(!l&&!c)return;let h=Math.min(o.angleTo(s.quaternion),a.angleTo(r.quaternion)),u=l?ae.smoothstep(h,.82,1.36):0;if(u!==c){c=u;for(let{attr:f,edits:d}of n){let p=f.array;for(let[y,m,g,_,v,M,b]of d)p[y]=m+u*v,p[y+1]=g+u*M,p[y+2]=_+u*b;f.needsUpdate=!0}}}}var oa=new Float64Array(0);function Ju(i,e,t,n,s,r){let o=i.length;oa.length<o&&(oa=new Float64Array(o));for(let a=0;a<o;a++)oa[a]=e[a];for(let[a,c]of s){let l=a+n;for(let h=0;h<o;h++)oa[h]+=t[l+h]*c}for(let a=0;a<o;a++)i[a]=oa[a]*r}function ra(i){let e=i.attributes.position.array,t=i.boundingBox??=new an,n=1/0,s=1/0,r=1/0,o=-1/0,a=-1/0,c=-1/0;for(let l=0;l<e.length;l+=3){let h=e[l],u=e[l+1],f=e[l+2];h<n&&(n=h),h>o&&(o=h),u<s&&(s=u),u>a&&(a=u),f<r&&(r=f),f>c&&(c=f)}t.min.set(n,s,r),t.max.set(o,a,c),t.getBoundingSphere(i.boundingSphere??=new Qt)}function vg(i,e,t){let n=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,n))),r=new Int16Array(e.slice(n+1).buffer),o=0,a=s.parts.map(([x,w])=>{let A=i.model.getObjectByName("mesh_"+x).geometry,T=A.attributes.position;if(T.array.length!==w)throw Error("Incorrect rig data");let I=o;o+=w;let P=T.array.slice(),C=A.attributes.normal.array.slice();return wl(A,P,C),{id:x,start:I,attr:T,geometry:A,original:P,normal:C}}),c=Array.from(i.joints.values(),([x])=>[x,x.position.clone()]),l=i.model.getObjectByName("mesh_body").geometry,h=a.find(x=>x.id==="hair-long01");if(t==="f01-lite.glb"&&h){let x=h.original;for(let w=0;w<x.length;w+=3){let A=ae.smoothstep(x[w+1],1.594,1.62)*(1-ae.smoothstep(x[w+1],1.65,1.69))*ae.smoothstep(x[w+2],.07,.11)*(1-ae.smoothstep(Math.abs(x[w]),.028,.06));x[w+2]+=.004*A}}let u=a.find(x=>x.id==="base-shorts"),f=a.find(x=>x.id==="shorts-denim"),d=f?.geometry.boundingBox.max.y;if(u){let x=u.geometry.boundingBox.min.y;for(let w of a.filter(A=>A===u||A.id==="body")){let A=w===u,T=w.original;for(let I=0;I<T.length;I+=3){if(Math.abs(T[I])>.24)continue;let P=T[I+1]-x,C=ae.smoothstep(P,A?-.03:-.045,A?0:.035)*(1-ae.smoothstep(P,.14,.24));if(!C)continue;let N=C*(A?.078:-.105);T[I]+=(T[I]-Math.sign(T[I])*.093)*N,T[I+2]+=(T[I+2]-.024)*N}}}let p=o+c.length*3;if(r.length!==p*2*s.controls.length)throw Error("Incorrect shape data");let m=a.find(x=>x.id==="eyes")?.geometry.boundingBox.getCenter(new k).y,g=a.find(x=>x.id==="head"),_=[0,0,0],v,M=g&&m?Yu(g.original,m):0;i.moveParts=(x,w={})=>{for(let A of a){let T=x[A.id];if(T){for(let I=0;I<T.length;I++)A.original[I]+=T[I];w[A.id]&&A.normal.set(w[A.id])}}g&&m&&(M=Yu(g.original,m)),v=void 0,b=""};for(let x of a)if(/^(head|lashes-)/.test(x.id)){let w=i.model.getObjectByName("mesh_"+x.id).morphTargetDictionary;x.lids=["eyeBlinkLeft","eyeBlinkRight"].map(A=>x.geometry.morphAttributes.position?.[w?.[A]]).filter(Boolean).map(A=>({attr:A,rest:A.array.slice()}))}i.sliders=s.controls;let b="",S;return x=>{let w=JSON.stringify([x,i.portrait]);if(w===b)return;b=w,x=ju(x);let A=[];for(let[B,V]of s.controls.entries()){let F=x[V];F&&A.push([(B*2+ +(F>0))*p,Math.abs(F)/2e6])}let T=1+(x.height||0)*75e-5,I=(B,V)=>{for(let F=0;F<A.length;F++)B+=r[A[F][0]+V]*A[F][1];return B*T};for(let B of a){let{id:V,start:F,attr:z,geometry:q,original:G,normal:$}=B;if(i.unworn?.has(q))continue;let K=z.array;if(Ju(K,G,r,F,A,T),V.startsWith("tee-")&&Zu(K,T,x.support,!1),(V==="tee-fitted"||V==="body")&&f&&a.some(se=>se.id==="tee-fitted"))for(let se=0;se<K.length;se+=3){let Me=G[se+1]-d;if(Math.abs(G[se])>.225||Me<-.18||Me>.08)continue;let De=V==="body",Re=ae.smoothstep(Me,-.18,-.11)*(1-ae.smoothstep(Me,De?-.01:-.038,De?.077:.024));K[se]*=1-(De?.18:.102)*Re,K[se+2]-=(K[se+2]-.021*T)*(De?.26:.18)*Re}if(V==="body"&&/^f01alt(-lite)?\.glb$/.test(t))for(let se=0;se<K.length;se+=3){let Me=G[se],De=G[se+1];if(Math.abs(Me)>.24||De<.6||De>.84)continue;let Re=ae.smoothstep(De,.615,.744);K[se+1]+=.065*Re*T,K[se]-=.105*Re*(Me-Math.sign(Me)*.105)*T,K[se+2]-=.1*Re*(G[se+2]-.02)*T}let ie=i.portrait,oe=ie&&m&&/^(head|teeth|tongue|brows-|lashes-)/.test(V),we=oe&&ie.form,Be=we?.open||0;if(we&&V==="head"&&(v??=Al(G,q.index.array,m)),oe)for(let se=0;se<K.length;se+=3){let Me=m-G[se+1],De=ae.smoothstep(G[se+2],.064,.123),Re=De*ae.smoothstep(Me,.008,.038)*(1-ae.smoothstep(Me,.108,.15)),Ye=G[se],Xe=Math.abs(Ye),dt=(vt,Ft)=>Math.exp(-vt*vt-Ft*Ft),lt=(ie.jaw||0)*.05*dt((Me-.081)/.027,(Xe-.049)/.032),qt=(ie.nose||0)*.1*dt((Me-.041)/.014,Ye/.024),St=dt((Me-.072)/.017,Ye/.038),Ot=dt(Me/.017,(Xe-.035)/.026);if(K[se]*=1+Re*(ie.width+lt+qt+St*(ie.mouth||0)*.095),(V==="head"||V.startsWith("lashes-"))&&(K[se]+=T*De*Ot*(Ye-Math.sign(Ye)*.033)*(ie.eyes||0)*.09,K[se+1]-=T*De*St*(Me-.071)*(ie.lips||0)*.1),(V==="head"||V.startsWith("brows-"))&&(K[se+1]+=T*De*(ie.brows||0)*.0025*dt((Me+.021)/.012,(Xe-.034)/.028)),K[se+1]-=Re*Me*T*i.portrait.length,we&&V==="head"){_g(we,Ye,Me,G[se+2],M,_);for(let vt=0;vt<3;vt++)K[se+vt]+=T*v[se/3]*_[vt]}}B.lids?.length&&(Be||B.open)&&(Mg(K,B.lids,Be),Be!==B.open&&q.dispose(),B.open=Be),z.needsUpdate=!0,oe||A.length||f&&(V==="tee-fitted"||V==="body")||u&&(q===u.geometry||q===l)?zn(q):(q.attributes.normal.array.set($),q.attributes.normal.needsUpdate=!0),ra(q)}let P=a.find(B=>B.id==="tee-fitted"),C=a.find(B=>B.id==="leggings-sport");P&&C&&!i.unworn?.has(P.geometry)&&Tl(P.geometry,C.geometry,T,.7);let N=[a.find(B=>B.id==="head"),a.find(B=>B.id==="body")];N.every(B=>B&&!i.unworn?.has(B.geometry))&&(S??=sa(...N.map(B=>[B.original,B.normal])).filter(B=>B.some(V=>V[0])&&B.some(V=>!V[0])),ks(S,...N.map(B=>B.geometry.attributes.normal.array)));let L=i.model;for(let B=0;B<c.length;B++){let[V,F]=c[B],z=o+3*B;V.position.set(I(F.x,z),I(F.y,z+1),I(F.z,z+2)),V.quaternion.copy(i.joints.get(V.name)[1])}let O=new Pe,U=new Pe;L.updateWorldMatrix(!0,!0),O.copy(L.matrixWorld).invert();let X=L.getObjectByName("mesh_body").skeleton;X.bones.forEach((B,V)=>X.boneInverses[V].copy(U.multiplyMatrices(O,B.matrixWorld)).invert()),i.home.copy(c[0][0].position),i.seatFit=Ku(L),i.refreshReach?.(),i.height=s.height*T,i.eye=L.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new k).y}}function El(i,e,t,n,s){let r=[[],[],[]],o=Math.round(n*e),a=Math.round(s*t),c=Math.max(2,Math.round(e*.012));for(let l=a-c;l<=a+c;l+=2)for(let h=o-c;h<=o+c;h+=2){let u=4*(l*e+h);if(!(i[u+3]<244||i[u+1]<16||i[u+1]>247))for(let f=0;f<3;f++)r[f].push(i[u+f])}return r[0].length<6?null:r.map(l=>l.sort((h,u)=>h-u)[l.length>>1])}function ES(i,e,t){let n=[],s=[];for(let l of[0,1]){let h=u=>l?.762-u:u;n.push(El(i,e,t,h(.158),.174),El(i,e,t,h(.12),.184)),s.push(El(i,e,t,h(.216),.644),El(i,e,t,h(.188),.77))}if([...n,...s].some(l=>!l))return null;let o=l=>[0,1,2].map(h=>{let u=l.map(f=>f[h]).sort((f,d)=>f-d);return(u[1]+u[2])/2}),a=o(n),c=o(s);return c[1]>=a[1]-3||a[1]>c[1]*1.45?null:c.map((l,h)=>ae.clamp((a[h]-l)*.94,0,Math.min(l*.32,36)))}var Hs=ae.smoothstep;function RS(i,e){let t=Math.min(i,.762-i);if(e<.49||e>.853||t<.1||i>=.637)return 0;let n=.381-Math.max(0,e-.613)*.6;return Hs(t,.1,.127)*(1-Hs(t,n,n+.024))*Hs(e,.49,.621)*(1-Hs(e,.81,.853))*(1-Hs(i,.626,.637))}function CS(i,e,t){let n=i.canvas.ownerDocument.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d",{willReadFrequently:!0});if(!s)return!1;s.drawImage(i.canvas,0,0,256,256);let r=ES(s.getImageData(0,0,256,256).data,256,256);if(n.width=n.height=1,!r)return!1;let o=Math.floor(.098*e),a=Math.floor(.489*t),c=i.getImageData(o,a,Math.ceil(.567*e),Math.ceil(.365*t)),l=c.data,h=Float32Array.from({length:256},(u,f)=>Hs(f,0,56)*(1-Hs(f,212,255)));for(let u=0;u<c.height;u++)for(let f=0;f<c.width;f++){let d=RS((f+o)/e,(u+a)/t);if(!d)continue;let p=4*(u*c.width+f);for(let y=0;y<3;y++){let m=l[p+y];l[p+y]+=d*r[y]*h[m]}}return i.putImageData(c,o,a),!0}var IS=Uint8ClampedArray.from({length:256},(i,e)=>{let t=Math.max(0,e-119);return e-.74*t*t/(t+85)});function PS(i){for(let e=0;e<i.length;e+=4)if(i[e+3])for(let t=e;t<e+3;t++)i[t]=IS[i[t]]}function LS(i,e,t){let n=[8,64,Math.max(e,t)].map(s=>{let r=Math.ceil(e/s),o=new Float64Array(r*Math.ceil(t/s)*4);for(let a=0,c=0;a<t;a++)for(let l=0;l<e;l++,c+=4){let h=i[c+3];if(!h)continue;let u=4*(Math.floor(a/s)*r+Math.floor(l/s));o[u]+=i[c]*h,o[u+1]+=i[c+1]*h,o[u+2]+=i[c+2]*h,o[u+3]+=h}return{size:s,across:r,sums:o}});for(let s=0,r=0;s<t;s++)for(let o=0;o<e;o++,r+=4)if(!i[r+3])for(let{size:a,across:c,sums:l}of n){let h=4*(Math.floor(s/a)*c+Math.floor(o/a));if(l[h+3]){for(let u=0;u<3;u++)i[r+u]=l[h+u]/l[h+3];break}}}function _i(i){i&&(i.close?i.close():i.getContext&&(i.width=i.height=1))}var $u=new WeakSet;function bg(i,e){let t=i.map,n=!e,s=t?.image;if(!s||$u.has(t.source)||t.flipY||s.width<256||s.width>2048||s.width!==s.height||typeof document>"u")return;let{width:r,height:o}=s,a=document.createElement("canvas");a.width=r,a.height=o;try{let c=a.getContext("2d",{willReadFrequently:!0});if(!c)return;if(c.drawImage(s,0,0),n){let y=c.getImageData(0,0,r,o);PS(y.data),LS(y.data,r,o);let m=t.clone();m.isDataTexture=!0,m.source=new mn({data:y.data,width:r,height:o}),m.needsUpdate=!0,i.map=m,$u.add(m.source),t.dispose(),s.close?.();return}let l=CS(c,r,o),{position:h,uv:u}=e.attributes,f=Math.floor(o/2),d=c.getImageData(0,f,r,o-f),p={position:h.array,uv:u.array.map((y,m)=>m%2?2*y-f/o*2:y),index:e.index.array};if(dg(d.data,r,o-f,p))c.putImageData(d,0,f);else if(!l)return;t.image=a,t.needsUpdate=!0,$u.add(t.source),s.close?.()}catch(c){if(c.name!=="SecurityError")throw c}finally{t.image!==a&&(a.width=a.height=1)}}function Qu(i){let e=new Map,t=new Set;for(let n of["mesh_head","mesh_body"]){let s=i.getObjectByName(n)?.material;if(!s?.color||t.has(s))continue;t.add(s);let{color:r,map:o}=s;if(Math.max(r.r,r.g,r.b)<=1)continue;o?.image&&!e.has(o.source)&&e.set(o.source,NS(o,r));let a=e.get(o?.source);if(a)s.map=a,r.set(16777215);else for(let c of"rgb")r[c]=Math.min(1,r[c])}}function NS(i,e){let{width:t,height:n}=i.image,s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r?.drawImage(i.image,0,0);let o=r?.getImageData(0,0,t,n);if(!o?.data)return null;let a=new Ae,c=[..."rgb"].map(u=>Uint8ClampedArray.from({length:256},(f,d)=>(a.set(0).setRGB(d/255,0,0,"srgb"),a.r=Math.min(1,a.r*e[u]),Math.round(255*a.convertLinearToSRGB().r)))),l=o.data;for(let u=0;u<l.length;u+=4)for(let f=0;f<3;f++)l[u+f]=c[f][l[u+f]];r.putImageData(o,0,0);let h=i.clone();return h.source=new mn(s),h}function Sg(i){let e=i.model.children.find(s=>s.name.startsWith("mesh_hair-")),t=i.model.getObjectByName("mesh_body");e&&bg(e.material);let n=i.model.children.some(s=>/^mesh_(?:shorts-denim|base-shorts)$/.test(s.name));!i.clay&&!i.android&&n&&bg(t.material,t.geometry)}var wg={skin:{Porcelain:"#f4d6c8",Fair:"#f0c9ae",Light:"#e6b594","Light olive":"#dab389",Medium:"#d39a6c",Tan:"#bb8457",Deep:"#946042",Rich:"#6d4630",Deepest:"#4a3126"},iris:{"Dark brown":"#4a2412",Brown:"#66391c","Light brown":"#8a5a34",Amber:"#a8752e",Hazel:"#7d6a3a",Green:"#5b7a4c",Grey:"#7d8790",Blue:"#4a719c","Light blue":"#7a9fbf"},lips:{Rose:"#c4767a",Coral:"#dd7462",Red:"#b3262f",Berry:"#8a2f4a"},blush:{Pink:"#e8909c",Peach:"#ec9d78",Rose:"#cf7276"}},Cl=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),ki=(i,e,t)=>.3*i+.6*e+.1*t,Mi=(i,e,t)=>Math.min(t,Math.max(e,i)),zi=i=>(i=Mi(i,0,1),i*i*(3-2*i));function DS(i,e,{skin:t,lips:n,blush:s},r,{lips:o=1,stubble:a=!1}={}){let c=t?Cl(t):r,l=ki(...r),h=ki(...c);if(t){let p=h/l,y=Mi(p,.4,1.2);a&&p>1&&US(i,e,r,l,Mi((p-1)/.3,0,1));let m=1-.4*Mi((p-1)/1.5,0,1),g=Math.max(.02,Math.min(1.7,251/Math.max(...c)-1)),_=Float32Array.from({length:256},(v,M)=>{let b=M/l;return b<=1?b**(m+(1-m)*zi((.75-b)/.4)):1+g*(1-Math.exp((1-b)/g))});for(let v=0;v<i.length;v+=4){let M=ki(i[v],i[v+1],i[v+2]),b=_[Math.round(M)],S=M/l;for(let x=0;x<3;x++)i[v+x]=c[x]*b+y*(i[v+x]-r[x]*S)}}let u=t&&!n?.8*Mi((h/l-1.15)/.6,0,1):0;if(!n&&!s&&!u)return;let f=e/2048,d=(p,y,m,g,_)=>{for(let v=Math.ceil(p*f);v<=y*f;v++)for(let M=Math.ceil(m*f);M<=g*f;M++)_(4*((Math.round(1058*f)-v)*e+Math.round(1716*f)+M),Math.abs(v/f),M/f)};if(s){let p=Cl(s),y=ki(...p),m=.3+.35*Mi(1-h/190,0,1);d(-166,166,28,128,(g,_,v)=>{let M=m*zi(1-((_-96)/60)**2-((v-72)/46)**2);if(!M)return;let b=.97*ki(i[g],i[g+1],i[g+2])/y;for(let S=0;S<3;S++)i[g+S]+=M*(p[S]*b-i[g+S])})}if(n||u){let p=(M,b)=>{let S=M/48,x=140+1.5*S,w=o*(b<x?18+5*Math.exp(-(((M-12)/10)**2)):35);return zi((1-(S*S+((b-x)/w)**2))/.4)},y=0,m=0;d(-48,48,100,196,(M,b,S)=>{let x=p(b,S);y+=x*ki(i[M],i[M+1],i[M+2]),m+=x});let g=y/m,_=.5+.5*Mi(h/190,0,1),v=n?Cl(n).map(M=>M*_):c.map((M,b)=>M*[.86,.68,.67][b]);d(-48,48,100,196,(M,b,S)=>{let x=(u||.78)*p(b,S);if(!x)return;let w=Mi(ki(i[M],i[M+1],i[M+2])/g,.35,1.45);for(let A=0;A<3;A++)i[M+A]+=x*(v[A]*w-i[M+A])})}}var Rl=[[-90,162],[-59,186],[-44,221],[-39,221],[-23,190],[8,226]];function US(i,e,t,n,s){let r=e/2048;for(let o=Math.ceil(-245*r);o<=245*r;o++)for(let a=Math.ceil(-245*r);a<=50*r;a++){let c=Math.abs(o/r),l=a/r,h=Math.hypot(c,l);if(h<122||h>245)continue;let u=Math.atan2(l,c)*180/Math.PI,f=1;for(;f<Rl.length-1&&u>Rl[f][0];)f++;let[[d,p],[y,m]]=[Rl[f-1],Rl[f]],g=p+(m-p)*Mi((u-d)/(y-d),0,1),_=s*zi((h-122)/20)*zi((g+18-h)/18)*zi((12-u)/14);if(!_)continue;let v=4*((Math.round(1058*r)-o)*e+Math.round(1716*r)+a),M=ki(i[v],i[v+1],i[v+2])/n;if(M>=.98)continue;let b=1-(1-M)*.12;for(let S=0;S<3;S++)i[v+S]+=_*(t[S]*b-i[v+S])}}var OS=[[360.5,152.5],[147.5,363.5]];function FS(i,e,t){let n=e/512,s=Cl(t).map(o=>.7*o),r=68*n;for(let[o,a]of OS){let c=[],l=0,h=0;for(let u=Math.floor(a*n-r);u<=a*n+r;u++)for(let f=Math.floor(o*n-r);f<=o*n+r;f++){let d=Math.hypot(f-o*n,u-a*n)/n,p=4*(u*e+f),y=ki(i[p],i[p+1],i[p+2]),m=Math.max(zi((59.5-d)/4.5),zi((67.5-d)/4)*zi((122-y)/25));m&&(c.push([p,m,y]),d>17&&d<55&&(l+=y,h++))}for(let[u,f,d]of c){let p=Mi(d*h/l,0,2)**.8;for(let y=0;y<3;y++)i[u+y]+=f*(s[y]*p-i[u+y])}}}function BS(i,e,t){let{width:n,height:s}=i.image,r=e?.image||document.createElement("canvas");e||(r.width=n,r.height=s);let o=r.getContext("2d",{willReadFrequently:!0});if(!o)return null;o.drawImage(i.image,0,0);let a=o.getImageData(0,0,n,s);if(!a?.data)return null;t(a.data,n),o.putImageData(a,0,0);let c=e||i.clone();return e||(c.source=new mn(r)),c.needsUpdate=!0,c}function Tg(i,e,t){let n={};function s(r,o,a,c){let l=o.map(f=>i.getObjectByName(f)?.material).filter(f=>f?.map);if(!l.length)return;let h=n[r]??={key:"",map:l[0].map,next:null};if(h.key===a)return;let u=a?BS(h.map,h.next,c):null;if(!(a&&!u)){h.key=a;for(let f of l)f.map=u||h.map;u?h.map.dispose():h.next&&(h.next.dispose(),_i(h.next.image)),h.next=u}}return r=>{let{skin:o,lips:a,blush:c,iris:l}=r,h=t();h&&s("skin",["mesh_head","mesh_body"],o||a||c?[o,a,c].join():"",(u,f)=>DS(u,f,r,h,e)),h&&s("iris",["mesh_eyes"],l||"",(u,f)=>FS(u,f,l))}}var kS=[["Harbour salsa",104,"sasw"],["Night market",112,"wsps"],["Neon locks",116,"plhl"],["Sidewalk shuffle",120,"frhw"],["Swing exchange",108,"jgjp"],["Disco relay",132,"dfrs"],["Party rewind",144,"ydpd"],["Carnival lights",144,"asdh"],["Top rock rally",116,"fhfl"],["Ginga circle",132,"cgac"],["Midnight crossover",116,"jslp"],["Festival finale",136,"rhay"]].map(([i,e,t])=>({id:"Club"+i.replace(/ (.)/g,(n,s)=>s.toUpperCase()),label:i,bpm:e,order:t,seconds:1920/e})),aa=i=>kS.find(e=>e.id===i);var Ag={s:[.23,.17,.09,.053,.29,.47,.4,.3,.02],a:[.15,.22,.17,.066,.21,.66,.52,.38,.03],w:[.18,.26,.21,.055,.14,.52,.28,.2,.1],p:[.08,.09,.13,.038,.36,.6,.61,.45,.06],l:[.11,.15,.08,.044,.22,.85,.76,.35,.08],h:[.17,.26,.18,.05,.31,.45,.51,.2,.19],f:[.29,.22,.22,.05,.19,.45,.26,.16,.1],r:[.42,.38,.02,.025,.2,.27,.43,.34,.14],j:[.3,.16,.18,.06,.27,.77,.29,.76,.02],g:[.31,.23,.11,.048,.38,.48,.57,.27,.09],d:[.09,.15,.17,.06,.27,.63,.28,1.25,.01],y:[.08,.12,.1,.034,.1,.84,.17,1.45,0],c:[.32,.23,.21,.075,.42,.43,.76,.32,.23]};function Eg(i){let e=l=>i.joints.get(l)[0],t=e("Hips"),n=new je,s=new je,r=new k,o=new k(0,1,0),a=["Left","Right"].map((l,h)=>({sign:h?-1:1,arm:e(l+"Arm"),fore:e(l+"ForeArm"),thigh:e(l+"UpLeg"),shin:e(l+"Leg"),foot:e(l+"Foot"),rest:new je}));function c(l,h,u,f){l.parent.getWorldQuaternion(n).premultiply(s).invert(),r.set(h,u,f).normalize().applyQuaternion(n),o.set(0,1,0).applyQuaternion(l.quaternion),l.quaternion.premultiply(n.setFromUnitVectors(o,r))}return(l,h)=>{let u=(h*l.bpm/60%32+32)%32,f=Math.floor(u/8)%4,d=l.order[f],p=Ag[d],y=Ag[l.order[(f+1)%4]],m=ae.smoothstep(u%8,7,8),g=A=>p[A]+(y[A]-p[A])*m,_=u*Math.PI,v=Math.sin(_),M=Math.sin(_)**2,b=Math.sin(_/2),S=v+(Math.tanh(5*v)-v)*Math.sin(_/8)**2*+(d==="l"),x=i.home.y/.92;t.position.copy(i.home),t.position.x+=v*g(3)*x,t.position.y-=x*(.012+.033*M),t.rotateY(b*g(4)*.48),e("Spine").rotateX(g(8)*M).rotateZ(-v*g(3)*1.4),e("Spine1").rotateY(-g(4)*S),e("Head").rotateX(.07*M).rotateY(.13*v),i.model.getWorldQuaternion(s).invert();let w=1/0;for(let{sign:A,arm:T,fore:I,thigh:P,shin:C,foot:N,rest:L}of a){let O=Math.max(0,-A*v)**2,U=(d==="y"?Math.abs(b):Math.max(0,A*b))**2,X=U*g(7),B=A*S;c(T,A*(g(5)+.2*v*v),-.86+X+.22*B,g(6)-.31*B),c(I,A*(.18+.27*b-.32*U),-.18+X+.4*B,.69+.22*v),N.getWorldQuaternion(L);let V=-v*g(3)*1.18+A*O*g(2),F=O*g(0),z=.16+g(1)*O+.11*M;c(P,V,-1,z+F),c(C,V,-1,F-z),N.quaternion.copy(C.getWorldQuaternion(n).invert()).multiply(L),i.model.worldToLocal(N.getWorldPosition(r)),w=Math.min(w,r.y)}t.position.y+=ae.clamp(i.home.y+a[0].thigh.position.y-a[0].shin.position.length()-a[0].foot.position.length()+.007-w,-.09,.09)}}var Vs=14,nn=24,zS=.004,HS=[["Hand",.024],["HandThumb2",.013],["HandThumb3",.012],["HandIndex1",.016],["HandIndex2",.011],["HandIndex3",.011],["HandMiddle1",.016],["HandMiddle2",.011],["HandMiddle3",.011],["HandRing1",.015],["HandRing2",.011],["HandRing3",.011],["HandPinky1",.014],["HandPinky2",.01],["HandPinky3",.01]],VS=.02,GS=.022;function Rg(i){let{model:e,joints:t}=i,n=g=>t.get(g)?.[0],s=new k,r=new k,o=new k,a=new k,c=new k,l=new je,h=new je,u=new Pe,f=[{bone:n("Hips"),own:/^(Hips|Spine)$/},{bone:n("LeftUpLeg"),end:n("LeftLeg"),own:/^LeftUpLeg(Joint|Root|Twist)?$/},{bone:n("RightUpLeg"),end:n("RightLeg"),own:/^RightUpLeg(Joint|Root|Twist)?$/}],d=["Left","Right"].map(g=>({arm:n(g+"Arm"),points:HS.flatMap(([_,v])=>{let M=n(g+_);return M?[[M,v,/3$/.test(_)]]:[]})}));if(f.some(g=>!g.bone)||d.some(g=>!g.arm||g.points.length<4))return null;for(let g of f)Object.assign(g,{axis:new k,e:new k,f:new k,inverse:new Pe,reach:new Float32Array(Vs*nn)});function p(){let g=e.getObjectByName("mesh_body")??e.children.find(_=>_.isSkinnedMesh);for(let _ of f){let v=_.end?_.end.position.length():.36;_.end?_.axis.copy(_.end.position).normalize():_.axis.set(0,1,0).transformDirection(u.multiplyMatrices(g.skeleton.boneInverses[g.skeleton.bones.indexOf(_.bone)],g.bindMatrix)),_.low=_.end?-.06:-.15,_.high=_.low+v+(_.end?.06:0),_.e.set(Math.abs(_.axis.x)<.7?1:0,0,Math.abs(_.axis.x)<.7?0:1).addScaledVector(_.axis,-_.axis.getComponent(Math.abs(_.axis.x)<.7?0:2)).normalize(),_.f.crossVectors(_.axis,_.e),_.reach.fill(0)}for(let _ of e.children){if(!_.isSkinnedMesh||!_.visible||/^mesh_(hair|head|eyes|brows|lashes|teeth|tongue|sneakers)/.test(_.name))continue;let{position:v,skinIndex:M,skinWeight:b}=_.geometry.attributes,{bones:S,boneInverses:x}=_.skeleton;if(!M||!b)continue;let w=S.map(I=>f.findIndex(P=>P.own.test(I.name))),A=f.map(I=>u.clone().multiplyMatrices(x[S.indexOf(I.bone)],_.bindMatrix)),T=[0,0,0];for(let I=0;I<v.count;I++){T.fill(0);for(let B=0;B<4;B++){let V=w[M.getComponent(I,B)];V>=0&&(T[V]+=b.getComponent(I,B))}let P=T.indexOf(Math.max(...T));if(T[P]<.45)continue;let C=f[P];s.fromBufferAttribute(v,I).applyMatrix4(A[P]);let N=(s.dot(C.axis)-C.low)/(C.high-C.low)*Vs-.5,L=s.dot(C.e),O=s.dot(C.f),U=Math.hypot(L,O),X=(Math.atan2(O,L)/Math.PI+1)*nn/2;for(let B of[Math.floor(N),Math.ceil(N)])if(B>=0&&B<Vs)for(let V of[Math.floor(X),Math.ceil(X)]){let F=B*nn+V%nn;C.reach[F]=Math.max(C.reach[F],U)}}}for(let{reach:_}of f)for(let v=0;v<2;v++){let M=_.slice(),b=(S,x)=>M[ae.clamp(S,0,Vs-1)*nn+(x+nn)%nn];for(let S=0;S<Vs;S++)for(let x=0;x<nn;x++){let w=(b(S-1,x)+b(S+1,x)+b(S,x-1)+b(S,x+1))/4;_[S*nn+x]=(b(S,x)+w)/2}}}function y(g,_,v,M,b){s.copy(_).applyMatrix4(g.inverse);let S=s.dot(g.axis),x=Math.min(S-g.low,g.high-S);if(x<=0)return 0;let w=s.dot(g.e),A=s.dot(g.f),T=Math.hypot(w,A),I=ae.clamp((S-g.low)/(g.high-g.low)*Vs-.5,0,Vs-1.001),P=(Math.atan2(A,w)/Math.PI+1)*nn/2,C=Math.floor(I),N=I-C,L=Math.floor(P)%nn,O=P-Math.floor(P),U=(L+1)%nn,X=(1-N)*((1-O)*g.reach[C*nn+L]+O*g.reach[C*nn+U])+N*((1-O)*g.reach[(C+1)*nn+L]+O*g.reach[(C+1)*nn+U]);if(!X)return 0;let B=X+v+zS-T+M;return B<=0?0:(M&&(B=B<2*M?B*B/(4*M):B-M),B*=ae.smoothstep(x,0,.03),b.copy(g.e).multiplyScalar(w).addScaledVector(g.f,A).normalize().transformDirection(g.bone.matrixWorld),B)}let m=!0;return{refresh(){m=!0},apply(){m&&(p(),m=!1),e.updateWorldMatrix(!0,!0);let g=e.getWorldScale(r).x;for(let _ of f)_.inverse.copy(_.bone.matrixWorld).invert();for(let{arm:_,points:v}of d)for(let M=0;M<4;M++){let b=0;o.set(0,0,0);for(let[S,x,w]of v){a.setFromMatrixPosition(S.matrixWorld),w&&a.add(c.copy(a).sub(r.setFromMatrixPosition(S.parent.matrixWorld)).setLength(VS*g));for(let A of f){let T=y(A,a,x,M?0:GS,c);T&&(b=Math.max(b,T),o.addScaledVector(c,T*T))}}if(b<5e-4||!o.lengthSq())break;o.setLength(Math.min(b,.09)*g),r.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(v[0][0].matrixWorld).sub(r),c.copy(a).add(o).normalize(),a.normalize(),_.parent.getWorldQuaternion(h),l.setFromUnitVectors(a,c),_.quaternion.premultiply(h.clone().invert().multiply(l).multiply(h)),_.updateWorldMatrix(!1,!0)}}}}async function Cg(i,e){let[t,n]=await Promise.all([zs(Pn(e).body),zs(Pn(e).moves)]);i.home=i.joints.get("Hips")[0].position.clone(),i.fit=vg(i,t,e);let s=new $t,r=[];for(let[b,S]of i.joints.values()){let x=new wt;x.name=b.name,x.position.copy(b.position),x.quaternion.copy(S),s.add(x),r.push([b,x])}let o=new Do(s),a={},c=i.joints.get("Hips")[0],l=i.home.clone(),h=new Map;for(let[b,[S,x]]of i.joints)h.set(b,x);for(let[b,S]of Object.entries(JSON.parse(new TextDecoder().decode(n)))){let x=[];for(let[w,A,T,I]of S){if(!h.has(w)||w.endsWith("Eye"))continue;let P=A==="rotation",C=P?Kn:hi;x.push(new C(w+(P?".quaternion":".position"),T,I))}a[b]=o.clipAction(new ui(b,-1,x))}let u=Eg(i),f=Rg(i);i.refreshReach=()=>f?.refresh();let d=new je,p=new je,y=new je,m=new k,g=new k;function _(b,S,x,w,A){let T=i.joints.get(b)[0],I=i.joints.get(S)[0];T.parent.getWorldQuaternion(d).invert(),g.set(x,w,A).normalize().applyQuaternion(p).applyQuaternion(d),m.copy(I.position).normalize().applyQuaternion(T.quaternion),T.quaternion.premultiply(y.setFromUnitVectors(m,g))}let v=null;function M(){o.stopAllAction();for(let[b,S]of i.joints.values())b.quaternion.copy(S);c.position.copy(i.home),v=null}i.stopMotion=M,i.playMotion=(b,S,x,w)=>{let A=aa(b),T=A||["Dance","Wave","Sing"].includes(b),I=a[T?b==="Sing"?"Talk":"Idle":b];if(!I)return;if(v!==I&&(I.reset().play(),v&&x&&!A?I.crossFadeFrom(v,.19,!1):v&&v.stop(),v=I),A)I.stopFading().setEffectiveWeight(1),I.time=0,o.update(0);else if(x)w!=null&&(I.time=w*I.getClip().duration-x),o.update(x);else{let N=I.getClip().duration,L=N>4?S:S/4*Math.max(1,Math.round(4/N))*N,O=L%N;I.time=L&&!O?N:O,o.update(0)}for(let[N,L]of r)N.name.endsWith("Eye")||N.quaternion.copy(L.quaternion);c.position.copy(s.getObjectByName("Hips").position).sub(l).multiplyScalar(i.home.y/l.y).add(i.home);let P=S*Math.PI*2,C=(N,L,O,U)=>i.joints.get(N)[0].rotateX(L).rotateY(O).rotateZ(U);if(A&&u(A,S),(b==="Dance"||b==="Wave")&&i.model.getWorldQuaternion(p),b==="Dance"){let N=Math.sin(P);c.position.x+=N*.065,c.position.y-=.045*Math.sin(P*2)**2,C("Spine",0,.22*N,-.12*N);for(let L of["Left","Right"]){let O=L==="Left"?1:-1,U=O*N;_(L+"Arm",L+"ForeArm",O*(.53+.23*U),-.75+.26*U,.24-.38*U),_(L+"ForeArm",L+"Hand",O*(.18+.29*U),-.52+.37*U,.61+.16*Math.cos(P))}}b==="Wave"&&(_("RightArm","RightForeArm",-.82,-.08,.5),_("RightForeArm","RightHand",.32*Math.sin(2*P),1,.25)),b==="Sing"&&C("Head",.05*Math.sin(P),.09*Math.cos(P*.5),0),!A&&b!=="Dance"&&b!=="Custom"&&f?.apply()},i.seatedPose=()=>{let b=Array.from(i.joints.values(),([S])=>[S,S.quaternion.clone()]);for(let[S,x]of i.joints.values())S.quaternion.copy(x);for(let S of a.SitIdle.getClip().tracks){let[x,w]=S.name.split(".");w==="quaternion"&&i.joints.get(x)[0].quaternion.fromArray(S.createInterpolant().evaluate(0)).normalize()}return()=>{for(let[S,x]of b)S.quaternion.copy(x);i.model.updateMatrixWorld(!0)}},i.hasMotion=b=>!!aa(b)||!!a[b]||["Wave","Dance","Sing"].includes(b),i.setCustom=b=>{M();let S=b.tracks.filter(x=>x.name.endsWith(".quaternion")&&h.has(x.name.split(".")[0]));if(S.length<6)throw Error("A compatible rig is required");a.Custom&&o.uncacheAction(a.Custom.getClip()),a.Custom=o.clipAction(new ui("Custom",-1,S))}}function Il(i){i.updateMatrixWorld(!0);let e=i.getWorldQuaternion(new je);for(let[t,n]of[["Left",1],["Right",-1]])for(let[s,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=i.getObjectByName(t+s),a=i.getObjectByName(t+r).getWorldPosition(new k).sub(o.getWorldPosition(new k)).normalize(),c=o.parent.getWorldQuaternion(new je),l=new je().setFromUnitVectors(a,new k(n,0,0).applyQuaternion(e));o.quaternion.premultiply(c.clone().invert().multiply(l).multiply(c)),i.updateMatrixWorld(!0)}}function ef(i){Il(i);let e=new Set;i.traverse(t=>{if(!t.isSkinnedMesh)return;e.add(t.skeleton);let n=t.geometry,s=n.attributes.position,r=new k,o=!t.shade&&/^mesh_(tee-|base-top|body|android-)/.test(t.name),a=o&&sa([s.array,n.attributes.normal.array]);for(let c=0;c<s.count;c++)t.applyBoneTransform(c,r.fromBufferAttribute(s,c)),s.setXYZ(c,r.x,r.y,r.z);if(t.shade?t.shade():o&&(n.computeVertexNormals(),ks(a,n.attributes.normal.array)),t.material.normalMap&&n.index&&n.attributes.uv){n.computeTangents();let{normal:c,tangent:l}=n.attributes,h=new k;for(let u=0;u<l.count;u++)r.fromBufferAttribute(l,u).lengthSq()>.999||(r.fromBufferAttribute(c,u),Math.abs(r.x)<.9?h.set(1,0,0):h.set(0,0,1),h.cross(r).normalize(),l.setXYZW(u,h.x,h.y,h.z,1))}n.computeBoundingBox(),n.computeBoundingSphere()});for(let t of e)t.calculateInverses()}function WS(i,e){let t={},n={};function s(r,o){let a=i.nodes.findIndex(c=>c.name===o);if(a<0)throw Error("Missing "+o);t[r]={node:a}}for(let[r,o]of Object.entries({hips:"Hips",spine:"Spine",chest:"Spine1",upperChest:"Spine2",neck:"Neck",head:"Head"}))s(r,o);for(let r of["Left","Right"]){let o=r.toLowerCase();for(let[a,c]of Object.entries({Eye:"Eye",Shoulder:"Shoulder",UpperArm:"Arm",LowerArm:"ForeArm",Hand:"Hand",UpperLeg:"UpLeg",LowerLeg:"Leg",Foot:"Foot",Toes:"ToeBase"}))s(o+a,r+c);for(let a of["Thumb","Index","Middle","Ring","Little"])(a==="Thumb"?["Metacarpal","Proximal","Distal"]:["Proximal","Intermediate","Distal"]).forEach((l,h)=>s(o+a+l,r+"Hand"+(a==="Little"?"Pinky":a)+(h+1)))}for(let[r,o]of Object.entries({blink:{eyeBlinkLeft:1,eyeBlinkRight:1},blinkLeft:{eyeBlinkLeft:1},blinkRight:{eyeBlinkRight:1},happy:{mouthSmileLeft:.88,mouthSmileRight:.88,eyeSquintLeft:.24,eyeSquintRight:.24},aa:{jawOpen:.65,mouthOpenLips:.45},ih:{mouthStretchLeft:.45,mouthStretchRight:.45,jawOpen:.18},ou:{mouthPucker:.72,jawOpen:.21},ee:{mouthSmileLeft:.37,mouthSmileRight:.37,mouthOpenLips:.23},oh:{mouthFunnel:.64,jawOpen:.43}})){let a=[];if(i.nodes.forEach((c,l)=>{i.meshes[c.mesh]?.extras?.targetNames?.forEach((u,f)=>{o[u]&&a.push({node:l,index:f,weight:o[u]})})}),!a.length)throw Error("Missing expression "+r);n[r]={morphTargetBinds:a}}return{specVersion:"1.0",meta:{name:e,authors:["Bui Cong Nguyen"],licenseUrl:"https://vrm.dev/licenses/1.0/",avatarPermission:"everyone",commercialUsage:"personalNonProfit",allowRedistribution:!1,modification:"allowModification",otherLicenseUrl:"https://buicongnguyen.github.io/human-studio-community/EXPORT_LICENSE.md"},humanoid:{humanBones:t},expressions:{preset:n}}}function tf(i,e){let t=i.slice(0,20),n=new DataView(t),s=20+n.getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,s-20))),o=r.scenes[r.scene??0].nodes,a=r.nodes[o[0]];a.children&&!a.matrix&&!a.rotation&&!a.translation&&!a.scale&&(a.children=a.children.filter(h=>r.nodes[h].skin===void 0?!0:(o.push(h),!1))),(r.extensionsUsed??=[]).push("VRMC_vrm"),(r.extensions??={}).VRMC_vrm=WS(r,e);let c=new TextEncoder().encode(JSON.stringify(r)),l=new Uint8Array(Math.ceil(c.length/4)*4).fill(32);return l.set(c),n.setUint32(8,i.byteLength-s+20+l.length,!0),n.setUint32(12,l.length,!0),new Blob([t,l,new Uint8Array(i,s)],{type:"model/gltf-binary"})}function XS(i,e,t,n){let s=e.position,r=new Map,o=[],a=new Map,c=[];for(let d=0;d<s.length;d+=3){let p=[s[d],s[d+1],s[d+2]].map(y=>Math.round(y*1e4)).join();r.has(p)||r.set(p,d),o.push(r.get(p))}for(let d=0;d<e.index.length;d+=3)for(let p=0;p<3;p++){let y=o[e.index[d+p]],m=o[e.index[d+(p+1)%3]],g=y<m?y+","+m:m+","+y;a.set(g,a.has(g)?null:[y,m])}let l=(d,p)=>p>t-.16&&Math.abs(d)<n;for(let d of a.values()){if(!d||d.some(m=>!l(s[m]/.9,s[m+1])))continue;let[p,y]=d;c.push([s[p],s[p+2],s[y],s[y+2]])}function h(d){let p=i.position[3*d],y=i.position[3*d+1],m=i.position[3*d+2];if(!l(p,y))return null;let g=!1,_=1/0;for(let[v,M,b,S]of c){M>m!=S>m&&p<(b-v)*(m-M)/(S-M)+v&&(g=!g);let x=b-v,w=S-M,A=Math.min(1,Math.max(0,((p-v)*x+(m-M)*w)/(x*x+w*w||1)));_=Math.min(_,Math.hypot(p-v-A*x,m-M-A*w))}return g?0:_}if(c.length<8)return i.index;let u=Array.from({length:i.position.length/3},(d,p)=>h(p)),f=[];for(let d=0;d<i.index.length;d+=3){let p=[i.index[d],i.index[d+1],i.index[d+2]],y=p.map(m=>u[m]);(y.includes(null)||Math.max(...y)<=.035)&&f.push(...p)}return f}function Ig(i){let e=i.getObjectByName("mesh_body"),t=i.children.find(o=>/^mesh_tee-/.test(o.name));if(!e?.geometry.index||!t?.geometry.index)return;let n=o=>{let{bones:a,boneInverses:c}=e.skeleton;return c[a.findIndex(l=>l.name===o)].clone().invert().elements},s=({geometry:o})=>({position:o.attributes.position.array,index:o.index.array}),r=XS(s(e),s(t),n("Neck")[13],Math.abs(n("LeftArm")[12]));r.length<e.geometry.index.count&&e.geometry.setIndex(r)}var qS=new Float64Array(1),oR=new Int32Array(qS.buffer);function nf(i,e){if(e===uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Br||e===qo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Br)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Pg(i){let e=new Map,t=new Map,n=i.clone();return Lg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lg(i.children[n],e.children[n],t)}var Pl=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Ll(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ll(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);o=Oi.resolveURL(l,this.path)}else o=Oi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ir(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Fg){try{o[et.KHR_BINARY_GLTF]=new Tf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new cf;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new Af(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new Ef;break;case et.KHR_MESH_QUANTIZATION:o[u]=new Rf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function YS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function At(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},af=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Cs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Lo(h),l.distance=u;break;case"spot":l=new Po(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},cf=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Fe(r,r)}return Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Tt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],on),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],on),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Tt)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return At(this.parser,e,this.name)!==null?hn:null}extendMaterialParams(e,t){let n=At(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},bf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Sf=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Ll=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},wf=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hn.TRIANGLES&&l.mode!==Hn.TRIANGLE_STRIP&&l.mode!==Hn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let y=new Pe,m=new k,g=new je,_=new k(1,1,1),v=new _o(p.geometry,p.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,y.compose(m,g,_));let M=null;for(let b in c)if(b==="_COLOR_0"){let S=c[b];v.instanceColor=new Pi(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){let x=v.geometry;M=new yt,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),v.geometry=M}let S=c[b];M.setAttribute(b,new Pi(S.array,S.itemSize,S.normalized))}wt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Fg="glTF",ca=12,Ng={JSON:1313821514,BIN:5130562},Tf=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Ng.JSON){let l=new Uint8Array(e,ca+o,a);this.content=n.decode(l)}else if(c===Ng.BIN){let l=ca+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Af=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=If[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=If[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Zr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],m=c[p];m!==void 0&&(y.normalized=m)}u(d)},a,l,on,f)})})}},Ef=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rf=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Nl=class extends li{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,y=p-l,m=-2*d+3*f,g=d-f,_=1-m,v=g-f+u;for(let M=0;M!==a;M++){let b=o[y+M+a],S=o[y+M+c]*h,x=o[p+M+a],w=o[p+M]*h;r[M]=_*b+v*S+m*x+g*w}return r}},jS=new je,Cf=class extends Nl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return jS.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dg={9728:pt,9729:It,9984:rs,9985:Or,9986:Ls,9987:kn},Ug={33071:pn,33648:Ji,10497:oi},sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},If={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZS={CUBICSPLINE:void 0,LINEAR:Ii,STEP:Ci},rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ut({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),i.DefaultMaterial}function Gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function JS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $S(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function QS(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+of(t.attributes):e=i.indices+":"+of(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+of(i.targets[n]);return e}function of(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Pf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function e1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var t1=new Pe,Lf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new YS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new No(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ir(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Gs(r,a,s),vi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=sf[s.type],a=Zr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ke(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=sf[s.type],l=Zr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(_);v||(y=new l(a,g*d,s.count*d/h),v=new Sr(y,d/h),t.cache.add(_,v)),m=new wr(v,c,f%d/h,p)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),m=new ke(y,c,p);if(s.sparse!==void 0){let g=sf.SCALAR,_=Zr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new _(o[1],v,s.sparse.count*g),S=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new ke(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=b.length;x<w;x++){let A=b[x];if(m.setX(A,S[x*c]),c>=2&&m.setY(A,S[x*c+1]),c>=3&&m.setZ(A,S[x*c+2]),c>=4&&m.setW(A,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Dg[f.magFilter]||It,h.minFilter=Dg[f.minFilter]||kn,h.wrapS=Ug[f.wrapS]||oi,h.wrapT=Ug[f.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pt&&h.minFilter!==It,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let y=d;t.isImageBitmapLoader===!0&&(y=function(m){let g=new Dt(m);g.needsUpdate=!0,d(g)}),t.load(Oi.resolveURL(f,r.path),y,void 0,p)})})}let u=h.then(function(f){return l===!0&&a.revokeObjectURL(c),vi(f,o),f.userData.mimeType=o.mimeType||e1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Rr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ws,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ut}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=_t);let h=r.alphaMode||rf.OPAQUE;if(h===rf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===rf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==xn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xn){let u=r.emissiveFactor;a.emissive=new Ae().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==xn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gs(s,u,r),u})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Og(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=QS(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Og(new yt,l,t),l.mode===Hn.TRIANGLE_STRIP?f=f.then(d=>nf(d,qo)):l.mode===Hn.TRIANGLE_FAN&&(f=f.then(d=>nf(d,Br))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?KS(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],m=o[d],g,_=l[d];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,M=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");v&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&M?new ln(y,_):new cn(y,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Hn.LINES)g=new Er(y,_);else if(m.mode===Hn.LINE_STRIP)g=new Ts(y,_);else if(m.mode===Hn.LINE_LOOP)g=new Mo(y,_);else if(m.mode===Hn.POINTS)g=new vo(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&$S(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),vi(g,r),m.extensions&&Gs(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Gs(s,u[0],r),u[0];let f=new $t;r.extensions&&Gs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(ae.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Pe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new yo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],y=d.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],y=u[3],m=u[4],g=[];for(let v=0,M=f.length;v<M;v++){let b=f[v],S=d[v],x=p[v],w=y[v],A=m[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let T=n._createAnimationTracks(b,S,x,w,A);if(T)for(let I=0;I<T.length;I++)g.push(T[I])}let _=new ui(r,void 0,g);return vi(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,t1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new k().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Tr:l.length>1?h=new $t:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),vi(h,r),r.extensions&&Gs(n,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new $t;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Gs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(Pg(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof gn||f instanceof Dt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ls[r.path]===ls.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(ls[r.path]){case ls.weights:h=Di;break;case ls.rotation:h=Kn;break;case ls.translation:case ls.scale:h=hi;break;default:switch(n.itemSize){case 1:h=Di;break;case 2:case 3:default:h=hi;break}break}let u=s.interpolation!==void 0?ZS[s.interpolation]:Ii,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let y=new h(c[d]+"."+ls[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Pf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Kn?Cf:Nl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function n1(i,e,t){let n=e.attributes,s=new an;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let h=Pf(Zr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=Pf(Zr[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Qt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Og(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=If[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),vi(i,e),n1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?JS(i,e.targets,t):i})}function Bg(i){i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function la(i){return i.isMeshStandardMaterial&&!i.metalness&&!i.isMeshPhysicalMaterial&&(i.onBeforeCompile=Bg),i}function i1(i){Bg(i),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  reflectedLight.directSpecular *= 0.22;
  reflectedLight.indirectSpecular *= 0.22;
  reflectedLight.directDiffuse *= 0.84;
  reflectedLight.indirectDiffuse *= 1.08;`)}function Dl(i){return i.metalness=0,i.roughness=.88,i.alphaToCoverage=!1,i.onBeforeCompile=i1,i}function s1(i,e){let t=Math.atan2(i.x,i.z),n=Math.atan2(i.y,Math.hypot(i.x,i.z)),s=Math.PI/180,r=1-ae.smoothstep(Math.max(Math.abs(t),Math.abs(n)),24*s,35*s);return e.set(-ae.clamp(n,-15*s,15*s)*r,ae.clamp(t,-25*s,25*s)*r,0,"YXZ")}function kg(i){return/^mesh_tee-(fitted|cropped|plain)$/.test(i)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(i)?"body":"other"}var Vn=i=>Math.exp(-i*i);function r1(i,e){let t=new Ae(e);for(let n of"rgb")i[n]=ae.clamp(i[n]/t[n],.12,2.4);return i}async function Ul(i){let e=new Pl,t=Pn(i),s=(typeof i=="string"?await e.loadAsync(i):await e.parseAsync(i,"")).scene,r=new $t,o=new $t;t&&Ig(s),r.add(o),o.add(s);let a=(s.getObjectByName("Body")||s.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let c=new Uo(s);c.material.depthTest=!1,c.renderOrder=10,c.matrix=new Pe,c.matrixAutoUpdate=!0;let l=[],h=[],u=[],f=new Set,d=s.getObjectByName("mesh_eyes"),p=d?d.geometry.boundingBox.getCenter(new k).y:1.565,y=new Ut({color:12695978,side:_t}),m=new xn({color:2245447,wireframe:!0}),g=new Map(a.map(F=>[F.name,[F,F.quaternion.clone()]])),_=new je,v=new Zn;function M(F,z,q,G){let[$,K]=g.get(F);$.quaternion.copy(K).premultiply(_.setFromEuler(v.set(z,q,G)))}s.traverse(F=>{if(!F.isMesh)return;F.frustumCulled=!1;let z=kg(F.name);for(let $ of Object.values(F.material))$?.isTexture&&f.add($);t&&la(F.material),t&&F.name==="mesh_cornea"&&F.material.color.set(0),t&&F.name.startsWith("mesh_hair-")&&(Dl(F.material),t.hairTint&&F.material.color.set(t.hairTint)),t?.jersey&&z==="shirt"?c1(F,t.jersey,t.family==="male"):F.name==="mesh_shorts-denim"&&t?.jersey?(F.material.map=null,F.material.color.set(14476011)):z==="shirt"&&typeof i=="string"&&(F.material.map=null,F.material.color.set(t.color)),u.push([F,F.material]);let q=F.geometry.attributes.position;if(F.name.startsWith("mesh_")){F.morphTargetDictionary&&h.push(F),z!=="other"&&l.push([q,q.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(F.name)){l.push([q,q.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(F.name))return;let G=Array.from({length:4},()=>new Float32Array(q.array.length));for(let $=0;$<q.count;$++){let K=q.getX($),ie=q.getY($),oe=q.getZ($),we=Math.abs(K),Be=$*3;if(oe<.086)continue;let se=Vn((we-.03)/.019);if(F.name==="Lashes"||F.name==="Face"){let De=ie-1.565,Re=F.name==="Lashes"?1:se**.5*Vn(De/.012);G[0][Be+1]=-De*Re,G[0][Be+2]=.003*Re}(F.name==="Brows"||F.name==="Face")&&(G[1][Be+1]=.004*(F.name==="Brows"?1:se*Vn((ie-1.583)/.011)));let Me=Vn((ie-1.499)/.016)*Vn((we-.019)/.016);F.name==="Face"&&(G[2][Be+1]=.0048*Me,G[2][Be]=Math.sign(K)*.003*Me),["Brows","Lashes"].includes(F.name)||(G[3][Be+1]=-.008*ae.smoothstep(1.502-ie,0,.01)*Vn((ie-1.482)/.031)*Vn(K/.043))}F.geometry.morphAttributes.position=G.map($=>new ke($,3)),F.geometry.morphTargetsRelative=!0,F.updateMorphTargets(),h.push(F)});let b=[];for(let F of h)if(F.name.startsWith("mesh_")){let z=F.morphTargetDictionary;for(let[q,G,$]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])z[q]!=null&&b.push([F.morphTargetInfluences,z[q],G,$])}let S=h.filter(F=>!F.name.startsWith("mesh_")),x="0,0,0,0,0",w="Studio",A=[],T=new Set(["skin","iris"]),I;for(let[F,z]of u){let q=F.name.startsWith("mesh_hair-")?"hair":kg(F.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(F.name)?"bottom":null,G=/^mesh_(head|body)$/.test(F.name)?"skin":F.name==="mesh_eyes"?"iris":F.name.startsWith("mesh_brows-")?"brow":null;G&&A.push([G,z.color,z.color.clone()]),q&&A.push([q,z.color,z.color.clone()])}let P=u.slice(),C=[],N=g.get("Head")[0],L=N.getWorldQuaternion(new je).invert(),O=new k,U=new k,X=new je,B=new je,V={root:r,model:s,joints:g,skinBase:t?.skin==null?null:[16,8,0].map(F=>t.skin>>F&255),tint:F=>A.find(([,z])=>z===F.color)?.[2].clone(),recolor(F){for(let[,z,q]of A)z===F.color&&q.copy(z)},replaceSurface(F,z){P[P.findIndex(([q])=>q===F)]=[z,z.material]},addSurface(F){P.push([F,F.material]),C.push([F,F.material])},refreshSeat(){V.seatFit=Ku(s),V.refreshReach?.()},contact(F){N.getWorldQuaternion(B).multiply(L).invert();for(let z of["LeftEye","RightEye"]){let[q,G]=g.get(z);F.isPerspectiveCamera?F.getWorldPosition(U).sub(q.getWorldPosition(O)):F.getWorldDirection(U).negate(),X.setFromEuler(s1(U.applyQuaternion(B),v));let $=q.parent.getWorldQuaternion(_).premultiply(B).normalize();q.quaternion.copy($).invert().multiply(X).multiply($).multiply(G)}},applyStyle(F={}){V.portrait=yg(F.portrait,F.face),I??=Tg(s,t,()=>V.skinBase),V.finished&&I(F);for(let[z,q,G]of A)if(q.copy(G),F[z]){if(T.has(z))continue;q.set(F[z])}else if(F.portrait?.[z]){let $=new Ae(F.portrait[z]);z==="iris"&&$.multiplyScalar(1/Math.max(.04,$.r,$.g,$.b)),z==="skin"&&t?.skin!=null&&r1($,t.skin),q.lerp($,z==="iris"?.16:z==="skin"?.35:.55)}},dispose(){c.dispose();let F=new Set,z=new Set,q=new Set([y,m]);for(let[G,$]of[...u,...C]){F.add(G.geometry),q.add($),G.skeleton&&z.add(G.skeleton);for(let K of Object.values($))K?.isTexture&&f.add(K)}for(let G of[F,q,f,z])for(let $ of G)$.dispose();for(let G of f)_i(G.image)},pose(F,z,q){let[G,$,K,ie,oe,we,Be]=F;V.fit&&V.fit(q.profile||{}),V.playing&&!V.hasMotion(q.move)&&(V.stopMotion(),V.playing=!1);let se=q.zoom;if(o.scale.setScalar(se?7:2.4),s.position.y=se?-((V.eye??p)-.035):-.86,o.position.y=.25,q.rig&&!c.parent&&s.add(c),!q.rig&&c.parent&&c.removeFromParent(),w!==q.mode){w=q.mode;for(let[Ye,Xe]of P)Ye.material=q.mode==="Clay"?y:q.mode==="Wire"?m:Xe}let Me=q.shape.join();if(!V.fit&&Me!==x){x=Me;let[Ye,Xe,dt,lt,qt]=q.shape;for(let[St,Ot]of l){for(let vt=0;vt<St.count;vt++){let Ft=vt*3,Y=Ot[Ft],Bt=Ot[Ft+1],mt=Ot[Ft+2],gt=1-ae.smoothstep(Math.abs(Y),.17,.31),de=(Xe*Vn((Bt-1.24)/.089)+dt*Vn((Bt-1.035)/.085)+lt*Vn((Bt-.88)/.085))*gt,Et=qt*Vn((Bt-.51)/.25)*gt;St.setXYZ(vt,Y*(1+de+Ye*Vn((Bt-1.35)/.09)*ae.smoothstep(Math.abs(Y),.06,.15))+Et*(Y-Math.sign(Y)*.094),Bt,mt+(mt-.023)*(de+Et))}St.needsUpdate=!0}}for(let[Ye,Xe,dt,lt]of b)Ye[Xe]=lt*(dt===7?q.pucker??0:dt===8?q.round??0:dt===9?q.spread??0:dt===10?q.squint??0:F[dt]);for(let Ye of S){let Xe=Ye.morphTargetInfluences;Xe[0]=$,Xe[1]=ie,Xe[2]=G,Xe[3]=K}let De=Math.sin(2*Math.PI*z),Re=q.move==="Walk"?De*.28:0;M("Head",0,(oe-.5)*.72,(we-.5)*.42),M("Spine1",0,q.move==="Sway"?.12*De:0,0);for(let[Ye,Xe]of[["Left",1],["Right",-1]])M(Ye+"Eye",0,q.gaze,0),M(Ye+"UpLeg",Xe*Re,0,0),M(Ye+"Leg",Math.max(0,-Xe*Re)*.92,0,0),M(Ye+"Arm",-Xe*Re,0,Xe*(q.move==="Reach"?Be*.85:0)),M(Ye+"ForeArm",0,0,Xe*(q.move==="Reach"?Be*.57:0)),V.level&&M(Ye+"Hand",0,0,0);if(V.level=q.move==="TPose",V.level&&Il(s),V.hasMotion?.(q.move)&&(V.playing=!0,V.playMotion(q.move,z,q.dt,q.phase),g.get("Head")[0].rotateY((oe-.5)*.72).rotateZ((we-.5)*.42),q.move==="Sing"&&q.pucker==null))for(let[Xe,dt,lt,qt]of b)lt===2&&(Xe[dt]=qt*(.18+.22*Math.sin(15*z)**2));V.seatFit?.(q.move==="SitIdle")}};return typeof i=="string"&&await Cg(V,i),V}var o1=1-27/512;function a1(i){let e=i.geometry.attributes.position,{skinIndex:t,skinWeight:n}=i.geometry.attributes,{bones:s,boneInverses:r}=i.skeleton,o=[],a=new k;for(let c of["Left","Right"]){let l=p=>new k().setFromMatrixPosition(r[s.findIndex(y=>y.name===c+p)].clone().invert()),h=l("Arm"),u=l("ForeArm").sub(h).normalize(),f=[];for(let p=0;p<e.count;p++){let y=0;for(let m=0;m<4;m++)s[t.getComponent(p,m)].name.startsWith(c+"Arm")&&(y+=n.getComponent(p,m));y>.5&&f.push([p,a.fromBufferAttribute(e,p).sub(h).dot(u)])}let d=f.reduce((p,[,y])=>Math.max(p,y),0);for(let[p,y]of f)y>d-.1&&Math.abs(e.getX(p))>.177&&(o[p]=ae.clamp(o1+(y-d+.042)*4,.8,.995))}return o}function c1(i,e,t){let n=e%2===0,s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=n?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let h of[0,256])r.save(),r.translate(h+128,0),r.font="italic bold 48px Georgia",r.fillText(h?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=n?"#157566":"#c84a31",r.font="bold "+(h?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),h?0:37,h?299:242),r.restore();let o=i.geometry.attributes.position,a=i.geometry.attributes.uv,c=i.geometry.boundingBox,l=t?null:a1(i);for(let h=0;h<o.count;h++){let u=o.getZ(h)>.01,f=o.getX(h),d=(o.getY(h)-c.min.y)/(c.max.y-c.min.y);if(!t&&d<.18&&(o.setY(h,o.getY(h)-.032*(1-d/.18)),o.setX(h,f*1.032),o.setZ(h,o.getZ(h)*1.045)),t){let p=ae.clamp(f,-.23,.23);a.setXY(h,u?.25+p:.75-p,Math.abs(f)>.155?.94:d);continue}a.setXY(h,(u?.25:.75)+ae.clamp(u?f:-f,-.235,.235),l[h]??d)}i.material.map=new As(s),i.material.map.colorSpace=Tt,i.material.color.set(16777215)}var Nf=/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/,zg=(i,e)=>na[Pn(i)?.id]?.includes(e?.bodyMode)?e.bodyMode:"human";async function Ol(i,e,t,n,s){let r=Pn(i),{outfit:o,shirt:a,bottom:c,bodyMode:l,...h}=e,[u,f]=await Promise.allSettled([zs(r[n]),t(i,h)]);if(u.status==="rejected"||f.status==="rejected")throw f.status==="fulfilled"&&f.value.dispose(),u.reason||f.reason;let d=f.value;try{s(d,u.value,r);for(let p of d.model.children)Nf.test(p.name)&&(p.visible=!1);return d}catch(p){throw d.dispose(),p}}function Fl(i,e,{reach:t,end:n=0,sunk:s=0}){let{model:r}=i,o=r.getObjectByName("mesh_body"),a=o.geometry.attributes,{position:c}=a,l=o.geometry.index.array,h=[],u=P=>e(c.getX(P),c.getY(P),c.getZ(P));for(let P=0;P<l.length;P+=3){let C=[l[P],l[P+1],l[P+2]];C.every(N=>Math.abs(c.getX(N))<t)&&C.some(N=>u(N)>-n)&&h.push(...C)}if(!h.length)throw Error("Missing throat");let f=[...new Set(h)],d=new Map(f.map((P,C)=>[P,C])),p=new yt;for(let[P,C]of Object.entries(a)){let N=new ke(new C.array.constructor(f.length*C.itemSize),C.itemSize,C.normalized);f.forEach((L,O)=>N.copyAt(O,C,L)),p.setAttribute(P,N)}p.setIndex(h.map(P=>d.get(P)));let y=f.map(P=>n?s*ae.smoothstep(-u(P),n*.35,n):0),m=[],g=P=>[c.getX(P),c.getY(P),c.getZ(P)].map(C=>Math.round(C*1e5)).join(),_=new Map;if(n){for(let N=0;N<h.length;N+=3)for(let L of h.slice(N,N+3))if(!(u(L)>-n))for(let O of h.slice(N,N+3)){let U=_.get(g(L)),X=B=>(u(B)-u(L))/Math.hypot(c.getX(B)-c.getX(L),c.getY(B)-c.getY(L),c.getZ(B)-c.getZ(L));u(O)>-n&&(U===void 0||X(O)>X(U))&&_.set(g(L),O)}f.forEach((N,L)=>{let O=_.get(g(N));O!==void 0&&m.push([L,N,O,(-n-u(N))/(u(O)-u(N))])});let{skinIndex:P,skinWeight:C}=p.attributes;for(let[N,L,O,U]of m){let X=new Map;for(let[F,z]of[[L,1-U],[O,U]])for(let q=0;q<4;q++){let G=a.skinIndex.getComponent(F,q);X.set(G,(X.get(G)||0)+a.skinWeight.getComponent(F,q)*z)}let B=[...X].sort((F,z)=>z[1]-F[1]).slice(0,4),V=B.reduce((F,[,z])=>F+z,0);for(let F=3,z=1;F>=0;F--){let[q,G]=B[F]||[0,0];P.setComponent(N,F,q),F?(C.setComponent(N,F,G/V),z-=C.getComponent(N,F)):C.setComponent(N,0,z)}}}let v=new ln(p,o.material),{position:M,normal:b}=p.attributes;v.name="mesh_neck",v.frustumCulled=!1,r.add(v),v.bind(o.skeleton,o.bindMatrix),i.addSurface(v),i.strip=()=>{for(let P of[...r.children])P.isSkinnedMesh&&!P.visible&&P.removeFromParent()};let S=r.getObjectByName("mesh_head").geometry.attributes,x=[];f.forEach((P,C)=>{for(let N=0;N<S.position.count;N++)if(Math.abs(S.position.getY(N)-c.getY(P))<1e-5&&Math.hypot(S.position.getX(N)-c.getX(P),S.position.getZ(N)-c.getZ(P))<1e-5){x.push([C,N]);break}});let w=new Map,A=new k,T=new k;f.forEach((P,C)=>{y[C]&&w.set(g(P),[...w.get(g(P))||[],C])});let I=[...w.values()];return v.follow=()=>{f.forEach((P,C)=>{b.copyAt(C,a.normal,P),M.copyAt(C,c,P)});for(let[P,C,N,L]of m)for(let[O,U]of[[M,c],[b,a.normal]])O.setXYZ(P,ae.lerp(U.getX(C),U.getX(N),L),ae.lerp(U.getY(C),U.getY(N),L),ae.lerp(U.getZ(C),U.getZ(N),L));for(let P of I){A.set(0,0,0);for(let C of P)A.add(T.fromBufferAttribute(b,C));A.normalize();for(let C of P)M.setXYZ(C,M.getX(C)-y[C]*A.x,M.getY(C)-y[C]*A.y,M.getZ(C)-y[C]*A.z)}for(let[P,C]of x)b.copyAt(P,S.normal,C);M.needsUpdate=b.needsUpdate=!0,p.computeBoundingBox(),p.computeBoundingSphere()},v}var l1="hs-android/1";var Gg=[{color:12831444,roughness:.34,metalness:.02},{color:2501684,roughness:.68,metalness:.08},{color:3528424,roughness:.4,metalness:0,emissive:1029323,emissiveIntensity:.55}],Wg=1/16e3,h1="ceramic,joint,accent",zl=["Left","Right"],Xg=["Thumb","Index","Middle","Ring","Pinky"],u1=["Hips","Spine","Spine1","Spine2",...zl.flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase",...Xg.flatMap(e=>[1,2,3].map(t=>"Hand"+e+t))].map(e=>i+e))],f1=/^(chest|waist|pelvis|neck|(Left|Right)(UpperArm|ForeArm|Thigh|Shin|Hand|Foot|(Thumb|Index|Middle|Ring|Pinky)[1-3]))$/,qg="Spine2,Neck,Head",Hg=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i),n=+t.at(-1);if(/^Hand.+[1-3]$/.test(t))return e+(n>1?t.slice(0,-1)+(n-1):"Hand");let s={Spine:"Hips",Spine1:"Spine",Spine2:"Spine1",Shoulder:"Spine2",UpLeg:"Hips",Arm:"Shoulder",ForeArm:"Arm",Hand:"ForeArm",Leg:"UpLeg",Foot:"Leg",ToeBase:"Foot"}[t];return/^(Hips|Spine)/.test(s)?s:e+s},d1=i=>{let[,e="",t]=/^(Left|Right)?(.+)$/.exec(i);return{Hips:"pelvis",Spine:"waist",Spine1:"waist",Spine2:"chest",Shoulder:"chest"}[t]??e+({Arm:"UpperArm",UpLeg:"Thigh",Leg:"Shin",ToeBase:"Foot",HandThumb1:"Hand"}[t]??t.replace(/^Hand(?=.)/,""))},Kr=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Ws=(i,e,t)=>Number.isFinite(i)&&i>=e&&i<=t,Bl=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length;function p1(i,{id:e,suffix:t},n){let s=i.subarray(0,131072).indexOf(10);if(s<2)throw Error("Broken android body");let r=JSON.parse(new TextDecoder().decode(i.subarray(0,s)));if(r?.format!==l1||r.id!==e||r.lod!==t||r.bones!==112||n.length!==112)throw Error("Wrong android body");m1(r,n);let o=r.counts.reduce((f,[d,p])=>f+d*15+p*2,0),a=i.slice(s+1);if(a.length<o)throw Error("Incomplete android body");if(a.length>o)throw Error("Broken android body");let c=r.joints.map(f=>n.indexOf(f)),l=0,h=(f,d)=>new f(a.buffer.slice(l,l+=d*f.BYTES_PER_ELEMENT)),u=r.counts.map(([f,d])=>({position:Float32Array.from(h(Int16Array,f*3),p=>p*Wg),index:h(Uint16Array,d),joint:h(Uint8Array,f*4),weight:h(Uint8Array,f*4),blend:h(Uint8Array,f)}));g1(r,u),x1(r,u);for(let f of u)f.joint=f.joint.map(d=>c[d]);return{...r,layers:u}}function m1(i,e){let t=(o,a)=>{throw Error("Wrong android "+o+(a?": "+a:""))};i.unit!==Wg&&t("scale"),(!Bl(i.joints,112)||i.joints.some(o=>!e.includes(o)))&&t("rig"),(!Bl(i.groups,64)||!i.groups.every(o=>f1.test(o)))&&t("groups"),(!Array.isArray(i.materials)||i.materials.join()!==h1)&&t("materials"),(!Array.isArray(i.counts)||i.counts.length!==Gg.length||!i.counts.every(o=>Array.isArray(o)&&o.length===2&&Kr(o[0],3,65535)&&Kr(o[1],3,6e5)&&o[1]%3===0))&&t("counts");let{front:n,back:s,reach:r}=i.neck||{};(!Ws(n,1.35,1.6)||!Ws(s,n,n+.05)||!Ws(r,.06,.1))&&t("neck"),(!Array.isArray(i.parts)||!Bl(i.parts.map(o=>o?.name),400))&&t("parts");for(let o of i.parts){let{name:a,side:c,kind:l,joints:h,groups:u,ranges:f,rings:d,pivot:p}=o;(!["plate","ball","sleeve"].includes(l)||!["","Left","Right"].includes(c)||!Bl(h,3)||!Array.isArray(u)||u.length!==2||!u.every(y=>Kr(y,0,i.groups.length-1))||!Array.isArray(f)||!f.length||p!==void 0&&!e.includes(p))&&t("part",a);for(let y of f){let[m,g]=i.counts[y?.[0]]||[];(!Array.isArray(y)||y.length!==5||!y.every(_=>Kr(_,0,6e5))||!m||y[1]+y[2]>m||y[3]+y[4]>g||y[4]%3)&&t("range",a)}(l==="sleeve"!=!!d||d&&(!Array.isArray(d)||d.length!==2||!Kr(d[0],2,64)||!Kr(d[1],3,128)||f.length!==1))&&t("rings",a)}}function g1(i,e){if(e.some(({joint:r})=>r.some(o=>o>=i.joints.length)))throw Error("Wrong joint");let t=e.map(({blend:r,index:o})=>({points:new Uint8Array(r.length),corners:new Uint8Array(o.length)})),n=new Set;for(let r of i.parts){let o=u=>{throw Error(u+": "+r.name)},a=r.kind!=="sleeve",c=r.joints.map(u=>i.joints.indexOf(u)),l=r.name==="NeckBoot";(c.includes(-1)||(l?a||r.joints.join()!==qg:r.joints.length!==(a?1:2)||r.joints.includes("Neck")||r.joints.includes("Head")))&&o("Wrong binding"),r.joints.some(u=>/^(Left|Right)/.test(u)&&!u.startsWith(r.side||"-"))&&o("Wrong side");let h=l||r.name==="Collar";r.groups.some((u,f)=>i.groups[u]!==(h?"neck":d1(r.joints[a?0:f])))&&o("Wrong group"),(r.kind==="ball"!=(r.pivot!==void 0)||a&&r.pivot&&Hg(r.pivot)!==r.joints[0]||!a&&!l&&Hg(r.joints[1])!==r.joints[0])&&o("Wrong neighbour"),r.kind==="plate"&&n.add(r.joints[0]);for(let[u,f,d,p,y]of r.ranges){let{joint:m,weight:g,index:_}=e[u];for(let w=f;w<f+d;w++){t[u].points[w]++&&o("Shared vertex");let A=0;for(let T=w*4;T<w*4+4;T++)A+=g[T],g[T]&&!c.includes(m[T])&&o("Wrong joint");(A!==255||a&&g[w*4]!==255)&&o("Wrong weights")}for(let w=p;w<p+y;w++)(t[u].corners[w]++||_[w]<f||_[w]>=f+d)&&o("Shared triangle");if(a)continue;let[v,M]=r.rings,b=(f+(v-1)*M)*4;(d!==v*M||m[f*4]!==c[0])&&o("Loose sleeve");for(let w=0;w<M*4;w+=4)(g[f*4+w]!==255||m[f*4+w]!==c[0])&&o("Loose sleeve");if(!l){for(let w=0;w<M*4;w+=4)(g[b+w]!==255||m[b+w]!==c[1])&&o("Loose sleeve");continue}let S,x=1;for(let w=0;w<v;w++){S=[0,0,0];for(let A=(f+w*M)*4;A<(f+(w+1)*M)*4;A+=4){let T=[0,0,0];for(let I=A;I<A+4;I++)g[I]&&(T[c.indexOf(m[I])]+=g[I]/255);(T[2]>.85||w===v-1&&T[0]>.85)&&o("Loose throat"),T.forEach((I,P)=>S[P]+=I/M)}(S[0]>x+.05||S[2]>.5)&&o("Loose throat"),x=S[0]}(S[1]<.2||S[0]<.05||S[2]<.02)&&o("Loose throat")}}if(t.some(r=>r.points.includes(0)||r.corners.includes(0)))throw Error("Unnamed geometry");let s=u1.find(r=>!n.has(r));if(s||!i.parts.some(r=>r.name==="NeckBoot"))throw Error("Missing part: "+(s||"NeckBoot"))}function x1(i,e){let t=r=>{let o=[1/0,1/0,1/0],a=o.map(c=>-c);for(let[c,l,h]of r)for(let u=l*3;u<(l+h)*3;u++){let f=e[c].position[u];o[u%3]=Math.min(o[u%3],f),a[u%3]=Math.max(a[u%3],f)}return[o,a.map((c,l)=>c-o[l])]},[n,s]=t(e.map(({blend:r},o)=>[o,0,r.length]));if(!Ws(n[1],-.02,.02)||!Ws(s[1],1.2,2)||!Ws(s[0],.6,2)||!Ws(s[2],.12,.6))throw Error("Wrong android size");for(let r of i.parts){let[,o]=t(r.ranges),[a,c,l]=o.sort((h,u)=>h-u);if(!(l<.8&&c>.002&&a>5e-4))throw Error("Flat part: "+r.name)}}function y1(i,e,t){let n=i.parts.find(d=>d.name==="NeckBoot"),[s,r]=n.ranges[0],[o,a]=n.rings,{position:c,joint:l,weight:h}=i.layers[s],u=qg.split(","),f=[];for(let d=r+(o-1)*a;d<r+o*a;d++){let p=1/0,y;for(let[b,S,x]of t)for(let w=0;w<b.count;w++){let A=(b.getX(w)-c[d*3])**2+(b.getY(w)-c[d*3+1])**2+(b.getZ(w)-c[d*3+2])**2;A<p&&(p=A,y=[S,x,w])}let m=[0,0,0],g=[0,0,0],[_,v,M]=y;for(let b=0;b<4;b++)h[d*4+b]&&(m[u.indexOf(e[l[d*4+b]])]+=h[d*4+b]/255),g[Math.max(0,u.indexOf(e[_.getComponent(M,b)]))]+=v.getComponent(M,b);f.push(m.reduce((b,S,x)=>b+Math.abs(S-g[x]),0)/2)}return{mean:f.reduce((d,p)=>d+p,0)/a,worst:Math.max(...f)}}var Xs=(i=0,e=0,t=0)=>new k(i,e,t),Of={UpperArm:["Arm","ForeArm"],ForeArm:["ForeArm","Hand"],Thigh:["UpLeg","Leg"],Shin:["Leg","Foot"]},Yg=["Spine","Spine1","Spine2"],_1=.045;for(let i of Xg)for(let e of[1,2,3])Of[i+e]=["Hand"+i+e,"Hand"+i+(e+1)];var M1=i=>/\d$/.test(i);function v1(i,e){let t=i.model.children.filter(h=>h.isSkinnedMesh&&Nf.test(h.name)),n=t[0].skeleton.bones.map(h=>h.name),s={},r=new Map,o={Left:[],Right:[]},a=[];for(let h of zl)for(let[u,[f]]of Object.entries(Of))s[h+u]=[h+f,[]];let c=new Map(Object.values(s)),l=h=>h.replace(/(Joint|Root|Twist|Tip)$/,"");for(let h of[...t,i.model.getObjectByName("mesh_head")]){let{position:u,skinIndex:f,skinWeight:d}=h.geometry.attributes;for(let p=0;p<u.count;p++){let y={};for(let S=0;S<4;S++){let x=l(n[f.getComponent(p,S)]);y[x]=(y[x]||0)+d.getComponent(p,S)}let m=[u,p],g=u.getY(p),_=Math.abs(u.getX(p));if(g>e.Neck.y-.09&&_<.1&&a.push(m),h.name==="mesh_head")continue;let[v,M]=Object.entries(y).sort((S,x)=>x[1]-S[1])[0];if(M>.6&&c.get(v)?.push(m),h.name.startsWith("mesh_sneakers")&&o[u.getX(p)>0?"Left":"Right"].push(m),["Hips",...Yg].reduce((S,x)=>S+(y[x]||0),0)>.5&&_<e.LeftArm.x*1.05&&g<e.LeftArm.y+.02){let S=Math.round(g/_1);r.has(S)||r.set(S,[]),r.get(S).push(m)}}}return{segments:s,shoes:o,neck:a,bands:[...r].filter(([,h])=>h.length>11).sort(([h],[u])=>h-u).map(([,h])=>h)}}var Df=i=>{let e=new Pe,t={};return i.bones.forEach((n,s)=>{t[n.name]=Xs().setFromMatrixPosition(e.copy(i.boneInverses[s]).invert())}),t},kl=([i,e],t=Xs())=>t.fromBufferAttribute(i,e),Uf=(i,e)=>{let t=i.sort((s,r)=>r-s),n=Math.max(2,Math.ceil(t.length*e));return t.slice(0,n).reduce((s,r)=>s+r,0)/n};function Vg(i,e){let t=Xs(),n={at:e,ends:{},girth:{},shoes:{},trunk:[]};for(let s of zl){for(let[d,[p,y]]of Object.entries(Of)){let m=s+d,g=i.segments[m][1],_=e[s+p],v=e[s+y]||_.clone().multiplyScalar(2).sub(e[s+p.slice(0,-1)+2]),M=v.clone().sub(_).normalize(),b=v.distanceTo(_),S=[0,0],x=[0,0],w=0;for(let T of g){let I=kl(T,t).sub(_).dot(M),P=t.addScaledVector(M,-I).length(),C=I>b/2?1:0;w=Math.max(w,I),S[C]+=P,x[C]++}let A=(S[0]+S[1])/g.length;n.girth[m]=[A,...S.map((T,I)=>M1(d)||x[I]<8?A:T/x[I])],n.ends[m]=[_,e[s+y]||_.clone().addScaledVector(M,w)]}let r=e[s+"Foot"],o=e[s+"ToeBase"],a=o.clone().sub(r).setY(0).normalize(),c=Xs(a.z,0,-a.x),l=[],h=[];for(let d of i.shoes[s])kl(d,t),l.push(t.dot(a)),h.push(t.dot(c));n.shoes[s]={along:a,across:c,u:[Math.min(...l),Math.max(...l)],w:[Math.min(...h),Math.max(...h)],y:r.y};let u=[e[s+"HandIndex1"].clone().sub(e[s+"Hand"]),e[s+"HandPinky1"].clone().sub(e[s+"Hand"])],f=["Index1","Middle1","Ring1","Pinky1"].reduce((d,p)=>d+n.girth[s+p][0]/4,0);n[s+"Palm"]=new Pe().makeBasis(...u,u[0].clone().cross(u[1]).normalize().multiplyScalar(f)).setPosition(e[s+"Hand"])}for(let s of i.bands){let r=[],o=[],a=[],c=0;for(let l of s)kl(l,t),c+=t.y/s.length,r.push(Math.abs(t.x)),o.push(t.z),a.push(-t.z);n.trunk.push([c,Uf(r,.12),Uf(o,.12),-Uf(a,.12)])}return n.neck=i.neck.map(s=>kl(s)),n}var Jr=(i,e,t)=>{let n=1;for(;n<e.length-1&&i>e[n];)n++;let s=(i-e[n-1])/(e[n]-e[n-1]);return t[n-1]+(t[n]-t[n-1])*s};function b1(i,e){let t={},n=g=>[i.at[g],e.at[g]];for(let[g,[_,v]]of Object.entries(i.ends)){let[M,b]=e.ends[g],S=v.clone().sub(_),x=b.clone().sub(M),w=S.length(),A=x.length()/w,[T,I,P]=e.girth[g].map((N,L)=>N/i.girth[g][L]),C=new je().setFromUnitVectors(S.normalize(),x.normalize());t[g]=N=>{let L=N.sub(_).dot(S),O=ae.lerp(I,P,ae.clamp(L/w,0,1));return N.addScaledVector(S,L*(A/O-1)).multiplyScalar(O).applyQuaternion(C).add(M)},t[g].scale=T}for(let g of zl){let _=e[g+"Palm"].clone().multiply(i[g+"Palm"].clone().invert());t[g+"Hand"]=S=>S.applyMatrix4(_),t[g+"Hand"].scale=e.girth[g+"Middle1"][0]/i.girth[g+"Middle1"][0];let v=i.shoes[g],M=e.shoes[g],b=(S,[x,w],[A,T])=>A+(S-x)*(T-A)/(w-x);t[g+"Foot"]=S=>{let x=b(S.dot(v.along),v.u,M.u),w=b(S.dot(v.across),v.w,M.w),A=S.y*M.y/v.y;return S.copy(M.along).multiplyScalar(x).addScaledVector(M.across,w).setY(A)}}let s=["LeftUpLeg",...Yg,"LeftArm","Neck"].map(n),[r,o]=[0,1].map(g=>s.map(_=>_[g].y)),a=i.trunk.map(g=>g[0]),c=(g,_)=>g.map(v=>v[_]),l=i.trunk.map((g,_)=>e.trunk[_][1]/g[1]),h=[2,3].map(g=>i.trunk.map((_,v)=>e.trunk[v][g]-_[g])),u=c(i.trunk,2),f=c(i.trunk,3),d=g=>ae.clamp(g,a[0],a.at(-1)),p=i.at.LeftArm,y=e.at.LeftArm,m=g=>{let _=d(g.y),v=Math.abs(g.x),M=Jr(_,a,u),b=Jr(_,a,f),S=ae.smoothstep(v,p.x*.55,p.x*.95)*ae.smoothstep(g.y,p.y-.13,p.y-.03),x=ae.lerp,w=(g.z-b)/(M-b);return g.set(x(g.x*Jr(_,a,l),g.x+Math.sign(g.x)*(y.x-p.x),S),x(Jr(g.y,r,o),g.y+y.y-p.y,S),x(g.z+x(Jr(_,a,h[1]),Jr(_,a,h[0]),w),g.z+y.z-p.z,S))};return t.chest=t.waist=t.pelvis=m,t.neck=(g,_)=>{for(let[v,M]of _)g.addScaledVector(e.neck[v],M).addScaledVector(i.neck[v],-M);return g},t}function S1(i,e,t=4){let n=[];i.forEach((r,o)=>{let a=r.distanceToSquared(e);(n.length<t||a<n.at(-1)[1])&&(n.push([o,a]),n.sort((c,l)=>c[1]-l[1]),n.length=Math.min(n.length,t))});let s=n.reduce((r,[,o])=>r+1/(o+1e-6),0);return n.map(([r,o])=>[r,1/(o+1e-6)/s])}var jg=(i,e,t)=>Ol(i,e,t,"android",(n,s,r)=>w1(n,p1(s,r,n.model.getObjectByName("mesh_body").skeleton.bones.map(o=>o.name))));function w1(i,e){let{model:t}=i,n=t.getObjectByName("mesh_body"),{skeleton:s}=n;i.fit({});let r=y1(e,s.bones.map(b=>b.name),["mesh_head","mesh_body"].map(b=>{let{position:S,skinIndex:x,skinWeight:w}=t.getObjectByName(b).geometry.attributes;return[S,x,w]}));if(r.mean>.2||r.worst>.4)throw Error("Loose throat");let o=v1(i,Df(s)),a=Vg(o,Df(s)),c=e.layers.map((b,S)=>{let x=new yt;x.setAttribute("position",new ke(b.position.slice(),3)),x.setAttribute("normal",new ke(new Float32Array(b.position.length),3)),x.setAttribute("skinIndex",new ke(b.joint,4)),x.setAttribute("skinWeight",new ke(b.weight,4,!0)),x.setIndex(new ke(b.index,1));let w=new ln(x,new Ut({name:"android-"+e.materials[S],side:_t,...Gg[S]}));return w.name="mesh_android-"+e.materials[S],w.frustumCulled=!1,w.position.copy(n.position),w.quaternion.copy(n.quaternion),w.scale.copy(n.scale),t.add(w),w.bind(s,n.bindMatrix),i.addSurface(w),w}),{front:l,back:h,reach:u}=e.neck,f=a.at.Neck.z+.01,d=Fl(i,(b,S,x)=>S-ae.lerp(h,l,ae.clamp((x-f)/.1+.5,0,1)),{reach:u}),p=new Map,y=i.fit,m=Xs(),g=Xs(),_=Xs(),v;function M(){let b=Vg(o,Df(s)),S=b1(a,b);for(let x of e.parts){let[w,A]=x.groups.map(T=>S[e.groups[T]]);for(let[T,I,P]of x.ranges){let{position:C,blend:N}=e.layers[T],L=c[T].geometry.attributes.position;for(let O=I;O<I+P;O++){if(m.fromArray(C,O*3),x.pivot)m.sub(a.at[x.pivot]).multiplyScalar(w.scale??1).add(b.at[x.pivot]);else{let U=T*1e6+O;(w===S.neck||A===S.neck)&&!p.has(U)&&p.set(U,S1(a.neck,m));let X=N[O]/255;g.copy(m),X<1&&w(m,p.get(U)),X&&m.lerp(A(g,p.get(U)),X)}L.setXYZ(O,m.x,m.y,m.z)}}}for(let{geometry:x}of c)x.attributes.position.needsUpdate=!0,x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere()}i.fit=b=>{let S=JSON.stringify([b,i.portrait]);S!==v&&(v=S,y(b),M(),d.follow())},i.android={shell:e,meshes:c,neck:d}}var T1="hs-clay/1",Zg=1/16e3,Bf=2e4,A1={name:"white-clay",color:13290701,roughness:.86,metalness:0,side:_t},Ff=(i,e,t)=>Number.isSafeInteger(i)&&i>=e&&i<=t,Kg=(i,e)=>Array.isArray(i)&&i.length>0&&i.length<=e&&i.every(t=>typeof t=="string")&&new Set(i).size===i.length,Jg=i=>/^(Left|Right)(?!Shoulder|UpLeg)/.exec(i)?.[1];function E1(i,{id:e,suffix:t},n,s){let r=i.subarray(0,16384).indexOf(10),o=_=>{throw Error("Wrong clay "+_)};if(r<2)throw Error("Broken clay body");let a=JSON.parse(new TextDecoder().decode(i.subarray(0,r)));(a?.format!==T1||a.id!==e||a.lod!==t||a.bones!==112||n.length!==112)&&o("body"),(a.unit!==Zg||a.step!==Bf)&&o("scale"),(!Kg(a.joints,112)||a.joints.some(_=>!n.includes(_)))&&o("rig"),(!Kg(a.controls,64)||a.controls.join()!==s.join())&&o("sliders");let{points:c,corners:l,rim:h,neck:u}=a;(!Ff(c,500,2e4)||!Ff(l,3e3,12e4)||l%3||!Ff(h,20,200))&&o("counts"),Math.abs(u?.at)<.1&&Array.isArray(u.line)&&u.line.length===5&&u.line[0]>1.2&&u.line[0]<1.7&&u.line.slice(1).every(_=>Math.abs(_)<.1)||o("neck");let f=c*3,d=f*2+l*2+c*8+f*2*2*s.length,p=i.slice(r+1);if(p.length<d)throw Error("Incomplete clay body");if(p.length>d)throw Error("Broken clay body");let y=0,m=(_,v)=>new _(p.buffer.slice(y,y+=v*_.BYTES_PER_ELEMENT)),g={...a,position:Float32Array.from(m(Int16Array,f),_=>_*Zg),index:m(Uint16Array,l),joint:m(Uint8Array,c*4),weight:m(Uint8Array,c*4),deltas:m(Int16Array,f*2*s.length)};return R1(g),C1(g),I1(g),g.joint=g.joint.map(_=>n.indexOf(a.joints[_])),g}function R1({position:i,index:e,points:t,rim:n}){let s=_=>{throw Error("Wrong clay surface: "+_)},r=new Map,o=Array.from({length:t},(_,v)=>v),a=_=>{for(;o[_]!==_;)_=o[_]=o[o[_]];return _},c=0;for(let _=0;_<e.length;_+=3){let v=[e[_],e[_+1],e[_+2]];(v.some(x=>x>=t)||new Set(v).size<3)&&s("triangle"),v.some(x=>x<n)!==_>=e.length-n*6&&s("collar");for(let x=0;x<3;x++){let w=v[x]*65536+v[(x+1)%3];r.has(w)&&s("direction"),r.set(w,!0),o[a(v[x])]=a(v[(x+1)%3])}let[M,b,S]=v.map(x=>x*3);c+=i[M]*(i[b+1]*i[S+2]-i[b+2]*i[S+1])+i[M+1]*(i[b+2]*i[S]-i[b]*i[S+2])+i[M+2]*(i[b]*i[S+1]-i[b+1]*i[S])}let l=new Map;for(let _ of r.keys()){let v=Math.floor(_/65536),M=_%65536;r.has(M*65536+v)||((v>=n||M>=n||l.has(v))&&s("opening"),l.set(v,M))}let h=0,u=0;do u=l.get(u),h++;while(u&&h<=n);(h!==n||l.size!==n)&&s("neck");let f=a(0);for(let _=0;_<t;_++)a(_)!==f&&s("pieces");let d=[1/0,1/0,1/0],p=d.map(_=>-_);i.forEach((_,v)=>{d[v%3]=Math.min(d[v%3],_),p[v%3]=Math.max(p[v%3],_)});let[y,m,g]=p.map((_,v)=>_-d[v]);Math.abs(d[1])<.001&&m>1.2&&m<2&&y>.6&&y<2&&g>.12&&g<.6&&c>.15&&c<1.2||s("size")}function C1({joint:i,weight:e,joints:t,points:n}){let s=a=>{throw Error("Wrong clay weights: "+a)},r=new Set;i.some(a=>a>=t.length)&&s("joint");for(let a=0;a<n;a++){let c=0,l=new Set,h=new Set;for(let u=a*4;u<a*4+4;u++){if(!e[u])continue;c+=e[u];let f=t[i[u]];if(e[u]>127&&r.add(f),e[u]<13)continue;Jg(f)&&l.add(Jg(f));let d=/Hand(Thumb|Index|Middle|Ring|Pinky)[23]/.exec(f);d&&h.add(d[1])}c!==255&&s("sum"),l.size>1&&s("sides"),h.size>1&&s("fingers")}let o=["Left","Right"].flatMap(a=>["Thumb","Index","Middle","Ring","Pinky"].flatMap(c=>[1,2,3].map(l=>a+"Hand"+c+l))).find(a=>!r.has(a));o&&s(o)}function I1({deltas:i,controls:e,points:t}){let n=t*6,s=.08*Bf;e.forEach((r,o)=>{let a=0;for(let c=o*n;c<(o+1)*n;c++)a=Math.max(a,Math.abs(i[c]));if(!a||a>s)throw Error("Wrong clay slider: "+r)})}var P1=({at:i,line:e},t,n)=>e.reduce((s,r,o)=>s+r*Math.cos(o*Math.atan2(t,n-i)),0);function L1({position:i,rim:e},t){let{position:n}=t.attributes,s=t.index.array,r=new k,o=new Cn,a=new k,c=[new k,new k,new k],l=new k;for(let h=0;h<e;h++)l.add(r.fromArray(i,h*3).divideScalar(e));for(let h=0;h<e;h++){r.fromArray(i,h*3),o.origin.set(l.x,r.y,l.z),o.direction.set(r.x-l.x+1e-5,0,r.z-l.z);let u=o.direction.length();o.direction.normalize();let f=0;for(let d=0;d<s.length;d+=3)c.forEach((p,y)=>p.fromBufferAttribute(n,s[d+y])),o.intersectTriangle(c[0],c[1],c[2],!1,a)&&(f=Math.max(f,a.distanceTo(o.origin)));if(!(f>u-.002&&f<u+.018))throw Error("Loose collar")}}var $g=(i,e,t)=>Ol(i,e,t,"clay",(n,s,r)=>{let{model:o}=n,a=o.getObjectByName("mesh_body"),{skeleton:c}=a,l=E1(s,r,c.bones.map(S=>S.name),n.sliders),{position:h,deltas:u,rim:f}=l,d=h.length,p=new yt,y=new ke(h.slice(),3);p.setAttribute("position",y),p.setAttribute("normal",new ke(new Float32Array(d),3)),p.setAttribute("skinIndex",new ke(l.joint,4)),p.setAttribute("skinWeight",new ke(l.weight,4,!0)),p.setIndex(new ke(l.index,1));let m=new ln(p,new Ut(A1));m.name="mesh_clay",m.frustumCulled=!1,m.position.copy(a.position),m.quaternion.copy(a.quaternion),m.scale.copy(a.scale),o.add(m),m.bind(c,a.bindMatrix),n.addSurface(m),n.fit({});let g=Fl(n,(S,x,w)=>x-P1(l.neck,S,w),{reach:.13,end:.012,sunk:.0045});g.follow(),L1(l,g.geometry);let{normal:_}=p.attributes,v=new yt;v.setAttribute("position",y),v.setAttribute("normal",_),v.setIndex(new ke(l.index.subarray(0,-f*6),1)),m.shade=()=>{v.computeVertexNormals();for(let S=0;S<f;S++)_.setXYZ(S,0,1,0)};let M=n.fit,b;n.fit=S=>{let x=JSON.stringify([S,n.portrait]);if(x===b)return;b=x,M(S);let w=[],A=1+(S.height||0)*75e-5,T=y.array;l.controls.forEach((I,P)=>{let C=S[I];C&&w.push([(P*2+ +(C>0))*d,Math.abs(C)/100/Bf])});for(let I=0;I<d;I++){let P=h[I];for(let[C,N]of w)P+=u[C+I]*N;T[I]=P*A}y.needsUpdate=!0,g.follow(),m.shade(),p.computeBoundingBox(),p.computeBoundingSphere()},n.clay={shell:l,mesh:m,neck:g}});var kf=.24,Qg=.007,e0=.022;function n0(i,e,t){let{model:n}=i,s=e.geometry,{position:r,normal:o}=s.attributes,a=n.getObjectByName("LeftUpLeg"),c=n.getObjectByName("RightUpLeg");if(!a||!c||!i.seatedPose)return null;let l=i.joints.get("LeftUpLeg")[1],h=i.joints.get("RightUpLeg")[1],u,f,d=0;return p=>{if(!p&&!d)return;let y=Math.min(l.angleTo(a.quaternion),h.angleTo(c.quaternion)),m=p?ae.smoothstep(y,.82,1.36):0;if(m!==d){if(!f){u=[r.array.slice(),o.array.slice()];let g=i.seatedPose();try{r.array.set(N1(n,e,t))}finally{g()}zn(s),f=[r.array.slice(),o.array.slice()]}d=m;for(let[g,_]of[r,o].entries()){let v=u[g],M=f[g];if(m===0||m===1)_.array.set(m?M:v);else for(let b=0;b<v.length;b++)_.array[b]=v[b]+m*(M[b]-v[b]);_.needsUpdate=!0}}}}var t0=new Pe;function zf(i,e,t){let{skinIndex:n,skinWeight:s}=i.geometry.attributes,{bones:r,boneInverses:o}=i.skeleton,a=t.elements.fill(0);for(let c=0;c<4;c++){let l=s.getComponent(e,c),h=n.getComponent(e,c);if(l){t0.multiplyMatrices(r[h].matrixWorld,o[h]);for(let u=0;u<16;u++)a[u]+=l*t0.elements[u]}}return t.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse)}function N1(i,e,t){i.updateMatrixWorld(!0);let{position:n,normal:s}=e.geometry.attributes,r=n.array,o=r.slice(),a=e.geometry.index.array,c=1/0;for(let A=1;A<r.length;A+=3)c=Math.min(c,r[A]);let l=new Pe,h=new k,u=new k,f=[],d=1/0;for(let[A,T]of t){let{position:I,normal:P}=A.geometry.attributes;for(let C of new Set(A.geometry.index.array)){let N=I.getY(C);N>c+(T?kf:0)||N<c-.22||Math.abs(I.getX(C))>.3||(zf(A,C,l),h.fromBufferAttribute(I,C).applyMatrix4(l),u.fromBufferAttribute(P,C).transformDirection(l),f.push(h.x,h.y,h.z,u.x,u.y,u.z),T&&(d=Math.min(d,h.y)))}}let p=new Map,y=[],m=[];for(let A=0;A<n.count;A++){let T=[0,1,2].map(I=>Math.round(r[3*A+I]*2e4)).join();p.has(T)||(p.set(T,p.size),m.push(A)),y[A]=p.get(T)}let g=m.map(()=>new Set);for(let A=0;A<a.length;A++){let T=y[a[A]],I=y[a[A%3===2?A-2:A+1]];T!==I&&(g[T].add(I),g[I].add(T))}let _=m.map(A=>1-ae.smoothstep(r[3*A+1]-c,kf*.65,kf)),v=m.flatMap((A,T)=>_[T]?[T]:[]),M=new Float32Array(3*m.length),b=new Float32Array(3*m.length),S=[];for(let A of v)zf(e,m[A],l),h.fromArray(r,3*m[A]).applyMatrix4(l).toArray(M,3*A);function x(A){let T=M[3*A]+b[3*A],I=M[3*A+1]+b[3*A+1],P=M[3*A+2]+b[3*A+2],C=1/0,N=0,L=0;u.set(0,0,0);for(let O of S[A])C=Math.min(C,(T-f[O])**2+(I-f[O+1])**2+(P-f[O+2])**2);for(let O of S[A]){let U=T-f[O],X=I-f[O+1],B=P-f[O+2],V=Math.exp((C-U*U-X*X-B*B)/(e0*e0));V<.002||(N+=V,L+=V*(U*f[O+3]+X*f[O+4]+B*f[O+5]),u.x+=V*f[O+3],u.y+=V*f[O+4],u.z+=V*f[O+5])}return u.normalize(),C>.01?1:L/N}function w(A){let T=x(A);if(T<Qg)for(let P=0;P<3;P++)b[3*A+P]+=Math.min(Qg-T,.02)*u.getComponent(P);let I=d+.002-M[3*A+1]-b[3*A+1];I>0&&(b[3*A+1]+=I)}for(let A=0;A<24;A++){if(A%6===0)for(let T of v){let I=M[3*T]+b[3*T],P=M[3*T+1]+b[3*T+1],C=M[3*T+2]+b[3*T+2],N=[],L=.0121;for(let U=0;U<f.length;U+=6)L=Math.min(L,(I-f[U])**2+(P-f[U+1])**2+(C-f[U+2])**2);let O=(Math.sqrt(L)+.03)**2;for(let U=0;U<f.length;U+=6)(I-f[U])**2+(P-f[U+1])**2+(C-f[U+2])**2<O&&N.push(U);S[T]=N}if(A<20){let T=b.slice();for(let I of v)for(let P=0;P<3;P++){let C=0;for(let N of g[I])C+=T[3*N+P];b[3*I+P]=_[I]*(.45*T[3*I+P]+.55*C/g[I].size)}}for(let T of v)w(T)}for(let A=0;A<n.count;A++){let T=y[A];_[T]&&(zf(e,A,l).invert(),h.set(M[3*T]+b[3*T],M[3*T+1]+b[3*T+1],M[3*T+2]+b[3*T+2]).applyMatrix4(l).toArray(o,3*A))}return o}var Hl=(i,e,t,n)=>Math.hypot(i[e]-t[n],i[e+1]-t[n+1],i[e+2]-t[n+2]);function i0({p:i,n:e,index:t}){let n=new Map,s=new Uint16Array(e),r=[];for(let h=0;h<e;h++){let u=[0,1,2].map(f=>Math.round(i[3*h+f]*1e5)).join();n.has(u)||(n.set(u,n.size),r.push(h)),s[h]=n.get(u)}let o=r.map(()=>new Set),a=new Map;for(let h=0;h<t.length;h++){let u=s[t[h]],f=s[t[h%3===2?h-2:h+1]];u!==f&&(o[u].add(f),o[f].add(u),a.delete(f+"/"+u)||a.set(u+"/"+f,[u,f]))}let c=new Map(a.values()),l=[];for(;c.size;){let h=[];for(let u=c.keys().next().value;c.has(u);){let f=c.get(u);c.delete(u),h.push(u),u=f}l.push(h)}return{point:s,first:r,near:o.map(h=>[...h]),loops:l}}function s0(i,e){let t=s=>s.reduce((r,o)=>r+i.p[3*e.first[o]+1],0)/s.length,n=[...e.loops].sort((s,r)=>t(s)-t(r));if(n.length!==4)throw Error("Invalid tank");return{hem:n[0],rims:n.slice(1)}}var D1=.032,U1=.024,O1=5;function r0(i,e){let t=i0(i),{first:n,near:s,point:r}=t,{p:o}=i,a=[],c=new Int8Array(n.length).fill(-1),{hem:l,rims:h}=s0(i,t),u=new Set(l);for(let y of[l,...h]){let m=y!==l&&y.some(v=>o[3*n[v]]>0)&&y.some(v=>o[3*n[v]]<0)?D1:U1,g=[0];for(let v=0;v<y.length;v++)g.push(g[v]+Hl(o,3*n[y[v]],o,3*n[y[(v+1)%y.length]]));let _=g.pop();y.forEach((v,M)=>{c[v]=0;let b=[],S=0;y.forEach((x,w)=>{let A=Math.abs(g[M]-g[w]),T=Math.min(A,_-A);if(T>3*m)return;let I=g[(w+y.length-1)%y.length],P=w+1<y.length?g[w+1]:_,C=Math.exp(-T*T/(2*m*m))*(P-(w?I:I-_))/2;b.push([x,C]),S+=C});for(let x of b)x[1]/=S;a.push([v,b])})}let f=[];for(let y=1,m=a.map(g=>g[0]);y<O1;y++){let g=[];for(let _ of m)for(let v of s[_])c[v]<0&&(c[v]=y,g.push(v));f.push(...m=g)}let d=n.map(()=>[]);r.forEach((y,m)=>d[y].push(m));let p=new Float32Array(3*n.length);return(y,m,g)=>{p.fill(0);let _=(v,M,b=0)=>{let S=0,x=0,w=0;for(let C of d[v])S+=m[3*C],x+=m[3*C+1],w+=m[3*C+2];let A=Math.hypot(S,x,w)||1,T=3*v,I=(p[T]*S+p[T+1]*x+p[T+2]*w)/(A*A),P=I-Math.max(0,I)*b+M*g/A;p[T]-=P*S,p[T+1]-=P*x,p[T+2]-=P*w};for(let[v,M]of a){for(let b=0;b<3;b++){let S=-y[3*n[v]+b];for(let[x,w]of M)S+=w*y[3*n[x]+b];p[3*v+b]=S}_(v,0,1)}for(let v=0;v<14;v++)for(let M of f)for(let b=0;b<3;b++){let S=0;for(let x of s[M])S+=p[3*x+b];p[3*M+b]=S/s[M].length}for(let v of f)_(v,0,1);for(let[v]of a)_(v,u.has(v)?0:e,1);for(let v of[...a.map(M=>M[0]),...f])for(let M of d[v])for(let b=0;b<3;b++)y[3*M+b]+=p[3*v+b]}}var F1=.034,B1=.1;function o0(i,e,t){let n=i0(t),{hem:s,rims:r}=s0(t,n),{p:o,normal:a,n:c}=t,l=m=>m.map(g=>3*n.first[g]),h=r.flatMap(l),u=l(s),f=new Uint8Array(e.n),d=1/0,p=-1/0;for(let m=1;m<o.length;m+=3)d=Math.min(d,o[m]),p=Math.max(p,o[m]);for(let m=0;m<e.n;m++){let g=3*m,_=e.p;if(_[g+1]<d||_[g+1]>p)continue;let v=.03,M=-1;for(let b=0;b<3*c;b+=3){if(Math.abs(o[b+1]-_[g+1])>v)continue;let S=Hl(_,g,o,b);S<v&&(v=S,M=b)}M<0||a[M]*e.normal[g]+a[M+1]*e.normal[g+1]+a[M+2]*e.normal[g+2]<.4||h.some(b=>Hl(_,g,o,b)<F1)||u.some(b=>Hl(_,g,o,b)<B1)||(f[m]=1)}let y=[];for(let m=0;m<i.length;m+=3)(!f[i[m]]||!f[i[m+1]]||!f[i[m+2]])&&y.push(i[m],i[m+1],i[m+2]);return Uint16Array.from(y)}function k1(i,e,t){let n=i.subarray(0,4096).indexOf(10),s=()=>{throw Error("Invalid sport outfit")};n<=0&&s();let r=JSON.parse(new TextDecoder().decode(i.subarray(0,n)));(r.version!==1||r.key!==e||r.controls.join()!==t.join()||r.parts.map(d=>d[0]).join()!=="body,base-top,shorts-denim,sneakers-white")&&s();let o=n+1;function a(d,p){let y=d.BYTES_PER_ELEMENT*p;(!Number.isSafeInteger(p)||p<=0||o+y>i.length)&&s();let m=new d(Uint8Array.from(i.subarray(o,o+y)).buffer);return o+=y,m}let c=a(Uint16Array,r.covered),l=0,h=r.parts.map(([d,p,y])=>{(!Number.isInteger(p)||p>15e3||y%3)&&s();let m=a(Uint16Array,y),g=a(Float32Array,p*3),_=a(Float32Array,p*3),v=a(Float32Array,p*2),M=a(Uint8Array,p*4),b=a(Uint16Array,p*4);(m.some(x=>x>=p)||M.some(x=>x>=112)||![g,v,_].every(x=>x.every(Number.isFinite)))&&s();for(let x=0;x<b.length;x+=4)b[x]+b[x+1]+b[x+2]+b[x+3]!==65535&&s();let S=l;return l+=g.length,{id:d,n:p,start:S,index:m,p:g,normal:_,uv:v,bone:M,weight:b}}),u=a(Int16Array,2*t.length*l);(o!==i.length||c.length%3||c.some(d=>d>=h[0].n))&&s();let{seam:f}=r;return(!f?.length||f.some(([d,p])=>!Number.isInteger(d)||d<0||d>=h[0].n||!Number.isInteger(p)||p<0))&&s(),{covered:c,parts:h,deltas:u,stride:l,seam:f}}function z1(i,e){let t=i.attributes.position.array,n=i.index.array,s=new Float32Array(t.length),r=new Uint16Array(t.length/3);for(let o=0;o<3;o++){s.fill(0),r.fill(0);for(let a=0;a<n.length;a++){let c=n[a],l=n[a%3===2?a-2:a+1];r[c]++,r[l]++;for(let h=0;h<3;h++)s[c*3+h]+=t[l*3+h],s[l*3+h]+=t[c*3+h]}for(let a=0;a<t.length;a+=3){let c=Math.abs(t[a])/e,l=t[a+1]/e,h=t[a+2]/e;if(!r[a/3]||h<.08||c>.154||l<1.07||l>1.36)continue;let u=.69*ae.smoothstep(h,.08,.135)*(1-ae.smoothstep(Math.abs(l-1.219),.061,.092))*(1-ae.smoothstep(c,.112,.154));for(let f=a;f<a+3;f++)t[f]+=u*(s[f]/r[a/3]-t[f])}}}async function a0(i,e,t){let n=e.id+e.suffix,s=i.sliders,{parts:r,covered:o,deltas:a,stride:c,seam:l}=k1(await zs(n+".sport"),n,s),{model:h}=i,u=h.getObjectByName("mesh_body"),f=t.footwear==="bare",d=h.getObjectByName("mesh_sneakers-white"),p=la(new Ut({side:_t,roughness:.79})),y=la(new Ut({side:_t,roughness:.83})),m=h.getObjectByName("mesh_head"),g=m.geometry.attributes,_=[u.material,p,y,d.material];if(l.some(([,L])=>L>=g.position.count))throw Error("Wrong head");for(let L of[...h.children])/^mesh_(body$|tee-|leggings-|base-shorts|shorts-|sneakers-)/.test(L.name)&&(L.removeFromParent(),(i.unworn??=new Set).add(L.geometry));let v=r.slice(0,f?3:4),M=[],b=o0(f?r[0].index:o,r[0],r[1]),S=r0(r[1],e.suffix?0:.0015);for(let[L,O]of v.entries()){let{index:U,p:X,normal:B,uv:V,bone:F,weight:z}=O,q=O.geo=new yt;q.setIndex(new ke(L?U:b,1)),q.setAttribute("position",new ke(X.slice(),3)),q.setAttribute("normal",new ke(B.slice(),3)),wl(q,X,B),q.setAttribute("uv",new ke(V,2)),q.setAttribute("skinIndex",new ke(new Uint16Array(F),4)),q.setAttribute("skinWeight",new ke(z,4,!0));let G=new ln(q,_[L]);G.name="mesh_"+O.id,G.frustumCulled=!1,G.bind(u.skeleton,u.bindMatrix),h.add(G),i.addSurface(G),M.push(G)}let x=i.fit,w=i.applyStyle;i.applyStyle=L=>{w(L),p.color.set(L.shirt||e.color||2452344),y.color.set(L.bottom||2371659)};let A=r[0].geo.attributes,T=r[2].p.reduce((L,O,U)=>U%3===1?Math.min(L,O):L,1/0);for(let[L,O]of l)for(let U of["skinIndex","skinWeight"])for(let X=0;X<4;X++)A[U].setComponent(L,X,g[U].getComponent(O,X));let I=new Map,P=L=>[0,1,2].map(O=>Math.round(g.position.getComponent(L,O)*2e4)).join();for(let[L,O]of l)(I.get(P(O))??I.set(P(O),[]).get(P(O))).push([1,3*L]);for(let L=0;L<g.position.count;L++)I.get(P(L))?.push([0,3*L]);let C=[...I.values()],N;return i.fit=L=>{x(L);let O=JSON.stringify([L,i.portrait]);if(O===N)return;N=O,L=ju(L);let U=[];s.forEach((z,q)=>{let G=L[z];G&&U.push([(2*q+ +(G>0))*c,Math.abs(G)/2e6])});let X=1+(L.height||0)*75e-5;for(let{geo:z,p:q,start:G,normal:$}of v){let K=z.attributes.position;if(Ju(K.array,q,a,G,U,X),K===A.position)for(let[ie,oe]of l)K.copyAt(ie,g.position,oe);if(K===A.position)for(let ie=0;ie<q.length;ie+=3){let oe=q[ie],we=q[ie+1],Be=q[ie+2],se=Math.sign(oe);if(Math.abs(oe)>.215)continue;let Me=(1-ae.smoothstep(Math.abs(oe),.107,.137))*(1-ae.smoothstep(Math.abs(we-1.211),.049,.092))*ae.smoothstep(Be,.046,.103);K.array[ie+2]-=.016*Me*X;let De=we-T,Re=ae.smoothstep(De,-.005,.069)*(1-ae.smoothstep(De,.13,.18));K.array[ie]-=.14*(oe-se*.1)*Re*X,K.array[ie+2]-=.13*(Be-.018)*Re*X;let Ye=ae.smoothstep(De,.115,.157)*(1-ae.smoothstep(De,.266,.35));K.array[ie]-=.158*oe*Ye*X,K.array[ie+2]-=.173*(Be-.012)*Ye*X}if(z===r[1].geo)for(let ie=0;ie<q.length;ie+=3){let oe=ae.smoothstep(q[ie+1]-T,.21,.28),we=ae.smoothstep(Math.abs(q[ie]),.075,.134)*(1-ae.smoothstep(Math.abs(q[ie+1]-1.2),.065,.12)),Be=e.suffix?ae.smoothstep(-q[ie+2],.03,.06)*ae.smoothstep(Math.abs(q[ie]),.06,.1)*ae.smoothstep(q[ie+1],1.18,1.24):0,se=((e.suffix?.005:.0022)*oe-.01*(1-oe)+we*.007+Be*.004)*X;for(let Me=ie;Me<ie+3;Me++)K.array[Me]+=$[Me]*se}z===r[1].geo&&Zu(K.array,X,L.support,!0),K.needsUpdate=!0,zn(z),ra(z),K===A.position&&ks(C,g.normal.array,A.normal.array)}z1(r[1].geo,X),S(r[1].geo.attributes.position.array,r[1].geo.attributes.normal.array,X),Tl(r[1].geo,r[2].geo,X),i.refreshSeat();let[B,V,F]=M;i.seatFit=n0(i,V,[[B,!1],[F,!0]])},i.applyStyle(t),i.fit({}),i}function H1(i,e,t,n,s,{gap:r=.0015,deep:o=.016}={}){let a=(g,_)=>new k(g[3*_],g[3*_+1],g[3*_+2]),c=new Cn,l=new k,h=[];for(let g=0;g<n.length;g+=3){let _=[0,1,2].map(M=>a(t,n[g+M])),v=_[0].clone().add(_[1]).add(_[2]).divideScalar(3);h.push({t:_,mid:v,size:Math.max(..._.map(M=>M.distanceTo(v)))+.03})}let u=({x:g,y:_,z:v})=>{let M=_-s.y,b=Math.abs(g-s.x)<.078;return M>.025||b&&(M>.008||M>-.055&&v<s.z-.012)},f=new Map,d=g=>{let _=g.toArray().map(M=>Math.round(M*1e5)).join();if(f.has(_))return f.get(_);let v=null;if(u(g)){c.direction.copy(g).sub(s).normalize(),c.origin.copy(g).addScaledVector(c.direction,-o);for(let{t:M,mid:b,size:S}of h){if(b.distanceToSquared(g)>S*S||!c.intersectTriangle(...M,!1,l))continue;let x=l.distanceTo(c.origin)-o;x<.03&&(v===null||x>v)&&(v=x)}}return f.set(_,v),v},p=new Map,y=g=>[0,1,2].map(_=>Math.round(i[3*g+_]*1e5)).join();for(let g=0;g<e.length;g+=3){let _=[e[g],e[g+1],e[g+2]],[v,M,b]=_.map(x=>a(i,x)),S=0;for(let x of[v,M,b,v.clone().lerp(M,.5),M.clone().lerp(b,.5),b.clone().lerp(v,.5),v.clone().add(M).add(b).divideScalar(3)]){let w=d(x);w!==null&&(S=Math.max(S,r-w))}S&&_.forEach((x,w)=>{d([v,M,b][w])!==null&&p.set(y(x),Math.max(p.get(y(x))||0,S))})}let m=new Float32Array(i.length);for(let g=0;g<i.length/3;g++){let _=p.get(y(g));if(!_)continue;let v=a(i,g).sub(s).normalize().multiplyScalar(-_);m.set(v.toArray(),3*g)}return m}function c0(i,e){if(!e?.suffix||e.family!=="male"||!i.moveParts)return;let t=a=>i.model.children.find(c=>c.name.startsWith(a))?.geometry,n=t("mesh_head"),s=t("mesh_hair-short"),r=t("mesh_eyes");if(!n||!s||!r)return;let o=r.boundingBox.getCenter(new k);o.x=0,o.z-=.09,i.moveParts({head:H1(n.attributes.position.array,n.index.array,s.attributes.position.array,s.index.array,o)})}var Xt=(i,e,t)=>Math.min(t,Math.max(e,i)),nt=(i,e,t)=>{let n=Xt((t-i)/(e-i),0,1);return n*n*(3-2*n)},qs=(i,e)=>Math.exp(-i*i-e*e),l0=(i,...e)=>as(e.map(t=>i[t][1])),Vf=()=>({arc:Array(13).fill(0),chin:0,lipY:0,noseY:0,nose:0,mouth:0,lips:0,eye:0,lid:0,tilt:0,brow:0,arch:0,tip:0});function h0(i,e,t=Vf(),n=1){let s=Xr(i);if(!s.supported)throw Error("Yaw too large for frontal fit");let r=$o(i),o=$o(e),a=i.points,c=e.points,l=(...y)=>l0(a,...y)-l0(c,...y),h=63,u=(y,m,g)=>Xt(t[y]+n*m,-g,g),f=(y,m,g)=>Xt(t[m]+n*h*(i.metrics[y]-e.metrics[y])*.5,-g,g);return{arc:t.arc.map((y,m)=>{let g=-1.3+m*.25;function _(b){let S=g*(g>0?b.at(-1)[1]/1.65:1),x=0,w=1;for(let A=0;A<10;A++){let T=(x+w)/2;Us(b,T)[1]<S?x=T:w=T}return Us(b,(x+w)/2)[0]}let v=g<-.4?.5:g>1.3?.6:1,M=Xt((_(r)-_(o))*h,-6,6);return Xt(y+n*M*v,-6,6)}),chin:s.jaw?u("chin",l(152)*h,7.2):0,lipY:s.jaw?u("lipY",l(13,14)*h*.85,4.2):0,noseY:u("noseY",l(2,98,327)*h*.75,2.6),nose:f(3,"nose",2.1),mouth:s.jaw?f(4,"mouth",3.4):0,lips:s.jaw?f(5,"lips",1.45):0,eye:f(6,"eye",1.35),lid:s.eye?u("lid",(l(145,374)-l(159,386))*h*.24,.62):0,tilt:u("tilt",(l(33,263)-l(133,362))*h*.34,1),brow:u("brow",l(105,334,66,296,63,293)*h*.83,6.4),arch:u("arch",(l(105,334)-l(70,107,300,336))*h*.62,1.4),tip:s.jaw?u("tip",(l(17)-l(152))*h*.1,1.25):0}}var Vl=(i,e)=>Object.fromEntries(Object.entries(i).map(([t,n])=>[t,Array.isArray(n)?n.map(s=>s*e):n*e])),V1=i=>[(1-i)**3/6,(4-6*i*i+3*i**3)/6,(1+3*i+3*i*i-3*i**3)/6,i**3/6],Hf=(i,e,t,n)=>{let s=Xt((i-e)/t,0,n-1),r=Math.floor(s);return V1(s-r).map((o,a)=>[Xt(r+a-1,0,n-1),o])};function G1(i){let e=[];for(let t=0;t<13;t++)for(let n=0;n<6;n++)for(let s=0;s<5;s++){let r=n*18,o=s*43-43,a=t*15.75-81.9,c=nt(15,70,r),l=nt(-45,80,o),h=c*i.arc[t]*(.12+.88*l),u=i.arc[t]*.19*qs((a-30)/32,(r-48)/26)*l;e.push([h,u])}return(t,n,s)=>{let r=0,o=0,a=Hf(Math.abs(t),0,18,6),c=Hf(n,-81.9,15.75,13),l=Hf(s,-43,43,5);for(let[h,u]of a)for(let[f,d]of c)for(let[p,y]of l){let[m,g]=e[(f*6+h)*5+p],_=u*d*y;r+=m*_,o+=g*_}return[Math.sign(t)*r,o]}}function u0(i){let e=G1(i);return(t,n,s,r)=>{let o=Math.abs(t),a=Math.sign(t);if(n>=115||s<-44)return[0,0,0];let c=(1-nt(98,115,n))*nt(12,80,s),[l,h]=e(t,n,s),u=nt(80,122,s),f=qs((n-72)/16,t/34),d=qs((n-38)/15,t/22),p=qs(n/13,(o-32)/24),y=qs((n+13)/13,(o-32)/25),m=1-.96*qs(n/11,(o-32)/19),g=nt(16,45,n),_=1-nt(105,115,n),v=_*nt(-44,-5,s)*(1-nt(72,105,n)*(1-c)),M=qs((n-95)/21,o/48),b=r.startsWith("mesh_brows"),S=l*v*m;S+=u*(i.nose*t/14*d*1.22+i.mouth*t/23*f*1.45+i.eye*a*(o-32)/13*p*1.24);let x=(i.noseY*d+i.lipY*f+i.lips*(n-72)/10*f*1.2)*g*u;x+=u*p*(i.tilt*(o-32)/15+i.lid*Math.tanh(n/4)),x+=(i.brow+i.arch*(1-2*Xt(Math.abs(o-34)/20,0,1)))*(b?1:y*.23*nt(2,12,-n))*u,x+=i.chin*nt(71,99,n)*c*(1-.22*nt(26,58,o));let w=h*v*m+i.tip*.45*M*c;return[S,x*_,w]}}function Gl(i,e){let t=cs(i,e),n=Bi(i,e),r=100*as([33,133,159,145,263,362,386,374,1,2,13,14,17,63,293,66,296,61,291].map(o=>Math.abs(i.points[o][1]-e.points[o][1])));return .56*t+.29*n+.15*r}var Ys=(i,e)=>i.length?i.sort((t,n)=>t-n)[Math.floor(e*(i.length-1))]:0;function f0(i){let{dx:e,dy:t,cx:n,cy:s}=Wr(i.p),r=384/i.canvas.width,o=480/i.canvas.height,a=(O,U)=>{let X=Math.round((n+O*e-U*t)*r),B=Math.round((s+O*t+U*e)*o);return X<0||X>=384||B<0||B>=480?null:i.mask[B*384+X]===1},c=[[],[]],l=[],h=[],u=[],f=[],d=[[],[]],p=[],y=i.canvas.getContext("2d").getImageData(0,0,i.canvas.width,i.canvas.height).data,m=0;for(let O=0;O<480;O+=2)for(let U=0;U<384;U+=2){if(i.mask[O*384+U]!==1)continue;O>=472&&m++;let X=U/r-n,B=O/o-s,V=e*e+t*t,F=(X*e+B*t)/V,z=(B*e-X*t)/V;if(Math.abs(F)>2.7)continue;h.push(z),z<0&&u.push(z),z>.77&&z<2.22&&c[+(F>0)].push(Math.abs(F)),z>-.6&&z<1.3&&d[+(F>0)].push(Math.abs(F));let q=4*(Math.floor((O+.5)/o)*i.canvas.width+Math.floor((U+.5)/r));y[q+3]>=245&&f.push([y[q],y[q+1],y[q+2]])}for(let O=0;O<33;O++){let U=(O-16)/20,X=-1.45;for(let B=-1.42;B<.04;B+=.035)a(U,B)&&a(U,B-.04)&&(a(U-.03,B)||a(U+.03,B))&&(X=B);p.push(X)}let g=Ys(h,.993),_=(i.canvas.height-s)/Math.hypot(e,t),v=m>8||g>_-.08;for(let O=.25;O<1.62;O+=.06)for(let U of[-1,1]){let X=0;for(let B=.7;B<1.85;B+=.04)a(B*U,O)&&(X+=.04);l.push(X)}let M=as(l),b=M<.32&&!v&&g<2.8,S=b?"Swept back":v?"Long \xB7 cropped":g<2.55?"Bob":g<3.2?"Shoulder":"Long",x=as(d.map(O=>Ys(O,.975))),w=p.slice(4,-4).filter(O=>O>-.72).length/25,A=Xt(x/1.46,.95,1.17),T=v?.648:Xt(g*.064,.124,.59),I=Xt((Ys(d[1],.86)-Ys(d[0],.86))*.018,-.008,.008),P=Ys(u,.01),C=Xt((-P-1.68)*.034,0,.012),N=new Ae(...[0,1,2].map(O=>Ys(f.map(U=>U[O]),.6)/255)).convertSRGBToLinear();return{curtains:c.map(O=>O.length>75?Xt(Ys(O,.94)*.065,.054,.096):0),cut:S,lower:g,pulled:b,down:M,cover:w,center:I,spread:A,length:T,crown:C,fringe:p,color:"#"+N.getHexString(),incomplete:v,valid:h.length>200&&f.length>200}}function Gf(i,e=2){return .001*Xt(e,0,6)*nt(.054,.099,i)}function Wl(i,e,t){let n=i.attributes.position;for(let s=0;s<n.count;s++)n.setY(s,n.getY(s)+Gf(n.getY(s)-e,t));n.needsUpdate=!0,i.computeBoundingBox(),i.computeBoundingSphere()}function Xl(i,e,t,n){let{position:s,skinIndex:r,skinWeight:o}=i.geometry.attributes,a=i.skeleton.bones.findIndex(m=>m.name==="Head"),c=i.skeleton.bones.findIndex(m=>m.name==="Neck"),l=i.skeleton.bones.findIndex(m=>m.name==="Spine2"),{center:h,spread:u,crown:f,length:d,pulled:p}=t,y=e.eye;for(let m=0;m<s.count;m++){let g=s.getX(m),_=s.getZ(m),v=s.getY(m),M=y-v,b=nt(-.032,-.096,M),S=nt(-.075,.012,M),x=!p&&d<.39,w=x?nt(0,.1,M):0,A=1-.19*w*nt(.075,.14,M),T=p?nt(-.012,-.055,M):0,I=g*(1+(u-1)*S*(p?.22:.85)+.046*T)*A+h*S,P=_+(_-.04)*(.022*b+.015*S)+w*.027*nt(-.042,.05,_);if(s.setXYZ(m,ae.lerp(g,I,n),v+n*(f*b+Gf(-M,t.lift)-.008*T*nt(.065,.108,_)),ae.lerp(_,P,n)),n>0&&x){let C=y-s.getY(m),N=nt(.069,.205,C),L=nt(.155,.285,C);r.setXYZW(m,a,c,l,0),o.setXYZW(m,1-N,N*(1-L),N*L,0)}}for(let m of[s,r,o])m.needsUpdate=!0;!p&&d<.39&&W1(i,y,d),i.geometry.computeBoundingSphere(),i.geometry.computeBoundingBox()}function ql(i,e,t){if(e.cover<.1&&!e.pulled)return;let n=new yt,s=[],r=[],o=[],a=[],c=[],l=i.model.getObjectByName("mesh_head"),h=l.skeleton,u=h.bones.findIndex(g=>g.name==="Head"),f=72,d=()=>(f=1664525*f+1013904223>>>0)/4294967296,p=e.cover<.1?0:260;for(let g=0;g<p;g++){let _=(g+d())/p,v=Math.floor(32*_),M=32*_-v,b=ae.lerp(e.fringe[v],e.fringe[v+1],M);if(b<-.94)continue;let S=(_-.5)*(e.pulled?.132:.116),x=Xt(-b*.065-.003+.009*d(),.01,.06),w=(d()-.5)*.004+.003*Math.sin(16*_),A=(21e-5+d()*88e-5)*(.72+.4*e.cover),T=.6+d()*.9,I=d()*.003;for(let P=0;P<=12;P++){let C=P/12,N=e.pulled?.111:.094,L=N+(x-N)*C,O=S*(.61+.39*Math.sin(C*1.57))+w*Math.sin(C*3.14)+e.center*(1-C),U=.141+(e.pulled?.004:0)-.036*(O/.068)**2-.034*((L-.028)/.07)**2+.003*Math.sin(C*3.14)+I,X=A*(.27+.73*Math.sin(C*2.75))*(1-.96*nt(.56,1,C)),B=s.length/3;for(let V of[-1,1])s.push(O+V*X,i.eye+L+Gf(L,e.lift),U-V*X*.25),o.push(T,T,T),a.push(u,0,0,0),c.push(1,0,0,0);P&&r.push(B-2,B,B-1,B-1,B,B+1)}}if(e.pulled)for(let[g,_]of e.curtains.entries()){if(!_)continue;let v=g?1:-1,M=h.bones.findIndex(x=>x.name==="Neck"),b=h.bones.findIndex(x=>x.name==="Spine2"),S=Math.ceil(150*Xt((_-.04)/.05,.28,1));for(let x=0;x<S;x++){let w=d()*6.28,A=d(),T=.55+d()*.65,I=Xt(e.lower*.08,.113,.204)*(.92+.2*d()),P=38e-5+72e-5*d(),C=.012*d(),N=.054+.019*A;for(let L=0;L<=18;L++){let O=L/18,U=-.042+(.042+I)*O,X=nt(-.015,.098,U),B=v*(N+(_*(.54+.55*A)-N)*X+.002*Math.sin(O*6+w)),V=i.eye-U,F=.013-C-.033*nt(-.046,.034,U)-.042*nt(.07,.19,U)+.002*Math.sin(w+O*7),z=P*(1-.97*nt(.65,1,O)),q=nt(.043,.14,U),G=nt(.105,.19,U),$=s.length/3;for(let K of[-1,1])s.push(B+K*z,V,F+K*z*Math.sin(w)),o.push(T,T,T),a.push(u,M,b,0),c.push(1-q,q*(1-G),q*G,0);L&&r.push($-2,$,$-1,$-1,$,$+1)}}}if(!r.length)return;for(let[g,_,v]of[["position",s,3],["color",o,3],["skinWeight",c,4]])n.setAttribute(g,new Nt(_,v));n.setAttribute("skinIndex",new Qi(a,4)),n.setIndex(r),n.computeVertexNormals();let y=Dl(new Ut({color:t.color.clone().multiplyScalar(.46),vertexColors:!0,side:_t})),m=new ln(n,y);return m.name="mesh_fringe",m.frustumCulled=!1,i.model.add(m),m.bind(h,l.bindMatrix),m}function W1(i,e,t){let n=i.geometry,s=n.attributes,r=n.index.array,o=Object.keys(s),a=Object.fromEntries(o.map(p=>[p,[]])),c=new Map,l=[],h=[],u=Array.from({length:s.position.count},(p,y)=>{let m=s.position.getX(y),g=s.position.getZ(y),_=.0017*Math.sin(295*m+47*g)+.0015*Math.sin(114*g-201*m);return s.position.getY(y)-e+t+.01*nt(.006,.094,g)-.009*nt(.06,.112,Math.abs(m))+_});function f(p,y=p){p>y&&([p,y]=[y,p]);let m=p===y?0:u[p]/(u[p]-u[y]);m<1e-6?y=p:m>.999999&&(p=y);let g=p*s.position.count+y;if(c.has(g))return c.get(g);let _=c.size;for(let v of o){let M=s[v];for(let b=0;b<M.itemSize;b++)a[v].push(ae.lerp(M.getComponent(p,b),M.getComponent(y,b),m))}return h.push([p,y,m]),c.set(g,_),_}for(let p=0;p<r.length;p+=3){let y=[];for(let m=0;m<3;m++){let g=r[p+m],_=r[p+(m+1)%3];u[g]>=0&&y.push(f(g)),u[g]>=0!=u[_]>=0&&y.push(f(g,_))}for(let m=2;m<y.length;m++)new Set([y[0],y[m-1],y[m]]).size===3&&l.push(y[0],y[m-1],y[m])}let d=new yt;for(let p of o){let y=s[p];d.setAttribute(p,y.normalized?new Nt(a[p],y.itemSize):new ke(new y.array.constructor(a[p]),y.itemSize))}d.setIndex(l),d.normalizeNormals(),i.geometry=d,i.normalizeSkinWeights(),i.trimmed={source:n,follow(){for(let p of["position","normal"]){let y=d.attributes[p];y&&h.forEach(([m,g,_],v)=>{for(let M=0;M<3;M++)y.setComponent(v,M,ae.lerp(s[p].getComponent(m,M),s[p].getComponent(g,M),_))})}d.normalizeNormals()}}}var X1={chin:7.2,lipY:4.2,noseY:2.6,nose:2.1,mouth:3.4,lips:1.45,eye:1.35,lid:.62,tilt:1,brow:6.4,arch:1.4,tip:1.25},p0={cover:[0,2],center:[-.008,.008],spread:[.95,1.17],length:[.124,.648],crown:[0,.012],lower:[-3,40]},qf={left:51,right:51,forehead:61,nose:29,upper:21,lower:21},Wf="skin cheek forehead nose upper lower iris brow root hair shine liner shadow".split(" "),jl=(i,e)=>Object.hasOwn(i,e);function js(i,e,t){if(!Number.isFinite(i)||i<e-1e-6||i>t+1e-6)throw Error("Invalid face fit");return i}var Xf=(i,e,t,n)=>{if(!Array.isArray(i)||i.length!==e)throw Error("Invalid face fit");return i.map(s=>js(s,t,n))},ha=i=>{if(typeof i!="boolean")throw Error("Invalid face fit");return i},m0=i=>{if(typeof i!="string"||!/^#[a-f0-9]{6}$/i.test(i))throw Error("Invalid face fit");return i},Yl=(i,e)=>Object.fromEntries(e.filter(t=>jl(i,t)).map(t=>[t,m0(i[t])])),q1=i=>btoa(String.fromCharCode(...new Uint8Array(i.buffer,i.byteOffset,i.length)));function g0(i,e){if(typeof i!="string"||i.length>5600)throw Error("Invalid face fit");let t=Int8Array.from(atob(i),n=>n.charCodeAt(0));if(t.length!==e*e||t.some(n=>Math.abs(n)>8))throw Error("Invalid face fit");return t}var ua=i=>Math.round(i*1e6)/1e6,d0=i=>Array.isArray(i)?i.map(ua):typeof i=="number"?ua(i):i;function x0(i,e){let{c:t,hair:n,appearance:s,ref:r}=i,o={},a={};for(let l of["width","length",...Bu])jl(r.fit,l)&&(o[l]=ua(r.fit[l]));for(let[l,h]of Object.entries(t))a[l]=d0(h);let c=n.valid?Object.fromEntries(["valid","pulled","lift","color","curtains","fringe",...Object.keys(p0)].map(l=>[l,d0(n[l])])):{valid:!1,pulled:!1,lift:n.lift};return Yf({v:1,strength:e,shape:a,basic:o,colors:Yl(r.colors||{},Jo),hair:c,look:{enabled:s.enabled,amount:s.amount,detail:s.detail,makeup:s.makeup,density:ua(s.density),contrast:ua(s.contrast),hasHair:s.hasHair,hasIris:s.hasIris,palette:s.palette,overrides:s.overrides,patches:Object.fromEntries(Object.entries(s.patches).map(([l,{values:h}])=>[l,q1(h)]))}})}function Yf(i){if(i?.v!==1||!i.shape||!i.basic||!i.hair||!i.look?.palette||!i.look.patches)throw Error("Invalid face fit");let e={arc:Xf(i.shape.arc,13,-6,6)};for(let[o,a]of Object.entries(X1))e[o]=js(i.shape[o],-a,a);for(let o of["retain","retainCore"])jl(i.shape,o)&&(e[o]=js(i.shape[o],0,1));let t={valid:ha(i.hair.valid),pulled:ha(i.hair.pulled),lift:js(i.hair.lift,0,6)};if(t.valid){for(let[o,a]of Object.entries(p0))t[o]=js(i.hair[o],...a);t.color=m0(i.hair.color),t.curtains=Xf(i.hair.curtains,2,0,.096),t.fringe=Xf(i.hair.fringe,33,-1.5,.1)}else t.pulled=!1;let n=i.look,s={enabled:ha(n.enabled),hasHair:ha(n.hasHair),hasIris:ha(n.hasIris)};for(let o of["amount","detail","makeup","density","contrast"])s[o]=js(n[o],0,1);if(s.palette=Yl(n.palette,Wf),s.overrides=Yl(n.overrides||{},Wf),Object.keys(s.palette).length!==Wf.length)throw Error("Invalid face fit");s.patches={};for(let[o,a]of Object.entries(qf))jl(n.patches,o)&&(g0(n.patches[o],a),s.patches[o]=n.patches[o]);let r=gl(i.basic);for(let o of Jo)delete r[o];return{v:1,strength:js(i.strength,0,1),shape:e,basic:r,colors:Yl(i.colors||{},Jo),hair:t,look:s}}function Zl(i){let e=Object.fromEntries(Object.entries(i.look.patches).map(([t,n])=>[t,{n:qf[t],values:g0(n,qf[t])}]));return{c:structuredClone(i.shape),hair:structuredClone(i.hair),ref:{fit:{...i.basic},colors:{...i.colors}},appearance:{...i.look,palette:{...i.look.palette},overrides:{...i.look.overrides},patches:e}}}function y0(i,e){let{portrait:t,face:n,skin:s,iris:r,lips:o,blush:a,hair:c,haircut:l,...h}=i;return{...h,...e.hair.pulled?{haircut:"ponytail01"}:{},fit:e}}var Kl=/^mesh_(head|brows-|lashes-|tongue|teeth)/;function jf(i,e,t,n,s,r,o,a){let c=u0(Vl(s,r)),l=new Float32Array(e.length/3);for(let h=0;h<e.length;h+=3){let u=t[h]*1e3,f=(n-t[h+1])*1e3,d=t[h+2]*1e3,[p,y,m]=c(u,f,d,i);if(s.retain&&o){let g=s.retain*Math.max(nt(28,55,Math.abs(u)),nt(72,94,f),s.retainCore||0)*(1-nt(98,115,f));p+=(r*o[h]-p)*g,y+=(-r*o[h+1]-y)*g,m+=(r*o[h+2]-m)*g}if(a){let g=a[h/3];p*=g,y*=g,m*=g}if(!Number.isFinite(p+y+m))throw Error("Invalid displacement");e[h]+=p/1e3,e[h+1]-=y/1e3,e[h+2]+=m/1e3,l[h/3]=nt(0,.9,Math.hypot(p,y,m))}return l}var Zf=(i,e,t,n)=>i==="mesh_head"?Al(e,t.index.array,n,.012):null;function Kf(i,e,t){zn(i);let n=i.attributes.normal,s=new k,r=new k;for(let o=0;o<n.count;o++)t[o]?(r.fromArray(e,3*o).lerp(s.fromBufferAttribute(n,o),t[o]*.65).normalize(),n.setXYZ(o,r.x,r.y,r.z)):n.array.set(e.subarray(3*o,3*o+3),3*o)}function _0(i,e){let{c:t,hair:n,ref:s,appearance:r}=Zl(e),{strength:o}=e,a=i.model.children.filter(z=>z.isMesh),c=z=>a.find(q=>z.test(q.name)),l=c(/^mesh_hair-/),h=c(/^mesh_eyes$/),u=a.filter(z=>Kl.test(z.name)),f=z=>i.tint(z)??z.color.clone(),d=z=>z.geometry.attributes.position.array,p=()=>h.geometry.boundingBox.getCenter(new k),y=z=>{i.applyStyle(z?{portrait:z}:{}),i.fit({})};y();let m=p(),g=u.map(z=>d(z).slice()),_=u.map(z=>z.geometry.attributes.normal.array.slice()),v=[];t.retain&&(y(s.fit),v=u.map((z,q)=>d(z).map((G,$)=>(G-g[q][$])*1e3)));let M={},b={};u.forEach((z,q)=>{let G=z.name.slice(5),$=d(z);if($.set(g[q]),z.geometry.attributes.normal.array.set(_[q]),!o)return;let K=jf(z.name,$,g[q],m.y,t,o,v[q],Zf(z.name,g[q],z.geometry,m.y));Kf(z.geometry,_[q],K),M[G]=$.map((ie,oe)=>ie-g[q][oe]),b[G]=z.geometry.attributes.normal.array.slice()}),i.moveParts(M,b),y({width:0,length:0,brows:0});let S=l.name===(n.pulled?"mesh_hair-ponytail01":"mesh_hair-long01"),x=l.geometry,w=d(l).slice(),A,T,I;if(S){let z={eye:m.y,model:i.model};n.valid?(l.material.color.set(n.color).multiplyScalar(1.15),Xl(l,z,n,1),A=ql(z,n,l.material)):Wl(x,m.y,n.lift),I=x.attributes.position.array.map((q,G)=>q-w[G])}A&&(T=d(A).slice(),i.addSurface(A));let P=i.fit,C;i.fit=z=>{let q=JSON.stringify([z,i.portrait]);if(q===C||(C=q,P(z),!S))return;let G=1+(z.height||0)*75e-5,$=x.attributes.position;for(let ie=0;ie<I.length;ie++)$.array[ie]+=I[ie]*G;l.trimmed&&l.trimmed.follow();let K=l.geometry;if($.needsUpdate=K.attributes.position.needsUpdate=K.attributes.normal.needsUpdate=!0,K.computeBoundingBox(),K.computeBoundingSphere(),A){let ie=p(),oe=A.geometry.attributes.position,we=m.toArray(),Be=ie.toArray();for(let se=0;se<T.length;se++)oe.array[se]=(T[se]-we[se%3])*G+Be[se%3];oe.needsUpdate=!0,A.geometry.computeBoundingBox(),A.geometry.computeBoundingSphere()}};let N=a.filter(z=>/^mesh_(head|body$|eyes|brows-)/.test(z.name)||z===l);(!S||!n.valid)&&l.material.color.copy(f(l.material));let L={hair:l,fringe:A,baked:{},parts:N.map(z=>({o:z,material:z.material,map:z.material.map,tint:f(z.material)}))};r.enabled&&(Bs(L,r),i.skinBase&&(i.skinBase=ug(i.skinBase,r)));for(let{material:z}of L.parts)i.recolor(z);let O=r.enabled?null:{width:0,length:0,...s.colors};O&&delete O.hair;let U=L.parts.find(z=>z.o===l),X=l.material.map,B=A?.material.color.clone(),V=i.applyStyle;i.applyStyle=(z={})=>{V(O?{...z,portrait:O}:z),l.material.map=z.hair?U.map:X,A&&(z.hair?A.material.color.set(z.hair).multiplyScalar(.46):A.material.color.copy(B))};let F=i.dispose;i.dispose=()=>{for(let z of[...Object.values(L.baked).map(q=>q.tex),...L.parts.map(q=>q.map)])z&&(z.dispose(),_i(z.image));F()}}function Y1(i,e){let t=(r,o)=>[r.getX(o),r.getY(o),r.getZ(o)].join("/"),n=new Map,s=[];for(let r=0;r<i.count;r++)n.set(t(i,r),r);for(let r=0;r<e.count;r++){let o=n.get(t(e,r));o!=null&&s.push([r,o])}return s}function j1(i,e){let t=new Set(e.filter(n=>n.isMesh).flatMap(n=>Object.values(n.material)).filter(n=>n?.isTexture).map(n=>n.source));for(let{material:n}of i.filter(s=>s.isMesh))for(let[s,r]of Object.entries(n))!r?.isTexture||t.has(r.source)||(r.dispose(),_i(r.image),n[s]=null)}var Z1={"white-clay":$g,android:jg};async function $f(i,e={}){let t=await(Z1[zg(i,e)]?.(i,e,Jf)??Jf(i,e));try{return Sg(t),c0(t,Pn(i)),e.fit&&_0(t,e.fit),t.finished=!0,t.applyStyle(e),t}catch(n){throw t.dispose(),n}}async function Jf(i,e){let{id:t,suffix:n,alt:s,kit:r,family:o,hair:a}=Pn(i);if(o==="female"&&e.outfit==="tank"){let{outfit:y,footwear:m,...g}=e,_=await Jf(i,g);try{return await a0(_,Pn(i),e)}catch(v){throw _.dispose(),v}}if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let y=await Ul(s+n+".glb");return y.applyStyle(e),y}let c=await Ul(i),l=e.outfit||r,h=e.haircut||c.model.children.find(y=>y.name.startsWith("mesh_hair-")).name.slice(10);if(l===r&&c.model.getObjectByName("mesh_hair-"+h))return c.applyStyle(e),c;let u=new Map,f=[];async function d(y){return y===t?c:(u.has(y)||u.set(y,await Ul(y+n+".glb")),u.get(y))}let p=c.dispose;c.dispose=()=>{for(let y of u.values())y.dispose();p()};try{let y=await d(l===r?t:s),m=await d(c.model.getObjectByName("mesh_hair-"+h)?t:s),g=c.model.getObjectByName("mesh_body"),_=g.skeleton,v=[],M=new Map;for(let[T,I]of[[y,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[m,/^mesh_hair-/]])if(T!==c)for(let P of T.model.children.filter(C=>I.test(C.name))){let C=P.clone();if(C.name==="mesh_body"){C.material=g.material;let O=T.model.getObjectByName("mesh_head").geometry.attributes.position;M.set(C,Y1(O,C.geometry.attributes.position))}let N=C.name.split("-")[0],L=c.model.children.find(O=>O.name.split("-")[0]===N||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(C.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(O.name));if(!L||C.skeleton.bones.some((O,U)=>_.bones[U].name!==O.name))throw Error("Incompatible wardrobe");f.push([C,P]),c.replaceSurface(L,C),c.model.remove(L),c.model.add(C),v.push(L),C.bind(_,L.bindMatrix)}j1([...v,...Array.from(u.values(),T=>T.model.children).flat()],c.model.children);let b=c.fit,S=c.applyStyle,x;c.fit=T=>{let I=JSON.stringify([T,c.portrait]);if(x!==I){x=I;for(let P of u.values())P.fit(T);b(T);for(let[P,C]of f){if(o==="male")continue;let N=C.skeleton,L=_.boneInverses.map(($,K)=>new k().setFromMatrixPosition($.clone().invert()).sub(new k().setFromMatrixPosition(N.boneInverses[K].clone().invert()))),O=P.geometry,{position:U,skinIndex:X,skinWeight:B}=O.attributes,V=new k,F=c.model.getObjectByName("mesh_head").geometry.boundingBox,z=P.name==="mesh_body",q=P.name.startsWith("mesh_hair-"),G=F.min.y;for(let $=0;$<U.count;$++){V.fromBufferAttribute(U,$);for(let K=0;K<4;K++)V.addScaledVector(L[X.getComponent($,K)],B.getComponent($,K));if(q){let K=ae.smoothstep(V.y-G,.05,.18);V.x*=1+.035*K,V.y+=.006*K,V.z+=(V.z-.04)*.035*K}U.setXYZ($,V.x,V.y,V.z)}if(z){let $=c.model.getObjectByName("mesh_head").geometry.attributes;for(let[K,ie]of M.get(P))U.copyAt(K,$.position,ie);zn(O);for(let[K,ie]of M.get(P))for(let oe of["normal","skinIndex","skinWeight"])O.attributes[oe].copyAt(K,$[oe],ie),O.attributes[oe].needsUpdate=!0}U.needsUpdate=!0,O.computeBoundingBox(),O.computeBoundingSphere()}c.refreshSeat()}};let{tint:w,recolor:A}=c;return c.tint=T=>{for(let I of[{tint:w},...u.values()]){let P=I.tint(T);if(P)return P}},c.recolor=T=>{A(T);for(let I of u.values())I.recolor(T)},c.applyStyle=T=>{S(T);for(let I of u.values())I.applyStyle(T)},c.applyStyle(e),c}catch(y){throw c.dispose(),y}}var Jl=()=>new k;function Ql(){let i=new $i,e=new Cs(16774374,2.1);return e.position.set(3,5,4),i.add(e,new Co(16777215,13950700,1.65)),i}var $l={shirt:"#137970",bottom:"#263537"},Qf=new Map;function K1(i){let e=[];for(let t of new Set(i.map(n=>n.material)))for(let[n,s]of Object.entries(t)){if(!s?.isTexture||!s.name)continue;let r=Qf.get(s.name);r?r.tex!==s&&(s.dispose(),_i(s.image),t[n]=r.tex):Qf.set(s.name,r={tex:s,users:0}),r.users++,e.push([t,n,r])}return()=>{for(let[t,n,s]of e.splice(0))--s.users?t[n]=null:Qf.delete(s.tex.name)}}async function Ks(i=!1){let e=await $f("c06.glb",{...$l,haircut:i?"ponytail01":"long01"});e.fit({});let t=K1(e.model.children.filter(r=>r.isMesh));e.hair=e.model.children.find(r=>r.name.startsWith("mesh_hair-")),e.parts=e.model.children.filter(r=>r.isMesh).map(r=>{let o=r.geometry.attributes;return{o:r,map:r.material.map,tint:r.material.color.clone(),geometry:r.geometry,material:r.material,roughness:r.material.roughness,rest:o.position.array.slice(),normal:o.normal.array.slice(),hair:r===e.hair?[o.skinIndex.array.slice(),o.skinWeight.array.slice()]:null}});let n=e.dispose;e.dispose=()=>{Yr(e,!0),t(),n.call(e)};function s(r){for(let{o,geometry:a,rest:c,normal:l,material:h,roughness:u,hair:f}of r){o.geometry!==a&&(o.geometry.dispose(),o.geometry=a);let d=o.geometry.attributes;o.material=h,h.roughness=u,o.visible=!0,d.position.array.set(c),d.normal.array.set(l),d.position.needsUpdate=d.normal.needsUpdate=!0,f&&(d.skinIndex.array.set(f[0]),d.skinWeight.array.set(f[1]),d.skinIndex.needsUpdate=d.skinWeight.needsUpdate=!0),o.morphTargetInfluences&&o.morphTargetInfluences.fill(0),(f||/^mesh_(head|brows-|lashes-|tongue|teeth)/.test(o.name))&&(o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),o.isSkinnedMesh&&(o.boundingBox=o.boundingSphere=null))}}return e.resetHair=()=>{e.fringe&&(e.fringe.removeFromParent(),e.fringe.material.dispose(),e.fringe.geometry.dispose(),e.fringe=null),s(e.parts.filter(r=>r.hair))},e.reset=()=>{Yr(e),e.resetHair(),e.applyStyle($l),e.fit({}),s(e.parts)},e}function eh(i,e,t=!1){i.reset(),i.applyStyle({...$l,portrait:{...e.ref.fit,...t?e.ref.colors:{}}}),i.fit({})}function Zs(i,e,t=1,n=!0){i.reset(),n&&!e.appearance?.enabled&&(i.applyStyle({...$l,portrait:e.ref.colors}),i.portrait=void 0);for(let s of i.parts){let{o:r,normal:o,rest:a}=s;if(!Kl.test(r.name)||t===0)continue;let c=r.geometry,l=c.attributes.position,h=jf(r.name,l.array,a,i.eye,e.c,t,e.original?.[r.name],s.hold??=Zf(r.name,a,c,i.eye));l.needsUpdate=!0,Kf(c,o,h),c.computeBoundingBox(),c.computeBoundingSphere()}n&&M0(i,e),n&&e.appearance?.enabled&&Bs(i,e.appearance)}function M0(i,e){if(!e.hair.valid)return Wl(i.hair.geometry,i.eye,e.hair.lift);let t=i.hair;t.material.color.set(e.hair.color).multiplyScalar(1.15),Xl(t,i,e.hair,1),i.fringe=ql(i,e.hair,t.material)}function v0(i,e){i.resetHair(),M0(i,e)}function fa(i){let{o:e,rest:t,normal:n}=i.parts.find(v=>v.o.name==="mesh_head"),s=e.geometry,r=s.attributes.position.array,o=s.index.array,a=Jl(),c=Jl(),l=Jl(),h=Jl(),u=(v,M)=>(a.fromArray(v,3*o[M]),c.fromArray(v,3*o[M+1]).sub(a).cross(l.fromArray(v,3*o[M+2]).sub(a))),f=0,d=0,p=0,y=0;for(let v=0;v<o.length;v+=3)h.copy(u(t,v)),u(r,v).dot(h)<0&&f++;for(let v=0;v<t.length;v+=3){let M=a.fromArray(r,v).distanceTo(c.fromArray(t,v))*1e3;d=Math.max(d,M),t[v+1]<=1.45&&(p=Math.max(p,M),y=Math.max(y,a.fromArray(s.attributes.normal.array,v).distanceTo(c.fromArray(n,v))))}let m=i.parts.find(v=>v.o.name==="mesh_body"),g=r.every(Number.isFinite)&&s.attributes.normal.array.every(Number.isFinite),_=m.rest.every((v,M)=>v===m.o.geometry.attributes.position.array[M]);return{flips:f,max:d,seam:p,normalError:y,same:_,finite:g,valid:g&&!f&&!p&&!y&&_&&d<=10}}function b0(i){let e=Ql(),t=i||new zr({antialias:!0}),n=new Ct(23,.8,.01,10);e.background=new Ae("#d7ddda");async function s(r){return t.getPixelRatio()!==1&&t.setPixelRatio(1),(t.domElement.width!==640||t.domElement.height!==800)&&t.setSize(640,800,!1),t.setScissorTest(!1),t.setViewport(0,0,640,800),n.position.set(0,r.eye-.019,.952),e.add(r.model),t.render(e,n),r.model.removeFromParent(),Qo(t.domElement)}return{snap:s,close(){i||(t.dispose(),t.forceContextLoss())}}}var S0=i=>Object.fromEntries(i.parts.filter(({o:e})=>Kl.test(e.name)).map(({o:e,rest:t})=>[e.name,e.geometry.attributes.position.array.map((n,s)=>(n-t[s])*1e3)]));function w0(i,e){return e.c.retain&&(eh(i,e),e.original=S0(i),i.reset()),e}async function T0(i,e,t,n,s=null){let r=s?.ref??await yl(i),o=Xr(r);if(!o.supported)throw Error("Face the camera directly for a more reliable fit.");let a=r.mask?f0(r):{valid:!1};a.lift=2;let c={ref:r,hair:a,quality:o,rounds:[],c:Vf()};e.reset();let l=await t(e);eh(e,c),c.before=await t(e);let h=S0(e),u=Gl(r,l),f=l;for(let y of[1,.82,.52,.32]){n(c.rounds.length+1);let m=h0(r,f,c.c,y),g;for(let b of[1,.75,.5]){let S=Vl(m,b);if(Zs(e,{...c,c:S},1,!1),g=fa(e),g.valid){m=S;break}}if(!g.valid)continue;let _=await t(e),v=Gl(r,_),M=v<u-.006;c.rounds.push({step:y,accept:M,value:v,mae:cs(r,_),edge:Bi(r,_)}),M&&(u=v,c.c=m,f=_)}let d=Bi(r,c.before),p=cs(r,c.before);if(Bi(r,f)>d){let y=c.c;c.original=h;for(let[m,g,_]of[[.65,0,y.chin],[0,0,0],[1,0,y.chin],[1,.5,y.chin],[1,.8,y.chin],[1,.92,y.chin]]){let v={...y,retain:m,retainCore:g,chin:_};if(Zs(e,{...c,c:v},1,!1),!fa(e).valid)continue;let M=await t(e),b=Bi(r,M),S=cs(r,M),x=b<Bi(r,f)&&S<p&&(Gl(r,M)<u+.25||b<=d);if(c.rounds.push({step:"guard",accept:x,edge:b,mae:S}),x&&(f=M,c.c=v),Bi(r,f)<=d)break}}return c.after=f,Zs(e,c,1,!1),c.geo=fa(e),c.appearance=s?rg(s.refs.map(Hu)):Hu(r),c}function A0(i){let e=f=>document.getElementById(f),t,n,s=!1,r,o=["amount","detail","makeup"],a=()=>e("region").selectedOptions[0].textContent;function c(f){s=f,e("pick").textContent=f?"Cancel pick":"Pick from photo",e("pick").setAttribute("aria-pressed",String(f)),e("photo").classList.toggle("picking",f),e("pickHint").hidden=!f,f&&(e("pickText").textContent="Tap the photo to sample "+a().toLowerCase()+".",e("photo").scrollIntoView({block:"center"}))}function l(){let f=e("region").value;e("lookStatus").textContent=t?t.enabled?"Portrait materials":"Original materials":"Fit a portrait to begin",e("transfer").checked=t?.enabled??!0,e("paint").disabled=!t?.enabled;let d=wg[f];e("swatch").hidden=!!d,e("tones").hidden=!d,e("tones").dataset.region!==f&&(e("tones").dataset.region=f,e("tones").replaceChildren(...Object.entries(d||{}).map(([p,y])=>{let m=document.createElement("button");return m.title=p,m.setAttribute("aria-label",p),m.dataset.tone=y,m.style.setProperty("--tone",y),m.onclick=()=>u(y),m})));for(let p of e("tones").children)p.setAttribute("aria-pressed",String(t?.overrides[f]===p.dataset.tone));e("swatch").value=t?.overrides[f]||t?.palette[f]||"#000000",e("undoColor").disabled=!t?.overrides[f],e("pick").disabled=!n;for(let p of o){let y=e(p);y.value=Math.round((t||_l())[p]*100),y.nextElementSibling.textContent=y.value+"%"}e("paintHelp").textContent=(t&&!t.hasIris&&!t.overrides.iris?"Using template iris. ":"")+(t&&!t.hasHair&&!["root","hair","shine"].some(p=>t.overrides[p])?"Using template hair color. ":"")+(f==="liner"||f==="shadow"?"Raise Makeup to see eyeliner and shadow.":"Makeup adds liner, shadow and lip pigment. Use Hair & skin to see materials.")}function h(f=!1){clearTimeout(r),c(!1),l(),i(f)}e("transfer").onchange=()=>{t.enabled=e("transfer").checked,h(!0)},e("auto").onclick=()=>{Object.assign(t,_l()),h(!0)};for(let f of o){let d=e(f);d.oninput=()=>{t[f]=+d.value/100,d.nextElementSibling.textContent=d.value+"%",clearTimeout(r),r=setTimeout(()=>i(!1),140)},d.onchange=()=>h()}e("region").onchange=()=>{c(!1),l()};function u(f){let d=e("region").value;t.overrides[d]=f,!t.amount&&d!=="liner"&&d!=="shadow"&&(t.amount=1),(d==="liner"||d==="shadow")&&!t.makeup&&(t.makeup=.5),h()}return e("swatch").onchange=()=>u(e("swatch").value),e("undoColor").onclick=()=>{delete t.overrides[e("region").value],h()},e("pick").onclick=()=>c(!s),e("stopPick").onclick=()=>c(!1),e("appearance").ontoggle=()=>{e("appearance").open||c(!1)},document.addEventListener("keydown",f=>{f.key==="Escape"&&c(!1)}),e("ref").onclick=f=>{if(!s||!n||e("settings").disabled)return;let d=tg(f.clientX,f.clientY,n.width,n.height,e("ref").getBoundingClientRect());if(!d)return;let p=n.getContext("2d").getImageData(...d,1,1).data;if(p[3]<245){e("pickText").textContent="Choose an opaque pixel.";return}u(ea(Array.from(p.slice(0,3)))),e("appearance").scrollIntoView({block:"nearest"})},{bind(f,d){t=f,n=d,e("region").value="skin",clearTimeout(r),c(!1),l()},pause(){clearTimeout(r),c(!1)}}}function ed(i,e,t){let n=i.getContext("2d");if(i.width=e.canvas.width,i.height=e.canvas.height,n.drawImage(e.canvas,0,0),!t)return;let s=document.createElement("canvas");s.width=384,s.height=480;let r=s.getContext("2d"),o=r.createImageData(384,480);e.mask?.forEach((a,c)=>{a===1&&o.data.set([57,151,234,88],4*c)}),r.putImageData(o,0,0),n.drawImage(s,0,0,i.width,i.height);for(let a of e.p)n.fillStyle="#143e41a8",n.beginPath(),n.arc(a.x,a.y,2,0,Math.PI*2),n.fill();for(let[a,c]of Object.entries(xl)){let l=c.map(h=>[e.p[h].x,e.p[h].y]);n.beginPath();for(let h=0;h<=100;h++)n.lineTo(...Us(l,h/100));n.lineWidth=6,n.strokeStyle="#0a1618a1",n.stroke(),n.lineWidth=2.8,n.strokeStyle=a.includes("Lip")||a==="seam"?"#ffe29b":"#74ffe0",n.stroke();for(let[h,u]of l)n.beginPath(),n.arc(h,u,3,0,Math.PI*2),n.fillStyle="#fff",n.fill()}}var E0={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},hs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new rd(e)}),this.register(function(e){return new od(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new ad(e)}),this.register(function(e){return new cd(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new yd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,s){let r=new sd,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,s).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,s,r,t)})}},it={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},td="KHR_mesh_quantization",Ln={};Ln[pt]=it.NEAREST;Ln[rs]=it.NEAREST_MIPMAP_NEAREST;Ln[Ls]=it.NEAREST_MIPMAP_LINEAR;Ln[It]=it.LINEAR;Ln[Or]=it.LINEAR_MIPMAP_NEAREST;Ln[kn]=it.LINEAR_MIPMAP_LINEAR;Ln[pn]=it.CLAMP_TO_EDGE;Ln[oi]=it.REPEAT;Ln[Ji]=it.MIRRORED_REPEAT;var R0={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},J1=new Ae,C0=12,$1=1179937895,Q1=2,I0=8,ew=1313821514,tw=5130562;function Hi(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function nw(i){return new TextEncoder().encode(i).buffer}function iw(i){return Hi(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function sw(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=e;s<e+t;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=ae.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function P0(i){return Math.ceil(i/4)*4}function nd(i,e=0){let t=P0(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let s=i.byteLength;s<t;s++)n[s]=e;return n.buffer}return i}function id(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function rw(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var sd=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=nd(f.result),p=new DataView(new ArrayBuffer(I0));p.setUint32(0,d.byteLength,!0),p.setUint32(4,tw,!0);let y=nd(nw(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(I0));m.setUint32(0,y.byteLength,!0),m.setUint32(4,ew,!0);let g=new ArrayBuffer(C0),_=new DataView(g);_.setUint32(0,$1,!0),_.setUint32(4,Q1,!0);let v=C0+m.byteLength+y.byteLength+p.byteLength+d.byteLength;_.setUint32(8,v,!0);let M=new Blob([g,m,y,p,d],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(M),b.onloadend=function(){t(b.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(e,s)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new k;for(let s=0,r=e.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(e,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),s=new k;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,s={};(t.offset.x!==0||t.offset.y!==0)&&(s.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(s.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(s.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(d){return d.colorSpace===Tt?function(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}:function(y){return y}}e instanceof ts&&(e=await this.decompressTextureAsync(e)),t instanceof ts&&(t=await this.decompressTextureAsync(t));let s=e?e.image:null,r=t?t.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=id();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=n(e),p=l.getImageData(0,0,o,a).data;for(let y=2;y<p.length;y+=4)h.data[y]=d(p[y]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=n(t),p=l.getImageData(0,0,o,a).data;for(let y=1;y<p.length;y+=4)h.data[y]=d(p[y]/256)*256}l.putImageData(h,0,0);let f=(e||t).clone();return f.source=new mn(c),f.colorSpace=Qn,f.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(e,t,n){e instanceof ts&&(e=await this.decompressTextureAsync(e));let s=e.image,r=id();r.width=s.width,r.height=s.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),c=a.data;for(let h=0;h<c.length;h+=4)t&&(c[h+0]=255-c[h+0]),n&&(c[h+1]=255-c[h+1]);o.putImageData(a,0,0);let l=e.clone();return l.source=new mn(r),l}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case it.BYTE:case it.UNSIGNED_BYTE:a=1;break;case it.SHORT:case it.UNSIGNED_SHORT:a=2;break;default:a=4}let c=e.itemSize*a;r===it.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=P0(s*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let p=n;p<n+s;p++){for(let y=0;y<e.itemSize;y++){let m;e.itemSize>4?m=e.array[p*e.itemSize+y]:(y===0?m=e.getX(p):y===1?m=e.getY(p):y===2?m=e.getZ(p):y===3&&(m=e.getW(p)),e.normalized===!0&&(m=ae.normalize(m,e.array))),t===it.FLOAT?h.setFloat32(u,m,!0):t===it.INT?h.setInt32(u,m,!0):t===it.UNSIGNED_INT?h.setUint32(u,m,!0):t===it.SHORT?h.setInt16(u,m,!0):t===it.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===it.BYTE?h.setInt8(u,m):t===it.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%c!==0&&(u+=c-u%c)}let f={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===it.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=nd(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=it.FLOAT;else if(e.array.constructor===Int32Array)a=it.INT;else if(e.array.constructor===Uint32Array)a=it.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=it.SHORT;else if(e.array.constructor===Uint16Array)a=it.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=it.BYTE;else if(e.array.constructor===Uint8Array)a=it.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=e.count),s===0)return null;let c=sw(e,n,s),l;t!==void 0&&(l=e===t.index?it.ELEMENT_ARRAY_BUFFER:it.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,s="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let f={mimeType:s},d=id();d.width=Math.min(e.width,c.maxTextureSize),d.height=Math.min(e.height,c.maxTextureSize);let p=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(p.translate(0,d.height),p.scale(1,-1)),e.data!==void 0){t!==Mn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>c.maxTextureSize||e.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<m.length;g+=4)m[g+0]=e.data[g+0],m[g+1]=e.data[g+1],m[g+2]=e.data[g+2],m[g+3]=e.data[g+3];p.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)p.drawImage(e,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(rw(d,s).then(m=>r.processBufferViewImage(m)).then(m=>{f.bufferView=m})):f.uri=Mr.getDataURL(d,s);let y=a.images.push(f)-1;return h[u]=y,y}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Ln[e.magFilter],minFilter:Ln[e.minFilter],wrapS:Ln[e.wrapS],wrapT:Ln[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(e))return s.textures.get(e);r.textures||(r.textures=[]),e instanceof ts&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,o),c={sampler:this.processSampler(e)};o==="image/webp"?(c.extensions=c.extensions||{},c.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):c.source=a,e.name&&(c.name=e.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(e,c)});let l=r.textures.push(c)-1;return s.textures.set(e,l),l}async processMaterialAsync(e,t){let n=this.cache,s=this.json,r=t!==void 0&&t.hasAttribute("tangent"),o=e.normalMap?e.uuid+":"+r:e.uuid;if(n.materials.has(o))return n.materials.get(o);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let c=e.color.toArray().concat([e.opacity]);if(Hi(c,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=c),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let h=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),a.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let h={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(h,e.map),a.pbrMetallicRoughness.baseColorTexture=h}if(e.emissive){let h=e.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let f={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(f,e.emissiveMap),a.emissiveTexture=f}}if(e.normalMap){let h=e.normalScale,u=h.x<0,f=r?h.y<0:h.y>0,d=e.normalMap;if(u||f){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let y=n.normalMaps.get(e.normalMap),m=`${u}:${f}`;y[m]===void 0&&(y[m]=await this.buildNormalMapTextureAsync(e.normalMap,u,f)),d=y[m]}let p={index:await this.processTextureAsync(d),texCoord:e.normalMap.channel};Math.abs(h.x)!==1&&(p.scale=Math.abs(h.x)),this.applyTextureTransform(p,e.normalMap),a.normalTexture=p}if(e.aoMap){let h={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(h.strength=e.aoMapIntensity),this.applyTextureTransform(h,e.aoMap),a.occlusionTexture=h}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===_t&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(e,a)});let l=s.materials.push(a)-1;return n.materials.set(o,l),l}async processMeshAsync(e){let t=this.cache,n=this.json,s=[e.geometry.uuid];if(Array.isArray(e.material))for(let M=0,b=e.material.length;M<b;M++)s.push(e.material[M].uuid);else s.push(e.material.uuid);let r=s.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=it.LINES:e.isLineLoop?a=it.LINE_LOOP:e.isLine?a=it.LINE_STRIP:e.isPoints?a=it.POINTS:a=e.material.wireframe?it.LINES:it.TRIANGLES;let c={},l={},h=[],u=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let p=null;for(let M in o.attributes){if(M.slice(0,5)==="morph")continue;let b=o.attributes[M];if(M=f[M]||M.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(M)&&!M.startsWith("_")&&(M="_"+M),t.attributes.has(this.getUID(b))){l[M]=t.attributes.get(this.getUID(b));continue}p=null;let x=b.array;M==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),p=hs.Utils.toTypedBufferAttribute(b,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!M.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${M}" converted to type FLOAT.`),p=hs.Utils.toTypedBufferAttribute(b,Float32Array));let w=this.processAccessor(p||b,o);w!==null&&(M.startsWith("_")||this.detectMeshQuantization(M,b),l[M]=w,t.attributes.set(this.getUID(b),w))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let M=[],b=[],S={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)S[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let w={},A=!1;for(let T in o.morphAttributes){if(T!=="position"&&T!=="normal"){A||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),A=!0);continue}let I=o.morphAttributes[T][x],P=T.toUpperCase(),C=o.attributes[T];if(t.attributes.has(this.getUID(I,!0))){w[P]=t.attributes.get(this.getUID(I,!0));continue}let N=I.clone();if(!o.morphTargetsRelative)for(let L=0,O=I.count;L<O;L++)for(let U=0;U<I.itemSize;U++)U===0&&N.setX(L,I.getX(L)-C.getX(L)),U===1&&N.setY(L,I.getY(L)-C.getY(L)),U===2&&N.setZ(L,I.getZ(L)-C.getZ(L)),U===3&&N.setW(L,I.getW(L)-C.getW(L));w[P]=this.processAccessor(N,o),t.attributes.set(this.getUID(C,!0),w[P])}u.push(w),M.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&b.push(S[x])}c.weights=M,b.length>0&&(c.extras={},c.extras.targetNames=b)}let y=Array.isArray(e.material);if(y&&o.groups.length===0)return null;let m=!1;if(y&&o.index===null){let M=[];for(let b=0,S=o.attributes.position.count;b<S;b++)M[b]=b;o.setIndex(M),m=!0}let g=y?e.material:[e.material],_=y?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let M=0,b=_.length;M<b;M++){let S={mode:a,attributes:l};if(this.serializeUserData(o,S),u.length>0&&(S.targets=u),o.index!==null){let w=this.getUID(o.index);(_[M].start!==void 0||_[M].count!==void 0)&&(w+=":"+_[M].start+":"+_[M].count),t.attributes.has(w)?S.indices=t.attributes.get(w):(S.indices=this.processAccessor(o.index,o,_[M].start,_[M].count),t.attributes.set(w,S.indices)),S.indices===null&&delete S.indices}let x=await this.processMaterialAsync(g[_[M].materialIndex],o);x!==null&&(S.material=x),h.push(S)}m===!0&&o.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(M){M.writeMesh&&M.writeMesh(e,c)});let v=n.meshes.push(c)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[td])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let s=e.split("_",1)[0];E0[s]&&E0[s].includes(n)&&(this.extensionsUsed[td]=!0,this.extensionsRequired[td]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:s.perspective={aspectRatio:e.aspect,yfov:ae.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(s.name=e.name),t.cameras.push(s)-1}processAnimation(e,t){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),e=hs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let h=r[l],u=at.parseTrackName(h.name),f=at.findNode(t,u.nodeName),d=R0[u.propertyName];if(u.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(u.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let p=1,y=h.values.length/h.times.length;d===R0.morphTargetInfluences&&(y/=f.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",y/=3):h.getInterpolation()===Ci?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new ke(h.times,p)),output:this.processAccessor(new ke(h.values,y)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,c),n.animations.push(c),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,s=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new Pe;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(e.bindMatrix).toArray(c,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new ke(c,16)),joints:a,skeleton:n.get(o)}),s.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,s=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(n.trs){let a=e.quaternion.toArray(),c=e.position.toArray(),l=e.scale.toArray();Hi(a,[0,0,0,1])||(r.rotation=a),Hi(c,[0,0,0])||(r.translation=c),Hi(l,[1,1,1])||(r.scale=l)}else e.matrixAutoUpdate&&e.updateMatrix(),iw(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(s.set(e,o),e.children.length>0){let a=[];for(let c=0,l=e.children.length;c<l;c++){let h=e.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,s=this.nodeMap,r=e.pivot,o={},a=e.quaternion.toArray(),c=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],l=e.scale.toArray();Hi(a,[0,0,0,1])||(o.rotation=a),Hi(c,[0,0,0])||(o.translation=c),Hi(l,[1,1,1])||(o.scale=l),o.extras={pivot:r.toArray()},e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o);let h=t.nodes.push(o)-1;s.set(e,h);let u={},f=[-r.x,-r.y,-r.z];if(Hi(f,[0,0,0])||(u.translation=f),e.isMesh||e.isLine||e.isPoints){let y=await this.processMeshAsync(e);y!==null&&(u.mesh=y)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let p=[t.nodes.push(u)-1];if(e.children.length>0){let y=[];for(let m=0,g=e.children.length;m<g;m++){let _=e.children[m];if(_.visible||n.onlyVisible===!1){let v=await this.processNodeAsync(_);v!==null&&y.push(v)}}y.length>0&&(u.children=y)}return o.children=p,await this._invokeAllAsync(function(y){y.writeNode&&y.writeNode(e,o)}),h}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let s={};e.name!==""&&(s.name=e.name),t.scenes.push(s);let r=[];for(let o=0,a=e.children.length;o<a;o++){let c=e.children[o];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(e,s)}async processObjectsAsync(e){let t=new $i;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(e)});let n=[];for(let s=0;s<e.length;s++)e[s]instanceof $i?await this.processSceneAsync(e[s]):n.push(e[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(e.length===1)for(let s=0;s<t.animations.length;++s)this.processAnimation(t.animations[s],e[0]);else for(let s=0;s<e.length;s++){let r=t.animations[s]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],e[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},rd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},od=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},s[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},ad=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},cd=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ld=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},hd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},ud=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},fd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},dd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(J1)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},pd=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},md=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},gd=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},xd=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,s[this.name]=!0}},yd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,s=e,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=s.instanceColor?new Float32Array(s.count*3):null,l=new Pe,h=new k,u=new je,f=new k,d=new Ae;for(let y=0;y<s.count;y++)s.getMatrixAt(y,l),l.decompose(h,u,f),h.toArray(r,y*3),u.toArray(o,y*4),f.toArray(a,y*3),c!==null&&(s.getColorAt(y,d),d.toArray(c,y*3));let p={TRANSLATION:n.processAccessor(new ke(r,3)),ROTATION:n.processAccessor(new ke(o,4)),SCALE:n.processAccessor(new ke(a,3))};c!==null&&(p._COLOR_0=n.processAccessor(new ke(c,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:p},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};hs.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=e;for(let c=0;c<n;c++)r[c]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;s[0]=e,s.set(i.times,1),r.set(o.evaluate(e),0),r.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;s[s.length-1]=e,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(e),i.values.length),a=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-e)<.001)return c;if(i.times[c]<e&&i.times[c+1]>e){s.set(i.times.slice(0,c+1),0),s[c+1]=e,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(o.evaluate(e),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),a=c+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=at.parseTrackName(o.name),c=at.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Ii)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[c.uuid]===void 0){u=o.clone();let d=new u.ValueBufferType(l*u.times.length);for(let p=0;p<u.times.length;p++)d[p*l+h]=u.values[p];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=d,n[c.uuid]=u,t.push(u);continue}let f=o.createInterpolant(new o.ValueBufferType(1));u=n[c.uuid];for(let d=0;d<u.times.length;d++)u.values[d*l+h]=f.evaluate(u.times[d]);for(let d=0;d<o.times.length;d++){let p=this.insertKeyframe(u,o.times[d]);u.values[p*l+h]=o.values[d]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new ke(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,s=i.count;n<s;n++)for(let r=0;r<i.itemSize;r++)t.setComponent(n,r,i.getComponent(n,r));return t}};function L0(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function N0(i,e=!1,t=1,n=e){let s=await Ks(i.hair.pulled);try{if(Zs(s,i,t,!0),!fa(s).valid)throw Error("Invalid surface. Reset the shape and try again.");Qu(s.model),s.model.removeFromParent(),s.model.updateMatrixWorld(!0),s.model.userData={studio:"Human Studio Community \xB7 Face Fit",terms:"See Human Studio Community EXPORT_LICENSE.md \xB7 personal evaluation"},n&&ef(s.model);let r=await new hs().parseAsync(s.model,{binary:!0,trs:!0});return e?tf(r,"Human Studio A06 \xB7 Portrait"):new Blob([r],{type:"model/gltf-binary"})}finally{s.reset(),s.dispose()}}function ow(i,e){if(!i||typeof i!="object"||Array.isArray(i))throw Error("Invalid style");let t={};for(let[n,s]of Object.entries(i)){if(n==="portrait"){t.portrait=gl(s);continue}if(n==="face"){let r=xg(s);Object.keys(r).length&&(t.face=r);continue}if(n==="fit"&&e==="c06"){t.fit=Yf(s);continue}if(n==="bodyMode"&&(s==="human"||na[e]?.includes(s))){s!=="human"&&(t.bodyMode=s);continue}if(n==="footwear"&&s==="bare"&&ia(e)?.family==="female"&&i.outfit==="tank"){t.footwear=s;continue}if(["haircut","outfit"].includes(n)&&typeof s=="string"&&Object.hasOwn(fg[ia(e)?.family||"female"][n],s)){t[n]=s;continue}if(!["hair","shirt","bottom","skin","iris","lips","blush"].includes(n)||typeof s!="string"||!/^#[a-f0-9]{6}$/i.test(s))throw Error("Invalid tint");t[n]=s}return t}function _d(i){try{return ow(JSON.parse(localStorage.getItem("look-"+i)),i)}catch{return{}}}var Md=24,aw=4,cw=60,Js=96,lw=Object.assign(document.createElement("canvas"),{width:Js,height:Js}),vd="This browser cannot open this video. Try an MP4 (H.264), or use the camera.",U0=(i,e,t,n)=>new Promise((s,r)=>{let o=h=>()=>{clearTimeout(l),i.removeEventListener(e,a),i.removeEventListener("error",c),h()},a=o(s),c=o(()=>r(Error(vd))),l=setTimeout(o(()=>r(Error(n||vd))),t);i.addEventListener(e,a),i.addEventListener("error",c)});function O0(i){let{videoWidth:e,videoHeight:t}=i,n=Math.min(1,1200/Math.max(e,t)),s=document.createElement("canvas");return s.width=Math.round(e*n),s.height=Math.round(t*n),s.getContext("2d",{willReadFrequently:!0}).drawImage(i,0,0,s.width,s.height),s}var th=i=>{i.width=i.height=1};async function F0(i,e){let t=await Qo(i).catch(f=>{if(f.view)return null;throw f});if(!t)return null;let n=t.p.map(f=>f.x),s=t.p.map(f=>f.y),r=Math.min(...n),o=Math.min(...s),a=Math.max(...n)-r,c=Math.max(...s)-o,l=lw.getContext("2d",{willReadFrequently:!0});l.drawImage(i,r+.12*a,o+.12*c,.76*a,.76*c,0,0,Js,Js);let h=t.p[468],u=t.p[473];return{...t,canvas:i,time:e,size:Math.hypot(u.x-h.x,u.y-h.y),...ig(l.getImageData(0,0,Js,Js).data,Js)}}function B0(i){let e=new Set(Sl(i,Ml+3).map(t=>t.canvas));for(let t of i)t.canvas&&!e.has(t.canvas)&&(th(t.canvas),t.canvas=null)}async function k0(i,e){let t=Sl(i,Ml,e),n=[];for(let{canvas:s}of t)n.push(await yl(s));for(let s of i)s.canvas&&!t.includes(s)&&th(s.canvas);return n.length?{refs:n,ref:sg(n)}:null}async function D0(i,e){let t=i.requestVideoFrameCallback&&new Promise(s=>i.requestVideoFrameCallback(s)),n=U0(i,"seeked",9e3);i.currentTime=e,await n,t&&await Promise.race([t,new Promise(s=>setTimeout(s,60))])}async function z0(i,e){let t=document.createElement("video"),n=URL.createObjectURL(i),s=[];t.muted=t.playsInline=!0,t.preload="auto";try{let r=U0(t,"loadeddata",15e3);if(t.src=n,t.load(),await r,!t.videoWidth)throw Error(vd);Number.isFinite(t.duration)||await D0(t,1e7);let o=Math.min(cw,t.duration);if(!(o>.2))throw Error("This video is too short. Use 3 to 10 seconds.");let a=0,c=async u=>{for(let f of u){e("Looking for good front views \xB7 "+ ++a+" / "+(Md+2*aw)),await D0(t,f);let d=await F0(O0(t),t.currentTime);d&&(s.push(d),B0(s))}};await c(og(o,Md));let l=o/Md;for(let{time:u}of Sl(s,2,l))await c([-.4,-.2,.2,.4].map(f=>Math.min(o,Math.max(0,u+f*l))));let h=await k0(s,Math.min(.12,l/6));if(!h)throw Error("No clear front view found. Look straight at the camera, eyes open, mouth closed, in good light.");return h}catch(r){for(let o of s)o.canvas&&th(o.canvas);throw r}finally{t.removeAttribute("src"),t.load(),URL.revokeObjectURL(n)}}async function H0(i,{open:e,tell:t,stopped:n}){if(!navigator.mediaDevices?.getUserMedia)throw Error("This browser gives no access to a camera. Choose a photo or a video instead.");let s=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:"user",width:{ideal:1280},height:{ideal:960}}}).catch(a=>{throw Error(a.name==="NotAllowedError"?"The camera is blocked. Allow it for this page, or choose a photo or a video.":"No camera is free. Choose a photo or a video instead.")}),r=[],o=()=>s.getTracks().forEach(a=>a.stop());addEventListener("pagehide",o);try{if(n())return null;i.muted=i.playsInline=!0,i.srcObject=s,e(),await i.play();let a=8,c=0;for(;!n();){let l=await F0(O0(i),performance.now()/1e3);if(c||=performance.now(),n())break;l&&(r.push(l),B0(r));let h=vl(r),u=l?bl(l,h):"none",f=performance.now()-c>25e3,d=r.filter(p=>!bl(p,h)).length;if(t(Vu[u||"good"],Math.min(1,d/a)),d>=a||f&&d)break;if(f)throw Error("No clear front view found. "+Vu[u]+", then try again.");await new Promise(p=>setTimeout(p,110))}if(n()){for(let l of r)l.canvas&&th(l.canvas);return null}return o(),t("Ready",1),await k0(r,.1)}finally{removeEventListener("pagehide",o),o(),i.srcObject=null}}var fe=i=>document.getElementById(i),us=Zm({alpha:!0,antialias:!0,canvas:fe("view")}),Qs=new Ct(23,.8,.01,10),Nn=new ml(Qs,fe("view"));Nn.minDistance=.42;Nn.maxDistance=2.8;Nn.enablePan=!1;var q0=Ql(),Sd=Ql(),hw=new Ut({color:13683388,roughness:.85,side:_t}),uw=new xn({color:1657674,wireframe:!0}),Dn="style",er="rest",Sn,da,rt,dn,ih=null,bn=!0,sh,V0,Vi=!1,rh=A0(i=>{!rt||bn||(Vi=!0,i||Dn!=="style"||!rt.appearance.enabled?(Dn="style",Gi("modes","mode",Dn),fs()):(Bs(da,rt.appearance),ma()))}),wn=i=>fe("status").textContent=i,Gi=(i,e,t)=>{for(let n of fe(i).children)n.setAttribute("aria-pressed",n.dataset[e]===String(t))};function ma(){if(!Sn)return;let i=fe("view").clientWidth,e=fe("view").clientHeight;!i||!e||(us.setScissorTest(!0),[q0,Sd].forEach((t,n)=>{let s=Math.floor(n*i/2),r=Math.floor((n+1)*i/2)-s;us.setScissor(s,0,r,e),us.setViewport(s,0,r,e),us.render(t,Qs)}),us.setScissorTest(!1))}function nh(){V0??=requestAnimationFrame(()=>{V0=null,ma()})}function Y0(){let{clientWidth:i,clientHeight:e}=fe("stage");!i||!e||(us.setPixelRatio(Math.min(devicePixelRatio,2)),us.setSize(i,e,!1),Qs.aspect=i/e*.5,Qs.updateProjectionMatrix(),ma())}function wd(i){Gi("angles","yaw",i);let e=i*Math.PI/180,t=fe("wide").checked,n=t?2.5:.894;Nn.target.set(0,Sn[0].eye-(t?.25:.019),.058),Qs.position.copy(Nn.target).add(new k(n*Math.sin(e),0,n*Math.cos(e))),Nn.update(),nh()}function G0(i){let e={rest:{},blink:{eyeBlinkLeft:1,eyeBlinkRight:1},smile:{mouthSmileLeft:.7,mouthSmileRight:.7},vowel:{jawOpen:.45,mouthOpenLips:.24}},t=Dn==="clay"?hw:Dn==="wire"?uw:null;for(let{o:n,material:s}of i.parts)if(n.visible=!t||!/^mesh_(hair-|lashes-|brows-|cornea)/.test(n.name),n.material=t||s,n.morphTargetInfluences?.fill(0),n.morphTargetInfluences)for(let[r,o]of Object.entries(e[er])){let a=n.morphTargetDictionary[r];a!=null&&(n.morphTargetInfluences[a]=o)}}function Td(){for(let i of["choose","chooseVideo","useCamera"])fe(i).disabled=bn;fe("run").disabled=bn||!dn,fe("clear").disabled=bn||!dn&&!rt,fe("guides").disabled=!rt?.ref.canvas,fe("next").hidden=!rt,fe("use").disabled=bn,fe("run").classList.toggle("primary",!rt),fe("settings").disabled=bn||!rt;for(let i of["angles","modes"])for(let e of fe(i).children)e.disabled=bn;fe("wide").disabled=bn,fe("lift").disabled=Dn!=="style",Nn.enabled=!bn}function bd(i,e,t){i.built!==e&&(i.built=null,t(),i.built=e)}function fs(){let[i,e,t]=Sn,n=Dn==="style",s=+fe("strength").value/100,r=n&&rt?.hair.pulled?t:e;if(da!==r&&(da?.model.removeFromParent(),da=r,Sd.add(r.model)),rt){let o=rt.hair.lift=+fe("lift").value,a=n&&rt.appearance.enabled;bd(i,"basic "+n,()=>eh(i,rt,n)),bd(r,["fit",n,s,a].join(" "),()=>{Zs(r,rt,s,n),r.crown=o}),n&&r.crown!==o&&(v0(r,rt),r.crown=o),a&&Bs(r,rt.appearance)}else for(let o of[i,r])bd(o,"template",()=>o.reset());G0(i),G0(r),ma(),fe("pct").textContent=Math.round(s*100)+"%",fe("mm").textContent=fe("lift").value+" mm",fe("label").textContent=rt?"After \xB7 Face Fit":"A06 \xB7 Preview",fe("labels").firstElementChild.textContent=rt?"Before \xB7 Basic fit":"A06 \xB7 Original",Td()}function pa(){cancelAnimationFrame(sh),rh.bind(null,null);for(let i of Sn)Yr(i,!0),i.built=null;dn&&(dn.width=dn.height=1);for(let{canvas:i}of ih?.refs||[])i!==dn&&(i.width=i.height=1);dn=rt=ih=null,Vi=!1,fe("frames").replaceChildren(),fe("frames").hidden=!0,ku(),fe("ref").width=fe("ref").height=1,fe("ref").hidden=!0,fe("hint").hidden=!1,fe("guides").checked=fe("wide").checked=!1,fe("lift").value=2,fe("strength").value=100,Dn="style",er="rest",Gi("modes","mode",Dn),Gi("expressions","exp",er),fs(),wd(0),wn("Choose a photo or a short video, or use the camera.")}async function $s(i){if(!bn){bn=!0,cancelAnimationFrame(sh),rh.pause();try{fs(),await i()}catch(e){wn(e.message||"Please try another portrait.")}finally{bn=!1,Td()}}}async function fw(i){if(!/^image\/(jpeg|png|webp)$/.test(i.type)||i.size>12e6)throw Error("Choose a JPEG, PNG or WebP up to 12 MB.");let e=await createImageBitmap(i).catch(()=>{throw Error("Could not read this image.")});try{if(e.width*e.height>24e6||Math.min(e.width,e.height)<100)throw Error("Use a photo at least 100 px across and under 24 MP.");let t=Math.min(1,1200/Math.max(e.width,e.height)),n=document.createElement("canvas");n.width=Math.round(e.width*t),n.height=Math.round(e.height*t),n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0,n.width,n.height),pa(),dn=n;let s=fe("ref");s.width=n.width,s.height=n.height,s.getContext("2d").drawImage(n,0,0),s.hidden=!1,fe("hint").hidden=!0,wn("Photo ready. Fit face & hair to compare the results.")}finally{e.close()}}function j0(i){pa(),ih=i,dn=i.ref.canvas;let e=fe("ref");e.width=dn.width,e.height=dn.height,e.getContext("2d").drawImage(dn,0,0),e.hidden=!1,fe("hint").hidden=!0;let t=i.refs.length;fe("frames").replaceChildren(...i.refs.map(({canvas:n,p:s})=>{let r=document.createElement("canvas"),o=s.map(d=>d.x),a=s.map(d=>d.y),c=Math.min(...o),l=Math.min(...a),h=Math.max(...o)-c,u=Math.max(...a)-l,f=1.25*Math.max(h,u);return r.width=r.height=112,r.getContext("2d").drawImage(n,c+h/2-f/2,l+u/2-f/2,f,f,0,0,112,112),r})),fe("frames").hidden=t<2,wn(t>1?t+" good front views found. Fit face & hair joins them.":"One good front view found. A longer clip, looking at the camera, gives more.")}async function dw(){let i=fe("camera"),e=!1;i.onclose=()=>{e=!0};let t=(n,s=0)=>{fe("cameraHint").textContent!==n&&(fe("cameraHint").textContent=n),fe("cameraBar").value=s};try{wn("Allow the camera to continue\u2026");let n=await H0(fe("live"),{tell:t,stopped:()=>e,open(){t("Loading the face models\u2026"),i.showModal()}});n?j0(n):wn(e?"Camera closed.":"No clear front view found.")}finally{i.onclose=null,i.open&&i.close()}}function Z0(){if(!rt.before)return"Your saved face is open.";let i=[rt.before,rt.after].map(t=>cs(rt.ref,t).toFixed(2)).join(" \u2192 ");return(rt.hair.valid?rt.hair.cut:"Template hair")+" \xB7 Front error "+i+"% of eye spacing at full fit, with hair held fixed. Not a likeness score."}async function pw(){if(!dn)return;wn("Loading models and measuring the portrait\u2026");let i=b0(us),e=Sn[1],t=fe("view"),n=document.createElement("canvas");ma(),n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),t.after(n),t.style.visibility="hidden";try{let s=await T0(dn,e,i.snap,r=>wn("Refining the face \xB7 "+r+" / 4"),ih);if(!s.geo.valid)throw Error("Try another portrait with a relaxed expression.");s.hair.valid||(s.hair={valid:!1,pulled:!1,lift:2}),s.hair.pulled&&!Sn[2]&&(Sn[2]=await Ks(!0));for(let r of Sn)Yr(r,!0);rt=s,Vi=!0,fe("lift").value=rt.hair.lift,rh.bind(rt.appearance,dn),fe("strength").value=100,er="rest",Dn="style",Gi("modes","mode",Dn),Gi("expressions","exp",er),ed(fe("ref"),rt.ref,fe("guides").checked),wn(Z0())}finally{ku(),i.close(),t.style.visibility="",n.remove(),n.width=n.height=1;for(let s of Sn)s.built=null;da===e&&Sd.add(e.model),Y0(),fs(),wd(0)}}async function W0(i,e=!1){wn("Preparing "+i.toUpperCase()+"\u2026");let t=await N0(rt,i==="vrm",+fe("strength").value/100,e||i==="vrm");L0(t,"Human-Studio-Face-Fit"+(e?"-tpose":"")+"."+i),wn("Export ready. "+Z0())}var X0="./?from=fit#a06";function mw(){let i=y0(_d("c06"),x0(rt,+fe("strength").value/100));try{localStorage.setItem("look-c06",JSON.stringify(i))}catch{throw Error("This browser does not let the page save the face. Use Save GLB instead.")}Vi=!1}async function gw(){let i=_d("c06").fit;if(!i)return;let e=Zl(i);e.hair.pulled&&(Sn[2]??=await Ks(!0)),rt=w0(Sn[1],e),fe("lift").value=rt.hair.lift,fe("strength").value=100*i.strength,rh.bind(rt.appearance,null),fs(),wn("Your saved face is open. Change it here, or choose another photo.")}async function xw(){Td(),Sn=await Promise.all([Ks(),Ks()]),q0.add(Sn[0].model),new ResizeObserver(Y0).observe(fe("stage")),fe("view").addEventListener("webglcontextrestored",nh),Nn.addEventListener("change",nh),Nn.addEventListener("start",()=>Gi("angles","yaw","none"));for(let i of fe("angles").children)i.onclick=()=>wd(+i.dataset.yaw);for(let i of fe("expressions").children)i.onclick=()=>{er=i.dataset.exp,Gi("expressions","exp",er),fs()};for(let i of fe("modes").children)i.onclick=()=>{Dn=i.dataset.mode,Gi("modes","mode",Dn),fs()};fe("wide").onchange=()=>{let i=fe("wide").checked,e=Qs.position.clone().sub(Nn.target).setLength(i?2.5:.894);Nn.target.y=Sn[0].eye-(i?.25:.019),Qs.position.copy(Nn.target).add(e),Nn.update(),nh()},fe("guides").onchange=()=>ed(fe("ref"),rt.ref,fe("guides").checked);for(let i of["strength","lift"])fe(i).oninput=()=>{Vi=!0,cancelAnimationFrame(sh),sh=requestAnimationFrame(fs)};for(let i of["glb","vrm"])fe(i).onclick=()=>$s(()=>W0(i));fe("glbT").onclick=()=>$s(()=>W0("glb",!0)),fe("use").onclick=()=>$s(async()=>{mw(),location.href=X0});for(let i of document.querySelectorAll("a.home"))i.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||!rt)return;if(e.preventDefault(),Vi&&confirm(`Use this face in the Studio?

Cancel goes back without it.`))return fe("use").click();if(bn)return;let t=!Vi;Vi=!1,location.href=t?X0:"./#a06"};addEventListener("beforeunload",i=>{Vi&&i.preventDefault()}),fe("choose").onclick=()=>fe("file").click(),fe("file").onchange=()=>{let i=fe("file").files[0];fe("file").value="",i&&$s(()=>fw(i))},fe("chooseVideo").onclick=()=>fe("videoFile").click(),fe("videoFile").onchange=()=>{let i=fe("videoFile").files[0];fe("videoFile").value="",i&&$s(async()=>j0(await z0(i,wn)))},fe("useCamera").onclick=()=>$s(dw),fe("closeCamera").onclick=()=>fe("camera").close(),fe("run").onclick=()=>$s(pw),fe("clear").onclick=pa,bn=!1,pa(),await gw().catch(i=>{console.error(i),pa()})}xw().catch(()=>wn("Could not load A06. Check your connection and reload."));})();
