/*! Human Studio Community · Original code © 2026 Bui Cong Nguyen · SolluxLabs.com · MPL-2.0 · Source: https://github.com/buicongnguyen/human-studio-community */
(()=>{var r0=Object.defineProperty;var gi=(s,e)=>()=>(s&&(e=s(s=0)),e);var o0=(s,e)=>{for(var t in e)r0(s,t,{get:e[t],enumerable:!0})};function a0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function c0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gp(){let s=wr("canvas");return s.style.display="block",s}function Mo(...s){let e="THREE."+s.shift();Tr?Tr("log",e,...s):console.log(e,...s)}function Vp(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Le(...s){s=Vp(s);let e="THREE."+s.shift();if(Tr)Tr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ze(...s){s=Vp(s);let e="THREE."+s.shift();if(Tr)Tr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Yn(...s){let e=s.join(" ");e in ff||(ff[e]=!0,Le(...s))}function Hp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ai(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function nu(s,e){return(s%e+e)%e}function h0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function u0(s,e,t){return s!==e?(t-s)/(e-s):0}function xo(s,e,t){return(1-t)*s+t*e}function d0(s,e,t,n){return xo(s,e,1-Math.exp(-t*n))}function f0(s,e=1){return e-Math.abs(nu(s,e*2)-e)}function p0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function m0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function g0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function y0(s,e){return s+Math.random()*(e-s)}function x0(s){return s*(.5-Math.random())}function _0(s){s!==void 0&&(pf=s);let e=pf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(s){return s*yo}function M0(s){return s*Vs}function S0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function b0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function sa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function w0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function su(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function T0(){let s={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?vo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vn]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:gf,fromXYZ:yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:gf,fromXYZ:yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),s}function Fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ar.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function $c(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function oh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Fs.fromArray(s,r);let a=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Af(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ai()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function V0(s,e,t,n,i,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===bi,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:s}}function Wa(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Oa),s.getVertexAttribute("position",l,Fa),s.getVertexAttribute("position",c,Ba);let h=V0(s,e,t,n,Oa,Fa,Ba,Lf);if(h){let u=new D;wo.getBarycoord(Lf,Oa,Fa,Ba,u),i&&(s.getVertexAttribute("uv",a,ka),s.getVertexAttribute("uv",l,za),s.getVertexAttribute("uv",c,Ga),h.uv=new Ie().addScaledVector(ka,u.x).addScaledVector(za,u.y).addScaledVector(Ga,u.z)),r&&(s.getVertexAttribute("uv1",a,ka),s.getVertexAttribute("uv1",l,za),s.getVertexAttribute("uv1",c,Ga),h.uv1=new Ie().addScaledVector(ka,u.x).addScaledVector(za,u.y).addScaledVector(Ga,u.z)),o&&(s.getVertexAttribute("normal",a,Cf),s.getVertexAttribute("normal",l,If),s.getVertexAttribute("normal",c,Pf),h.normal=new D().addScaledVector(Cf,u.x).addScaledVector(If,u.y).addScaledVector(Pf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};wo.getNormal(Oa,Fa,Ba,d.normal),h.face=d,h.barycoord=u}return h}function Ka(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(gl.fromBufferAttribute(a,i),yl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,yl,ph,Vf)>n)return;ph.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:Vf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function qf(s,e,t,n,i,r,o){let a=vh.distanceSqToPoint(s);if(a<t){let l=new D;vh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function q0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=qp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=J0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,t,a,l,c,0),o}function qp(s,e,t,n,i){let r;if(i===ly(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Yf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Yf(o/n|0,s[o],s[o+1],r);return r&&Ur(r,r.next)&&(Uo(r),r=r.next),r}function Xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Do(s,e,t,n,i,r,o){if(!s)return;!o&&r&&ny(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?j0(s,n,i,r):Y0(s)){e.push(l.i,s.i,c.i),Uo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=K0(Xs(s),e),Do(s,e,t,n,i,r,2)):o===2&&Z0(s,e,t,n,i,r):Do(Xs(s),e,t,n,i,r,1);break}}}function Y0(s){let e=s.prev,t=s,n=s.next;if(Ct(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&mo(i,a,r,l,o,c,p.x,p.y)&&Ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Ct(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Mh(f,p,e,t,n),M=Mh(x,m,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=g&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&mo(a,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&mo(a,h,l,u,c,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==o&&mo(a,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&mo(a,h,l,u,c,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ur(n,i)&&jp(n,t,t.next,i)&&No(n,i)&&No(i,n)&&(e.push(n.i,t.i,i.i),Uo(t),Uo(t.next),t=s=i),t=t.next}while(t!==s);return Xs(t)}function Z0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ry(o,a)){let l=Kp(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Do(o,e,t,n,i,r,0),Do(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function J0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(sy(c))}i.sort($0);for(let r=0;r<i.length;r++)t=Q0(i[r],t);return t}function $0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Q0(s,e){let t=ey(s,e);if(!t)return e;let n=Kp(t,s);return Xs(n,n.next),Xs(t,t.next)}function ey(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Ur(s,t))return t;do{if(Ur(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);No(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ty(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ty(s,e){return Ct(s.prev,s,e.prev)<0&&Ct(e.next,s,s.next)<0}function ny(s,e,t,n){let i=s;do i.z===0&&(i.z=Mh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,iy(i)}function iy(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Mh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function sy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yp(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function mo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yp(s,e,t,n,i,r,o,a)}function ry(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!oy(s,e)&&(No(s,e)&&No(e,s)&&ay(s,e)&&(Ct(s.prev,s,e.prev)||Ct(s,e.prev,e))||Ur(s,e)&&Ct(s.prev,s,s.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ur(s,e){return s.x===e.x&&s.y===e.y}function jp(s,e,t,n){let i=Qa(Ct(s,e,t)),r=Qa(Ct(s,e,n)),o=Qa(Ct(t,n,s)),a=Qa(Ct(t,n,e));return!!(i!==r&&o!==a||i===0&&$a(s,t,e)||r===0&&$a(s,n,e)||o===0&&$a(t,s,n)||a===0&&$a(t,e,n))}function $a(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Qa(s){return s>0?1:s<0?-1:0}function oy(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function No(s,e){return Ct(s.prev,s,s.next)<0?Ct(s,e,s.next)>=0&&Ct(s,s.prev,e)>=0:Ct(s,e,s.prev)<0||Ct(s,s.next,e)<0}function ay(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Kp(s,e){let t=Sh(s.i,s.x,s.y),n=Sh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yf(s,e,t,n){let i=Sh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ly(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function jf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Kf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function Qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Zf(i))i.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Zf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function dn(s){let e={};for(let t=0;t<s.length;t++){let n=Qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Zf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cy(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ru(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}function ds(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function go(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function dy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Jf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function fy(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Jp(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function py(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function my(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Jp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=py(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function $f(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Qf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function gy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return Rn;case"color":return zo;case"quaternion":return nn;case"bool":case"boolean":return ji;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function yy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gy(s.type);if(s.times===void 0){let n=[],i=[];fy(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),go(s.settings)&&(t.settings={inTangents:ds(s.settings.inTangents,Float32Array),outTangents:ds(s.settings.outTangents,Float32Array)}),t}function ep(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Qp(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Qp(s.children[t]));return e}function lu(s,e,t,n){let i=Ey(n);switch(t){case jh:return s*e;case Ll:return s*e/i.components*i.byteLength;case Dl:return s*e/i.components*i.byteLength;case As:return s*e*2/i.components*i.byteLength;case Nl:return s*e*2/i.components*i.byteLength;case Kh:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Ul:return s*e*4/i.components*i.byteLength;case Jo:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:case kl:return Math.max(s,16)*Math.max(e,8)/4;case Ol:case Bl:return Math.max(s,8)*Math.max(e,8)/2;case zl:case Gl:case Hl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vl:case ta:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case na:case uc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(s){switch(s){case In:case Wh:return{byteLength:1,components:1};case Hr:case Xh:case ci:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case li:case Cl:case bn:return{byteLength:4,components:1};case qh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Ss,bs,rp,Ih,op,jo,ap,zr,bi,Sn,un,js,Gr,Ph,Lh,Dh,lp,Ks,cp,hp,up,dp,fp,pp,mp,gp,Nh,Uh,yp,xp,_p,vp,Mp,Sp,bp,wp,Tp,ol,al,ll,Sr,cl,hl,ul,dl,Ko,Ap,Ep,wi,Oh,Fh,Bh,kh,zh,Gh,Vh,xh,Rp,Hh,$i,ws,Zs,Zo,kn,en,fs,gt,Ts,Js,Dt,Vr,Zn,In,Wh,Xh,Hr,Cl,li,bn,ci,Il,Pl,$s,qh,Yh,jh,Kh,Pn,vi,Ti,Ll,Dl,As,Nl,Ul,Jo,$o,Qo,ea,Ol,Fl,Bl,kl,zl,Gl,Vl,Hl,Wl,ta,Xl,ql,Yl,jl,Kl,Zl,Jl,$l,Ql,ec,tc,nc,ic,sc,rc,oc,ac,lc,cc,hc,na,uc,Cp,Ip,Pp,Bi,ki,sl,_h,zs,Gs,_o,dc,Lp,Zh,ia,Wr,Dp,Xr,Np,hi,st,vn,vo,dt,rl,Up,Op,Fp,Bp,Jh,kp,zp,$h,Qh,eu,tu,qn,br,l0,ff,Tr,Wp,jn,an,pf,yo,Vs,Pe,Ie,Ue,D,Xc,mf,He,qc,gf,yf,Ve,ar,Ar,A0,zi,E0,jc,Et,Ze,fl,zn,So,pl,ge,lr,ii,R0,C0,as,Ta,On,xf,_f,Nt,bo,I0,vf,cr,Pi,Aa,ro,P0,L0,Mf,Sf,bf,wf,D0,hr,Kc,Zc,Jc,pt,Ht,N0,Er,Xp,si,Us,Me,ln,ps,ri,Li,Qc,Di,ur,dr,Tf,eh,th,nh,ih,sh,rh,wo,Gn,Ni,oi,Ea,fr,pr,mr,ls,cs,Os,oo,Ra,Ca,Fs,U0,kt,Ia,O0,mt,ms,Rr,At,F0,ao,ah,An,B0,Xn,lh,gr,Fn,lo,yi,Pa,La,Wt,Cr,_n,Ir,ch,k0,z0,Bn,G0,cn,Ui,hh,Da,Na,Gi,Kn,Ef,Bs,Ua,Rf,Oa,Fa,Ba,Cf,If,Pf,ka,za,Ga,uh,Va,Lf,Ha,tn,co,Df,Nf,Uf,ho,Xa,dh,Of,fh,Hs,Vi,Pr,Ff,H0,Ws,Hi,yr,Bf,qa,kf,W0,uo,fo,To,ks,X0,Ya,gs,zf,ml,Wi,gl,yl,Gf,po,ja,ph,Vf,Xi,Hf,Wf,Lr,Ao,Dr,Xf,vh,Za,Ja,Eo,ys,Ro,Co,qi,Io,Po,Nr,Lo,bh,Oo,Fo,Zp,hy,uy,Mi,xl,Yi,Mn,xs,Bo,_l,vl,Si,Ml,ko,Sl,bl,En,ji,zo,Vn,wl,nn,Ki,Rn,hn,_i,Or,$p,Cn,Oi,wh,_s,xr,Tl,qs,vs,Go,mh,tp,np,Fr,el,tl,xi,Vo,hs,ip,sp,Vt,Th,Ys,Ah,Ms,Zi,Eh,Ji,Ho,ai,gh,Wo,_r,vr,Br,Al,El,ou,xy,au,_y,vy,My,Sy,by,wy,Ty,nl,Rh,tt,Rl,Ay,Xo,kr,Ch,us,il,yh,qo,Yo,cu=gi(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rp=0,Ih=1,op=2,jo=1,ap=2,zr=3,bi=0,Sn=1,un=2,js=0,Gr=1,Ph=2,Lh=3,Dh=4,lp=5,Ks=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,Nh=204,Uh=205,yp=206,xp=207,_p=208,vp=209,Mp=210,Sp=211,bp=212,wp=213,Tp=214,ol=0,al=1,ll=2,Sr=3,cl=4,hl=5,ul=6,dl=7,Ko=0,Ap=1,Ep=2,wi=0,Oh=1,Fh=2,Bh=3,kh=4,zh=5,Gh=6,Vh=7,xh="attached",Rp="detached",Hh=300,$i=301,ws=302,Zs=303,Zo=304,kn=1e3,en=1001,fs=1002,gt=1003,Ts=1004,Js=1005,Dt=1006,Vr=1007,Zn=1008,In=1009,Wh=1010,Xh=1011,Hr=1012,Cl=1013,li=1014,bn=1015,ci=1016,Il=1017,Pl=1018,$s=1020,qh=35902,Yh=35899,jh=1021,Kh=1022,Pn=1023,vi=1026,Ti=1027,Ll=1028,Dl=1029,As=1030,Nl=1031,Ul=1033,Jo=33776,$o=33777,Qo=33778,ea=33779,Ol=35840,Fl=35841,Bl=35842,kl=35843,zl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,ta=37490,Xl=37491,ql=37808,Yl=37809,jl=37810,Kl=37811,Zl=37812,Jl=37813,$l=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,na=36285,uc=36286,Cp=2200,Ip=2201,Pp=2202,Bi=2300,ki=2301,sl=2302,_h=2303,zs=2400,Gs=2401,_o=2402,dc=2500,Lp=2501,Zh=0,ia=1,Wr=2,Dp=3200,Xr=0,Np=1,hi="",st="srgb",vn="srgb-linear",vo="linear",dt="srgb",rl=7680,Up=519,Op=512,Fp=513,Bp=514,Jh=515,kp=516,zp=517,$h=518,Qh=519,eu=35044,tu="300 es",qn=2e3,br=2001;l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);ff={},Tr=null;Wp={[ol]:ol,[ll]:ul,[cl]:cl,[Sr]:hl,[al]:al,[ul]:ll,[dl]:dl,[hl]:Sr},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,yo=Math.PI/180,Vs=180/Math.PI;Pe={DEG2RAD:yo,RAD2DEG:Vs,generateUUID:Ai,clamp:Ye,euclideanModulo:nu,mapLinear:h0,inverseLerp:u0,lerp:xo,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:y0,randFloatSpread:x0,seededRandom:_0,degToRad:v0,radToDeg:M0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:sa,setQuaternionFromProperEuler:w0,normalize:su,denormalize:iu},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);g=Math.sin(g*M)/v,a=Math.sin(a*M)/v,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new D,mf=new Ue,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],M=i[1],v=i[4],_=i[7],A=i[2],S=i[5],y=i[8];return r[0]=o*x+a*M+l*A,r[3]=o*m+a*v+l*S,r[6]=o*g+a*_+l*y,r[1]=c*x+h*M+u*A,r[4]=c*m+h*v+u*S,r[7]=c*g+h*_+u*y,r[2]=d*x+f*M+p*A,r[5]=d*m+f*v+p*S,r[8]=d*g+f*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new He,gf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve=T0();Ar=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=wr("canvas")),ar.width=e.width,ar.height=e.height;let i=ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yc(i[o].image)):r.push(Yc(i[o]))}else r=Yc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};E0=0,jc=new D,Et=class s extends jn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=en,i=en,r=Dt,o=Zn,a=Pn,l=In,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ai(),this.name="",this.source=new zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Hh;Et.DEFAULT_ANISOTROPY=1;Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,A=(g+1)/2,S=(h+d)/4,y=(u+x)/4,b=(p+m)/4;return v>_&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=y/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=b/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=y/r,i=b/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Et({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zi(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pl=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=gt,this.minFilter=gt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ge=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,C0)}lookAt(e,t,n){let i=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),as.crossVectors(n,On),as.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),as.crossVectors(n,On)),as.normalize(),Ta.crossVectors(On,as),i[0]=as.x,i[4]=Ta.x,i[8]=On.x,i[1]=as.y,i[5]=Ta.y,i[9]=On.y,i[2]=as.z,i[6]=Ta.z,i[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],v=n[7],_=n[11],A=n[15],S=i[0],y=i[4],b=i[8],I=i[12],R=i[1],P=i[5],B=i[9],U=i[13],k=i[2],z=i[6],X=i[10],C=i[14],G=i[3],N=i[7],K=i[11],ee=i[15];return r[0]=o*S+a*R+l*k+c*G,r[4]=o*y+a*P+l*z+c*N,r[8]=o*b+a*B+l*X+c*K,r[12]=o*I+a*U+l*C+c*ee,r[1]=h*S+u*R+d*k+f*G,r[5]=h*y+u*P+d*z+f*N,r[9]=h*b+u*B+d*X+f*K,r[13]=h*I+u*U+d*C+f*ee,r[2]=p*S+x*R+m*k+g*G,r[6]=p*y+x*P+m*z+g*N,r[10]=p*b+x*B+m*X+g*K,r[14]=p*I+x*U+m*C+g*ee,r[3]=M*S+v*R+_*k+A*G,r[7]=M*y+v*P+_*z+A*N,r[11]=M*b+v*B+_*X+A*K,r[15]=M*I+v*U+_*C+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],M=l*f-c*d,v=a*f-c*u,_=a*d-l*u,A=o*f-c*h,S=o*d-l*h,y=o*u-a*h;return t*(x*M-m*v+g*_)-n*(p*M-m*A+g*S)+i*(p*v-x*A+g*y)-r*(p*_-x*S+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],M=t*a-n*o,v=t*l-i*o,_=t*c-r*o,A=n*l-i*a,S=n*c-r*a,y=i*c-r*l,b=h*x-u*p,I=h*m-d*p,R=h*g-f*p,P=u*m-d*x,B=u*g-f*x,U=d*g-f*m,k=M*U-v*B+_*P+A*R-S*I+y*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/k;return e[0]=(a*U-l*B+c*P)*z,e[1]=(i*B-n*U-r*P)*z,e[2]=(x*y-m*S+g*A)*z,e[3]=(d*S-u*y-f*A)*z,e[4]=(l*R-o*U-c*I)*z,e[5]=(t*U-i*R+r*I)*z,e[6]=(m*_-p*y-g*v)*z,e[7]=(h*y-d*_+f*v)*z,e[8]=(o*B-a*R+c*b)*z,e[9]=(n*R-t*B-r*b)*z,e[10]=(p*S-x*_+g*M)*z,e[11]=(u*_-h*S-f*M)*z,e[12]=(a*I-o*P-l*b)*z,e[13]=(t*P-n*I+i*b)*z,e[14]=(x*v-p*A-m*M)*z,e[15]=(h*A-u*v+d*M)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,M=l*c,v=l*h,_=l*u,A=n.x,S=n.y,y=n.z;return i[0]=(1-(x+g))*A,i[1]=(f+_)*A,i[2]=(p-v)*A,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(d+g))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(p+v)*y,i[9]=(m-M)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=lr.set(i[0],i[1],i[2]).length(),a=lr.set(i[4],i[5],i[6]).length(),l=lr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new D,ii=new ge,R0=new D(0,0,0),C0=new D(1,1,1),as=new D,Ta=new D,On=new D,xf=new ge,_f=new Ue,Nt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nt.DEFAULT_ORDER="XYZ";bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,vf=new D,cr=new Ue,Pi=new ge,Aa=new D,ro=new D,P0=new D,L0=new Ue,Mf=new D(1,0,0),Sf=new D(0,1,0),bf=new D(0,0,1),wf={type:"added"},D0={type:"removed"},hr={type:"childadded",child:null},Kc={type:"childremoved",child:null},Zc=!0,Jc=!0,pt=class s extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new Nt,n=new Ue,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new He}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(bf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(bf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ro,Aa,this.up):Pi.lookAt(Aa,ro,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),cr.setFromRotationMatrix(Pi),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),hr.child=e,this.dispatchEvent(hr),hr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=e}};pt.DEFAULT_UP=new D(0,1,0);Ht=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Us={h:0,s:0,l:0};Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=nu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(e,t=st){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return Ve.workingToColorSpace(ln.copy(this),e),Math.round(Ye(ln.r*255,0,255))*65536+Math.round(Ye(ln.g*255,0,255))*256+Math.round(Ye(ln.b*255,0,255))}getHexString(e=st){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=st){Ve.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==st?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Us),si.s===0&&(si.h=Us.h),Us.s===0&&(Us.h=si.h);let n=xo(si.h,Us.h,t),i=xo(si.s,Us.s,t),r=xo(si.l,Us.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Me;Me.NAMES=Xp;ps=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new D,Li=new D,Qc=new D,Di=new D,ur=new D,dr=new D,Tf=new D,eh=new D,th=new D,nh=new D,ih=new Ze,sh=new Ze,rh=new Ze,wo=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ri.subVectors(i,t),Li.subVectors(n,t),Qc.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Li),l=ri.dot(Qc),c=Li.dot(Li),h=Li.dot(Qc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),rh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ih,r.x),o.addScaledVector(sh,r.y),o.addScaledVector(rh,r.z),o}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Li.subVectors(e,t),ri.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ur.subVectors(i,n),dr.subVectors(r,n),eh.subVectors(e,n);let l=ur.dot(eh),c=dr.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,i);let h=ur.dot(th),u=dr.dot(th);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ur,o);nh.subVectors(e,r);let f=ur.dot(nh),p=dr.dot(nh);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(dr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Tf.subVectors(r,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Tf,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oo),Ra.subVectors(this.max,oo),fr.subVectors(e.a,oo),pr.subVectors(e.b,oo),mr.subVectors(e.c,oo),!oh(U0,fr,pr,mr,Ra)))return!1;ls.subVectors(pr,fr),cs.subVectors(mr,pr),Os.subVectors(fr,mr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Os.z,Os.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Os.z,0,-Os.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Os.y,Os.x,0];return oh(t,fr,pr,mr,Ra)?(Ca.crossVectors(ls,cs),t=[Ca.x,Ca.y,Ca.z],oh(t,fr,pr,mr,Ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,Ea=new Gn,fr=new D,pr=new D,mr=new D,ls=new D,cs=new D,Os=new D,oo=new D,Ra=new D,Ca=new D,Fs=new D,U0=[1,0,0,0,1,0,0,0,1];kt=new D,Ia=new Ie,O0=0,mt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.array)}},ms=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Rr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},At=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},F0=new Gn,ao=new D,ah=new D,An=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ao,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(ah)),this.expandByPoint(ao.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B0=0,Xn=new ge,lh=new pt,gr=new D,Fn=new Gn,lo=new Gn,yi=new D,Pa=new D,La=new D,Wt=class s extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?Rr:ms)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,Fn.min),La.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pa.addVectors(Fn.min,lo.min),La.addVectors(Fn.max,lo.max),Fn.expandByPoint(Pa),Fn.expandByPoint(La)):(Fn.expandByPoint(lo.min),Fn.expandByPoint(lo.max))}Fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)yi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yi.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(e,c),yi.add(gr)),i=Math.max(i,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let h=new D,u=new D,d=new D,f=new Ie,p=new Ie,x=new Ie,m=new D,g=new D;function M(I,R,P){c[I]=c[R]=c[P]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),a[I].add(m),a[R].add(m),a[P].add(m),l[I].add(g),l[R].add(g),l[P].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,R=v.length;I<R;++I){let P=v[I],B=P.start,U=P.count;for(let k=B,z=Math.min(e.count,B+U);k<z;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new D,A=new D,S=new D,y=new D;function b(I){S.fromBufferAttribute(i,I),y.copy(S);let R=a[I];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),A.crossVectors(y,R);let B=A.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new mt(d,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eu,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Af(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};_n=new D,Ir=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):iu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):su(e,this.data.array)}},ch=new D,k0=new D,z0=new He,Bn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ch.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),i=this.coplanarPoint(ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},G0=0,cn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Gr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=new D,hh=new D,Da=new D,Na=new D,Gi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hh).addScaledVector(Da,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,v=n.z-o.z,_=Math.abs(l),A=Math.abs(c),S=Math.abs(h),y,b,I,R,P,B,U,k,z,X,C,G;if(_>=A&&_>=S?(I=l,B=u,z=p,G=g,l>=0?(y=c,b=h,R=d,P=f,U=x,k=m,X=M,C=v):(y=h,b=c,R=f,P=d,U=m,k=x,X=v,C=M)):A>=S?(I=c,B=d,z=x,G=M,c>=0?(y=h,b=l,R=f,P=u,U=m,k=p,X=v,C=g):(y=l,b=h,R=u,P=f,U=p,k=m,X=g,C=v)):(I=h,B=f,z=m,G=v,h>=0?(y=l,b=c,R=u,P=d,U=p,k=x,X=g,C=M):(y=c,b=l,R=d,P=u,U=x,k=p,X=M,C=g)),I===0)return null;let N=y/I,K=b/I,ee=1/I,re=R-N*B,Re=P-K*B,Y=U-N*z,te=k-K*z,ce=X-N*G,Se=C-K*G,ae=ce*te-Se*Y,De=re*Se-Re*ce,lt=Y*Re-te*re;if(i){if(ae<0||De<0||lt<0)return null}else if((ae<0||De<0||lt<0)&&(ae>0||De>0||lt>0))return null;let be=ae+De+lt;if(be===0)return null;let Oe=ee*(ae*B+De*z+lt*G);return(be>0?Oe<0:Oe>0)?null:this.at(Oe/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ef=new ge,Bs=new Gi,Ua=new An,Rf=new D,Oa=new D,Fa=new D,Ba=new D,Cf=new D,If=new D,Pf=new D,ka=new Ie,za=new Ie,Ga=new Ie,uh=new Ze,Va=new Ze,Lf=new D,Ha=new D,tn=class extends pt{constructor(e=new Wt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Va.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(uh.fromBufferAttribute(o[c],t),a?Va.addScaledVector(uh,u):Va.addScaledVector(uh.sub(n),u))}n.add(Va)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ua.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ua,Rf)===null||Bs.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Ef),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let S=a.getX(_),y=a.getX(_+1),b=a.getX(_+2);i=Wa(this,g,e,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Wa(this,o,e,n,c,h,u,M,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let S=_,y=_+1,b=_+2;i=Wa(this,g,e,n,c,h,u,S,y,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let M=m,v=m+1,_=m+2;i=Wa(this,o,e,n,c,h,u,M,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};co=new Ze,Df=new Ze,Nf=new Ze,Uf=new Ze,ho=new Ze,Xa=new D,dh=new An,Of=new ge,fh=new Gi,Hs=class extends tn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(i),e.ray.intersectsSphere(dh)!==!1&&(Of.copy(i).invert(),fh.copy(e.ray).applyMatrix4(Of),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ho.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ho),n.x=ho.x,n.y=ho.y,n.z=ho.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Df.fromBufferAttribute(i.attributes.skinIndex,e),Nf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(co.copy(t),t.set(0,0,0,0)):(co.set(t.x,t.y,t.z,1),t.set(0,0,0)),co.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Nf.getComponent(r);if(o!==0){let a=Df.getComponent(r);Uf.copy(co).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Uf,o)}}return t.isVector4&&(t.w=co.w),t.applyMatrix4(this.bindMatrixInverse)}},Vi=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends Et{constructor(e=null,t=1,n=1,i,r,o,a,l,c=gt,h=gt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new ge,H0=new ge,Ws=class s{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:H0;Ff.multiplyMatrices(a,t[r]),Ff.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pr(t,e,e,Pn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new Vi),this.bones.push(o),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Hi=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new ge,Bf=new ge,qa=[],kf=new Gn,W0=new ge,uo=new tn,fo=new An,To=class extends tn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),kf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),fo.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,yr),Bf.multiplyMatrices(n,yr),uo.matrixWorld=Bf,uo.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let l=qa[o];l.instanceId=r,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(i*this.count),i,this.count,Ll,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new An,X0=new Ie(.5,.5),Ya=new D,gs=class{constructor(e=new Bn,t=new Bn,n=new Bn,i=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(i[0].setComponents(c-o,f-h,g-p,A-M).normalize(),i[1].setComponents(c+o,f+h,g+p,A+M).normalize(),i[2].setComponents(c+a,f+u,g+x,A+v).normalize(),i[3].setComponents(c-a,f-u,g-x,A-v).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,g-m,A-_).normalize();else if(i[4].setComponents(c-l,f-d,g-m,A-_).normalize(),t===qn)i[5].setComponents(c+l,f+d,g+m,A+_).normalize();else if(t===br)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=X0.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ya.x=i.normal.x>0?e.max.x:e.min.x,Ya.y=i.normal.y>0?e.max.y:e.min.y,Ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zf=new ge,ml=class s{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new gs),n[i].setFromProjectionMatrix(zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new gs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},Wi=class extends cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new D,yl=new D,Gf=new ge,po=new Gi,ja=new An,ph=new D,Vf=new D,Xi=class extends pt{constructor(e=new Wt,t=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)gl.fromBufferAttribute(t,i-1),yl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gl.distanceTo(yl);e.setAttribute("lineDistance",new At(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Gf.copy(i).invert(),po.copy(e.ray).applyMatrix4(Gf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),M=h.getX(x+1),v=Ka(this,e,po,l,g,M,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Ka(this,e,po,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Ka(this,e,po,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ka(this,e,po,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Hf=new D,Wf=new D,Lr=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Hf.fromBufferAttribute(t,i),Wf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hf.distanceTo(Wf);e.setAttribute("lineDistance",new At(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Dr=class extends cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xf=new ge,vh=new Gi,Za=new An,Ja=new D,Eo=class extends pt{constructor(e=new Wt,t=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Xf.copy(i).invert(),vh.copy(e.ray).applyMatrix4(Xf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ja.fromBufferAttribute(u,m),qf(Ja,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ja.fromBufferAttribute(u,p),qf(Ja,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ys=class extends Et{constructor(e=[],t,n,i,r,o,a,l,c,h,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ro=class extends Et{constructor(e=[],t=$i,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Co=class extends Et{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends Et{constructor(e,t,n=li,i,r,o,a=gt,l=gt,c,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends qi{constructor(e,t=li,n=$i,i,r,o=gt,a=gt,l,c=vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nr=class s extends Wt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function p(x,m,g,M,v,_,A,S,y,b,I){let R=_/y,P=A/b,B=_/2,U=A/2,k=S/2,z=y+1,X=b+1,C=0,G=0,N=new D;for(let K=0;K<X;K++){let ee=K*P-U;for(let re=0;re<z;re++){let Re=re*R-B;N[x]=Re*M,N[m]=ee*v,N[g]=k,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[g]=S>0?1:-1,h.push(N.x,N.y,N.z),u.push(re/y),u.push(1-K/b),C+=1}}for(let K=0;K<b;K++)for(let ee=0;ee<y;ee++){let re=d+ee+z*K,Re=d+ee+z*(K+1),Y=d+(ee+1)+z*(K+1),te=d+(ee+1)+z*K;l.push(re,Re,te),l.push(Re,Y,te),G+=6}a.addGroup(f,G,I),f+=G,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new ge;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};bh=class{static triangulate(e,t,n=2){return q0(e,t,n)}},Oo=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];jf(e),Kf(n,e);let o=e.length;t.forEach(jf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Kf(n,t[l]);let a=bh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Fo=class s extends Wt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*d-o;for(let v=0;v<c;v++){let _=v*u-r;p.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let v=M+c*g,_=M+c*(g+1),A=M+1+c*(g+1),S=M+1+c*g;f.push(v,_,S),f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};Zp={clone:Qs,merge:dn},hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new He().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xl=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mn=class extends Yi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xs=class extends cn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends Si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gs:r=e,a=2*t-n;break;case _o:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:o=e,l=2*n-t;break;case _o:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+M*o[c+A]+v*o[l+A]+_*o[u+A];return r}},ko=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Sl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends Si{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,M=u[g],v=u[g+1],_=e*d+p*2,A=h[_],S=h[_+1],y=my(n,t,M,A,i);r[p]=Jp(y,x,v,S,m)}return r}};En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),go(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bi:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case sl:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bi;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;go(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;go(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&c0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,go(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ki;ji=class extends En{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Bi;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;zo=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};zo.prototype.ValueTypeName="color";Vn=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";wl=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},nn=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};nn.prototype.ValueTypeName="quaternion";nn.prototype.InterpolantFactoryMethodSmooth=void 0;Ki=class extends En{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Bi;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;Rn=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Rn.prototype.ValueTypeName="vector";hn=class{constructor(e="",t=-1,n=[],i=dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(yy(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=dy(l);l=Jf(l,1,h),c=Jf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Vn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};_i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(ep(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!ep(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};Or=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new Or,Cn=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";Oi={},wh=class extends Error{constructor(e,t){super(e),this.response=t}},_s=class extends Cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){M();function M(){u.read().then(({done:v,value:_})=>{if(v)g.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,y=h.length;S<y;S++){let b=h[S];b.onProgress&&b.onProgress(A)}g.enqueue(_),M()}},v=>{g.error(v)})}}});return new Response(m)}else throw new wh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{_i.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},xr=new WeakMap,Tl=class extends Cn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=xr.get(o);u===void 0&&(u=[],xr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=wr("img");function l(){h(),t&&t(this);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}xr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),_i.remove(`image:${e}`);let d=xr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},qs=class extends Cn{constructor(e){super(e)}load(e,t,n,i){let r=new Et,o=new Tl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},vs=class extends pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new ge,tp=new D,np=new D,Fr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},el=new D,tl=new Ue,xi=new D,Vo=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(el,tl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,xi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},hs=new D,ip=new Ie,sp=new Ie,Vt=class extends Vo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends Fr{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ys=class extends vs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ah=class extends Fr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends Vo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends Fr{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ho=class extends vs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gh=new WeakMap,Wo=class extends Cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{gh.has(o)===!0?(i&&i(gh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),gh.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_r=-90,vr=1,Br=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Vt(_r,vr,e,t);i.layers=this.layers,this.add(i);let r=new Vt(_r,vr,e,t);r.layers=this.layers,this.add(r);let o=new Vt(_r,vr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(_r,vr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(_r,vr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(_r,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Al=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},El=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ue.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Ue.multiplyQuaternionsFlat(e,o,e,t,e,n),Ue.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},ou="\\[\\]\\.:\\/",xy=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",_y="[^"+ou.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",au),My=/(WCOD+)?/.source.replace("WCOD",_y),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),wy=new RegExp("^"+vy+My+Sy+by+"$"),Ty=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"],Rh=class{constructor(e,t,n){let i=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xy,"")}static parseTrackName(e){let t=wy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ty.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(t.objectIndex)||nl.includes(i)||nl.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=Rh;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Rl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:zs,endingEnd:zs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ip,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case dc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Pp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Cp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=Gs,i.endingEnd=Gs):(e?i.endingStart=this.zeroSlopeAtStart?Gs:zs:i.endingStart=_o,t?i.endingEnd=this.zeroSlopeAtEnd?Gs:zs:i.endingEnd=_o),i.endingStart!==r||i.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Ay=new Float32Array(1),Xo=class extends jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new El(tt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i.get(t);o===void 0&&(o=new Map,i.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),a.delete(r),a.size===0&&o.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ko(new Float32Array(2),new Float32Array(2),1,Ay),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?hn.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=dc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Rl(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?hn.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},kr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ch=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},us=new D,il=new ge,yh=new ge,qo=class extends Lr{constructor(e){let t=Qp(e),n=new Wt,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new At(i,3)),n.setAttribute("color",new At(r,3));let o=new Wi({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Me(255),l=new Me(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");yh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(il.multiplyMatrices(yh,a.matrixWorld),us.setFromMatrixPosition(il),i.setXYZ(o,us.x,us.y,us.z),il.multiplyMatrices(yh,a.parent.matrixWorld),us.setFromMatrixPosition(il),i.setXYZ(o+1,us.x,us.y,us.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};Yo=class extends jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Mm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ry(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function yc(s,e,t){return new aa(s,{minFilter:Zn,generateMipmaps:e,type:ci,colorSpace:vn,depthBuffer:t})}function Yr(s,e,t){return new Mi({name:s,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Sn,blending:js,depthTest:!1,depthWrite:!1})}function em(s){return Yr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(s){return Yr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function hv(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function dv(s,e,t,n,i,r){let o=new Me(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let y=S.mapping;(y===$i||y===ws||y===Zs||y===Zo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let b=A.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new du(s)),y.renderTarget=p.fromTexture(S,b,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(A){let S=!1,y=x(A);y===null?v(o,a):y&&y.isColor&&(v(y,1),S=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(A,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new tn(new Nr(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Qs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sm),c.material.toneMapped=Ve.getTransfer(y.colorSpace)!==dt,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new tn(new Fo(2,2),new Mi({name:"BackgroundMaterial",uniforms:Qs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function v(A,S){A.getRGB(pc,ru(s)),t.buffers.color.setClear(pc.r,pc.g,pc.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:g,addToRenderList:M,dispose:_}}function fv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(P,B,U,k,z){let X=!1,C=u(P,k,U,B);r!==C&&(r=C,c(r.object)),X=f(P,k,U,z),X&&p(P,k,U,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(P,B,U,k),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,B,U,k){let z=k.wireframe===!0,X=n[B.id];X===void 0&&(X={},n[B.id]=X);let C=P.isInstancedMesh===!0?P.id:0,G=X[C];G===void 0&&(G={},X[C]=G);let N=G[U.id];N===void 0&&(N={},G[U.id]=N);let K=N[z];return K===void 0&&(K=d(l()),N[z]=K),K}function d(P){let B=[],U=[],k=[];for(let z=0;z<t;z++)B[z]=0,U[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:k,object:P,attributes:{},index:null}}function f(P,B,U,k){let z=r.attributes,X=B.attributes,C=0,G=U.getAttributes();for(let N in G)if(G[N].location>=0){let ee=z[N],re=X[N];if(re===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;C++}return r.attributesNum!==C||r.index!==k}function p(P,B,U,k){let z={},X=B.attributes,C=0,G=U.getAttributes();for(let N in G)if(G[N].location>=0){let ee=X[N];ee===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),z[N]=re,C++}r.attributes=z,r.attributesNum=C,r.index=k}function x(){let P=r.newAttributes;for(let B=0,U=P.length;B<U;B++)P[B]=0}function m(P){g(P,0)}function g(P,B){let U=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;U[P]=1,k[P]===0&&(s.enableVertexAttribArray(P),k[P]=1),z[P]!==B&&(s.vertexAttribDivisor(P,B),z[P]=B)}function M(){let P=r.newAttributes,B=r.enabledAttributes;for(let U=0,k=B.length;U<k;U++)B[U]!==P[U]&&(s.disableVertexAttribArray(U),B[U]=0)}function v(P,B,U,k,z,X,C){C===!0?s.vertexAttribIPointer(P,B,U,z,X):s.vertexAttribPointer(P,B,U,k,z,X)}function _(P,B,U,k){x();let z=k.attributes,X=U.getAttributes(),C=B.defaultAttributeValues;for(let G in X){let N=X[G];if(N.location>=0){let K=z[G];if(K===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let ee=K.normalized,re=K.itemSize,Re=e.get(K);if(Re===void 0)continue;let Y=Re.buffer,te=Re.type,ce=Re.bytesPerElement,Se=te===s.INT||te===s.UNSIGNED_INT||K.gpuType===Cl;if(K.isInterleavedBufferAttribute){let ae=K.data,De=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,lt=K.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let be=0;be<N.locationSize;be++)g(N.location+be,ae.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let be=0;be<N.locationSize;be++)m(N.location+be);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let be=0;be<N.locationSize;be++)v(N.location+be,re/N.locationSize,te,ee,De*ce,(lt+re/N.locationSize*be)*ce,Se)}else{if(K.isInstancedBufferAttribute){for(let ae=0;ae<N.locationSize;ae++)g(N.location+ae,K.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<N.locationSize;ae++)m(N.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ae=0;ae<N.locationSize;ae++)v(N.location+ae,re/N.locationSize,te,ee,re*ce,re/N.locationSize*ae*ce,Se)}}else if(C!==void 0){let ee=C[G];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(N.location,ee);break;case 3:s.vertexAttrib3fv(N.location,ee);break;case 4:s.vertexAttrib4fv(N.location,ee);break;default:s.vertexAttrib1fv(N.location,ee)}}}}M()}function A(){I();for(let P in n){let B=n[P];for(let U in B){let k=B[U];for(let z in k){let X=k[z];for(let C in X)h(X[C].object),delete X[C];delete k[z]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let U in B){let k=B[U];for(let z in k){let X=k[z];for(let C in X)h(X[C].object),delete X[C];delete k[z]}}delete n[P.id]}function y(P){for(let B in n){let U=n[B];for(let k in U){let z=U[k];if(z[P.id]===void 0)continue;let X=z[P.id];for(let C in X)h(X[C].object),delete X[C];delete z[P.id]}}}function b(P){for(let B in n){let U=n[B],k=P.isInstancedMesh===!0?P.id:0,z=U[k];if(z!==void 0){for(let X in z){let C=z[X];for(let G in C)h(C[G].object),delete C[G];delete z[X]}delete U[k],Object.keys(U).length===0&&delete n[B]}}}function I(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function pv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Pn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==In&&y!==bn&&!b&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:S}}function gv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Bn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,_=g.clippingState||null;l.value=_,_=h(p,d,v,f);for(let A=0;A!==v;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Sv(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function bv(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function wv(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function Tv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zs||f===Zo)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new aa(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Zs||f===Zo,x=f===$i||f===ws;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new xc(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new xc(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Zs?d.mapping=$i:f===Zo&&(d.mapping=ws),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Av(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Yn("WebGLRenderer: "+n+" extension not supported."),i}}}function Ev(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,v=m.count>=65535?Rr:ms,_=new v(Math.ceil(M/3)*6,1),A=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,I=0;b<M;b+=3){let R=y[b+0],P=y[b+1],B=y[b+2];A[I++]=R,A[I++]=P,A[I++]=P,A[I++]=B,A[I++]=B,A[I++]=R}}else{g=m.version;for(let y=0,b=0;y<M;y+=3){let I=y+0,R=y+1,P=y+2;A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=P,A[b++]=P,A[b++]=I}}_.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Rv(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Iv(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*u),y=new So(S,_,A,u);y.type=bn,y.needsUpdate=!0;let b=v*4;for(let R=0;R<u;R++){let P=m[R],B=g[R],U=M[R],k=_*A*4*R;for(let z=0;z<P.count;z++){let X=z*b;f===!0&&(i.fromBufferAttribute(P,z),S[k+X+0]=i.x,S[k+X+1]=i.y,S[k+X+2]=i.z,S[k+X+3]=0),p===!0&&(i.fromBufferAttribute(B,z),S[k+X+4]=i.x,S[k+X+5]=i.y,S[k+X+6]=i.z,S[k+X+7]=0),x===!0&&(i.fromBufferAttribute(U,z),S[k+X+8]=i.x,S[k+X+9]=i.y,S[k+X+10]=i.z,S[k+X+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new Ie(_,A)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Pv(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function Dv(s,e,t,n,i,r){let o=new zn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Wt;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tn(h,u),f=new Zi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,v=[],_=!1,A=performance.now();this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let b=0;b<v.length;b++){let I=v[b];I.setSize&&I.setSize(S,y)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let y=o.width,b=o.height;v.length>0&&a===null&&(a=new zn(y,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new zn(y,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&v.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new qi(y,b),r===!0&&(c.format=Ti,c.type=$s)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<v.length;R++){let P=v[R];P.setSize&&P.setSize(y,b),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===wi&&v.length===0)return!1;if(M=y,y!==null){let b=y.width,I=y.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=wi,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),b=(y-A)/1e3;A=y;let I=o,R=a;for(let P=0;P<v.length;P++){let B=v[P];B.enabled!==!1&&(B.render(S,R,I,b),B.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ve.getTransfer(p)===dt&&(u.defines.SRGB_TRANSFER="");let P=Lv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(M),S.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function jr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sm[i];if(r===void 0&&(r=new Float32Array(i),sm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function vc(s,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function Bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;lm.set(n),s.uniformMatrix2fv(this.addr,!1,lm),qt(t,n)}}function kv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;am.set(n),s.uniformMatrix3fv(this.addr,!1,am),qt(t,n)}}function zv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;om.set(n),s.uniformMatrix4fv(this.addr,!1,om),qt(t,n)}}function Gv(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function Xv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Mc(s){return s.version===0&&(s.compareFunction=Qh,s.needsUpdate=!0),s}function Kv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Mc(Am):r=Tm,t.setTexture2D(e||r,i)}function Zv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cm,i)}function Jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Mc(Em):r=Im,t.setTextureCube(e||r,i)}function $v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rm,i)}function Qv(s){switch(s){case 5126:return Nv;case 35664:return Uv;case 35665:return Ov;case 35666:return Fv;case 35674:return Bv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Hv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}function eM(s,e){s.uniform1fv(this.addr,e)}function tM(s,e){let t=jr(e,this.size,2);s.uniform2fv(this.addr,t)}function nM(s,e){let t=jr(e,this.size,3);s.uniform3fv(this.addr,t)}function iM(s,e){let t=jr(e,this.size,4);s.uniform4fv(this.addr,t)}function sM(s,e){let t=jr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rM(s,e){let t=jr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function oM(s,e){let t=jr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function aM(s,e){s.uniform1iv(this.addr,e)}function lM(s,e){s.uniform2iv(this.addr,e)}function cM(s,e){s.uniform3iv(this.addr,e)}function hM(s,e){s.uniform4iv(this.addr,e)}function uM(s,e){s.uniform1uiv(this.addr,e)}function dM(s,e){s.uniform2uiv(this.addr,e)}function fM(s,e){s.uniform3uiv(this.addr,e)}function pM(s,e){s.uniform4uiv(this.addr,e)}function mM(s,e,t){let n=this.cache,i=e.length,r=vc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Mc(Am):o=Tm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function gM(s,e,t){let n=this.cache,i=e.length,r=vc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cm,r[o])}function yM(s,e,t){let n=this.cache,i=e.length,r=vc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Mc(Em):o=Im;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function xM(s,e,t){let n=this.cache,i=e.length,r=vc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function _M(s){switch(s){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return xM}}function cm(s,e){s.seq.push(e),s.map[e.id]=e}function vM(s,e,t){let n=s.name,i=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cm(t,c===void 0?new fu(a,s,e):new pu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new mu(a),cm(t,u)),t=u}}}function hm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function bM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function wM(s){Ve._getMatrix(um,Ve.workingColorSpace,s);let e=`mat3( ${um.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(s)){case vo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function dm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bM(s.getShaderSource(e),a)}else return r}function TM(s,e){let t=wM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function EM(s,e){let t=AM[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function RM(){Ve.getLuminanceCoefficients(mc);let s=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function IM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function PM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function oa(s){return s!==""}function fm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gu(s){return s.replace(LM,DM)}function DM(s,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}function mm(s){return s.replace(NM,UM)}function UM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function FM(s){return OM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function kM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zM[s.combine]||"ENVMAP_BLENDING_NONE"}function VM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=FM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kM(t),u=GM(t),d=CM(t),f=IM(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oa).join(`
`),m.length>0&&(m+=`
`)):(x=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),m=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?$e.tonemapping_pars_fragment:"",t.toneMapping!==wi?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),RM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=gu(o),o=fm(o,t),o=pm(o,t),a=gu(a),a=fm(a,t),a=pm(a,t),o=mm(o),a=mm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+o,v=g+m+a,_=hm(i,i.VERTEX_SHADER,M),A=hm(i,i.FRAGMENT_SHADER,v);i.attachShader(p,_),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(R){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(_)||"",U=i.getShaderInfoLog(A)||"",k=P.trim(),z=B.trim(),X=U.trim(),C=!0,G=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(C=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,A);else{let N=dm(i,_,"vertex"),K=dm(i,A,"fragment");ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+N+`
`+K)}else k!==""?Le("WebGLProgram: Program Info Log:",k):(z===""||X==="")&&(G=!1);G&&(R.diagnostics={runnable:C,programLog:k,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(_),i.deleteShader(A),y=new qr(i,p),b=PM(i,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,MM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=A,this}function WM(s){return s===As||s===ta||s===na}function XM(s,e,t,n,i,r){let o=new bo,a=new yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,I,R,P,B){let U=R.fog,k=P.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,C=e.get(y.envMap||z,X),G=d[y.type],N=n.precision;y.precision!==null&&(N=n.getMaxPrecision(y.precision),N!==y.precision&&Le("WebGLProgram.getParameters:",y.precision,"not supported, using",N,"instead."));let K=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=K!==void 0?K.length:0,re=0;k.morphAttributes.position!==void 0&&(re=1),k.morphAttributes.normal!==void 0&&(re=2),k.morphAttributes.color!==void 0&&(re=3);let Re,Y,te,ce;if(G){let xe=Ri[G];Re=xe.vertexShader,Y=xe.fragmentShader}else{Re=y.vertexShader,Y=y.fragmentShader;let xe=a.getVertexShaderStage(y),Je=a.getFragmentShaderStage(y);a.update(y,xe,Je),te=xe.id,ce=Je.id}let Se=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,lt=P.isBatchedMesh===!0,be=!!y.map,Oe=!!y.matcap,it=!!C,qe=it&&C.isPMREMTexture===!0,Lt=!!y.aoMap,vt=!!y.lightMap,sn=!!y.bumpMap&&y.wireframe===!1,ft=!!y.normalMap,pn=!!y.displacementMap,Rt=!!y.emissiveMap,Ft=!!y.metalnessMap,mn=!!y.roughnessMap,gn=y.anisotropy>0,F=y.clearcoat>0,yn=y.diffuseRoughness>0,wt=y.dispersion>0,Tt=y.retroreflectivity>0,ue=y.iridescence>0,zt=y.sheen>0,Be=y.transmission>0,We=gn&&!!y.anisotropyMap,E=F&&!!y.clearcoatMap,w=F&&!!y.clearcoatNormalMap,V=F&&!!y.clearcoatRoughnessMap,ne=yn&&!!y.diffuseRoughnessMap,Q=ue&&!!y.iridescenceMap,le=ue&&!!y.iridescenceThicknessMap,de=zt&&!!y.sheenColorMap,J=zt&&!!y.sheenRoughnessMap,$=!!y.specularMap,he=!!y.specularColorMap,we=!!y.specularIntensityMap,L=Be&&!!y.transmissionMap,Z=Be&&!!y.thicknessMap,ie=!!y.gradientMap,oe=!!y.alphaMap,me=y.alphaTest>0,ye=!!y.alphaHash,ke=!!y.extensions,se=wi;y.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(se=s.toneMapping);let Ke=qe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Ce={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:Re,fragmentShader:Y,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:N,batching:lt,batchingColor:lt&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:be,matcap:Oe,envMap:it,envMapMode:it&&C.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ke.length-1:null,envMapSize:qe?Ke[0].width:null,aoMap:Lt,lightMap:vt,bumpMap:sn,normalMap:ft,displacementMap:pn,emissiveMap:Rt,normalMapObjectSpace:ft&&y.normalMapType===Np,normalMapTangentSpace:ft&&y.normalMapType===Xr,packedNormalMap:ft&&y.normalMapType===Xr&&WM(y.normalMap.format),metalnessMap:Ft,roughnessMap:mn,anisotropy:gn,anisotropyMap:We,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:yn,diffuseRoughnessMap:ne,dispersion:wt,retroreflection:Tt,iridescence:ue,iridescenceMap:Q,iridescenceThicknessMap:le,sheen:zt,sheenColorMap:de,sheenRoughnessMap:J,specularMap:$,specularColorMap:he,specularIntensityMap:we,transmission:Be,transmissionMap:L,thicknessMap:Z,gradientMap:ie,opaque:y.transparent===!1&&y.blending===Gr&&y.alphaToCoverage===!1,alphaMap:oe,alphaTest:me,alphaHash:ye,combine:y.combine,mapUv:be&&f(y.map.channel),aoMapUv:Lt&&f(y.aoMap.channel),lightMapUv:vt&&f(y.lightMap.channel),bumpMapUv:sn&&f(y.bumpMap.channel),normalMapUv:ft&&f(y.normalMap.channel),displacementMapUv:pn&&f(y.displacementMap.channel),emissiveMapUv:Rt&&f(y.emissiveMap.channel),metalnessMapUv:Ft&&f(y.metalnessMap.channel),roughnessMapUv:mn&&f(y.roughnessMap.channel),anisotropyMapUv:We&&f(y.anisotropyMap.channel),clearcoatMapUv:E&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:$&&f(y.specularMap.channel),specularColorMapUv:he&&f(y.specularColorMap.channel),specularIntensityMapUv:we&&f(y.specularIntensityMap.channel),transmissionMapUv:L&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:oe&&f(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ft||gn),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(be||oe),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:be&&y.map.isVideoTexture===!0&&Ve.getTransfer(y.map.colorSpace)===dt,decodeVideoTextureEmissive:Rt&&y.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(y.emissiveMap.colorSpace)===dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===un,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ke&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&y.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function M(y){let b=d[y.type],I;if(b){let R=Ri[b];I=Zp.clone(R.uniforms)}else I=y.uniforms;return I}function v(y,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new VM(s,b,y,i),c.push(I),h.set(b,I)),I}function _(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){a.remove(y)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:S}}function qM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function YM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function xm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let M=s[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let v=a(d,f,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):t.push(v)}function c(d,f,p,x,m,g){let M=a(d,f,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?i.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||YM),n.length>1&&n.sort(f||ym),i.length>1&&i.sort(f||ym)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function jM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new xm,s.set(n,[o])):i>=r.length?(o=new xm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function KM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Me};break;case"SpotLight":t={position:new D,direction:new D,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function ZM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function $M(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function QM(s){let e=new KM,t=ZM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,M=0,v=0,_=0,A=0,S=0,y=0,b=0,I=0;c.sort($M);for(let P=0,B=c.length;P<B;P++){let U=c[P],k=U.color,z=U.intensity,X=U.distance,C=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===As?C=U.shadow.map.texture:C=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(U.isSunLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let N=U.shadow,K=t.get(U);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=C;let ee=N.getViewportCount();for(let re=0;re<ee;re++)n.sunShadowMatrix[x+re]=N.getMatrix(re),n.sunShadowCascade[x+re]=N._cascadeData[re];x+=ee,p++}n.sun[f]=G,f++}else if(U.isDirectionalLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let N=U.shadow,K=t.get(U);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=G,m++}else if(U.isSpotLight){let G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(k).multiplyScalar(z),G.distance=X,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[M]=G;let N=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,N.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[M]=N.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=C,y++}M++}else if(U.isRectAreaLight){let G=e.get(U);G.color.copy(k).multiplyScalar(z),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[v]=G,v++}else if(U.isPointLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){let N=U.shadow,K=t.get(U);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,K.shadowCameraNear=N.camera.near,K.shadowCameraFar=N.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=G,g++}else if(U.isHemisphereLight){let G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(z),G.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[_]=G,_++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==v||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=v,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=b,n.version=JM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let _=c[M];if(_.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),d++}else if(_.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function _m(s){let e=new QM(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function eS(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new _m(s),e.set(i,[a])):r>=o.length?(a=new _m(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function rS(s,e,t){let n=new gs,i=new Ie,r=new Ie,o=new Ze,a=new _l,l=new vl,c={},h=t.maxTextureSize,u={[bi]:Sn,[Sn]:bi,[un]:un},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:tS,fragmentShader:nS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let g=this.type;this.render=function(S,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ap&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending(js),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=S.length;k<z;k++){let X=S[k],C=X.shadow;if(C===void 0){Le("WebGLShadowMap:",X,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;i.copy(C.mapSize);let G=C.getFrameExtents();i.multiply(G),r.copy(C.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,C.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,C.mapSize.y=r.y));let N=s.state.buffers.depth.getReversed();if(C.camera._reversedDepth=N,C.map===null||U===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===zr){if(X.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new zn(i.x,i.y,{format:As,type:ci,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),C.map.texture.name=X.name+".shadowMap",C.map.depthTexture=new qi(i.x,i.y,bn),C.map.depthTexture.name=X.name+".shadowMapDepth",C.map.depthTexture.format=vi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=gt,C.map.depthTexture.magFilter=gt}else X.isPointLight?(C.map=new aa(i.x),C.map.depthTexture=new Io(i.x,li)):(C.map=new zn(i.x,i.y),C.map.depthTexture=new qi(i.x,i.y,li)),C.map.depthTexture.name=X.name+".shadowMap",C.map.depthTexture.format=vi,this.type===jo?(C.map.depthTexture.compareFunction=N?$h:Jh,C.map.depthTexture.minFilter=Dt,C.map.depthTexture.magFilter=Dt):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=gt,C.map.depthTexture.magFilter=gt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==i.x||C.map.height!==i.y)&&C.map.setSize(i.x,i.y);let K=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();X.isPointLight!==!0&&C.updateMatrices(X,b);let ee=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:b.layers;for(let re=0;re<K;re++){let Re=C.getCamera(re);if(X.isPointLight){let Y=C.camera,te=C.matrix,ce=X.distance||Y.far;ce!==Y.far&&(Y.far=ce,Y.updateProjectionMatrix()),ra.setFromMatrixPosition(X.matrixWorld),Y.position.copy(ra),uu.copy(Y.position),uu.add(iS[re]),Y.up.copy(sS[re]),Y.lookAt(uu),Y.updateMatrixWorld(),te.makeTranslation(-ra.x,-ra.y,-ra.z),vm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),C._frustum.setFromProjectionMatrix(vm,Y.coordinateSystem,Y.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)s.setRenderTarget(C.map,re),s.clear();else{re===0&&(s.setRenderTarget(C.map),s.clear());let Y=C.getViewport(re);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}n=C.getFrustum(re),_(y,b,Re,X,ee,this.type)}C.isPointLightShadow!==!0&&this.type===zr&&M(C,b),C.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,P)};function M(S,y){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new zn(i.x,i.y,{format:As,type:ci}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,b,f,x,null)}function v(S,y,b,I){let R=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=R.uuid,U=y.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let z=k[U];z===void 0&&(z=R.clone(),k[U]=z,y.addEventListener("dispose",A)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,I===zr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=s.properties.get(R);B.light=b}return R}function _(S,y,b,I,R,P){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=e.update(S),z=S.material;if(Array.isArray(z)){let X=k.groups;for(let C=0,G=X.length;C<G;C++){let N=X[C],K=z[N.materialIndex];if(K&&K.visible){let ee=v(S,K,I,P);S.onBeforeShadow(s,S,y,b,k,ee,N),s.renderBufferDirect(b,null,k,ee,S,N),S.onAfterShadow(s,S,y,b,k,ee,N)}}}else if(z.visible){let X=v(S,z,I,P);S.onBeforeShadow(s,S,y,b,k,X,null),s.renderBufferDirect(b,null,k,X,S,null),S.onAfterShadow(s,S,y,b,k,X,null)}}let U=S.children;for(let k=0,z=U.length;k<z;k++)_(U[k],y,b,I,R,P)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function oS(s,e){function t(){let L=!1,Z=new Ze,ie=null,oe=new Ze(0,0,0,0);return{setMask:function(me){ie!==me&&!L&&(s.colorMask(me,me,me,me),ie=me)},setLocked:function(me){L=me},setClear:function(me,ye,ke,se,Ke){Ke===!0&&(me*=se,ye*=se,ke*=se),Z.set(me,ye,ke,se),oe.equals(Z)===!1&&(s.clearColor(me,ye,ke,se),oe.copy(Z))},reset:function(){L=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,ie=null,oe=null,me=null;return{setReversed:function(ye){if(Z!==ye){let ke=e.get("EXT_clip_control");ye?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Z=ye;let se=me;me=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(ye){ye?ae(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!L&&(s.depthMask(ye),ie=ye)},setFunc:function(ye){if(Z&&(ye=Wp[ye]),oe!==ye){switch(ye){case ol:s.depthFunc(s.NEVER);break;case al:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case Sr:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=ye}},setLocked:function(ye){L=ye},setClear:function(ye){me!==ye&&(me=ye,Z&&(ye=1-ye),s.clearDepth(ye))},reset:function(){L=!1,ie=null,oe=null,me=null,Z=!1}}}function i(){let L=!1,Z=null,ie=null,oe=null,me=null,ye=null,ke=null,se=null,Ke=null;return{setTest:function(Ce){L||(Ce?ae(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(Ce){Z!==Ce&&!L&&(s.stencilMask(Ce),Z=Ce)},setFunc:function(Ce,xe,Je){(ie!==Ce||oe!==xe||me!==Je)&&(s.stencilFunc(Ce,xe,Je),ie=Ce,oe=xe,me=Je)},setOp:function(Ce,xe,Je){(ye!==Ce||ke!==xe||se!==Je)&&(s.stencilOp(Ce,xe,Je),ye=Ce,ke=xe,se=Je)},setLocked:function(Ce){L=Ce},setClear:function(Ce){Ke!==Ce&&(s.clearStencil(Ce),Ke=Ce)},reset:function(){L=!1,Z=null,ie=null,oe=null,me=null,ye=null,ke=null,se=null,Ke=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,_=null,A=null,S=null,y=null,b=new Me(0,0,0),I=0,R=!1,P=null,B=null,U=null,k=null,z=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,G=0,N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=G>=2);let K=null,ee={},re=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),Y=new Ze().fromArray(re),te=new Ze().fromArray(Re);function ce(L,Z,ie,oe){let me=new Uint8Array(4),ye=s.createTexture();s.bindTexture(L,ye),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<ie;ke++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,oe,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(Z+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return ye}let Se={};Se[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(s.DEPTH_TEST),o.setFunc(Sr),ft(!1),pn(Ih),ae(s.CULL_FACE),vt(js);function ae(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function De(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function lt(L,Z){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Z&&d[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),d[s.DRAW_FRAMEBUFFER]=Z,d[s.READ_FRAMEBUFFER]=Z,!0):d[L]===Z?!1:(s.bindFramebuffer(L,Z),d[L]=Z,!0)}function be(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function Oe(L,Z){let ie=p,oe=!1;if(L){ie=f.get(Z),ie===void 0&&(ie=[],f.set(Z,ie));let me=L.textures;if(ie.length!==me.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,ke=me.length;ye<ke;ye++)ie[ye]=s.COLOR_ATTACHMENT0+ye;ie.length=me.length,oe=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,oe=!0);oe&&s.drawBuffers(ie)}function it(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let qe={[Ks]:s.FUNC_ADD,[cp]:s.FUNC_SUBTRACT,[hp]:s.FUNC_REVERSE_SUBTRACT};qe[up]=s.MIN,qe[dp]=s.MAX;let Lt={[fp]:s.ZERO,[pp]:s.ONE,[mp]:s.SRC_COLOR,[Nh]:s.SRC_ALPHA,[Mp]:s.SRC_ALPHA_SATURATE,[_p]:s.DST_COLOR,[yp]:s.DST_ALPHA,[gp]:s.ONE_MINUS_SRC_COLOR,[Uh]:s.ONE_MINUS_SRC_ALPHA,[vp]:s.ONE_MINUS_DST_COLOR,[xp]:s.ONE_MINUS_DST_ALPHA,[Sp]:s.CONSTANT_COLOR,[bp]:s.ONE_MINUS_CONSTANT_COLOR,[wp]:s.CONSTANT_ALPHA,[Tp]:s.ONE_MINUS_CONSTANT_ALPHA};function vt(L,Z,ie,oe,me,ye,ke,se,Ke,Ce){if(L===js){m===!0&&(De(s.BLEND),m=!1);return}if(m===!1&&(ae(s.BLEND),m=!0),L!==lp){if(L!==g||Ce!==R){if((M!==Ks||A!==Ks)&&(s.blendEquation(s.FUNC_ADD),M=Ks,A=Ks),Ce)switch(L){case Gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ph:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ze("WebGLState: Invalid blending: ",L);break}else switch(L){case Gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ph:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",L);break}v=null,_=null,S=null,y=null,b.set(0,0,0),I=0,g=L,R=Ce}return}me=me||Z,ye=ye||ie,ke=ke||oe,(Z!==M||me!==A)&&(s.blendEquationSeparate(qe[Z],qe[me]),M=Z,A=me),(ie!==v||oe!==_||ye!==S||ke!==y)&&(s.blendFuncSeparate(Lt[ie],Lt[oe],Lt[ye],Lt[ke]),v=ie,_=oe,S=ye,y=ke),(se.equals(b)===!1||Ke!==I)&&(s.blendColor(se.r,se.g,se.b,Ke),b.copy(se),I=Ke),g=L,R=!1}function sn(L,Z){L.side===un?De(s.CULL_FACE):ae(s.CULL_FACE);let ie=L.side===Sn;Z&&(ie=!ie),ft(ie),L.blending===Gr&&L.transparent===!1?vt(js):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let oe=L.stencilWrite;a.setTest(oe),oe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ft(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(L){P!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),P=L)}function pn(L){L!==rp?(ae(s.CULL_FACE),L!==B&&(L===Ih?s.cullFace(s.BACK):L===op?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),B=L}function Rt(L){L!==U&&(C&&s.lineWidth(L),U=L)}function Ft(L,Z,ie){L?(ae(s.POLYGON_OFFSET_FILL),(k!==Z||z!==ie)&&(k=Z,z=ie,o.getReversed()&&(Z=-Z,ie=-ie),s.polygonOffset(Z,ie))):De(s.POLYGON_OFFSET_FILL)}function mn(L){L?ae(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function gn(L){L===void 0&&(L=s.TEXTURE0+X-1),K!==L&&(s.activeTexture(L),K=L)}function F(L,Z,ie){ie===void 0&&(K===null?ie=s.TEXTURE0+X-1:ie=K);let oe=ee[ie];oe===void 0&&(oe={type:void 0,texture:void 0},ee[ie]=oe),(oe.type!==L||oe.texture!==Z)&&(K!==ie&&(s.activeTexture(ie),K=ie),s.bindTexture(L,Z||Se[L]),oe.type=L,oe.texture=Z)}function yn(){let L=ee[K];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function wt(){try{s.compressedTexImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Tt(){try{s.compressedTexImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function ue(){try{s.texSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function zt(){try{s.texSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function We(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function E(){try{s.texStorage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function w(){try{s.texStorage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function V(){try{s.texImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function ne(){try{s.texImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function le(L,Z){u[L]!==Z&&(s.pixelStorei(L,Z),u[L]=Z)}function de(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function J(L){te.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),te.copy(L))}function $(L,Z){let ie=c.get(Z);ie===void 0&&(ie=new WeakMap,c.set(Z,ie));let oe=ie.get(L);oe===void 0&&(oe=s.getUniformBlockIndex(Z,L.name),s.uniformBlockBinding(Z,oe,oe),ie.set(L,oe))}function he(L,Z,ie){let me=c.get(Z).get(L);l[me]!==ie&&(s.bindBufferBase(s.UNIFORM_BUFFER,me,ie),l[me]=ie)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ee={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,M=null,v=null,_=null,A=null,S=null,y=null,b=new Me(0,0,0),I=0,R=!1,P=null,B=null,U=null,k=null,z=null,Y.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:De,bindFramebuffer:lt,getBoundFramebuffer:be,drawBuffers:Oe,useProgram:it,setBlending:vt,setMaterial:sn,setFlipSided:ft,setCullFace:pn,setLineWidth:Rt,setPolygonOffset:Ft,setScissorTest:mn,activeTexture:gn,bindTexture:F,unbindTexture:yn,compressedTexImage2D:wt,compressedTexImage3D:Tt,texImage2D:V,texImage3D:ne,pixelStorei:le,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:he,texStorage2D:E,texStorage3D:w,texSubImage2D:ue,texSubImage3D:zt,compressedTexSubImage2D:Be,compressedTexSubImage3D:We,scissor:de,viewport:J,reset:we}}function aS(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,w){return m?new OffscreenCanvas(E,w):wr("canvas")}function M(E,w,V){let ne=1,Q=We(E);if((Q.width>V||Q.height>V)&&(ne=V/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(ne*Q.width),de=Math.floor(ne*Q.height);d===void 0&&(d=g(le,de));let J=w?g(le,de):d;return J.width=le,J.height=de,J.getContext("2d").drawImage(E,0,0,le,de),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+le+"x"+de+")."),J}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function v(E){return E.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function _(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,w,V,ne,Q,le=!1){if(E!==null){if(s[E]!==void 0)return s[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8),V===s.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),V===s.SHORT&&de&&(J=de.R16_SNORM_EXT)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),w===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8),V===s.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),V===s.SHORT&&de&&(J=de.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),V===s.SHORT&&de&&(J=de.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),w===s.RGBA){let $=le?vo:Ve.getTransfer(Q);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=$===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),V===s.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(E,w){let V;return E?w===null||w===li||w===$s?V=s.DEPTH24_STENCIL8:w===bn?V=s.DEPTH32F_STENCIL8:w===Hr&&(V=s.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===li||w===$s?V=s.DEPTH_COMPONENT24:w===bn?V=s.DEPTH_COMPONENT32F:w===Hr&&(V=s.DEPTH_COMPONENT16),V}function b(E,w){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==gt&&E.minFilter!==Dt?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function I(E){let w=new WeakRef(E);n.get(E).__ref=w,p.add(w),x.register(E,w,w)}function R(E){let w=n.get(E).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function P(E){U(E.target)}function B(E){k(E.target)}function U(E){E.removeEventListener("dispose",P),R(E),X(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function k(E){E.removeEventListener("dispose",B),R(E),G(E)}function z(){for(let E of p){let w=E.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):U(w))}p.clear(),u.clear()}function X(E){let w=n.get(E);if(w.__webglInit===void 0)return;let V=E.source,ne=f.get(V);if(ne){let Q=ne[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(E),Object.keys(ne).length===0&&f.delete(V)}n.remove(E)}function C(E){let w=n.get(E);s.deleteTexture(w.__webglTexture);let V=E.source,ne=f.get(V);delete ne[w.__cacheKey],o.memory.textures--}function G(E){let w=n.get(E);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&U(V),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let le=0;le<w.__webglFramebuffer[Q].length;le++)s.deleteFramebuffer(w.__webglFramebuffer[Q][le]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ne=E.textures;for(let Q=0,le=ne.length;Q<le;Q++){let de=n.get(ne[Q]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(ne[Q])}n.remove(E)}let N=0;function K(){N=0}function ee(){return N}function re(E){N=E}function Re(){let E=N;return E>=i.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,E}function Y(E){let w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.mipmapsAutoUpdate),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function te(E,w){let V=n.get(E);if(E.isVideoTexture&&zt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ne=E.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(V,E,w);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function ce(E,w){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){vt(V,E,w);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function Se(E,w){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){vt(V,E,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function ae(E,w){let V=n.get(E);if(E.version>0&&V.__version!==E.version){sn(V,E,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let De={[kn]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[fs]:s.MIRRORED_REPEAT},lt={[gt]:s.NEAREST,[Ts]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},be={[Op]:s.NEVER,[Qh]:s.ALWAYS,[Fp]:s.LESS,[Jh]:s.LEQUAL,[Bp]:s.EQUAL,[$h]:s.GEQUAL,[kp]:s.GREATER,[zp]:s.NOTEQUAL};function Oe(E,w){let V=w.magFilter,ne=w.minFilter;if(w.type===bn&&w.format!==vi&&w.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((V!==gt||ne!==gt&&ne!==Ts)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=gt,ne=ne!==gt&&ne!==Dt&&w.mipmaps.length>0?Ts:gt),s.texParameteri(E,s.TEXTURE_WRAP_S,De[w.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,De[w.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,De[w.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,lt[V]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,lt[ne]),w.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gt||w.minFilter!==Js&&w.minFilter!==Zn||w.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function it(E,w){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",P),I(w));let ne=w.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let le=Y(w);if(le!==E.__cacheKey){Q[le]===void 0&&(Q[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[le].usedTimes++;let de=Q[E.__cacheKey];de!==void 0&&(Q[E.__cacheKey].usedTimes--,de.usedTimes===0&&C(w)),E.__cacheKey=le,E.__webglTexture=Q[le].texture}return V}function qe(E,w,V){return Math.floor(Math.floor(E/V)/w)}function Lt(E,w,V,ne){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,ne,w.data);else{le.sort((we,L)=>we.start-L.start);let de=0;for(let we=1;we<le.length;we++){let L=le[de],Z=le[we],ie=L.start+L.count,oe=qe(Z.start,w.width,4),me=qe(L.start,w.width,4);Z.start<=ie+1&&oe===me&&qe(Z.start+Z.count-1,w.width,4)===oe?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++de,le[de]=Z)}le.length=de+1;let J=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let we=0,L=le.length;we<L;we++){let Z=le[we],ie=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),me=ie%w.width,ye=Math.floor(ie/w.width),ke=oe,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(s.TEXTURE_2D,0,me,ye,ke,se,V,ne,w.data)}E.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function vt(E,w,V){let ne=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=s.TEXTURE_3D);let Q=it(E,w),le=w.source;t.bindTexture(ne,E.__webglTexture,s.TEXTURE0+V);let de=n.get(le);if(le.version!==de.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let se=Ve.getPrimaries(Ve.workingColorSpace),Ke=w.colorSpace===hi?null:Ve.getPrimaries(w.colorSpace),Ce=w.colorSpace===hi||se===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let $=M(w.image,!1,i.maxTextureSize);$=Be(w,$);let he=r.convert(w.format,w.colorSpace),we=r.convert(w.type),L=S(w.internalFormat,he,we,w.normalized,w.colorSpace,w.isVideoTexture);Oe(ne,w);let Z,ie=w.mipmaps,oe=w.isVideoTexture!==!0,me=de.__version===void 0||Q===!0,ye=le.dataReady,ke=b(w,$);if(w.isDepthTexture)L=y(w.format===Ti,w.type),me&&(oe?t.texStorage2D(s.TEXTURE_2D,1,L,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,L,$.width,$.height,0,he,we,null));else if(w.isDataTexture)if(ie.length>0){oe&&me&&t.texStorage2D(s.TEXTURE_2D,ke,L,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],oe?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,he,we,Z.data):t.texImage2D(s.TEXTURE_2D,se,L,Z.width,Z.height,0,he,we,Z.data);w.generateMipmaps=!1}else oe?(me&&t.texStorage2D(s.TEXTURE_2D,ke,L,$.width,$.height),ye&&Lt(w,$,he,we)):t.texImage2D(s.TEXTURE_2D,0,L,$.width,$.height,0,he,we,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,L,ie[0].width,ie[0].height,$.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if(Z=ie[se],w.format!==Pn)if(he!==null)if(oe){if(ye)if(w.layerUpdates.size>0){let Ce=lu(Z.width,Z.height,w.format,w.type);for(let xe of w.layerUpdates){let Je=Z.data.subarray(xe*Ce/Z.data.BYTES_PER_ELEMENT,(xe+1)*Ce/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,xe,Z.width,Z.height,1,he,Je)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,$.depth,he,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,L,Z.width,Z.height,$.depth,0,Z.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,$.depth,he,we,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,L,Z.width,Z.height,$.depth,0,he,we,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&me&&t.texStorage2D(s.TEXTURE_2D,ke,L,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],w.format!==Pn?he!==null?oe?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,se,L,Z.width,Z.height,0,Z.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Z.width,Z.height,he,we,Z.data):t.texImage2D(s.TEXTURE_2D,se,L,Z.width,Z.height,0,he,we,Z.data)}else if(w.isDataArrayTexture)if(oe){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ke,L,$.width,$.height,$.depth),ye)if(w.layerUpdates.size>0){let se=lu($.width,$.height,w.format,w.type);for(let Ke of w.layerUpdates){let Ce=$.data.subarray(Ke*se/$.data.BYTES_PER_ELEMENT,(Ke+1)*se/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ke,$.width,$.height,1,he,we,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,he,we,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,he,we,$.data);else if(w.isData3DTexture)oe?(me&&t.texStorage3D(s.TEXTURE_3D,ke,L,$.width,$.height,$.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,he,we,$.data)):t.texImage3D(s.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,he,we,$.data);else if(w.isFramebufferTexture){if(me)if(oe)t.texStorage2D(s.TEXTURE_2D,ke,L,$.width,$.height);else{let se=$.width,Ke=$.height;for(let Ce=0;Ce<ke;Ce++)t.texImage2D(s.TEXTURE_2D,Ce,L,se,Ke,0,he,we,null),se>>=1,Ke>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let se=s.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==se){se.appendChild($),u.add(w),se.onpaint=Je=>{let Bt=Je.changedElements;for(let ti of u)Bt.includes(ti.image)&&(ti.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize($)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;se.requestPaint();return}let Ce=Math.ceil(Ke.width),xe=Math.ceil(Ke.height);if(Ce===0||xe===0)return;(me||E.__width!==Ce||E.__height!==xe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ce,xe,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Ce,E.__height=xe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:Ce,height:xe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&me){let se=We(ie[0]);t.texStorage2D(s.TEXTURE_2D,ke,L,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],oe?ye&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,he,we,Z):t.texImage2D(s.TEXTURE_2D,se,L,he,we,Z);w.generateMipmaps=!1}else if(oe){if(me){let se=We($);t.texStorage2D(s.TEXTURE_2D,ke,L,se.width,se.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,we,$)}else t.texImage2D(s.TEXTURE_2D,0,L,he,we,$);v(w)&&w.mipmapsAutoUpdate===!0&&_(ne),de.__version=le.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function sn(E,w,V){if(w.image.length!==6)return;let ne=it(E,w),Q=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+V);let le=n.get(Q);if(Q.version!==le.__version||ne===!0){t.activeTexture(s.TEXTURE0+V);let de=Ve.getPrimaries(Ve.workingColorSpace),J=w.colorSpace===hi?null:Ve.getPrimaries(w.colorSpace),$=w.colorSpace===hi||de===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,L=[];for(let xe=0;xe<6;xe++)!he&&!we?L[xe]=M(w.image[xe],!0,i.maxCubemapSize):L[xe]=we?w.image[xe].image:w.image[xe],L[xe]=Be(w,L[xe]);let Z=L[0],ie=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),me=S(w.internalFormat,ie,oe,w.normalized,w.colorSpace),ye=w.isVideoTexture!==!0,ke=le.__version===void 0||ne===!0,se=Q.dataReady,Ke=b(w,Z);Oe(s.TEXTURE_CUBE_MAP,w);let Ce;if(w.isDepthTexture){if(me=y(w.format===Ti,w.type),ke)if(ye)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,me,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,Z.width,Z.height,0,ie,oe,null)}else if(he){ye&&ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,me,Z.width,Z.height);for(let xe=0;xe<6;xe++){Ce=L[xe].mipmaps;for(let Je=0;Je<Ce.length;Je++){let Bt=Ce[Je];w.format!==Pn?ie!==null?ye?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Bt.width,Bt.height,ie,Bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,me,Bt.width,Bt.height,0,Bt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,0,0,Bt.width,Bt.height,ie,oe,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je,me,Bt.width,Bt.height,0,ie,oe,Bt.data)}}}else{if(Ce=w.mipmaps,ye&&ke){Ce.length>0&&Ke++;let xe=We(L[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,L[xe].width,L[xe].height,ie,oe,L[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,L[xe].width,L[xe].height,0,ie,oe,L[xe].data);for(let Je=0;Je<Ce.length;Je++){let ti=Ce[Je].image[xe].image;ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,ti.width,ti.height,ie,oe,ti.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,me,ti.width,ti.height,0,ie,oe,ti.data)}}else{ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,oe,L[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ie,oe,L[xe]);for(let Je=0;Je<Ce.length;Je++){let Bt=Ce[Je];ye?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,0,0,ie,oe,Bt.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Je+1,me,ie,oe,Bt.image[xe])}}}v(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),le.__version=Q.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function ft(E,w,V,ne,Q,le){let de=r.convert(V.format,V.colorSpace),J=r.convert(V.type),$=S(V.internalFormat,de,J,V.normalized,V.colorSpace),he=n.get(w),we=n.get(V);if(we.__renderTarget=w,!he.__hasExternalTextures){let L=Math.max(1,w.width>>le),Z=Math.max(1,w.height>>le);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,le,$,L,Z,w.depth,0,de,J,null):t.texImage2D(Q,le,$,L,Z,0,de,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),ue(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,Q,we.__webglTexture,0,Tt(w)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,Q,we.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(E,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,E),w.depthBuffer){let ne=w.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,le=y(w.stencilBuffer,Q),de=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(w),le,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(w),le,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,le,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,E)}else{let ne=w.textures;for(let Q=0;Q<ne.length;Q++){let le=ne[Q],de=r.convert(le.format,le.colorSpace),J=r.convert(le.type),$=S(le.internalFormat,de,J,le.normalized,le.colorSpace);ue(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Tt(w),$,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt(w),$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(E,w,V){let ne=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let le=ne?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),ne?ae(w.depthTexture,0):te(w.depthTexture,0);let de=Q.__webglTexture,J=Tt(w),$=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,he=w.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===vi)ue(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,$,de,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,he,$,de,0);else if(w.depthTexture.format===Ti)ue(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,$,de,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,he,$,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(E){let w=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let ne=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=ne}if(E.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)Rt(w.__webglFramebuffer[ne],E,ne);else E.texture.mipmaps.length>0?Rt(w.__webglFramebuffer[0],E,0):Rt(w.__webglFramebuffer,E,0);else if(V){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=s.createRenderbuffer(),pn(w.__webglDepthbuffer[ne],E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pn(w.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mn(E,w,V){let ne=n.get(E);w!==void 0&&ft(ne.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ft(E)}function gn(E){let w=E.texture,V=n.get(E),ne=n.get(w);E.addEventListener("dispose",B),I(E);let Q=E.textures,le=E.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=w.version,o.memory.textures++),le){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<w.mipmaps.length;$++)V.__webglFramebuffer[J][$]=s.createFramebuffer()}else V.__webglFramebuffer[J]=s.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)V.__webglFramebuffer[J]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(de)for(let J=0,$=Q.length;J<$;J++){let he=n.get(Q[J]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&ue(E)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];V.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let he=r.convert($.format,$.colorSpace),we=r.convert($.type),L=S($.internalFormat,he,we,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Z=Tt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,L,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,V.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),pn(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ft(V.__webglFramebuffer[J][$],E,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else ft(V.__webglFramebuffer[J],E,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,$=Q.length;J<$;J++){let he=Q[J],we=n.get(he),L=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(L,we.__webglTexture),Oe(L,he),ft(V.__webglFramebuffer,E,he,s.COLOR_ATTACHMENT0+J,L,0),v(he)&&_(L)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),Oe(J,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ft(V.__webglFramebuffer[$],E,w,s.COLOR_ATTACHMENT0,J,$);else ft(V.__webglFramebuffer,E,w,s.COLOR_ATTACHMENT0,J,0);v(w)?_(J):w.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Ft(E)}function F(E){let w=E.textures;for(let V=0,ne=w.length;V<ne;V++){let Q=w[V];if(v(Q)&&Q.mipmapsAutoUpdate===!0){let le=A(E),de=n.get(Q).__webglTexture;t.bindTexture(le,de),_(le),t.unbindTexture()}}}let yn=[];function wt(E){if(E.samples>0){if(ue(E)===!1){let w=E.textures,V=E.width,ne=E.height,Q=s.COLOR_BUFFER_BIT,le=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(E),J=w.length>1;if(J)for(let he=0;he<w.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<w.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let we=n.get(w[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,we,0)}s.blitFramebuffer(0,0,V,ne,0,0,V,ne,Q,s.NEAREST),l===!0&&(yn.length=0,yn.push(s.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&yn.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<w.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let we=n.get(w[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,we,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let w=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Tt(E){return Math.min(i.maxSamples,E.samples)}function ue(E){let w=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function zt(E){let w=o.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function Be(E,w){let V=E.colorSpace,ne=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==vn&&V!==hi&&(Ve.getTransfer(V)===dt?(ne!==Pn||Q!==In)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",V)),w}function We(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=re,this.setTexture2D=te,this.setTexture2DArray=ce,this.setTexture3D=Se,this.setTextureCube=ae,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ue,this.dispose=z}function lS(s,e){function t(n,i=hi){let r,o=Ve.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===Il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return s.BYTE;if(n===Xh)return s.SHORT;if(n===Hr)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===ci)return s.HALF_FLOAT;if(n===jh)return s.ALPHA;if(n===Kh)return s.RGB;if(n===Pn)return s.RGBA;if(n===vi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===Ll)return s.RED;if(n===Dl)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===Jo||n===$o||n===Qo||n===ea)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Fl||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===ta||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Gl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===jl||n===Kl||n===Zl||n===Jl||n===$l||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===na||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function dS(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ru(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,M,v,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(uS.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function fS(s,e,t,n){let i={},r={};function o(M,v){let _=v.program;n.uniformBlockBinding(M,_,i[M.id])}function a(M,v){let _=i[M.id];_===void 0&&(p(M),_=l(M),i[M.id]=_,M.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=s.createBuffer(),_=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(M){let v=i[M.id],_=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,y=_.length;S<y;S++){let b=_[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],S,I,A);else h(b,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,v,_,A){if(d(M,v,_,A)===!0){let S=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let I=0;I<y.length;I++){let R=y[I],P=x(R,!0);u(R,M.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function u(M,v,_){typeof M=="number"||typeof M=="boolean"?v[_]=M:M.isMatrix3?(v[_]=M.elements[0],v[_+1]=M.elements[1],v[_+2]=M.elements[2],v[_+3]=0,v[_+4]=M.elements[3],v[_+5]=M.elements[4],v[_+6]=M.elements[5],v[_+7]=0,v[_+8]=M.elements[6],v[_+9]=M.elements[7],v[_+10]=M.elements[8],v[_+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-_),_):M.toArray(v,_)}function d(M,v,_,A){let S=M.value,y=v+"_"+_;if(Array.isArray(S)){A[y]===void 0&&(A[y]=[]);let b=A[y],I=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(I=!0);return I}return f(S,A,y)}function f(M,v,_){if(v[_]===void 0)return typeof M=="number"||typeof M=="boolean"?v[_]=M:ArrayBuffer.isView(M)?v[_]=M.slice():v[_]=M.clone(),!0;{let A=v[_];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return v[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let v=M.uniforms,_=0,A=16;for(let y=0,b=v.length;y<b;y++){let I=Array.isArray(v[y])?v[y]:[v[y]];for(let R=0,P=I.length;R<P;R++){let B=I[R],U=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(v[y])||Array.isArray(B.value),z=_;for(let C=0,G=U.length;C<G;C++){let N=U[C],K=x(N,k),ee=_%A,re=ee%K.boundary,Re=ee+re;_+=re,Re!==0&&A-Re<K.storage&&(_+=A-Re),C===0&&(z=_),_+=K.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((_-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function x(M,v){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let v=M.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:o,update:a,dispose:g}}function mS(){return Ei===null&&(Ei=new Pr(pS,16,16,As,ci),Ei.name="DFG_LUT",Ei.minFilter=Dt,Ei.magFilter=Dt,Ei.wrapS=en,Ei.wrapT=en,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Cy,Iy,Py,Ly,Dy,Ny,Uy,Oy,Fy,By,ky,zy,Gy,Vy,Hy,Wy,Xy,qy,Yy,jy,Ky,Zy,Jy,$y,Qy,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,yx,xx,_x,vx,Mx,Sx,bx,wx,Tx,Ax,Ex,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Ox,Fx,Bx,kx,zx,Gx,Vx,Hx,Wx,Xx,qx,Yx,jx,Kx,Zx,Jx,$x,Qx,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,d_,f_,p_,m_,g_,y_,x_,__,v_,M_,S_,b_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,N_,U_,O_,F_,B_,k_,z_,G_,V_,H_,W_,X_,q_,Y_,j_,K_,Z_,J_,$_,Q_,ev,tv,nv,iv,sv,rv,ov,av,$e,aa,gc,lv,nm,cv,du,_e,Ri,pc,uv,Sm,im,yv,xv,bm,wm,_v,vv,Mv,xc,Lv,Tm,Am,Em,Rm,Cm,Im,sm,rm,om,am,lm,fu,pu,mu,hu,qr,MM,SM,um,AM,mc,LM,NM,OM,BM,zM,HM,yu,xu,JM,tS,nS,iS,sS,vm,ra,uu,cS,hS,_u,vu,uS,Pm,pS,Ei,_c,Zt=gi(()=>{cu();cu();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iy=`#ifdef USE_ALPHAHASH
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
#endif`,Py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uy=`#ifdef USE_AOMAP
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
#endif`,Oy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fy=`#ifdef USE_BATCHING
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
#endif`,By=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ky=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,Qy=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vx=`#ifdef USE_ANISOTROPY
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,x_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,__=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform float backgroundBlurriness;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,F_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,Z_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,$_=`#define STANDARD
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
}`,Q_=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Cy,alphahash_pars_fragment:Iy,alphamap_fragment:Py,alphamap_pars_fragment:Ly,alphatest_fragment:Dy,alphatest_pars_fragment:Ny,aomap_fragment:Uy,aomap_pars_fragment:Oy,batching_pars_vertex:Fy,batching_vertex:By,begin_vertex:ky,beginnormal_vertex:zy,bsdfs:Gy,iridescence_fragment:Vy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Wy,clipping_planes_pars_fragment:Xy,clipping_planes_pars_vertex:qy,clipping_planes_vertex:Yy,color_fragment:jy,color_pars_fragment:Ky,color_pars_vertex:Zy,color_vertex:Jy,common:$y,defaultnormal_vertex:Qy,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ox,envmap_common_pars_fragment:ax,envmap_pars_fragment:lx,envmap_pars_vertex:cx,envmap_physical_pars_fragment:vx,envmap_vertex:hx,fog_vertex:ux,fog_pars_vertex:dx,fog_fragment:fx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:xx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:bx,lights_phong_pars_fragment:wx,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Ex,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Px,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:Nx,map_fragment:Ux,map_pars_fragment:Ox,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:zx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:jx,normal_pars_vertex:Kx,normal_vertex:Zx,normalmap_pars_fragment:Jx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:l_,roughnessmap_pars_fragment:c_,shadowmap_pars_fragment:h_,shadowmap_pars_vertex:u_,shadowmap_vertex:d_,shadowmask_pars_fragment:f_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:y_,specularmap_fragment:x_,specularmap_pars_fragment:__,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:b_,uv_pars_fragment:w_,uv_pars_vertex:T_,uv_vertex:A_,worldpos_vertex:E_,background_vert:R_,background_frag:C_,backgroundCube_vert:I_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:D_,depth_vert:N_,depth_frag:U_,distance_vert:O_,distance_frag:F_,equirect_vert:B_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:G_,meshbasic_vert:V_,meshbasic_frag:H_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:j_,meshnormal_frag:K_,meshphong_vert:Z_,meshphong_frag:J_,meshphysical_vert:$_,meshphysical_frag:Q_,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},aa=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nr(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:js});r.uniforms.tEquirect.value=t;let o=new tn(i,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Dt),new Br(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new tn(new Nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};lv=256,nm=256,cv=512,du=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(sa(6/r),16),lv),a=Math.min(2*o,nm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yc(o,!1,!1),n.texture.minFilter=Dt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$i||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sa(i),nm),cv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};_e={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ri={basic:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:dn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:dn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Me(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:dn([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:dn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:dn([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:dn([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:dn([_e.common,_e.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:dn([_e.lights,_e.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ri.physical={uniforms:dn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};pc={r:0,b:0,g:0},uv=new ge,Sm=new He;Sm.set(-1,0,0,0,1,0,0,0,1);im=256,yv=3,xv=20,bm=256,wm=16,_v=3,vv=new D,Mv=new Me,xc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=vv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Mv));let m=new Br(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,sa(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===ws?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yc(e,!1,!1),n=Math.log2(e)-yv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sv(),this._integrationMaterial=bv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-_v)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(bm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};Lv={[Oh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};Tm=new Et,Am=new qi(1,1),Em=new Io(1),Rm=new So,Cm=new pl,Im=new Ro,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),lm=new Float32Array(4);fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};MM=37297,SM=0;um=new He;AM={[Oh]:"Linear",[Fh]:"Reinhard",[Bh]:"Cineon",[kh]:"ACESFilmic",[Gh]:"AgX",[Vh]:"Neutral",[zh]:"Custom"};mc=new D;LM=/^[ \t]*#include +<([\w\d./]+)>/gm;NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;OM={[jo]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};BM={[ws]:"ENVMAP_MODE_REFRACTION"};zM={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};HM=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=HM++,this.code=e,this.usedTimes=0}};JM=0;tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nS=`uniform sampler2D shadow_pass;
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
}`,iS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],sS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],vm=new ge,ra=new D,uu=new D;cS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hS=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mi({vertexShader:cS,fragmentShader:hS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends jn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new _u,g={},M=t.getContextAttributes(),v=null,_=null,A=[],S=[],y=new Ie,b=null,I=null,R=new Vt;R.viewport=new Ze;let P=new Vt;P.viewport=new Ze;let B=[R,P],U=new Al,k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=A[Y];return te===void 0&&(te=new Er,A[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=A[Y];return te===void 0&&(te=new Er,A[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=A[Y];return te===void 0&&(te=new Er,A[Y]=te),te.getHandSpace()};function X(Y){let te=S.indexOf(Y.inputSource);if(te===-1)return;let ce=A[te];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,c||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function C(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",G);for(let Y=0;Y<A.length;Y++){let te=S[Y];te!==null&&(S[Y]=null,A[Y].disconnect(te))}k=null,z=null,m.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(v),f=null,d=null,u=null,i=null,_=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",C),i.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Se=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?Ti:vi,Se=M.stencil?$s:li);let De={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new zn(d.textureWidth,d.textureHeight,{format:Pn,type:In,depthTexture:new qi(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Re.setContext(i),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Y){for(let te=0;te<Y.removed.length;te++){let ce=Y.removed[te],Se=S.indexOf(ce);Se>=0&&(S[Se]=null,A[Se].disconnect(ce))}for(let te=0;te<Y.added.length;te++){let ce=Y.added[te],Se=S.indexOf(ce);if(Se===-1){for(let De=0;De<A.length;De++)if(De>=S.length){S.push(ce),Se=De;break}else if(S[De]===null){S[De]=ce,Se=De;break}if(Se===-1)break}let ae=A[Se];ae&&ae.connect(ce)}}function N(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,ce=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),U.near=P.near=R.near=te,U.far=P.far=R.far=ce,(k!==U.near||z!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,z=U.far),U.layers.mask=Y.layers.mask|6,R.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Se=Y.parent,ae=U.cameras;N(U,Se);for(let De=0;De<ae.length;De++)N(ae[De],Se);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,U,Se)};function K(Y,te,ce){ce===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return g[Y]};let ee=null;function re(Y,te){if(h=te.getViewerPose(c||o),p=te,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Se=!1;ce.length!==U.cameras.length&&(U.cameras.length=0,Se=!0);for(let be=0;be<ce.length;be++){let Oe=ce[be],it=null;if(f!==null)it=f.getViewport(Oe);else{let Lt=u.getViewSubImage(d,Oe);it=Lt.viewport,be===0&&(e.setRenderTargetTextures(_,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(_))}let qe=B[be];qe===void 0&&(qe=new Vt,qe.layers.enable(be),qe.viewport=new Ze,B[be]=qe),qe.matrix.fromArray(Oe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Oe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(it.x,it.y,it.width,it.height),be===0&&(U.matrix.copy(qe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Se===!0&&U.cameras.push(qe)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let be=u.getDepthInformation(ce[0]);be&&be.isValid&&be.texture&&m.init(be,i.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<ce.length;be++){let Oe=ce[be].camera;if(Oe){let it=g[Oe];it||(it=new Po,g[Oe]=it);let qe=u.getCameraImage(Oe);it.sourceTexture=qe}}}}for(let ce=0;ce<A.length;ce++){let Se=S[ce],ae=A[ce];Se!==null&&ae!==void 0&&ae.update(Se,te,c||o)}ee&&ee(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let Re=new Mm;Re.setAnimationLoop(re),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}},uS=new ge,Pm=new He;Pm.set(-1,0,0,0,1,0,0,0,1);pS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;_c=class{constructor(e={}){let{canvas:t=Gp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Ul,Nl,Dl]),g=new Set([In,li,Hr,$s,Il,Pl]),M=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,y=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,B=null,U=null,k=null,z=null;this._outputColorSpace=st;let X=0,C=0,G=null,N=-1,K=null,ee=new Ze,re=new Ze,Re=null,Y=new Me(0),te=0,ce=t.width,Se=t.height,ae=1,De=null,lt=null,be=new Ze(0,0,ce,Se),Oe=new Ze(0,0,ce,Se),it=!1,qe=new gs,Lt=new ml,vt=!1,sn=!1,ft=new ge,pn=new D,Rt=new Ze,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return G===null?ae:1}let F=n;function yn(T,O){return t.getContext(T,O)}let wt,Tt,ue,zt,Be,We,E,w,V,ne,Q,le,de,J,$,he,we,L,Z,ie,oe,me,ye;try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){let O="webgl2";if(F=yn(O,T),F===null)throw yn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+T.message),T}function ke(){wt=new Av(F),wt.init(),oe=new lS(F,wt),Tt=new mv(F,wt,e,oe),ue=new oS(F,wt),Tt.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),U=F.createFramebuffer(),k=F.createFramebuffer(),z=F.createFramebuffer(),zt=new Cv(F),Be=new qM,We=new aS(F,wt,ue,Be,Tt,oe,zt),E=new Tv(R),w=new Ry(F),me=new fv(F,w),V=new Ev(F,w,zt,me),ne=new Pv(F,V,w,me,zt),L=new Iv(F,Tt,We),$=new gv(Be),Q=new XM(R,E,wt,Tt,me,$),le=new dS(R,Be),de=new jM,J=new eS(wt),we=new dv(R,E,ue,ne,p,l),he=new rS(R,ne,Tt),ye=new fS(F,zt,Tt,ue),Z=new pv(F,wt,zt),ie=new Rv(F,wt,zt),zt.programs=Q.programs,R.capabilities=Tt,R.extensions=wt,R.properties=Be,R.renderLists=de,R.shadowMap=he,R.state=ue,R.info=zt}x!==In&&(I=new Dv(x,t.width,t.height,a,i,r));let se=new vu(R,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(ce,Se,!1))},this.getSize=function(T){return T.set(ce,Se)},this.setSize=function(T,O,j=!0){if(se.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=T,Se=O,t.width=Math.floor(T*ae),t.height=Math.floor(O*ae),j===!0&&(t.style.width=T+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(ce*ae,Se*ae).floor()},this.setDrawingBufferSize=function(T,O,j){ce=T,Se=O,ae=j,t.width=Math.floor(T*j),t.height=Math.floor(O*j),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===In){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,O,j,H){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,O,j,H),ue.viewport(ee.copy(be).multiplyScalar(gn()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,O,j,H){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,O,j,H),ue.scissor(re.copy(Oe).multiplyScalar(gn()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){ue.setScissorTest(it=T)},this.setOpaqueSort=function(T){De=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,j=!0){let H=0;if(T){let W=!1;if(G!==null){let fe=G.texture.format;W=m.has(fe)}if(W){let fe=G.texture.type,Te=g.has(fe),pe=we.getClearColor(),ve=we.getClearAlpha(),Ne=pe.r,Ge=pe.g,ot=pe.b;Te?(M[0]=Ne,M[1]=Ge,M[2]=ot,M[3]=ve,F.clearBufferuiv(F.COLOR,0,M)):(v[0]=Ne,v[1]=Ge,v[2]=ot,v[3]=ve,F.clearBufferiv(F.COLOR,0,v))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),I!==null&&I.dispose(),we.dispose(),de.dispose(),J.dispose(),We.dispose(),Be.dispose(),E.dispose(),ne.dispose(),V.dispose(),me.dispose(),ye.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",tf),se.removeEventListener("sessionend",nf),Ls.stop()};function Ke(T){T.preventDefault(),Mo("WebGLRenderer: Context Lost."),P=!0}function Ce(){Mo("WebGLRenderer: Context Restored."),P=!1;let T=zt.autoReset,O=he.enabled,j=he.autoUpdate,H=he.needsUpdate,W=he.type;ke(),zt.autoReset=T,he.enabled=O,he.autoUpdate=j,he.needsUpdate=H,he.type=W}function xe(T){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Je(T){let O=T.target;O.removeEventListener("dispose",Je),Bt(O)}function Bt(T){ti(T),Be.remove(T)}function ti(T){let O=Be.get(T).programs;O!==void 0&&(O.forEach(function(j){Q.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,j,H,W,fe){O===null&&(O=Ft);let Te=W.isMesh&&W.matrixWorld.determinantAffine()<0,pe=n0(T,O,j,H,W);ue.setMaterial(H,Te);let ve=j.index,Ne=1;if(H.wireframe===!0){if(ve=V.getWireframeAttribute(j),ve===void 0)return;Ne=2}let Ge=j.drawRange,ot=j.attributes.position,Ee=Ge.start*Ne,et=(Ge.start+Ge.count)*Ne;fe!==null&&(Ee=Math.max(Ee,fe.start*Ne),et=Math.min(et,(fe.start+fe.count)*Ne)),ve!==null?(Ee=Math.max(Ee,0),et=Math.min(et,ve.count)):ot!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,ot.count));let Pt=et-Ee;if(Pt<0||Pt===1/0)return;me.setup(W,H,pe,j,ve);let Mt,xt=Z;if(ve!==null&&(Mt=w.get(ve),xt=ie,xt.setIndex(Mt)),W.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*gn()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(W.isLine){let rn=H.linewidth;rn===void 0&&(rn=1),ue.setLineWidth(rn*gn()),W.isLineSegments?xt.setMode(F.LINES):W.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else W.isPoints?xt.setMode(F.POINTS):W.isSprite&&xt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Ae=W._multiDrawCounts,xn=W._multiDrawCount,ct=ve?w.get(ve).bytesPerElement:1,Ds=Be.get(H).currentProgram.getUniforms();for(let on=0;on<xn;on++)Ds.setValue(F,"_gl_DrawID",on),xt.render(rn[on]/ct,Ae[on])}else if(W.isInstancedMesh)xt.renderInstances(Ee,Pt,W.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ae=Math.min(j.instanceCount,rn);xt.renderInstances(Ee,Pt,Ae)}else xt.render(Ee,Pt)};function ef(T,O,j,H){B!==null&&T.isNodeMaterial&&B.setObject(H,T),vt===!0&&$.setState(T,j,!1),T.transparent===!0&&T.side===un&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,so(T,O,H),T.side=bi,T.needsUpdate=!0,so(T,O,H),T.side=un):so(T,O,H)}this.compile=function(T,O,j=null){j===null&&(j=T),B!==null&&B.renderStart(T,O,j),S=J.get(j),S.init(O),b.push(S),j.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),T!==j&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),sn=this.localClippingEnabled,vt=$.init(this.clippingPlanes,sn),vt===!0&&$.setGlobalState(this.clippingPlanes,O),B!==null&&he.render(S.state.shadowsArray,j,O);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let fe=W.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let pe=fe[Te];ef(pe,j,O,W),H.add(pe)}else ef(fe,j,O,W),H.add(fe)}),S=b.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(T,O,j=null){let H=this.compile(T,O,j);return new Promise(W=>{function fe(){if(H.forEach(function(Te){let ve=Be.get(Te).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Te)}),H.size===0){W(T);return}setTimeout(fe,10)}wt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Hc=null;function e0(T){Hc&&Hc(T)}function tf(){Ls.stop()}function nf(){Ls.start()}let Ls=new Mm;Ls.setAnimationLoop(e0),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(T){Hc=T,se.setAnimationLoop(T),T===null?Ls.stop():Ls.start()},se.addEventListener("sessionstart",tf),se.addEventListener("sessionend",nf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(T,O);let j=se.enabled===!0&&se.isPresenting===!0,H=I!==null&&(G===null||j)&&I.begin(R,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,G),S=J.get(T,b.length),S.init(O),S.state.textureUnits=We.getTextureUnits(),b.push(S),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Lt.setFromArrayCamera(O):qe.setFromProjectionMatrix(ft,qn,O.reversedDepth),sn=this.localClippingEnabled,vt=$.init(this.clippingPlanes,sn),A=de.get(T,y.length),A.init(),y.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Wc(Te,O,-1/0,R.sortObjects)}Wc(T,O,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(De,lt),mn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,mn&&we.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&$.beginShadows();let W=S.state.shadowsArray;if(he.render(W,T,O),vt===!0&&$.endShadows(),(H&&I.hasRenderPass())===!1){let Te=A.opaque,pe=A.transmissive;if(S.setupLights(),O.isArrayCamera){let ve=O.cameras;if(pe.length>0)for(let Ne=0,Ge=ve.length;Ne<Ge;Ne++){let ot=ve[Ne];rf(Te,pe,T,ot)}mn&&we.render(T);for(let Ne=0,Ge=ve.length;Ne<Ge;Ne++){let ot=ve[Ne];sf(A,T,ot,ot.viewport)}}else pe.length>0&&rf(Te,pe,T,O),mn&&we.render(T),sf(A,T,O)}G!==null&&C===0&&(We.updateMultisampleRenderTarget(G),We.updateRenderTargetMipmap(G)),H&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),me.resetDefaultState(),N=-1,K=null,b.pop(),b.length>0?(S=b[b.length-1],We.setTextureUnits(S.state.textureUnits),vt===!0&&$.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,B!==null&&B.renderEnd()};function Wc(T,O,j,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Te=O.isArrayCamera?Lt:qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){H&&Rt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);let pe=ne.update(T),ve=T.material;ve.visible&&A.push(T,pe,ve,j,Rt.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=O.isArrayCamera?Lt:qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){let pe=ne.update(T),ve=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Rt.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Rt.copy(pe.boundingSphere.center)),Rt.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(ve)){let Ne=pe.groups;for(let Ge=0,ot=Ne.length;Ge<ot;Ge++){let Ee=Ne[Ge],et=ve[Ee.materialIndex];et&&et.visible&&A.push(T,pe,et,j,Rt.z,Ee,O)}}else ve.visible&&A.push(T,pe,ve,j,Rt.z,null,O)}}}let fe=T.children;for(let Te=0,pe=fe.length;Te<pe;Te++)Wc(fe[Te],O,j,H)}function sf(T,O,j,H){let{opaque:W,transmissive:fe,transparent:Te}=T;S.setupLightsView(j),vt===!0&&$.setGlobalState(R.clippingPlanes,j),H&&ue.viewport(ee.copy(H)),W.length>0&&Sa(W,O,j),fe.length>0&&Sa(fe,O,j),Te.length>0&&Sa(Te,O,j),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function rf(T,O,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Ee=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new zn(1,1,{generateMipmaps:!0,type:Ee?ci:In,minFilter:Zn,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let fe=S.state.transmissionRenderTarget[H.id],Te=H.viewport||ee;fe.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),ve=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Y),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),mn&&we.render(j);let Ge=R.toneMapping;R.toneMapping=wi;let ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),vt===!0&&$.setGlobalState(R.clippingPlanes,H),Sa(T,j,H),We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,Pt=O.length;et<Pt;et++){let Mt=O[et],{object:xt,geometry:rn,material:Ae,group:xn}=Mt;if(Ae.side===un&&xt.layers.test(H.layers)){let ct=Ae.side;Ae.side=Sn,Ae.needsUpdate=!0,of(xt,j,H,rn,Ae,xn),Ae.side=ct,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe))}R.setRenderTarget(pe,ve,Ne),R.setClearColor(Y,te),ot!==void 0&&(H.viewport=ot),R.toneMapping=Ge}function Sa(T,O,j){let H=O.isScene===!0?O.overrideMaterial:null;for(let W=0,fe=T.length;W<fe;W++){let Te=T[W],{object:pe,geometry:ve,group:Ne}=Te,Ge=Te.material;Ge.allowOverride===!0&&H!==null&&(Ge=H),pe.layers.test(j.layers)&&of(pe,O,j,ve,Ge,Ne)}}function of(T,O,j,H,W,fe){B!==null&&W.isNodeMaterial&&B.setObject(T,W),T.onBeforeRender(R,O,j,H,W,fe),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,j,H,T,fe),W.transparent===!0&&W.side===un&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,R.renderBufferDirect(j,O,H,W,T,fe),W.side=bi,W.needsUpdate=!0,R.renderBufferDirect(j,O,H,W,T,fe),W.side=un):R.renderBufferDirect(j,O,H,W,T,fe),T.onAfterRender(R,O,j,H,W,fe)}function af(T){let O=0;for(let j of T)j.texture!==null&&O++;return O}function so(T,O,j){O.isScene!==!0&&(O=Ft);let H=Be.get(T),W=S.state.lights,fe=S.state.shadowsArray,Te=W.state.version,pe=Q.getParameters(T,W.state,fe,O,j,S.state.lightProbeGridArray),ve=Q.getProgramCacheKey(pe),Ne=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=E.get(T.envMap||H.environment,Ge),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",Je),Ne=new Map,H.programs=Ne,H.programVariants=new Map);let ot=Ne.get(ve);if(ot!==void 0){if(H.currentProgram===ot&&H.lightsStateVersion===Te)return cf(T,pe),ot}else pe.uniforms=Q.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,j,pe),T.onBeforeCompile(pe,R),ot=Q.acquireProgram(pe,ve),Ne.set(ve,ot),H.uniforms=pe.uniforms;let Ee=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=$.uniform),cf(T,pe),H.needsLights=s0(T),H.lightsStateVersion=Te,H.needsLights&&(Ee.ambientLightColor.value=W.state.ambient,Ee.sunLights.value=W.state.sun,Ee.sunLightShadows.value=W.state.sunShadow,Ee.directionalLights.value=W.state.directional,Ee.directionalLightShadows.value=W.state.directionalShadow,Ee.spotLights.value=W.state.spot,Ee.spotLightShadows.value=W.state.spotShadow,Ee.rectAreaLights.value=W.state.rectArea,Ee.ltc_1.value=W.state.rectAreaLTC1,Ee.ltc_2.value=W.state.rectAreaLTC2,Ee.pointLights.value=W.state.point,Ee.pointLightShadows.value=W.state.pointShadow,Ee.hemisphereLights.value=W.state.hemi,Ee.sunShadowMatrix.value=W.state.sunShadowMatrix,Ee.sunShadowCascade.value=W.state.sunShadowCascade,Ee.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ee.spotLightMatrix.value=W.state.spotLightMatrix,Ee.spotLightMap.value=W.state.spotLightMap,Ee.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=af(S.state.lightProbeGridArray),H.currentProgram=ot,H.uniformsList=null,ot}function t0(T,O,j,H,W){let fe=Be.get(T),Te=fe.currentProgram.id+","+H+","+W,pe=fe.programVariants.get(Te);return pe===void 0?(pe=so(T,O,j),fe.programVariants.set(Te,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=W),pe}function lf(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function cf(T,O){let j=Be.get(T);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function n0(T,O,j,H,W){O.isScene!==!0&&(O=Ft),We.resetTextureUnits();let fe=O.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ve.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=E.get(H.envMap||Te,ve),Ge=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,Pt=!!j.morphAttributes.color,Mt=wi;H.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=xt!==void 0?xt.length:0,Ae=Be.get(H),xn=S.state.lights;if(vt===!0&&(sn===!0||T!==K)){let bt=T===K&&H.id===N;$.setState(H,T,bt)}let ct=!1,Ds=!1;H.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==xn.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Ne||H.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==$.numPlanes||Ae.numIntersection!==$.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==ot||Ae.morphTargets!==Ee||Ae.morphNormals!==et||Ae.morphColors!==Pt||Ae.morphTargetsCount!==rn||Ae.numLightProbeGrids!==af(S.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==Mt)&&(Ds=!0):(ct=!0,Ae.__version=H.version);let on=Ae.currentProgram;(ct===!0||Ds===!0)&&(on=Ds===!0?t0(H,O,W,pe,Mt):so(H,O,W),B&&H.isNodeMaterial&&B.onUpdateProgram(H,on,Ae));let ba=!1,os=!1,Ns=!1,at=on.getUniforms(),Kt=Ae.uniforms;if(ue.useProgram(on.program)&&(ba=!0,os=!0,Ns=!0),H.id!==N&&(N=H.id,os=!0),ba||K!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",T.projectionMatrix),at.setValue(F,"viewMatrix",T.matrixWorldInverse);let Gt=at.map.cameraPosition;Gt!==void 0&&Gt.setValue(F,pn.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&at.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,os=!0,Ns=!0)}if(Ae.needsLights&&(xn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",xn.state.sunShadowMap,We),xn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,We),xn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",xn.state.spotShadowMap,We),xn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",xn.state.pointShadowMap,We)),W.isSkinnedMesh){at.setOptional(F,W,"bindMatrix"),at.setOptional(F,W,"bindMatrixInverse");let bt=W.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),at.setValue(F,"boneTexture",bt.boneTexture,We))}W.isBatchedMesh&&(at.setOptional(F,W,"batchingTexture"),at.setValue(F,"batchingTexture",W._matricesTexture,We),at.setOptional(F,W,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",W._indirectTexture,We),at.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",W._colorsTexture,We));let ni=j.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&L.update(W,j,on),(os||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,at.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Kt.envMapIntensity.value=O.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=mS()),os){if(at.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&i0(Kt,Ns),fe&&H.fog===!0&&le.refreshFogUniforms(Kt,fe),le.refreshMaterialUniforms(Kt,H,ae,Se,S.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let bt=_,Gt=0;for(let mi of S.state.lightProbeGridArray)mi.texture!==null&&(bt.textures[Gt]=mi.texture,bt.min[Gt]=mi.boundingBox.min,bt.max[Gt]=mi.boundingBox.max,bt.resolution[Gt]=mi.resolution,bt.intensity[Gt]=mi.intensity,Gt++);for(let mi in bt)bt[mi].length=Gt;Kt.probesSH.value=bt.textures,Kt.probesMin.value=bt.min,Kt.probesMax.value=bt.max,Kt.probesResolution.value=bt.resolution,Kt.probesIntensity.value=bt.intensity}qr.upload(F,lf(Ae),Kt,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(qr.upload(F,lf(Ae),Kt,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&at.setValue(F,"center",W.center),at.setValue(F,"modelViewMatrix",W.modelViewMatrix),at.setValue(F,"normalMatrix",W.normalMatrix),at.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let bt=H.uniformsGroups;for(let Gt=0,mi=bt.length;Gt<mi;Gt++){let uf=bt[Gt];ye.update(uf,on),ye.bind(uf,on)}}return on}function i0(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function s0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,O,j){let H=Be.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(T.texture).__webglTexture=O,Be.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let j=Be.get(T);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,j=0){G=T,X=O,C=j;let H=null,W=!1,fe=!1;if(T){let pe=Be.get(T);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,pe.__webglFramebuffer),ee.copy(T.viewport),re.copy(T.scissor),Re=T.scissorTest,ue.viewport(ee),ue.scissor(re),ue.setScissorTest(Re),N=-1;return}else if(pe.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(pe.__hasExternalTextures)We.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);let Ne=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?H=Ne[O][j]:H=Ne[O],W=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?H=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[j]:H=Ne,ee.copy(T.viewport),re.copy(T.scissor),Re=T.scissorTest}else ee.copy(be).multiplyScalar(ae).round(),re.copy(Oe).multiplyScalar(ae).round(),Re=it;if(j!==0&&(H=U),ue.bindFramebuffer(F.FRAMEBUFFER,H)&&ue.drawBuffers(T,H),ue.viewport(ee),ue.scissor(re),ue.setScissorTest(Re),W){let pe=Be.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,j)}else if(fe){let pe=O;for(let ve=0;ve<T.textures.length;ve++){let Ne=Be.get(T.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ne.__webglTexture,j,pe)}}else if(T!==null&&j!==0){let pe=Be.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,j)}N=-1};function hf(T){let O=Be.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Tt.textureFormatReadable(T.format),O.__typeReadable=Tt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,j,H,W,fe,Te,pe=0){if(!(T&&T.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ne=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ve);try{let Ge=T.textures[pe],ot=Ge.format,Ee=Ge.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let et=hf(Ge);if(et.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&j>=0&&j<=T.height-W&&F.readPixels(O,j,H,W,oe.convert(ot),oe.convert(Ee),fe)}finally{ue.bindFramebuffer(F.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,O,j,H,W,fe,Te,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ve=ve[Te]),Array.isArray(ve)&&(ve=ve[0]),ve)if(O>=0&&O<=T.width-H&&j>=0&&j<=T.height-W){let Ne=ue.getBoundFramebuffer(F.READ_FRAMEBUFFER);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ve);let Ge=T.textures[pe],ot=Ge.format,Ee=Ge.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pe);let et=hf(Ge);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(O,j,H,W,oe.convert(ot),oe.convert(Ee),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(F.READ_FRAMEBUFFER,Ne);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Hp(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Pt),F.deleteSync(Mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,j=0){let H=Math.pow(2,-j),W=Math.floor(T.image.width*H),fe=Math.floor(T.image.height*H),Te=O!==null?O.x:0,pe=O!==null?O.y:0;We.setTexture2D(T,0),ue.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Te,pe,W,fe),ue.unbindTexture()},this.copyTextureToTexture=function(T,O,j=null,H=null,W=0,fe=0){let Te,pe,ve,Ne,Ge,ot,Ee,et,Pt,Mt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(j!==null)Te=j.max.x-j.min.x,pe=j.max.y-j.min.y,ve=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,Ge=j.min.y,ot=j.isBox3?j.min.z:0;else{let at=Math.pow(2,-W);Te=Math.floor(T.width*at),pe=Math.floor(T.height*at),T.isDataArrayTexture?ve=Mt.depth:T.isData3DTexture?ve=Math.floor(Mt.depth*at):ve=1,Ne=0,Ge=0,ot=0}H!==null?(Ee=H.x,et=H.y,Pt=H.z):(Ee=0,et=0,Pt=0);let xt=oe.convert(O.format),rn=oe.convert(O.type),Ae;O.isData3DTexture?(We.setTexture3D(O,0),Ae=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Ae=F.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Ae=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=ue.getParameter(F.UNPACK_ROW_LENGTH),ct=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),Ds=ue.getParameter(F.UNPACK_SKIP_PIXELS),on=ue.getParameter(F.UNPACK_SKIP_ROWS),ba=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ne),ue.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,ot);let os=T.isDataArrayTexture||T.isData3DTexture,Ns=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let at=Be.get(T),Kt=Be.get(O),ni=Be.get(at.__renderTarget),bt=Be.get(Kt.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,ni.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Gt=0;Gt<ve;Gt++)os&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,W,ot+Gt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.get(O).__webglTexture,fe,Pt+Gt)),F.blitFramebuffer(Ne,Ge,Ne+Te,Ge+pe,Ee,et,Ee+Te,et+pe,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Be.has(T)){let at=Be.get(T),Kt=Be.get(O);ue.bindFramebuffer(F.READ_FRAMEBUFFER,k),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let ni=0;ni<ve;ni++)os?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,W,ot+ni):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,W),Ns?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,fe,Pt+ni):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,fe),W!==0?F.blitFramebuffer(Ne,Ge,Ne+Te,Ge+pe,Ee,et,Ee+Te,et+pe,F.COLOR_BUFFER_BIT,F.NEAREST):Ns?F.copyTexSubImage3D(Ae,fe,Ee,et,Pt+ni,Ne,Ge,Te,pe):F.copyTexSubImage2D(Ae,fe,Ee,et,Ne,Ge,Te,pe);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ns?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ae,fe,Ee,et,Pt,Te,pe,ve,xt,rn,Mt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,fe,Ee,et,Pt,Mt.width,Mt.height,ve,xt,Mt.data):F.texSubImage3D(Ae,fe,Ee,et,Pt,Te,pe,ve,xt,rn,Mt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,Ee,et,Te,pe,xt,rn,Mt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,Ee,et,Mt.width,Mt.height,xt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,fe,Ee,et,Te,pe,xt,rn,Mt);ue.pixelStorei(F.UNPACK_ROW_LENGTH,xn),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Ds),ue.pixelStorei(F.UNPACK_SKIP_ROWS,on),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,ba),fe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){X=0,C=0,G=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}}});function Ru(s,e){if(e===Zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wr||e===ia){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Wr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var RS,rA,Ym=gi(()=>{Zt();RS=new Float64Array(1),rA=new Int32Array(RS.buffer)});function jm(s){let e=new Map,t=new Map,n=s.clone();return Km(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Km(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Km(s.children[n],e.children[n],t)}var Zm=gi(()=>{});function CS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function It(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function LS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Yi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),s.DefaultMaterial}function er(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function DS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function NS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function US(s){let e,t=s.extensions&&s.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pu(t.attributes):e=s.indices+":"+Pu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Pu(s.targets[n]);return e}function Pu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function BS(s,e,t){let n=e.attributes,i=new Gn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=nd(Zr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=nd(Zr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function eg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=td[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ve.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),Ci(s,e),BS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?DS(s,e.targets,t):s})}var Jr,Qe,Lu,Du,Nu,Uu,Ou,Fu,Bu,ku,zu,Gu,Vu,Hu,Wu,Xu,qu,Yu,ju,Ec,Ku,tg,ca,Jm,Zu,Ju,$u,Qu,Rc,IS,ed,Jn,Zr,$m,Qm,Cu,td,Es,PS,Iu,FS,id,sd=gi(()=>{Zt();Ym();Zm();Jr=class extends Cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Ec(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ec(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ku(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ai.extractUrlBase(e);o=ai.resolveURL(c,this.path)}else o=ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _s(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tg){try{o[Qe.KHR_BINARY_GLTF]=new Zu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new id(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:o[u]=new Du;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ju(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[u]=new $u;break;case Qe.KHR_MESH_QUANTIZATION:o[u]=new Qu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Lu=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ji(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ms(h),c.distance=u;break;case"spot":c=new Ys(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Du=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Kn}extendParams(e,t,n){let i=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,st))}return Promise.all(i)}},Nu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(i)}},Ou=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Fu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},ku=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,st)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},zu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Gu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],vn),Promise.all(i)}},Vu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],vn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,st)),Promise.all(i)}},Wu=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Xu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?Mn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},qu=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ju=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ec=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ku=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new ge,m=new D,g=new Ue,M=new D(1,1,1),v=new To(p.geometry,p.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&M.fromBufferAttribute(l.SCALE,A),v.setMatrixAt(A,x.compose(m,g,M));let _=null;for(let A in l)if(A==="_COLOR_0"){let S=l[A];v.instanceColor=new Hi(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(_===null){let y=v.geometry;_=new Wt,_.name=y.name;for(let b in y.attributes)_.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)_.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)_.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),v.geometry=_}let S=l[A];_.setAttribute(A,new Hi(S.array,S.itemSize,S.normalized))}pt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},tg="glTF",ca=12,Jm={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Jm.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===Jm.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=td[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=td[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Zr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},a,c,vn,d)})})}},$u=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qu=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Rc=class extends Si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,M=1-m,v=g-d+u;for(let _=0;_!==a;_++){let A=o[x+_+a],S=o[x+_+l]*h,y=o[p+_+a],b=o[p+_]*h;r[_]=M*A+v*S+m*y+g*b}return r}},IS=new Ue,ed=class extends Rc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return IS.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:gt,9729:Dt,9984:Ts,9985:Vr,9986:Js,9987:Zn},Qm={33071:en,33648:fs,10497:kn},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},td={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},PS={CUBICSPLINE:void 0,LINEAR:ki,STEP:Bi},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};FS=new ge,id=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _s(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return er(r,a,i),Ci(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ai.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Cu[i.type],a=Zr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new mt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cu[i.type],c=Zr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,v=t.cache.get(M);v||(x=new c(a,g*f,i.count*f/h),v=new Cr(x,f/h),t.cache.add(M,v)),m=new Ir(v,l,d%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new mt(x,l,p);if(i.sparse!==void 0){let g=Cu.SCALAR,M=Zr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new M(o[1],v,i.sparse.count*g),S=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,b=A.length;y<b;y++){let I=A[y];if(m.setX(I,S[y*l]),l>=2&&m.setY(I,S[y*l+1]),l>=3&&m.setZ(I,S[y*l+2]),l>=4&&m.setW(I,S[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=$m[d.magFilter]||Dt,h.minFilter=$m[d.minFilter]||Zn,h.wrapS=Qm[d.wrapS]||kn,h.wrapT=Qm[d.wrapT]||kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gt&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Et(m);g.needsUpdate=!0,f(g)}),t.load(ai.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ci(d,o),d.userData.mimeType=o.mimeType||OS(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Dr,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wi,cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=i[Qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],vn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,st)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=un);let h=r.alphaMode||Iu.OPAQUE;if(h===Iu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Iu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kn){let u=r.emissiveFactor;a.emissive=new Me().setRGB(u[0],u[1],u[2],vn)}return r.emissiveTexture!==void 0&&o!==Kn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,st)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(i,u,r),u})}createUniqueName(e){let t=tt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return eg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=US(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=eg(new Wt,c,t),c.mode===Jn.TRIANGLE_STRIP?d=d.then(f=>Ru(f,ia)):c.mode===Jn.TRIANGLE_FAN&&(d=d.then(f=>Ru(f,Wr))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?LS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,M=c[f];if(m.mode===Jn.TRIANGLES||m.mode===Jn.TRIANGLE_STRIP||m.mode===Jn.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&_?new Hs(x,M):new tn(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Jn.LINES)g=new Lr(x,M);else if(m.mode===Jn.LINE_STRIP)g=new Xi(x,M);else if(m.mode===Jn.LINE_LOOP)g=new Ao(x,M);else if(m.mode===Jn.POINTS)g=new Eo(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&NS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ci(g,r),m.extensions&&er(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&er(i,u[0],r),u[0];let d=new Ht;r.extensions&&er(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Pe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ws(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,M=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let v=0,_=d.length;v<_;v++){let A=d[v],S=f[v],y=p[v],b=x[v],I=m[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,S,y,b,I);if(R)for(let P=0;P<R.length;P++)g.push(R[P])}let M=new hn(r,void 0,g);return Ci(M,i),M})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,FS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Vi:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ci(h,r),r.extensions&&er(n,h,r),r.matrix!==void 0){let u=new ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ht;n.name&&(r.name=i.createUniqueName(n.name)),Ci(r,n),n.extensions&&er(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(jm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof cn||d instanceof Et)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Es[r.path]===Es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Es[r.path]){case Es.weights:h=Vn;break;case Es.rotation:h=nn;break;case Es.translation:case Es.scale:h=Rn;break;default:switch(n.itemSize){case 1:h=Vn;break;case 2:case 3:default:h=Rn;break}break}let u=i.interpolation!==void 0?PS[i.interpolation]:ki,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Es[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof nn?ed:Rc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Ng(s,e){return wb(s.subarray(Ab(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Qn,eo,mb,Eg,Rg,gb,Cg,Ig,Pg,yb,Lg,xb,WA,Id,ss,ut,ma,ga,ut,ut,ut,ut,Dg,ut,_b,vb,Rd,ui,Cd,Mb,Sb,bb,di,wb,Tb,Ab,Eb,Rb,Ug=gi(()=>{/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.4
*/Qn=Uint8Array,eo=Uint16Array,mb=Int32Array,Eg=new Qn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Rg=new Qn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),gb=new Qn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cg=function(s,e){for(var t=new eo(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new mb(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Ig=Cg(Eg,2),Pg=Ig.b,yb=Ig.r;Pg[28]=258,yb[258]=28;Lg=Cg(Rg,0),xb=Lg.b,WA=Lg.r,Id=new eo(32768);for(ut=0;ut<32768;++ut)ss=(ut&43690)>>1|(ut&21845)<<1,ss=(ss&52428)>>2|(ss&13107)<<2,ss=(ss&61680)>>4|(ss&3855)<<4,Id[ut]=((ss&65280)>>8|(ss&255)<<8)>>1;ma=(function(s,e,t){for(var n=s.length,i=0,r=new eo(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new eo(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new eo(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)a[Id[u]>>l]=c}else for(a=new eo(n),i=0;i<n;++i)s[i]&&(a[i]=Id[o[s[i]-1]++]>>15-s[i]);return a}),ga=new Qn(288);for(ut=0;ut<144;++ut)ga[ut]=8;for(ut=144;ut<256;++ut)ga[ut]=9;for(ut=256;ut<280;++ut)ga[ut]=7;for(ut=280;ut<288;++ut)ga[ut]=8;Dg=new Qn(32);for(ut=0;ut<32;++ut)Dg[ut]=5;_b=ma(ga,9,1),vb=ma(Dg,5,1),Rd=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},ui=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Cd=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},Mb=function(s){return(s+7)/8|0},Sb=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new Qn(s.subarray(e,t))},bb=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],di=function(s,e,t){var n=new Error(e||bb[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,di),!t)throw n;return n},wb=function(s,e,t,n){var i=s.length,r=n?n.length:0,o=i*8,a=!t,l=e.i,c=a||l!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,p=e.d,x=e.m,m=e.n;if(!i||h&&!f)return a?new Qn(0):t.subarray(0,e.b||0);a&&(t=new Qn(i*3));var g=function(be){var Oe=t.length;if(be>Oe){var it=new Qn(Math.max(Oe*2,be));it.set(t),t=it}};do{if(!f){h=ui(s,u,1);var M=ui(s,u+1,3);if(u+=3,M)if(M==1)f=_b,p=vb,x=9,m=5;else if(M==2){var S=ui(s,u,31)+257,y=ui(s,u+10,15)+4,b=S+ui(s,u+5,31)+1;u+=14;for(var I=new Qn(b),R=new Qn(19),P=0;P<y;++P)R[gb[P]]=ui(s,u+P*3,7);u+=y*3;for(var B=Rd(R),U=(1<<B)-1,k=ma(R,B,1),P=0;P<b;){var z=k[ui(s,u,U)];u+=z&15;var v=z>>4;if(v<16)I[P++]=v;else{var X=0,C=0;for(v==16?(C=3+ui(s,u,3),u+=2,X=I[P-1]):v==17?(C=3+ui(s,u,7),u+=3):v==18&&(C=11+ui(s,u,127),u+=7);C--;)I[P++]=X}}var G=I.subarray(0,S),N=I.subarray(S);x=Rd(G),m=Rd(N),f=ma(G,x,1),p=ma(N,m,1)}else di(1);else{var v=Mb(u)+4,_=s[v-4]|s[v-3]<<8,A=v+_;if(A>i){l&&di(0);break}c&&g(d+_),t.set(s.subarray(v,Math.min(A,v+t.length-d)),d),e.b=d+=_,e.p=u=A*8,e.f=h;continue}if(u>o){l&&di(0);break}}c&&g(d+131072);for(var K=(1<<x)-1,ee=(1<<m)-1,re=u;;re=u){var X=f[Cd(s,u)&K],Re=X>>4;if(u+=X&15,u>o){l&&di(0);break}if(X||di(2),Re<256)t[d++]=Re;else if(Re==256){re=u,f=null;break}else{var Y=Re-254;if(Re>264){var P=Re-257,te=Eg[P];Y=ui(s,u,(1<<te)-1)+Pg[P],u+=te}var ce=p[Cd(s,u)&ee],Se=ce>>4;ce||di(3),u+=ce&15;var N=xb[Se];if(Se>3){var te=Rg[Se];N+=Cd(s,u)&(1<<te)-1,u+=te}if(u>o){l&&di(0);break}c&&g(d+131072);var ae=d+Y;if(d<N){var De=r-N,lt=Math.min(N,ae);for(De+d<0&&di(3);d<lt;++d)t[d]=n[De+d]}for(;d<ae;++d)t[d]=t[d-N]}}e.l=f,e.p=re,e.b=d,e.f=h,f&&(h=1,e.m=x,e.d=p,e.n=m)}while(!h&&(c||d<t.length));return d!=t.length&&a?Sb(t,0,d):t.subarray(0,d)},Tb=new Qn(0),Ab=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&di(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&di(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};Eb=typeof TextDecoder<"u"&&new TextDecoder,Rb=0;try{Eb.decode(Tb,{stream:!0}),Rb=1}catch{}});function Og(s,e,t){let n=t.length-s-1;if(e>=t[n])return n-1;if(e<=t[s])return s;let i=s,r=n,o=Math.floor((i+r)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?r=o:i=o,o=Math.floor((i+r)/2);return o}function Cb(s,e,t,n){let i=[],r=[],o=[];i[0]=1;for(let a=1;a<=t;++a){r[a]=e-n[s+1-a],o[a]=n[s+a]-e;let l=0;for(let c=0;c<a;++c){let h=o[c+1],u=r[a-c],d=i[c]/(h+u);i[c]=l+h*d,l=u*d}i[a]=l}return i}function Fg(s,e,t,n){let i=Og(s,n,e),r=Cb(i,n,s,e),o=new Ze(0,0,0,0);for(let a=0;a<=s;++a){let l=t[i-s+a],c=r[a],h=l.w*c;o.x+=l.x*h,o.y+=l.y*h,o.z+=l.z*h,o.w+=l.w*c}return o}function Ib(s,e,t,n,i){let r=[];for(let u=0;u<=t;++u)r[u]=0;let o=[];for(let u=0;u<=n;++u)o[u]=r.slice(0);let a=[];for(let u=0;u<=t;++u)a[u]=r.slice(0);a[0][0]=1;let l=r.slice(0),c=r.slice(0);for(let u=1;u<=t;++u){l[u]=e-i[s+1-u],c[u]=i[s+u]-e;let d=0;for(let f=0;f<u;++f){let p=c[f+1],x=l[u-f];a[u][f]=p+x;let m=a[f][u-1]/a[u][f];a[f][u]=d+p*m,d=x*m}a[u][u]=d}for(let u=0;u<=t;++u)o[0][u]=a[u][t];for(let u=0;u<=t;++u){let d=0,f=1,p=[];for(let x=0;x<=t;++x)p[x]=r.slice(0);p[0][0]=1;for(let x=1;x<=n;++x){let m=0,g=u-x,M=t-x;u>=x&&(p[f][0]=p[d][0]/a[M+1][g],m=p[f][0]*a[g][M]);let v=g>=-1?1:-g,_=u-1<=M?x-1:t-u;for(let S=v;S<=_;++S)p[f][S]=(p[d][S]-p[d][S-1])/a[M+1][g+S],m+=p[f][S]*a[g+S][M];u<=M&&(p[f][x]=-p[d][x-1]/a[M+1][u],m+=p[f][x]*a[u][M]),o[x][u]=m;let A=d;d=f,f=A}}let h=t;for(let u=1;u<=n;++u){for(let d=0;d<=t;++d)o[u][d]*=h;h*=t-u}return o}function Pb(s,e,t,n,i){let r=i<s?i:s,o=[],a=Og(s,n,e),l=Ib(a,n,s,r,e),c=[];for(let h=0;h<t.length;++h){let u=t[h].clone(),d=u.w;u.x*=d,u.y*=d,u.z*=d,c[h]=u}for(let h=0;h<=r;++h){let u=c[a-s].clone().multiplyScalar(l[h][0]);for(let d=1;d<=s;++d)u.add(c[a-s+d].clone().multiplyScalar(l[h][d]));o[h]=u}for(let h=r+1;h<=i;++h)o[h]=new Ze(0,0,0,0);return o}function Lb(s,e){let t=1;for(let i=2;i<=s;++i)t*=i;let n=1;for(let i=2;i<=e;++i)n*=i;for(let i=2;i<=s-e;++i)n*=i;return t/n}function Db(s){let e=s.length,t=[],n=[];for(let r=0;r<e;++r){let o=s[r];t[r]=new D(o.x,o.y,o.z),n[r]=o.w}let i=[];for(let r=0;r<e;++r){let o=t[r].clone();for(let a=1;a<=r;++a)o.sub(i[r-a].clone().multiplyScalar(Lb(r,a)*n[a]));i[r]=o.divideScalar(n[0])}return i}function Bg(s,e,t,n,i){let r=Pb(s,e,t,n,i);return Db(r)}var kg=gi(()=>{Zt()});var Nc,zg=gi(()=>{Zt();kg();Nc=class extends Lo{constructor(e,t,n,i,r){super();let o=t?t.length-1:0,a=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=i||0,this.endKnot=r||o;for(let l=0;l<a;++l){let c=n[l];this.controlPoints[l]=new Ze(c.x,c.y,c.z,c.w)}}getPoint(e,t=new D){let n=t,i=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),r=Fg(this.degree,this.knots,this.controlPoints,i);return r.w!==1&&r.divideScalar(r.w),n.set(r.x,r.y,r.z)}getTangent(e,t=new D){let n=t,i=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),r=Bg(this.degree,this.knots,this.controlPoints,i,1);return n.copy(r[1]).normalize(),n}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new Ze(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}}});function Ub(s){let e="Kaydara FBX Binary  \0";return s.byteLength>=e.length&&e===Hg(s,0,e.length)}function Ob(s){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function n(i){let r=s[i-1];return s=s.slice(t+i),t++,r}for(let i=0;i<e.length;++i)if(n(1)===e[i])return!1;return!0}function Gg(s){let e=/FBXVersion: (\d+)/,t=s.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Pd(s){return s/46186158e3}function Uc(s,e,t,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=s;break;case"ByPolygon":i=e;break;case"ByVertice":i=t;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);let r=i*n.dataSize,o=r+n.dataSize;return kb(Fb,n.buffer,r,o)}function Vg(s){let e=new ge,t=new ge,n=new ge,i=new ge,r=new ge,o=new ge,a=new ge,l=new ge,c=new ge,h=new ge,u=new ge,d=new ge,f=s.inheritType?s.inheritType:0;s.translation&&e.setPosition(to.fromArray(s.translation));let p=ya(0);if(s.preRotation){let P=s.preRotation.map(Pe.degToRad);P.push(p),t.makeRotationFromEuler(Ld.fromArray(P))}if(s.rotation){let P=s.rotation.map(Pe.degToRad);P.push(s.eulerOrder||p),n.makeRotationFromEuler(Ld.fromArray(P))}if(s.postRotation){let P=s.postRotation.map(Pe.degToRad);P.push(p),i.makeRotationFromEuler(Ld.fromArray(P)),i.invert()}s.scale&&r.scale(to.fromArray(s.scale)),s.scalingOffset&&a.setPosition(to.fromArray(s.scalingOffset)),s.scalingPivot&&o.setPosition(to.fromArray(s.scalingPivot)),s.rotationOffset&&l.setPosition(to.fromArray(s.rotationOffset)),s.rotationPivot&&c.setPosition(to.fromArray(s.rotationPivot)),s.parentMatrixWorld&&(u.copy(s.parentMatrix),h.copy(s.parentMatrixWorld));let x=t.clone().multiply(n).multiply(i),m=new ge;m.extractRotation(h);let g=new ge;g.copyPosition(h);let M=g.clone().invert().multiply(h),v=m.clone().invert().multiply(M),_=r,A=new ge;if(f===0)A.copy(m).multiply(x).multiply(v).multiply(_);else if(f===1)A.copy(m).multiply(v).multiply(x).multiply(_);else{let B=new ge().scale(new D().setFromMatrixScale(u)).clone().invert(),U=v.clone().multiply(B);A.copy(m).multiply(x).multiply(U).multiply(_)}let S=c.clone().invert(),y=o.clone().invert(),b=e.clone().multiply(l).multiply(c).multiply(t).multiply(n).multiply(i).multiply(S).multiply(a).multiply(o).multiply(r).multiply(y),I=new ge().copyPosition(b),R=h.clone().multiply(I);return d.copyPosition(R),b=d.clone().multiply(A),b.premultiply(h.invert()),b}function ya(s){s=s||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return s===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[s]}function Dd(s){return s.split(",").map(function(t){return parseFloat(t)})}function Hg(s,e,t){return e===void 0&&(e=0),t===void 0&&(t=s.byteLength),new TextDecoder().decode(new Uint8Array(s,e,t))}function Bb(s,e){for(let t=0,n=s.length,i=e.length;t<i;t++,n++)s[n]=e[t]}function kb(s,e,t,n){for(let i=t,r=0;i<n;i++,r++)s[r]=e[i];return s}var je,Ut,jt,Oc,Nd,Ud,Od,Fd,Bd,Fc,Fb,Ld,to,Wg=gi(()=>{Zt();Ug();zg();Oc=class extends Cn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,n,i){let r=this,o=r.path===""?ai.extractUrlBase(e):r.path,a=new _s(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(r.path),a.setResponseType("arraybuffer"),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(l){try{t(r.parse(l,o))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e,t){if(Ub(e))je=new Bd().parse(e);else{let i=Hg(e);if(!Ob(i))throw new Error("THREE.FBXLoader: Unknown format.");if(Gg(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Gg(i));je=new Fd().parse(i)}let n=new qs(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return n.setPriority(this.priority),n.setCache(this.cache),new Nd(n,this.manager,this.trimAnimationClips).parse(je)}},Nd=class{constructor(e,t,n){this.textureLoader=e,this.manager=t,this.trimAnimationClips=n}parse(){Ut=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),i=this.parseDeformers(),r=new Ud().parse(i);return this.parseScene(i,r,n),jt}parseConnections(){let e=new Map;return"Connections"in je&&je.Connections.connections.forEach(function(n){let i=n[0],r=n[1],o=n[2];e.has(i)||e.set(i,{parents:[],children:[]});let a={ID:r,relationship:o};e.get(i).parents.push(a),e.has(r)||e.set(r,{parents:[],children:[]});let l={ID:i,relationship:o};e.get(r).children.push(l)}),e}parseImages(){let e={},t=new Map;if("Video"in je.Objects){let n=je.Objects.Video;for(let i in n){let r=n[i],o=parseInt(i);if(e[o]=r.RelativeFilename||r.Filename,"Content"in r){let a=r.Content instanceof ArrayBuffer&&r.Content.byteLength>0,l=typeof r.Content=="string"&&r.Content!=="";if(a||l){let c=this.parseImage(n[i]);t.set(r.RelativeFilename||r.Filename,c)}}}}for(let n in e){let i=e[n];t.has(i)?e[n]=t.get(i):e[n]=e[n].split("\\").pop()}return e}parseImage(e){let t=e.Content,n=e.RelativeFilename||e.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase(),r;switch(i){case"bmp":r="image/bmp";break;case"jpg":case"jpeg":r="image/jpeg";break;case"png":r="image/png";break;case"tif":r="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),r="image/tga";break;case"webp":r="image/webp";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof t=="string")return"data:"+r+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:r}))}}parseTextures(e){let t=new Map;if("Texture"in je.Objects){let n=je.Objects.Texture;for(let i in n){let r=this.parseTexture(n[i],e);t.set(parseInt(i),r)}}return t}parseTexture(e,t){let n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;let i=e.WrapModeU,r=e.WrapModeV,o=i!==void 0?i.value:0,a=r!==void 0?r.value:0;if(n.wrapS=o===0?kn:en,n.wrapT=a===0?kn:en,"Scaling"in e){let l=e.Scaling.value;n.repeat.x=l[0],n.repeat.y=l[1]}if("Translation"in e){let l=e.Translation.value;n.offset.x=l[0],n.offset.y=l[1]}return n}loadTexture(e,t){let n=e.FileName.split(".").pop().toLowerCase(),i=this.manager.getHandler(`.${n}`);i===null&&(i=this.textureLoader);let r=i.path;r||i.setPath(this.textureLoader.path);let o=Ut.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&i.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Et;let l=i.load(a);return i.setPath(r),l}parseMaterials(e){let t=new Map;if("Material"in je.Objects){let n=je.Objects.Material;for(let i in n){let r=this.parseMaterial(n[i],e);r!==null&&t.set(parseInt(i),r)}}return t}parseMaterial(e,t){let n=e.id,i=e.attrName,r=e.ShadingModel;if(typeof r=="object"&&(r=r.value),!Ut.has(n))return null;let o=this.parseParameters(e,t,n),a;switch(r.toLowerCase()){case"phong":a=new xs;break;case"lambert":a=new Bo;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',r),a=new xs;break}return a.setValues(o),a.name=i,a}parseParameters(e,t,n){let i={};e.BumpFactor&&(i.bumpScale=e.BumpFactor.value),e.Diffuse?i.color=Ve.colorSpaceToWorking(new Me().fromArray(e.Diffuse.value),st):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(i.color=Ve.colorSpaceToWorking(new Me().fromArray(e.DiffuseColor.value),st)),e.DisplacementFactor&&(i.displacementScale=e.DisplacementFactor.value),e.Emissive?i.emissive=Ve.colorSpaceToWorking(new Me().fromArray(e.Emissive.value),st):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(i.emissive=Ve.colorSpaceToWorking(new Me().fromArray(e.EmissiveColor.value),st)),e.EmissiveFactor&&(i.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),i.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(i.opacity===1||i.opacity===0)&&(i.opacity=e.Opacity?parseFloat(e.Opacity.value):null,i.opacity===null&&(i.opacity=1)),i.opacity<1&&(i.transparent=!0),e.ReflectionFactor&&(i.reflectivity=e.ReflectionFactor.value),e.Shininess&&(i.shininess=e.Shininess.value),e.Specular?i.specular=Ve.colorSpaceToWorking(new Me().fromArray(e.Specular.value),st):e.SpecularColor&&e.SpecularColor.type==="Color"&&(i.specular=Ve.colorSpaceToWorking(new Me().fromArray(e.SpecularColor.value),st));let r=this;return Ut.get(n).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":i.bumpMap=r.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":i.aoMap=r.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=r.getTexture(t,o.ID),i.map!==void 0&&(i.map.colorSpace=st);break;case"DisplacementColor":i.displacementMap=r.getTexture(t,o.ID);break;case"EmissiveColor":i.emissiveMap=r.getTexture(t,o.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=st);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=r.getTexture(t,o.ID);break;case"ReflectionColor":i.envMap=r.getTexture(t,o.ID),i.envMap!==void 0&&(i.envMap.mapping=Zs,i.envMap.colorSpace=st);break;case"SpecularColor":i.specularMap=r.getTexture(t,o.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=st);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=r.getTexture(t,o.ID),i.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),i}getTexture(e,t){return"LayeredTexture"in je.Objects&&t in je.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=Ut.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in je.Objects){let n=je.Objects.Deformer;for(let i in n){let r=n[i],o=Ut.get(parseInt(i));if(r.attrType==="Skin"){let a=this.parseSkeleton(o,n);a.ID=i,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[i]=a}else if(r.attrType==="BlendShape"){let a={id:i};a.rawTargets=this.parseMorphTargets(o,n),a.id=i,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[i]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let n=[];return e.children.forEach(function(i){let r=t[i.ID];if(r.attrType!=="Cluster")return;let o={ID:i.ID,indices:[],weights:[],transformLink:new ge().fromArray(r.TransformLink.a)};"Indexes"in r&&(o.indices=r.Indexes.a,o.weights=r.Weights.a),n.push(o)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){let n=[];for(let i=0;i<e.children.length;i++){let r=e.children[i],o=t[r.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=Ut.get(parseInt(r.ID)).children.filter(function(l){return l.relationship===void 0})[0].ID,n.push(a)}return n}parseScene(e,t,n){jt=new Ht;let i=this.parseModels(e.skeletons,t,n),r=je.Objects.Model,o=this;i.forEach(function(u){let d=r[u.ID];o.setLookAtProperties(u,d),Ut.get(u.ID).parents.forEach(function(p){let x=i.get(p.ID);x!==void 0&&x.add(u)}),u.parent===null&&jt.add(u)}),this.addGlobalSceneSettings(),jt.traverse(function(u){if(u.userData.transformData){u.parent&&(u.userData.transformData.parentMatrix=u.parent.matrix,u.userData.transformData.parentMatrixWorld=u.parent.matrixWorld);let d=Vg(u.userData.transformData);u.applyMatrix4(d),u.updateWorldMatrix()}});let a=this.parsePoseNodes(),l=new Set;for(let u in e.skeletons)e.skeletons[u].rawBones.forEach(function(d,f){let p=e.skeletons[u].bones[f];p&&l.add(p.ID)});let c=new ge;jt.traverse(function(u){if(u.isBone&&u.ID!==void 0&&!l.has(u.ID)){let d=a[u.ID];d!==void 0&&(u.parent?(c.copy(u.parent.matrixWorld).invert(),c.multiply(d)):c.copy(d),c.decompose(u.position,u.quaternion,u.scale),u.updateMatrix(),u.matrixWorld.copy(d))}}),this.bindSkeleton(e.skeletons,t,i);let h=new Od(this.trimAnimationClips).parse();jt.children.length===1&&jt.children[0].isGroup&&(jt.children[0].animations=h,Object.assign(jt.children[0].userData,jt.userData),jt=jt.children[0]),jt.animations=h,"GlobalSettings"in je&&"UpAxis"in je.GlobalSettings&&je.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),jt.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,n){let i=new Map,r=je.Objects.Model;for(let o in r){let a=parseInt(o),l=r[o],c=Ut.get(a),h=this.buildSkeleton(c,e,a,l.attrName);if(!h){switch(l.attrType){case"Camera":h=this.createCamera(c);break;case"Light":h=this.createLight(c);break;case"Mesh":h=this.createMesh(c,t,n);break;case"NurbsCurve":h=this.createCurve(c,t);break;case"LimbNode":case"Root":h=new Vi;break;case"Null":default:h=new Ht;break}h.name=l.attrName?tt.sanitizeNodeName(l.attrName):"",h.userData.originalName=l.attrName,h.ID=a}this.getTransformData(h,l),i.set(a,h)}return i}buildSkeleton(e,t,n,i){let r=null;return e.parents.forEach(function(o){for(let a in t){let l=t[a];l.rawBones.forEach(function(c,h){if(c.ID===o.ID){let u=r;r=new Vi,r.matrixWorld.copy(c.transformLink),r.name=i?tt.sanitizeNodeName(i):"",r.userData.originalName=i,r.ID=n,l.bones[h]=r,u!==null&&r.add(u)}})}}),r}createCamera(e){let t,n;if(e.children.forEach(function(i){let r=je.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new pt;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let r=1;n.NearPlane!==void 0&&(r=n.NearPlane.value/1e3);let o=1e3;n.FarPlane!==void 0&&(o=n.FarPlane.value/1e3);let a=window.innerWidth,l=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,l=n.AspectHeight.value);let c=a/l,h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);let u=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:t=new Vt(h,c,r,o),u!==null&&t.setFocalLength(u);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new pt;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),t=new pt;break}}return t}createLight(e){let t,n;if(e.children.forEach(function(i){let r=je.Objects.NodeAttribute[i.ID];r!==void 0&&(n=r)}),n===void 0)t=new pt;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let r=16777215;n.Color!==void 0&&(r=Ve.colorSpaceToWorking(new Me().fromArray(n.Color.value),st));let o=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(o=0);let a=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?a=0:a=n.FarAttenuationEnd.value);let l=1;switch(i){case 0:t=new Ms(r,o,a,l);break;case 1:t=new Ji(r,o);break;case 2:let c=Math.PI/3,h=0;n.OuterAngle!==void 0?(c=Pe.degToRad(n.OuterAngle.value),n.InnerAngle!==void 0&&(h=1-n.InnerAngle.value/n.OuterAngle.value,h=Math.max(0,h))):n.InnerAngle!==void 0&&(c=Pe.degToRad(n.InnerAngle.value)),t=new Ys(r,o,a,c,h,l);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),t=new Ms(r,o);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let i,r=null,o=null,a=[];if(e.children.forEach(function(l){t.has(l.ID)&&(r=t.get(l.ID)),n.has(l.ID)&&a.push(n.get(l.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new xs({name:Cn.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in r.attributes&&a.forEach(function(l){l.vertexColors=!0}),r.groups.length>0){let l=!1;for(let c=0,h=r.groups.length;c<h;c++){let u=r.groups[c];(u.materialIndex<0||u.materialIndex>=a.length)&&(u.materialIndex=a.length,l=!0)}if(l){let c=new xs;a.push(c)}}return r.FBX_Deformer?(i=new Hs(r,o),i.normalizeSkinWeights()):i=new tn(r,o),i}createCurve(e,t){let n=e.children.reduce(function(r,o){return t.has(o.ID)&&(r=t.get(o.ID)),r},null),i=new Wi({name:Cn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new Xi(n,i)}getTransformData(e,t){let n={};"InheritType"in t&&(n.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?n.eulerOrder=ya(t.RotationOrder.value):n.eulerOrder=ya(0),"Lcl_Translation"in t&&(n.translation=t.Lcl_Translation.value),"PreRotation"in t&&(n.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(n.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(n.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(n.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(n.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(n.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(n.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){"LookAtProperty"in t&&Ut.get(e.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){let r=je.Objects.Model[i.ID];if("Lcl_Translation"in r){let o=r.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),jt.add(e.target)):e.lookAt(new D().fromArray(o))}}})}bindSkeleton(e,t,n){for(let i in e){let r=e[i],o=[];for(let l=0,c=r.bones.length;l<c;l++){let h=new ge;r.bones[l]&&r.rawBones[l]&&h.copy(r.rawBones[l].transformLink).invert(),o.push(h)}Ut.get(parseInt(r.ID)).parents.forEach(function(l){if(t.has(l.ID)){let c=l.ID;Ut.get(c).parents.forEach(function(u){if(n.has(u.ID)){let d=n.get(u.ID);d.updateMatrixWorld(!0),d.bind(new Ws(r.bones,o),d.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in je.Objects){let t=je.Objects.Pose;for(let n in t)if(t[n].attrType==="BindPose"&&t[n].NbPoseNodes>0){let i=t[n].PoseNode;Array.isArray(i)?i.forEach(function(r){e[r.Node]=new ge().fromArray(r.Matrix.a)}):e[i.Node]=new ge().fromArray(i.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in je){if("AmbientColor"in je.GlobalSettings){let e=je.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],i=e[2];if(t!==0||n!==0||i!==0){let r=new Me().setRGB(t,n,i,st);jt.add(new Ho(r,1))}}"UnitScaleFactor"in je.GlobalSettings&&(jt.userData.unitScaleFactor=je.GlobalSettings.UnitScaleFactor.value)}}},Ud=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in je.Objects){let n=je.Objects.Geometry;for(let i in n){let r=Ut.get(parseInt(i)),o=this.parseGeometry(r,n[i],e);t.set(parseInt(i),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,n){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,n);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){let i=n.skeletons,r=[],o=e.parents.map(function(u){return je.Objects.Model[u.ID]});if(o.length===0)return;let a=e.children.reduce(function(u,d){return i[d.ID]!==void 0&&(u=i[d.ID]),u},null);e.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&r.push(n.morphTargets[u.ID])});let l=o[0],c={};"RotationOrder"in l&&(c.eulerOrder=ya(l.RotationOrder.value)),"InheritType"in l&&(c.inheritType=parseInt(l.InheritType.value)),"GeometricTranslation"in l&&(c.translation=l.GeometricTranslation.value),"GeometricRotation"in l&&(c.rotation=l.GeometricRotation.value),"GeometricScaling"in l&&(c.scale=l.GeometricScaling.value);let h=Vg(c);return this.genGeometry(t,a,r,h)}genGeometry(e,t,n,i){let r=new Wt;e.attrName&&(r.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),l=new At(a.vertex,3);if(l.applyMatrix4(i),r.setAttribute("position",l),a.colors.length>0&&r.setAttribute("color",new At(a.colors,3)),t&&(r.setAttribute("skinIndex",new ms(a.weightsIndices,4)),r.setAttribute("skinWeight",new At(a.vertexWeights,4)),r.FBX_Deformer=t),a.normal.length>0){let c=new He().getNormalMatrix(i),h=new At(a.normal,3);h.applyNormalMatrix(c),r.setAttribute("normal",h)}if(a.uvs.forEach(function(c,h){let u=h===0?"uv":`uv${h}`;r.setAttribute(u,new At(a.uvs[h],2))}),o.material&&o.material.mappingType!=="AllSame"){let c=a.materialIndex[0],h=0;if(a.materialIndex.forEach(function(u,d){u!==c&&(r.addGroup(h,d-h,c),c=u,h=d)}),r.groups.length>0){let u=r.groups[r.groups.length-1],d=u.start+u.count;d!==a.materialIndex.length&&r.addGroup(d,a.materialIndex.length-d,c)}r.groups.length===0&&r.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(r,e,n,i),r}parseGeoNode(e,t){let n={};if(n.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],n.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let i=0;for(;e.LayerElementUV[i];)e.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[i])),i++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(i,r){i.indices.forEach(function(o,a){n.weightTable[o]===void 0&&(n.weightTable[o]=[]),n.weightTable[o].push({id:r,weight:i.weights[a]})})})),n}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,i=0,r=!1,o=[],a=[],l=[],c=[],h=[],u=[],d=this;return e.vertexIndices.forEach(function(f,p){let x,m=!1;f<0&&(f=f^-1,m=!0);let g=[],M=[];if(o.push(f*3,f*3+1,f*3+2),e.color){let v=Uc(p,n,f,e.color);l.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(v){M.push(v.weight),g.push(v.id)}),M.length>4){r||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),r=!0);let v=[0,0,0,0],_=[0,0,0,0];M.forEach(function(A,S){let y=A,b=g[S];_.forEach(function(I,R,P){if(y>I){P[R]=y,y=I;let B=v[R];v[R]=b,b=B}})}),g=v,M=_}for(;M.length<4;)M.push(0),g.push(0);for(let v=0;v<4;++v)h.push(M[v]),u.push(g[v])}if(e.normal){let v=Uc(p,n,f,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(x=Uc(p,n,f,e.material)[0],x<0&&(d.negativeMaterialIndices=!0,x=0)),e.uv&&e.uv.forEach(function(v,_){let A=Uc(p,n,f,v);c[_]===void 0&&(c[_]=[]),c[_].push(A[0]),c[_].push(A[1])}),i++,m&&(d.genFace(t,e,o,x,a,l,c,h,u,i),n++,i=0,o=[],a=[],l=[],c=[],h=[],u=[])}),t}getNormalNewell(e){let t=new D(0,0,0);for(let n=0;n<e.length;n++){let i=e[n],r=e[(n+1)%e.length];t.x+=(i.y-r.y)*(i.z+r.z),t.y+=(i.z-r.z)*(i.x+r.x),t.z+=(i.x-r.x)*(i.y+r.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),i=(Math.abs(t.z)>.5?new D(0,1,0):new D(0,0,1)).cross(t).normalize(),r=t.clone().cross(i).normalize();return{normal:t,tangent:i,bitangent:r}}flattenVertex(e,t,n){return new Ie(e.dot(t),e.dot(n))}genFace(e,t,n,i,r,o,a,l,c,h){let u;if(h>3){let d=[],f=t.baseVertexPositions||t.vertexPositions;for(let g=0;g<n.length;g+=3)d.push(new D(f[n[g]],f[n[g+1]],f[n[g+2]]));let{tangent:p,bitangent:x}=this.getNormalTangentAndBitangent(d),m=[];for(let g of d)m.push(this.flattenVertex(g,p,x));u=Oo.triangulateShape(m,[])}else u=[[0,1,2]];for(let[d,f,p]of u)e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),e.vertex.push(t.vertexPositions[n[p*3]]),e.vertex.push(t.vertexPositions[n[p*3+1]]),e.vertex.push(t.vertexPositions[n[p*3+2]]),t.skeleton&&(e.vertexWeights.push(l[d*4]),e.vertexWeights.push(l[d*4+1]),e.vertexWeights.push(l[d*4+2]),e.vertexWeights.push(l[d*4+3]),e.vertexWeights.push(l[f*4]),e.vertexWeights.push(l[f*4+1]),e.vertexWeights.push(l[f*4+2]),e.vertexWeights.push(l[f*4+3]),e.vertexWeights.push(l[p*4]),e.vertexWeights.push(l[p*4+1]),e.vertexWeights.push(l[p*4+2]),e.vertexWeights.push(l[p*4+3]),e.weightsIndices.push(c[d*4]),e.weightsIndices.push(c[d*4+1]),e.weightsIndices.push(c[d*4+2]),e.weightsIndices.push(c[d*4+3]),e.weightsIndices.push(c[f*4]),e.weightsIndices.push(c[f*4+1]),e.weightsIndices.push(c[f*4+2]),e.weightsIndices.push(c[f*4+3]),e.weightsIndices.push(c[p*4]),e.weightsIndices.push(c[p*4+1]),e.weightsIndices.push(c[p*4+2]),e.weightsIndices.push(c[p*4+3])),t.color&&(e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[p*3]),e.colors.push(o[p*3+1]),e.colors.push(o[p*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(i),e.materialIndex.push(i),e.materialIndex.push(i)),t.normal&&(e.normal.push(r[d*3]),e.normal.push(r[d*3+1]),e.normal.push(r[d*3+2]),e.normal.push(r[f*3]),e.normal.push(r[f*3+1]),e.normal.push(r[f*3+2]),e.normal.push(r[p*3]),e.normal.push(r[p*3+1]),e.normal.push(r[p*3+2])),t.uv&&t.uv.forEach(function(x,m){e.uvs[m]===void 0&&(e.uvs[m]=[]),e.uvs[m].push(a[m][d*2]),e.uvs[m].push(a[m][d*2+1]),e.uvs[m].push(a[m][f*2]),e.uvs[m].push(a[m][f*2+1]),e.uvs[m].push(a[m][p*2]),e.uvs[m].push(a[m][p*2+1])})}addMorphTargets(e,t,n,i){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let r=i.clone().setPosition(0,0,0),o=this;n.forEach(function(a){a.rawTargets.forEach(function(l){let c=je.Objects.Geometry[l.geoID];c!==void 0&&o.genMorphGeometry(e,t,c,r,l.name)})})}genMorphGeometry(e,t,n,i,r){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],l=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],h=e.attributes.position.count*3,u=new Float32Array(h);for(let x=0;x<c.length;x++){let m=c[x]*3;u[m]=l[x*3],u[m+1]=l[x*3+1],u[m+2]=l[x*3+2]}let d={vertexIndices:a,vertexPositions:u,baseVertexPositions:o},f=this.genBuffers(d),p=new At(f.vertex,3);p.name=r||n.attrName,p.applyMatrix4(i),e.morphAttributes.position.push(p)}parseNormals(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Normals.a,r=[];return n==="IndexToDirect"&&("NormalIndex"in e?r=e.NormalIndex.a:"NormalsIndex"in e&&(r=e.NormalsIndex.a)),{dataSize:3,buffer:i,indices:r,mappingType:t,referenceType:n}}parseUVs(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.UV.a,r=[];return n==="IndexToDirect"&&(r=e.UVIndex.a),{dataSize:2,buffer:i,indices:r,mappingType:t,referenceType:n}}parseVertexColors(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,i=e.Colors.a,r=[];n==="IndexToDirect"&&(r=e.ColorIndex.a);for(let o=0,a=new Me;o<i.length;o+=4)a.fromArray(i,o),Ve.colorSpaceToWorking(a,st),a.toArray(i,o);return{dataSize:4,buffer:i,indices:r,mappingType:t,referenceType:n}}parseMaterialIndices(e){let t=e.MappingInformationType,n=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};let i=e.Materials.a,r=[];for(let o=0;o<i.length;++o)r.push(o);return{dataSize:1,buffer:i,indices:r,mappingType:t,referenceType:n}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new Wt;let n=t-1,i=e.KnotVector.a,r=[],o=e.Points.a;for(let u=0,d=o.length;u<d;u+=4)r.push(new Ze().fromArray(o,u));let a,l;if(e.Form==="Closed")r.push(r[0]);else if(e.Form==="Periodic"){a=n,l=i.length-1-a;for(let u=0;u<n;++u)r.push(r[u])}let h=new Nc(n,i,r,a,l).getPoints(r.length*12);return new Wt().setFromPoints(h)}},Od=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let n in t){let i=t[n],r=this.addClip(i);e.push(r)}return e}parseClips(){if(je.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=je.Objects.AnimationCurveNode,t=new Map;for(let n in e){let i=e[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){let r={id:i.id,attr:i.attrName,curves:{}};t.set(r.id,r)}}return t}parseAnimationCurves(e){let t=je.Objects.AnimationCurve;for(let n in t){let i={id:t[n].id,times:t[n].KeyTime.a.map(Pd),values:t[n].KeyValueFloat.a},r=Ut.get(i.id);if(r!==void 0){let o=r.parents[0].ID,a=r.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=i:a.match(/Y/)?e.get(o).curves.y=i:a.match(/Z/)?e.get(o).curves.z=i:a.match(/DeformPercent/)&&(e.get(o).curves.morph=i)}}}parseAnimationLayers(e){let t=je.Objects.AnimationLayer,n=new Map;for(let i in t){let r=[],o=Ut.get(parseInt(i));o!==void 0&&(o.children.forEach(function(l,c){if(e.has(l.ID)){let h=e.get(l.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(r[c]===void 0){let u=Ut.get(l.ID).parents.filter(function(f){return f.relationship!==void 0});if(u.length===0)return;let d=u[0].ID;if(d!==void 0){let f=je.Objects.Model[d.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",l);return}let p={modelName:f.attrName?tt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};jt.traverse(function(x){x.ID===f.id&&(p.transform=x.matrix,x.userData.transformData&&(p.eulerOrder=x.userData.transformData.eulerOrder,x.userData.transformData.rotation&&(p.initialRotation=x.userData.transformData.rotation)))}),p.transform||(p.transform=new ge),"PreRotation"in f&&(p.preRotation=f.PreRotation.value),"PostRotation"in f&&(p.postRotation=f.PostRotation.value),r[c]=p}}r[c]&&(r[c][h.attr]=h)}else if(h.curves.morph!==void 0){if(r[c]===void 0){let u=Ut.get(l.ID).parents.filter(function(M){return M.relationship!==void 0});if(u.length===0)return;let d=u[0].ID,f=Ut.get(d).parents[0].ID,p=Ut.get(f).parents[0].ID,x=Ut.get(p).parents[0].ID,m=je.Objects.Model[x],g={modelName:m.attrName?tt.sanitizeNodeName(m.attrName):"",morphName:je.Objects.Deformer[d].attrName};r[c]=g}r[c][h.attr]=h}}}),n.set(parseInt(i),r))}return n}parseAnimStacks(e){let t=je.Objects.AnimationStack,n={};for(let i in t){let r=Ut.get(parseInt(i)).children;r.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(r[0].ID),a=t[i];n[i]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?Pd(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?Pd(Number(a.LocalStop.value)):0}}return n}addClip(e){let t=[],n=this;return e.layer.forEach(function(i){t=t.concat(n.generateTracks(i))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new hn(e.name,-1,t)}trimTracks(e,t,n){let i=Math.fround(t),r=Math.fround(n),o=[];for(let a=0;a<e.length;a++){let l=e[a],c=l.getValueSize(),h=[],u=[];for(let d=0;d<l.times.length;d++){let f=l.times[d];if(!(f<i||f>r)){h.push(f-i);for(let p=0;p<c;p++)u.push(l.values[d*c+p])}}h.length!==0&&(l.times=new Float32Array(h),l.values=new Float32Array(u),o.push(l))}return o}generateTracks(e){let t=[],n=new D,i=new D;if(e.transform&&e.transform.decompose(n,new Ue,i),n=n.toArray(),i=i.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.T.curves,n,"position");r!==void 0&&t.push(r)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let r=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);r!==void 0&&t.push(r)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.S.curves,i,"scale");r!==void 0&&t.push(r)}if(e.DeformPercent!==void 0){let r=this.generateMorphTrack(e);r!==void 0&&t.push(r)}return t}generateVectorTrack(e,t,n,i){let r=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(r,t,n);return new Rn(e+"."+i,r,o)}generateRotationTrack(e,t,n,i,r,o){let a,l;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let f=this.getTimesForAllAxes(t);if(f.length>0){let p=o||[0,0,0],x=this.synchronizeCurve(t.x,f,p[0]),m=this.synchronizeCurve(t.y,f,p[1]),g=this.synchronizeCurve(t.z,f,p[2]),M=this.interpolateRotations(x,m,g,r);a=M[0],l=M[1]}}let c=ya(0);n!==void 0&&(n=n.map(Pe.degToRad),n.push(c),n=new Nt().fromArray(n),n=new Ue().setFromEuler(n)),i!==void 0&&(i=i.map(Pe.degToRad),i.push(c),i=new Nt().fromArray(i),i=new Ue().setFromEuler(i).invert());let h=new Ue,u=new Nt,d=[];if(!(!l||!a)){for(let f=0;f<l.length;f+=3)u.set(l[f],l[f+1],l[f+2],r),h.setFromEuler(u),n!==void 0&&h.premultiply(n),i!==void 0&&h.multiply(i),f>2&&new Ue().fromArray(d,(f-3)/3*4).dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),h.toArray(d,f/3*4);return new nn(e+".quaternion",a,d)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,n=t.values.map(function(r){return r/100}),i=jt.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new Vn(e.modelName+".morphTargetInfluences["+i+"]",t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(n,i){return n-i}),t.length>1){let n=1,i=t[0];for(let r=1;r<t.length;r++){let o=t[r];o!==i&&(t[n]=o,i=o,n++)}t=t.slice(0,n)}return t}getKeyframeTrackValues(e,t,n){let i=n,r=[],o=-1,a=-1,l=-1;return e.forEach(function(c){if(t.x&&(o=t.x.times.indexOf(c)),t.y&&(a=t.y.times.indexOf(c)),t.z&&(l=t.z.times.indexOf(c)),o!==-1){let h=t.x.values[o];r.push(h),i[0]=h}else r.push(i[0]);if(a!==-1){let h=t.y.values[a];r.push(h),i[1]=h}else r.push(i[1]);if(l!==-1){let h=t.z.values[l];r.push(h),i[2]=h}else r.push(i[2])}),r}synchronizeCurve(e,t,n){if(e===void 0)return{times:t,values:t.map(()=>n)};if(e.times.length===t.length)return e;let i=[];for(let r=0;r<t.length;r++)i.push(this.sampleCurveValue(e,t[r],n));return{times:t,values:i}}sampleCurveValue(e,t,n){let i=e.times,r=e.values;if(t<=i[0])return r[0];if(t>=i[i.length-1])return r[r.length-1];for(let o=0;o<i.length-1;o++)if(t>=i[o]&&t<=i[o+1]){if(i[o]===t)return r[o];let a=(t-i[o])/(i[o+1]-i[o]);return r[o]*(1-a)+r[o+1]*a}return n}interpolateRotations(e,t,n,i){let r=[],o=[];r.push(e.times[0]),o.push(Pe.degToRad(e.values[0])),o.push(Pe.degToRad(t.values[0])),o.push(Pe.degToRad(n.values[0]));for(let a=1;a<e.values.length;a++){let l=[e.values[a-1],t.values[a-1],n.values[a-1]];if(isNaN(l[0])||isNaN(l[1])||isNaN(l[2]))continue;let c=l.map(Pe.degToRad),h=[e.values[a],t.values[a],n.values[a]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;let u=h.map(Pe.degToRad),d=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],f=[Math.abs(d[0]),Math.abs(d[1]),Math.abs(d[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let x=Math.max(...f)/180,m=new Nt(...c,i),g=new Nt(...u,i),M=new Ue().setFromEuler(m),v=new Ue().setFromEuler(g);M.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let _=e.times[a-1],A=e.times[a]-_,S=new Ue,y=new Nt;for(let b=0;b<1;b+=1/x)S.copy(M.clone().slerp(v.clone(),b)),r.push(_+b*A),y.setFromQuaternion(S,i),o.push(y.x),o.push(y.y),o.push(y.z)}else r.push(e.times[a]),o.push(Pe.degToRad(e.values[a])),o.push(Pe.degToRad(t.values[a])),o.push(Pe.degToRad(n.values[a]))}return[r,o]}},Fd=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,n=e.split(/[\r\n]+/);return n.forEach(function(i,r){let o=i.match(/^[\s\t]*;/),a=i.match(/^[\s\t]*$/);if(o||a)return;let l=i.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(t.currentIndent-1)+"}}");l?t.parseNodeBegin(i,l):c?t.parseNodeProperty(i,c,n[++r]):h?t.popStack():i.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(e,t){let n=t[1].trim().replace(/^"/,"").replace(/"$/,""),i=t[2].split(",").map(function(l){return l.trim().replace(/^"/,"").replace(/"$/,"")}),r=Object.create(null);r.name=n;let o=this.parseNodeAttr(i),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[n]=r:n in a?(n==="PoseNode"?a.PoseNode.push(r):a[n].id!==void 0&&(a[n]=Object.create(null),a[n][a[n].id]=a[n]),o.id!==""&&(a[n][o.id]=r)):typeof o.id=="number"?(a[n]=Object.create(null),a[n][o.id]=r):n!=="Properties70"&&(n==="PoseNode"?a[n]=[r]:a[n]=r),typeof o.id=="number"&&(r.id=o.id),o.name!==""&&(r.attrName=o.name),o.type!==""&&(r.attrType=o.type),this.pushStack(r)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n="",i="";return e.length>1&&(n=e[1].replace(/^(\w+)::/,""),i=e[2]),{id:t,name:n,type:i}}parseNodeProperty(e,t,n){let i=t[1].replace(/^"/,"").replace(/"$/,"").trim(),r=t[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&r===","&&(r=n.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,i,r);return}if(i==="C"){let l=r.split(",").slice(1),c=parseInt(l[0]),h=parseInt(l[1]),u=r.split(",").slice(3);u=u.map(function(d){return d.trim().replace(/^"/,"")}),i="connections",r=[c,h],Bb(r,u),o[i]===void 0&&(o[i]=[])}i==="Node"&&(o.id=r),i in o&&Array.isArray(o[i])?o[i].push(r):i!=="a"?o[i]=r:o.a=r,this.setCurrentProp(o,i),i==="a"&&r.slice(-1)!==","&&(o.a=Dd(r))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Dd(t.a))}parseNodeSpecialProperty(e,t,n){let i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),r=i[0],o=i[1],a=i[2],l=i[3],c=i[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=Dd(c);break}this.getPrevNode()[r]={type:o,type2:a,flag:l,value:c},this.setCurrentProp(this.getPrevNode(),r)}},Bd=class{parse(e){let t=new Fc(e);t.skip(23);let n=t.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);let i=Object.create(null);for(;!this.endOfContent(t);){let r=this.parseNode(t,n);r!==null&&(i[r.name]=r)}return i}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let n=Object.create(null),i=t>=7500?e.getUint64():e.getUint32(),r=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(i===0)return null;let l=[];for(let d=0;d<r;d++)l.push(this.parseProperty(e));let c=l.length>0?l[0]:"",h=l.length>1?l[1]:"",u=l.length>2?l[2]:"";for(n.singleProperty=r===1&&e.getOffset()===i;i>e.getOffset();){let d=this.parseNode(e,t);d!==null&&this.parseSubNode(a,n,d)}return n.propertyList=l,typeof c=="number"&&(n.id=c),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),a!==""&&(n.name=a),n}parseSubNode(e,t,n){if(n.singleProperty===!0){let i=n.propertyList[0];Array.isArray(i)?(t[n.name]=n,n.a=i):t[n.name]=i}else if(e==="Connections"&&n.name==="C"){let i=[];n.propertyList.forEach(function(r,o){o!==0&&i.push(r)}),t.connections===void 0&&(t.connections=[]),t.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(r){t[r]=n[r]});else if(e==="Properties70"&&n.name==="P"){let i=n.propertyList[0],r=n.propertyList[1],o=n.propertyList[2],a=n.propertyList[3],l;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),r==="Color"||r==="ColorRGB"||r==="Vector"||r==="Vector3D"||r.indexOf("Lcl_")===0?l=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:l=n.propertyList[4],t[i]={type:r,type2:o,flag:a,value:l}}else t[n.name]===void 0?typeof n.id=="number"?(t[n.name]=Object.create(null),t[n.name][n.id]=n):t[n.name]=n:n.name==="PoseNode"?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){let t=e.getString(1),n;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return n=e.getUint32(),e.getArrayBuffer(n);case"S":return n=e.getUint32(),e.getString(n);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let i=e.getUint32(),r=e.getUint32(),o=e.getUint32();if(r===0)switch(t){case"b":case"c":return e.getBooleanArray(i);case"d":return e.getFloat64Array(i);case"f":return e.getFloat32Array(i);case"i":return e.getInt32Array(i);case"l":return e.getInt64Array(i)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,l=new Uint8Array(e.getArrayBuffer(o)),c=new Uint8Array(i*a),h=Ng(l,{out:c}),u=new Fc(h.buffer);switch(t){case"b":case"c":return u.getBooleanArray(i);case"d":return u.getFloat64Array(i);case"f":return u.getFloat32Array(i);case"i":return u.getInt32Array(i);case"l":return u.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},Fc=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,t,i)),this._textDecoder.decode(n)}};Fb=[];Ld=new Nt,to=new D});var qg={};o0(qg,{readMotion:()=>Gb,retarget:()=>Vb});function zb(s,e){let t=URL.createObjectURL,n=new Set;URL.createObjectURL=function(i){let r=t.call(this,i);return n.add(r),r};try{return s.addHandler(/./,{setPath(i){this.path=i},load(i){return s.resolveURL(i),new Et}}),new Oc(s).parse(e,"")}finally{URL.createObjectURL=t;for(let i of n)URL.revokeObjectURL(i)}}async function Gb(s){if(s.size>6e7)throw Error("Motion file exceeds 60 MB.");let e=new Or;e.setURLModifier(l=>{if(!/^(blob:|data:)/i.test(l))throw Error("Use a self-contained file.");return l});let t=await s.arrayBuffer(),n=/\.glb$/i.test(s.name),i=n?await new Jr(e).parseAsync(t,""):zb(e,t),r=n?i.scene:i,o=new Map,a=[];try{r.updateMatrixWorld(!0),r.traverse(c=>{c.isBone&&o.set(Xg(c.name),c)});let l=i.animations.find(c=>c.tracks.some(h=>h.name.endsWith(".quaternion")));if(!l)throw Error("No skeletal rotation clip.");for(let c of l.tracks){if(!c.name.endsWith(".quaternion"))continue;let h=Xg(c.name.slice(0,-11)),u=o.get(h);!u||c.values.length!==4*c.times.length||!c.values.every(Number.isFinite)||!c.times.every(Number.isFinite)||a.push({name:h,track:c,parent:u.parent.getWorldQuaternion(new Ue),world:u.getWorldQuaternion(new Ue)})}return a}finally{r.traverse(l=>{l.geometry?.dispose();for(let c of[].concat(l.material||[])){for(let h of Object.values(c))h?.isTexture&&h.dispose();c.dispose()}})}}function Vb(s,e){let t=[],n=new Map,i=new Ue;for(let[r,o]of s.joints.values()){let a=n.get(r.parent)||new Ue;n.set(r,a.clone().multiply(o))}for(let{name:r,track:o,parent:a,world:l}of e){let c=s.joints.get(r)?.[0];if(!c||r.endsWith("Eye"))continue;let h=(n.get(c.parent)||new Ue).clone().invert().multiply(a),u=l.clone().invert().multiply(n.get(c)),d=o.values.slice();for(let f=0;f<d.length;f+=4)i.fromArray(d,f).premultiply(h).multiply(u).normalize().toArray(d,f);t.push(new nn(r+".quaternion",o.times,d))}if(t.length<6)throw Error("Use Mixamo or Human Studio bone names.");return new hn("Custom",-1,t)}var Xg,Yg=gi(()=>{Zt();Wg();sd();Xg=s=>s.split(/[|:]/).pop().replace(/^mixamorig\d*_?/i,"")});function wa([s,e,t,n,i]){let r=e.x-s.x,o=e.y-s.y,a=r*r+o*o,l=f=>((f.x-s.x)*r+(f.y-s.y)*o)/a,c=f=>((f.y-s.y)*r-(f.x-s.x)*o)/a,h=l(n)-l(t),u=c(i);if(!(r>10&&Math.abs(o)<r*.45&&h>1.6&&h<2.9&&u>1.15&&u<2.25&&l(t)<-.2&&l(n)>1.2&&Math.abs(l(i)-.5)<.32&&[t,n].every(f=>c(f)>-.15&&c(f)<.95)))return null;let d=f=>Math.min(.065,Math.max(-.065,f));return{width:d(.55*(h/2.16-1)),length:d(.5*(u/1.65-1))}}function df(s,e,t){let n=s("portraitFile"),i=s("portraitBox"),r=s("portraitCanvas"),o=r.getContext("2d"),a=["Left pupil (your left)","Right pupil","Left outer cheek below the eye","Right outer cheek at the same height","Bottom of chin"],l,c=[],h;function u(){o.drawImage(l,0,0,r.width,r.height);for(let f of c)o.beginPath(),o.arc(f.x,f.y,r.width*.009,0,2*Math.PI),o.strokeStyle="#59ffda",o.lineWidth=r.width*.004,o.stroke();let d=c.length===5&&wa(c);s("portraitStep").textContent=a[c.length]||(d?"Ready \xB7 approximate cheek width and chin height":"Check point order and face angle. Undo to retry."),s("portraitApply").disabled=!d,s("portraitUndo").disabled=!c.length}s("portraitPick").onclick=()=>{h=e(),n.click()},s("portraitReset").onclick=()=>t(null),n.onchange=async()=>{let d=n.files[0];if(n.value="",!!d)try{if(d.size>16e6||!/^image\/(jpeg|png|webp)$/.test(d.type))throw Error();if(l=await createImageBitmap(d),e()!==h){l.close();return}let f=Math.min(1,1400/Math.max(l.width,l.height));r.width=l.width*f,r.height=l.height*f,c=[],u(),i.showModal()}catch{s("status").textContent="Choose a JPEG, PNG or WebP portrait under 16 MB."}},r.onclick=d=>{if(c.length===5)return;let f=r.getBoundingClientRect();c.push({x:(d.clientX-f.left)*r.width/f.width,y:(d.clientY-f.top)*r.height/f.height}),u()},s("portraitUndo").onclick=()=>{c.pop(),u()},s("portraitCancel").onclick=()=>i.close(),s("portraitApply").onclick=()=>{e()===h&&c.length===5&&wa(c)&&t(wa(c)),i.close()},i.onclose=()=>{l?.close(),l=null,c=[],r.width=1}}Zt();var Sc=[["Harbour salsa",104,"sasw"],["Night market",112,"wsps"],["Neon locks",116,"plhl"],["Sidewalk shuffle",120,"frhw"],["Swing exchange",108,"jgjp"],["Disco relay",132,"dfrs"],["Party rewind",144,"ydpd"],["Carnival lights",144,"asdh"],["Top rock rally",116,"fhfl"],["Ginga circle",132,"cgac"],["Midnight crossover",116,"jslp"],["Festival finale",136,"rhay"]].map(([s,e,t])=>({id:"Club"+s.replace(/ (.)/g,(n,i)=>i.toUpperCase()),label:s,bpm:e,order:t,seconds:1920/e})),Hn=s=>Sc.find(e=>e.id===s);function Dm(s){let e=document.createElement("optgroup");e.label="Club \xB7 8 bars";for(let t of Sc)e.append(new Option(t.label+" \xB7 "+t.bpm+" BPM",t.id));s.append(e)}var Lm={s:[.23,.17,.09,.053,.29,.47,.4,.3,.02],a:[.15,.22,.17,.066,.21,.66,.52,.38,.03],w:[.18,.26,.21,.055,.14,.52,.28,.2,.1],p:[.08,.09,.13,.038,.36,.6,.61,.45,.06],l:[.11,.15,.08,.044,.22,.85,.76,.35,.08],h:[.17,.26,.18,.05,.31,.45,.51,.2,.19],f:[.29,.22,.22,.05,.19,.45,.26,.16,.1],r:[.42,.38,.02,.025,.2,.27,.43,.34,.14],j:[.3,.16,.18,.06,.27,.77,.29,.76,.02],g:[.31,.23,.11,.048,.38,.48,.57,.27,.09],d:[.09,.15,.17,.06,.27,.63,.28,1.25,.01],y:[.08,.12,.1,.034,.1,.84,.17,1.45,0],c:[.32,.23,.21,.075,.42,.43,.76,.32,.23]};function Nm(s){let e=c=>s.joints.get(c)[0],t=e("Hips"),n=new Ue,i=new Ue,r=new D,o=new D(0,1,0),a=["Left","Right"].map((c,h)=>({sign:h?-1:1,arm:e(c+"Arm"),fore:e(c+"ForeArm"),thigh:e(c+"UpLeg"),shin:e(c+"Leg"),foot:e(c+"Foot"),rest:new Ue}));function l(c,h,u,d){c.parent.getWorldQuaternion(n).premultiply(i).invert(),r.set(h,u,d).normalize().applyQuaternion(n),o.set(0,1,0).applyQuaternion(c.quaternion),c.quaternion.premultiply(n.setFromUnitVectors(o,r))}return(c,h)=>{let u=(h*c.bpm/60%32+32)%32,d=Math.floor(u/8)%4,f=c.order[d],p=Lm[f],x=Lm[c.order[(d+1)%4]],m=Pe.smoothstep(u%8,7,8),g=I=>p[I]+(x[I]-p[I])*m,M=u*Math.PI,v=Math.sin(M),_=Math.sin(M)**2,A=Math.sin(M/2),S=v+(Math.tanh(5*v)-v)*Math.sin(M/8)**2*+(f==="l"),y=s.home.y/.92;t.position.copy(s.home),t.position.x+=v*g(3)*y,t.position.y-=y*(.012+.033*_),t.rotateY(A*g(4)*.48),e("Spine").rotateX(g(8)*_).rotateZ(-v*g(3)*1.4),e("Spine1").rotateY(-g(4)*S),e("Head").rotateX(.07*_).rotateY(.13*v),s.model.getWorldQuaternion(i).invert();let b=1/0;for(let{sign:I,arm:R,fore:P,thigh:B,shin:U,foot:k,rest:z}of a){let X=Math.max(0,-I*v)**2,C=(f==="y"?Math.abs(A):Math.max(0,I*A))**2,G=C*g(7),N=I*S;l(R,I*(g(5)+.2*v*v),-.86+G+.22*N,g(6)-.31*N),l(P,I*(.18+.27*A-.32*C),-.18+G+.4*N,.69+.22*v),k.getWorldQuaternion(z);let K=-v*g(3)*1.18+I*X*g(2),ee=X*g(0),re=.16+g(1)*X+.11*_;l(B,K,-1,re+ee),l(U,K,-1,ee-re),k.quaternion.copy(U.getWorldQuaternion(n).invert()).multiply(z),s.model.worldToLocal(k.getWorldPosition(r)),b=Math.min(b,r.y)}t.position.y+=Pe.clamp(s.home.y+a[0].thigh.position.y-a[0].shin.position.length()-a[0].foot.position.length()+.007-b,-.09,.09)}}var bc={female:{haircut:{long01:"Long hair",ponytail01:"Ponytail"},outfit:{c:"Tee & leggings",s:"Jersey & shorts"}},male:{haircut:{short01:"Short crop",short04:"Slicked back"},outfit:{casual:"Tee & straight jeans",sport:"Jersey & sport shorts"}}},Jt=[{id:"c06",route:"a06",height:166,label:"A06",family:"female",pair:"pair",alt:"s06",kit:"c",hair:"long01",color:1276272},{id:"c08",route:"a08",height:171,label:"A08",family:"female",pair:"pair",alt:"s08",kit:"c",hair:"ponytail01",color:10042199},{id:"s06",route:"s06",height:169,label:"A06 Studio",family:"female",pair:"studio-pair",alt:"c06",kit:"s",hair:"ponytail01",jersey:17},{id:"s08",route:"s08",height:166,label:"A08 Studio",family:"female",pair:"studio-pair",alt:"c08",kit:"s",hair:"long01",jersey:8},{id:"m01",route:"m01",height:178,label:"M01",family:"male",pair:"men",alt:"m01alt",kit:"casual",hair:"short01",color:3566217},{id:"m02",route:"m02",height:184,label:"M02",family:"male",pair:"men",alt:"m02alt",kit:"sport",hair:"short04",jersey:2},{id:"m03",route:"m03",height:181,label:"M03 \xB7 Blond",family:"male",pair:"men-blond",partner:"m01",alt:"m03alt",kit:"casual",hair:"short01",color:2709851,number:3,hairTint:16764556},{id:"f01",route:"f01",height:168,label:"F01 \xB7 Blonde",family:"female",pair:"women-blonde",partner:"c06",alt:"f01alt",kit:"c",hair:"long01",color:6642332,hairTint:16766348}],$t=Jt.map(s=>s.id),gS=[...Jt,{...Kr("f01"),id:"f01alt",motion:"f01",kit:"s",hair:"ponytail01",jersey:21},...Jt.filter(s=>s.family==="male").map(s=>({...s,id:s.alt,motion:s.id,kit:s.kit==="sport"?"casual":"sport",jersey:s.kit==="sport"?0:s.number||1,color:9127738}))],Su=new Map;for(let s of gS)for(let e of["","-lite"]){let t=s.id+e;Su.set(t+".glb",{...s,suffix:e,body:t+".body",moves:(s.motion||s.id)+".moves",public:$t.includes(s.id)})}var XT=[...new Set(Array.from(Su,([s,e])=>[s,e.body,e.moves]).flat())],es=s=>Su.get(s);function Kr(s){return Jt.find(e=>e.id===s)}function Um(s){if(s<3)return[3,4];let{pair:e,partner:t}=Jt[s-3];return t?[s,3+$t.indexOf(t)]:Jt.flatMap((n,i)=>n.pair===e?[i+3]:[])}var ts={version:2,song:"good-morning-little-village",fps:25,source:"demucs-htdemucs-vocal-stem",scale:99,frames:1375,open:[40,55,64,69,76,80,79,77,73,62,62,79,83,83,82,76,57,36,22,14,8,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,24,29,28,17,10,6,35,72,84,88,88,87,70,44,27,17,47,79,91,96,87,53,32,19,12,7,4,3,2,1,1,0,0,53,80,89,91,89,86,58,54,63,42,26,16,9,6,3,2,56,84,94,97,92,62,47,28,17,10,6,4,2,1,1,0,0,0,0,0,0,0,0,9,64,80,88,92,88,82,81,80,82,83,88,95,97,98,99,99,99,99,99,99,99,99,99,99,99,99,91,87,90,92,93,93,94,93,93,92,93,92,92,93,91,87,83,90,92,95,96,87,66,54,51,43,33,20,12,7,4,3,9,35,49,57,62,64,59,35,21,13,65,87,95,97,97,75,46,28,17,69,88,95,97,97,88,57,40,24,14,9,27,63,82,92,97,98,93,94,96,96,97,96,94,89,84,81,81,74,45,27,29,67,88,95,97,98,92,67,40,24,14,9,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,76,89,95,97,81,48,29,17,10,6,4,2,1,1,0,0,33,68,88,95,89,54,33,20,12,7,4,3,2,1,1,0,0,58,79,91,95,97,87,59,42,25,15,9,6,3,2,1,13,36,47,33,28,34,30,18,11,6,62,81,88,90,90,86,84,83,82,82,87,90,91,91,91,90,90,90,91,92,94,93,91,90,86,84,83,83,83,82,82,82,82,79,76,81,85,88,89,86,84,83,82,83,83,84,84,84,84,85,86,87,87,87,87,88,87,86,84,83,82,82,82,82,82,82,79,77,81,87,90,92,94,88,85,84,84,88,91,94,95,96,97,98,98,98,99,98,99,99,97,96,90,93,94,94,87,85,83,83,90,88,86,84,83,82,82,83,83,83,82,82,82,83,83,76,64,55,38,28,21,17,16,30,40,52,51,53,51,43,26,16,9,51,77,84,88,89,88,85,84,83,82,82,83,86,88,89,90,92,94,95,95,96,97,92,89,90,88,85,86,87,84,83,83,82,82,76,80,82,83,84,83,83,82,82,82,83,85,86,87,88,88,89,90,91,92,92,93,91,90,86,84,84,84,83,82,82,82,82,81,86,89,90,91,87,84,83,83,82,84,85,86,86,87,88,90,92,94,94,93,92,90,90,87,84,83,82,82,82,82,82,81,87,85,86,84,83,83,82,82,82,82,82,82,82,80,78,75,68,61,39,39,34,25,15,9,6,3,2,1,1,0,0,0,0,0,38,76,90,95,78,51,31,19,61,81,92,97,98,85,51,31,18,11,11,43,56,72,86,95,96,98,97,98,98,99,97,90,84,81,75,70,66,63,78,82,83,82,82,83,84,85,85,84,80,75,59,37,22,14,8,5,3,2,1,1,0,0,0,0,0,0,16,21,33,35,28,17,10,45,75,82,85,87,88,89,91,92,93,95,95,96,97,98,98,92,88,85,84,85,86,88,89,90,89,89,88,86,85,84,83,82,82,82,82,86,90,92,93,93,92,91,73,60,58,63,63,59,50,30,34,76,89,95,97,92,88,85,79,80,89,93,95,96,97,96,87,86,92,91,93,95,95,89,86,84,78,88,93,95,96,92,89,94,94,97,98,99,99,97,95,91,88,89,93,95,96,97,89,67,46,80,81,90,95,96,96,95,93,89,77,55,34,21,13,8,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,61,78,88,93,95,96,90,86,84,79,57,46,34,21,13,8,31,74,90,94,90,87,85,84,79,66,41,26,16,10,6,17,28,47,69,82,85,87,89,91,90,89,87,87,82,78,78,76,73,69,62,65,60,59,59,52,31,19,11,48,78,89,93,95,95,91,87,85,84,86,88,89,90,91,92,94,95,94,93,91,91,88,88,88,85,84,84,87,85,83,83,82,74,81,88,92,94,96,89,86,84,83,83,84,84,85,85,85,86,87,87,89,90,91,93,94,94,95,89,87,87,84,83,83,82,81,78,86,91,94,95,96,90,86,84,83,87,90,93,95,96,97,96,97,96,96,97,98,98,98,97,90,86,87,84,83,83,82,86,91,92,89,87,86,85,84,85,86,87,90,91,93,94,86,82,76,69,59,54,54,50,44,47,50,58,56,54,54,50,40,24,14,15,67,87,94,96,97,92,88,85,86,86,90,92,94,96,97,97,98,98,98,98,98,96,95,94,94,89,86,88,91,87,85,84,78,82,87,91,93,95,88,85,84,83,82,84,85,86,87,89,91,92,93,92,92,92,91,91,93,91,87,84,87,86,84,83,82,77,77,82,84,86,85,84,83,82,82,83,86,90,93,95,96,97,97,98,98,98,99,98,98,97,97,93,88,87,85,83,83,81,78,87,88,87,86,86,87,86,86,86,85,84,83,82,82,82,81,78,70,55,41,34,31,27,31,28,30,22,13,15,14,16,23,22,21,13,8,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,80,90,93,94,92,87,85,83,83,82,82,82,83,85,87,89,91,93,93,93,89,86,84,83,82,84,84,83,83,82,82,73,84,89,84,86,87,86,86,87,86,86,84,83,82,82,79,68,49,31,19,12,7,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],pucker:[0,0,0,0,0,0,0,0,0,0,21,39,51,58,56,59,55,38,27,19,13,9,6,5,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11,26,30,36,41,47,51,35,25,17,12,10,7,5,13,9,6,4,3,2,2,1,1,1,0,0,0,17,20,20,26,39,53,37,26,18,13,9,6,4,3,2,1,1,1,1,0,5,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,2,22,37,31,24,30,21,15,10,7,5,4,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,31,48,38,26,24,23,22,24,24,28,26,29,27,26,30,48,33,23,23,16,11,11,8,6,8,6,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,6,28,20,14,10,7,5,4,3,4,3,2,2,1,1,1,0,0,0,0,0,0,21,19,13,11,8,10,19,39,27,19,13,9,6,5,4,3,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,6,4,3,2,1,1,1,1,0,0,0,0,0,0,0,0,8,6,4,3,12,9,6,4,3,2,1,1,1,1,0,0,0,16,13,9,6,5,27,23,16,11,8,5,4,3,2,1,1,1,0,0,0,0,0,0,0,0,0,22,29,29,36,51,59,64,66,68,50,36,32,30,31,34,35,35,33,26,20,25,31,38,52,60,64,64,65,67,68,69,69,68,63,64,54,44,38,52,60,64,66,66,64,61,59,59,58,55,52,49,48,47,49,43,50,51,59,64,66,68,68,69,69,69,69,50,57,44,34,27,22,43,55,61,60,45,31,22,15,11,8,5,4,3,2,3,2,1,9,10,37,26,18,13,37,51,59,41,29,43,52,59,64,66,66,64,63,64,66,67,68,64,63,61,47,41,29,21,15,11,7,5,4,3,2,1,1,1,0,0,0,0,26,38,38,36,43,55,61,65,67,68,64,54,42,38,34,28,20,17,15,11,8,30,38,37,43,55,54,49,58,63,66,67,68,64,65,63,61,59,63,66,67,68,68,64,56,52,50,45,45,41,37,34,29,29,26,31,38,52,60,59,61,65,67,68,69,69,48,45,37,34,32,49,58,63,66,67,61,55,51,50,49,45,36,27,20,20,22,28,38,37,50,59,63,66,68,68,69,69,48,34,24,43,55,61,65,67,68,68,68,69,69,69,69,68,66,64,60,42,38,29,23,16,11,8,6,4,3,2,1,1,1,0,0,7,8,6,7,13,9,6,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,5,4,3,2,8,35,25,17,12,9,20,31,45,55,61,65,67,64,60,56,55,61,64,52,37,26,18,13,9,6,4,3,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,25,42,47,46,43,41,32,27,22,17,15,11,7,5,4,27,45,56,62,58,52,45,38,37,38,38,44,52,55,60,64,66,68,68,66,53,37,26,24,23,28,29,38,27,19,13,9,6,4,3,2,2,8,5,4,27,43,55,59,42,29,20,14,10,7,11,34,24,17,30,23,16,14,39,53,60,42,29,21,14,10,7,5,3,2,2,1,1,1,6,16,30,45,31,22,15,11,7,5,4,3,2,1,11,8,8,10,17,25,38,46,43,30,21,15,10,7,5,4,2,2,1,1,1,0,0,0,0,0,0,0,0,0,20,39,29,20,14,10,37,51,59,62,54,48,36,25,18,12,9,6,4,3,31,44,56,62,63,60,42,29,20,14,10,11,8,5,4,30,44,42,39,31,37,39,47,49,58,61,62,63,62,57,40,28,19,14,10,7,5,3,2,2,13,15,16,14,15,31,48,58,61,53,44,40,36,32,28,21,18,19,25,31,34,46,45,45,56,62,60,47,57,62,66,67,66,46,35,24,17,12,32,49,58,63,66,61,58,57,56,56,52,47,46,42,36,31,25,22,20,16,40,46,49,58,63,66,67,68,47,40,29,20,14,10,37,51,59,64,49,34,24,17,12,8,10,8,11,12,8,6,4,3,8,36,47,38,51,59,64,66,46,32,23,40,48,53,58,58,55,53,47,36,30,23,17,28,38,48,50,46,40,41,35,25,19,14,10,7,5,3,2,2,1,1,1,0,6,4,6,5,25,45,55,52,52,37,28,19,14,10,7,5,5,3,2,3,13,11,9,11,37,34,24,16,39,53,60,62,44,39,30,22,17,40,53,60,64,67,58,55,52,47,40,33,29,25,28,27,30,32,31,26,33,49,58,49,53,60,64,67,66,46,49,53,52,53,59,64,66,67,65,52,36,25,18,12,9,6,4,3,2,1,3,2,8,8,23,44,46,56,62,65,66,47,33,23,42,48,50,46,52,51,53,54,61,65,67,68,69,67,67,57,40,30,22,15,11,9,6,10,8,5,6,4,3,3,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,16,17,17,27,46,56,62,65,67,68,66,65,57,49,41,33,25,23,24,40,52,60,64,66,60,59,63,66,67,68,65,46,32,22,37,45,51,51,47,50,53,60,64,67,68,67,64,57,40,28,20,14,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]};var bu={version:1,id:"good-morning-little-village",language:"en",lines:[{t:4.52,e:7.72,text:"Wake up, wake up",section:"Verse 1",words:[{w:"Wake",t:4.52,e:5.72},{w:"up,",t:5.72,e:6.52},{w:"wake",t:6.78,e:7.12},{w:"up",t:7.12,e:7.72}]},{t:8.28,e:10.5,text:"The sun is up",section:"Verse 1",words:[{w:"The",t:8.28,e:8.5},{w:"sun",t:8.5,e:9.28},{w:"is",t:9.28,e:9.86},{w:"up",t:9.86,e:10.5}]},{t:10.5,e:13.62,text:"The duck says quack",section:"Verse 1",words:[{w:"The",t:10.5,e:11.2},{w:"duck",t:11.2,e:11.74},{w:"says",t:11.74,e:12.42},{w:"quack",t:12.42,e:13.62}]},{t:13.86,e:16,text:"Quack, quack, quack",section:"Verse 1",words:[{w:"Quack,",t:13.86,e:14.46},{w:"quack,",t:14.46,e:15.1},{w:"quack",t:15.1,e:16}]},{t:16,e:18.7,text:"Good morning, good morning",section:"Chorus",words:[{w:"Good",t:16,e:16.54},{w:"morning,",t:16.54,e:17.42},{w:"good",t:17.48,e:17.98},{w:"morning",t:17.98,e:18.7}]},{t:18.9,e:21.24,text:"Good morning to you",section:"Chorus",words:[{w:"Good",t:18.9,e:19.24},{w:"morning",t:19.24,e:20.12},{w:"to",t:20.12,e:20.44},{w:"you",t:20.44,e:21.24}]},{t:21.24,e:24.02,text:"Good morning, good morning",section:"Chorus",words:[{w:"Good",t:21.24,e:21.88},{w:"morning,",t:21.88,e:22.78},{w:"good",t:22.88,e:23.32},{w:"morning",t:23.32,e:24.02}]},{t:24.18,e:26.46,text:"Good morning to you",section:"Chorus",words:[{w:"Good",t:24.18,e:24.6},{w:"morning",t:24.6,e:25.42},{w:"to",t:25.42,e:25.8},{w:"you",t:25.8,e:26.46}]},{t:26.46,e:29.16,text:"The cat says mew",section:"Verse 2",words:[{w:"The",t:26.46,e:27.2},{w:"cat",t:27.2,e:27.72},{w:"says",t:27.72,e:28.42},{w:"mew",t:28.72,e:29.16}]},{t:30.02,e:31.64,text:"Mew, mew, mew",section:"Verse 2",words:[{w:"Mew,",t:30.02,e:30.56},{w:"mew,",t:30.7,e:31.16},{w:"mew",t:31.22,e:31.64}]},{t:32.04,e:34.28,text:"Grandpa drinks his tea",section:"Verse 2",words:[{w:"Grandpa",t:32.04,e:32.38},{w:"drinks",t:32.38,e:33.08},{w:"his",t:33.08,e:33.8},{w:"tea",t:33.8,e:34.28}]},{t:35.22,e:37.04,text:"One, two, three",section:"Verse 2",words:[{w:"One,",t:35.22,e:35.62},{w:"two,",t:35.66,e:36.3},{w:"three",t:36.38,e:37.04}]},{t:37.72,e:40.06,text:"Good morning, good morning",section:"Chorus",words:[{w:"Good",t:37.72,e:37.88},{w:"morning,",t:37.88,e:38.72},{w:"good",t:38.82,e:39.2},{w:"morning",t:39.2,e:40.06}]},{t:40.2,e:42.3,text:"Good morning to you",section:"Chorus",words:[{w:"Good",t:40.2,e:40.56},{w:"morning",t:40.56,e:41.44},{w:"to",t:41.44,e:41.78},{w:"you",t:41.78,e:42.3}]},{t:42.86,e:45.38,text:"Good morning, good morning",section:"Chorus",words:[{w:"Good",t:42.86,e:43.28},{w:"morning,",t:43.28,e:44.06},{w:"good",t:44.14,e:44.64},{w:"morning",t:44.64,e:45.38}]},{t:45.52,e:47.92,text:"Good morning to you",section:"Chorus",words:[{w:"Good",t:45.52,e:45.96},{w:"morning",t:45.96,e:46.78},{w:"to",t:46.78,e:47.16},{w:"you",t:47.16,e:47.92}]},{t:50.8,e:52.9,text:"Good morning to you",section:"Outro",words:[{w:"Good",t:50.8,e:51.22},{w:"morning",t:51.22,e:52.16},{w:"to",t:52.16,e:52.46},{w:"you",t:52.46,e:52.9}]}]};var wu=bu.lines[0].words[0],Om=ts.open.findIndex((s,e)=>e/ts.fps>=wu.t&&e/ts.fps<wu.e&&s>ts.scale*.1),_S=Math.max(0,(Om<0?wu.t:Om/ts.fps)-.2);function vS(s){let e=bu.lines.find(t=>t.t<=s&&s<t.e);return{line:e,word:e?.words.findIndex(t=>t.t<=s&&s<t.e)??-1}}function MS(s){let e,t=-1;return n=>{let{line:i,word:r}=vS(n);i!==e&&(e=i,t=-1,s.hidden=!i,s.replaceChildren(...(i?.words||[]).map(({w:o})=>{let a=document.createElement("span");return a.textContent=o,a}))),r!==t&&(s.children[t]?.classList.remove("now"),s.children[r]?.classList.add("now"),t=r)}}var Bm=[60,64,67,69,67,64,62,0,62,65,69,72,71,67,64,0,69,67,64,60,62,64,67,0,65,64,62,59,60,60,60,0],SS=Bm.length*.4;function km(s){let e=Math.floor(s/.4),t=s/.4-e,n=Bm[e],i=n?Math.min(1,t*9,(1-t)*5):0;return{note:n,open:i,round:e%3===1?i:0}}function bS(s,e){let t=e*s.fps,n=Math.floor(t),i=t-n,r=o=>((o?.[n]||0)*(1-i)+(o?.[n+1]||0)*i)/s.scale;return{open:r(s.open),round:r(s.pucker)}}function Fm(s){let e=t=>Array.isArray(t)&&t.length===s.open.length&&t.every(n=>Number.isFinite(n)&&n>=0&&n<=s.scale);if(!Number.isFinite(s?.fps)||s.fps<=0||s.fps>240||!Number.isFinite(s.scale)||s.scale<=0||!s.open?.length||!e(s.open)||s.pucker!=null&&!e(s.pucker))throw Error("Invalid mouth track");return s}function wS(){let e=Math.round(22050*SS),t=new ArrayBuffer(44+e*2),n=new DataView(t),i=(o,a)=>[...a].forEach((l,c)=>n.setUint8(o+c,l.charCodeAt(0)));i(0,"RIFF"),n.setUint32(4,36+e*2,!0),i(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,22050,!0),n.setUint32(28,2*22050,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),i(36,"data"),n.setUint32(40,e*2,!0);let r=0;for(let o=0;o<e;o++){let a=o/22050,{note:l,open:c,round:h}=km(a),u=440*2**((l-69)/12);r+=2*Math.PI*u*(1+.005*Math.sin(32*a))/22050;let d=0;for(let f=1;f<=11;f++){let p=u*f,x=(g,M)=>Math.exp(-(((p-g)/M)**2)),m=.65/f+x(h?410:800,155)*.51+x(h?850:1280,205)*.27+x(2700,260)*.09;d+=m*Math.sin(r*f)}n.setInt16(44+o*2,Math.round(15e3*c*Math.tanh(d)),!0)}return new Blob([t],{type:"audio/wav"})}function zm(s,e,t,n,i){let r=s("music"),o=MS(s("lyrics")),a,l,c,h,u,d=!1,f=!1,p,x,m=0,g=0;function M(){let S=r.currentTime;u===ts&&o(S);let y;if(d)y=km(S);else if(u)y=bS(u,S);else{c.getByteFrequencyData(h);let b=0,I=0;for(let P=1;P<h.length;P++){let B=P*l.sampleRate/c.fftSize;if(B>3400)break;B>260&&(b+=h[P]**2,I++)}let R=Math.max(0,Math.min(1,(Math.sqrt(b/I)-43)/105));m+=(R-m)*(R>m?.8:.42),y={open:m,round:0}}return{t:S,...y}}function v(){cancelAnimationFrame(p),f&&(e(),r.paused||(p=requestAnimationFrame(v)))}function _(){++g,f=!1,r.pause(),cancelAnimationFrame(p),s("songBar").hidden=!0,s("play").parentElement.hidden=!1,o(-1),r.hasAttribute("src")&&(r.removeAttribute("src"),r.load(),x&&URL.revokeObjectURL(x),x=null),i()}function A(S,y,b=!1,I=!1){t(),_(),d=!S&&!b,u=b?Fm(ts):null,m=0;let R=g;y&&y.size<3e6&&y.text().then(P=>{R===g&&(u=Fm(JSON.parse(P)),n("Using vocal timing \xB7 "+S.name))}).catch(()=>{R===g&&n("Invalid timing \xB7 using sound level instead.")});try{l||(l=new AudioContext,c=l.createAnalyser(),c.fftSize=1024,c.smoothingTimeConstant=.38,h=new Uint8Array(c.frequencyBinCount),l.createMediaElementSource(r).connect(c).connect(l.destination)),l.resume().catch(()=>{R===g&&n("Tap play to enable sound.")}),f=!0,s("play").parentElement.hidden=!0,s("songBar").hidden=!1,b?(r.src="good-morning-little-village.m4a",I&&(r.currentTime=_S)):(x=URL.createObjectURL(S||wS()),r.src=x),n(b?"Good Morning, Little Village \xB7 55 s":d?"Studio vocalise \xB7 synthesized vowels":"Sound-reactive \xB7 "+S.name),r.play().catch(()=>{R===g&&n("Tap play or choose a supported audio file.")})}catch{_(),n("Audio unavailable in this browser.")}}return r.onplay=()=>{l?.resume(),v()},r.onended=()=>{f&&r.ended&&u===ts&&_()},r.onpause=r.onseeked=v,r.onerror=()=>{f&&(_(),n("Could not play this audio. Try MP3 or WAV."))},s("songEnd").onclick=_,s("village").onclick=()=>A(null,null,!0),s("songDemo").onclick=()=>A(),s("songPick").onclick=()=>s("songFile").click(),s("songFile").onchange=S=>{let y=[...S.target.files];S.target.value="";let b=y.find(R=>/\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(R.name));if(!b)return n("Choose an audio file with optional matching .mouth.json.");let I=b.name.replace(/\.[^.]+$/,".mouth.json");A(b,y.find(R=>R.name===I))},{playWelcome:()=>A(null,null,!0,!0),recordAudio(){return a||(a=l.createMediaStreamDestination(),c.connect(a)),a.stream.getAudioTracks()[0].clone()},get active(){return f},sample:M,close:_,pause:()=>r.pause(),toggle:()=>r.paused?r.play().catch(()=>n("Tap play to resume.")):r.pause()}}Zt();Zt();var Gm={Build:"weight muscle proportions","Neck & shoulders":"neckGirth neckLength shoulderWidth shoulderMuscle",Torso:"chestWidth chestDepth torsoLength cupsize bustHeight bustSpacing","Waist & pelvis":"waist belly hipWidth hipDepth seat","Arms & hands":"upperArmLength forearmLength upperArm forearm handSize fingerLength","Legs & feet":"thighLength shinLength thigh calf ankle footWidth footLength"},wc=Object.values(Gm).join(" ").split(" ");var Tc=["pectoral","dorsi","vShape"],Vm=s=>Kr(s)?.family==="male"?wc.filter(e=>!["cupsize","bustHeight","bustSpacing"].includes(e)).concat(Tc):wc,TS={Balanced:{chestDepth:18,pectoral:14,waist:9,hipDepth:10,calf:9},Lean:{weight:-45,waist:-17,pectoral:8,thigh:-12,upperArm:-14},Athletic:{muscle:76,shoulderWidth:24,pectoral:40,dorsi:28,vShape:22,upperArm:28,forearm:14,thigh:24,calf:21},Runner:{weight:-24,muscle:28,thigh:24,calf:33,thighLength:12,shinLength:10,waist:-12},"Broad frame":{chestWidth:38,shoulderWidth:54,neckGirth:20,dorsi:32,waist:15,hipWidth:18},Strong:{muscle:82,weight:26,pectoral:52,neckGirth:22,upperArm:44,shoulderMuscle:38,chestDepth:32,thigh:36,calf:22},Fuller:{weight:68,waist:52,belly:41,chestDepth:32,hipWidth:24,hipDepth:23,thigh:28,upperArm:19},"Long legs":{height:24,thighLength:24,shinLength:21,torsoLength:-10,forearmLength:9,upperArmLength:10},Original:{}},Hm=s=>Kr(s)?.family==="male"?TS:AS;function Tu(s){let e={};for(let t of wc.concat(Tc,"height"))Number.isFinite(s?.[t])&&s[t]&&(e[t]=Pe.clamp(s[t],-100,100));return e}function Ac(s,e){let t=s?.shape;if(s?.format!=="hs-body/1"||!t||typeof t!="object"||Array.isArray(t))throw Error("Invalid body file.");for(let[n,i]of Object.entries(t))if(!((e?Vm(e):wc.concat(Tc)).includes(n)||n==="height")||!Number.isFinite(i)||Math.abs(i)>100)throw Error("Unknown or invalid body control.");return Tu(t)}var la=Object.freeze({A:-100,B:-39,C:0,D:17,E:43,F:71,G:100}),AS={Balanced:{chestDepth:39,cupsize:17,waist:16,belly:12,hipDepth:24,seat:13,weight:12,thigh:12,calf:9},Athletic:{muscle:76,weight:-8,shoulderWidth:23,shoulderMuscle:21,chestDepth:42,waist:14,hipDepth:28,seat:16,upperArm:18,thigh:26,calf:23},"Long legs":{height:35,thighLength:24,shinLength:22,torsoLength:-9,forearmLength:8,upperArmLength:8,chestDepth:34,waist:14,hipDepth:20,calf:12},Petite:{height:-51,thighLength:-12,shinLength:-8,shoulderWidth:-10,chestDepth:30,waist:18,hipDepth:20,hipWidth:-8},Lean:{weight:-36,muscle:22,hipWidth:-12,chestDepth:27,hipDepth:16,waist:10,upperArm:-12,thigh:-13,calf:-7},Curved:{weight:18,chestDepth:43,cupsize:43,hipWidth:42,hipDepth:39,seat:32,thigh:26,calf:12,waist:5},Fuller:{weight:60,chestWidth:21,chestDepth:49,cupsize:26,waist:47,belly:30,hipWidth:43,hipDepth:42,seat:22,upperArm:27,thigh:37,calf:27},"Broad shoulders":{shoulderWidth:58,shoulderMuscle:30,chestWidth:29,chestDepth:42,waist:19,hipDepth:19,upperArm:20,forearm:12,neckGirth:13},"Long torso":{torsoLength:29,thighLength:-11,shinLength:-10,chestDepth:41,waist:22,belly:12,hipDepth:22,seat:12},Original:{}};function ES(s){try{let e=localStorage.getItem("body62-"+s);if(e!==null)return Ac({format:"hs-body/1",shape:JSON.parse(e)},s)}catch{}return{...Hm(s).Balanced}}async function Au(s){let e=await fetch(s);if(!e.ok)throw Error(s);return new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Eu(s){let e=s.getObjectByName("mesh_leggings-sport")?.geometry;if(!e)return null;let t=e.boundingBox.max.y,n=[];for(let c of[e,s.getObjectByName("mesh_body").geometry]){let h=c.attributes.position,u=[];for(let d=0;d<h.count;d++){let f=h.getX(d),p=h.getY(d),x=h.getZ(d),m=t-p;if(Math.abs(f)>.23||m>.18||m<-.11)continue;let g=Pe.smoothstep(x,-.07,.06),v=Pe.smoothstep(.18-m,0,.135)*Pe.smoothstep(m+.105,0,.085)*g*(c===e?1:-1);if(!v)continue;let _=c===e;u.push([3*d,f,p,x,(_?.018:.13)*f*v,(_?.012:.008)*v,(_?.009:.045)*v])}n.push({attr:h,edits:u})}let i=s.getObjectByName("LeftUpLeg"),r=s.getObjectByName("RightUpLeg"),o=i.quaternion.clone(),a=r.quaternion.clone(),l=0;return c=>{if(!c&&!l)return;let h=Math.min(o.angleTo(i.quaternion),a.angleTo(r.quaternion)),u=c?Pe.smoothstep(h,.82,1.36):0;if(u!==l){l=u;for(let{attr:d,edits:f}of n){let p=d.array;for(let[x,m,g,M,v,_,A]of f)p[x]=m+u*v,p[x+1]=g+u*_,p[x+2]=M+u*A;d.needsUpdate=!0}}}}function Wm(s,e,t){let n=e.indexOf(10),i=JSON.parse(new TextDecoder().decode(e.subarray(0,n))),r=new Int16Array(e.slice(n+1).buffer),o=0,a=i.parts.map(([m,g])=>{let M=s.model.getObjectByName("mesh_"+m).geometry,v=M.attributes.position;if(v.array.length!==g)throw Error("Incorrect rig data");let _=o;return o+=g,{id:m,start:_,attr:v,geometry:M,original:v.array.slice(),normal:M.attributes.normal.array.slice()}}),l=Array.from(s.joints.values(),([m])=>[m,m.position.clone()]),c=s.model.getObjectByName("mesh_body").geometry,h=a.find(m=>m.id==="hair-long01");if(t==="f01-lite.glb"&&h){let m=h.original;for(let g=0;g<m.length;g+=3){let M=Pe.smoothstep(m[g+1],1.594,1.62)*(1-Pe.smoothstep(m[g+1],1.65,1.69))*Pe.smoothstep(m[g+2],.07,.11)*(1-Pe.smoothstep(Math.abs(m[g]),.028,.06));m[g+2]+=.004*M}}let u=a.find(m=>m.id==="base-shorts");if(u){let m=u.geometry.boundingBox.min.y;for(let g of a.filter(M=>M===u||M.id==="body")){let M=g===u,v=g.original;for(let _=0;_<v.length;_+=3){if(Math.abs(v[_])>.24)continue;let A=v[_+1]-m,S=Pe.smoothstep(A,M?-.03:-.045,M?0:.035)*(1-Pe.smoothstep(A,.14,.24));if(!S)continue;let y=S*(M?.078:-.105);v[_]+=(v[_]-Math.sign(v[_])*.093)*y,v[_+2]+=(v[_+2]-.024)*y}}}let d=o+l.length*3;if(r.length!==d*2*i.controls.length)throw Error("Incorrect shape data");let p=a.find(m=>m.id==="eyes")?.geometry.boundingBox.getCenter(new D).y,x="";return m=>{let g=JSON.stringify([m,s.portrait]);if(g===x)return;x=g;let M=[];for(let[I,R]of i.controls.entries()){let P=m[R];P&&M.push([(I*2+ +(P>0))*d,Math.abs(P)/2e6])}let v=1+(m.height||0)*75e-5,_=(I,R)=>{for(let P=0;P<M.length;P++)I+=r[M[P][0]+R]*M[P][1];return I*v};for(let{id:I,start:R,attr:P,geometry:B,original:U,normal:k}of a){let z=P.array;for(let G=0;G<z.length;G++)z[G]=_(U[G],R+G);let X=s.portrait,C=X&&p&&/^(head|teeth|tongue|brows-|lashes-)/.test(I);if(C)for(let G=0;G<z.length;G+=3){let N=p-U[G+1],K=Pe.smoothstep(U[G+2],.064,.123),ee=K*Pe.smoothstep(N,.008,.038)*(1-Pe.smoothstep(N,.108,.15)),re=U[G],Re=Math.abs(re),Y=(De,lt)=>Math.exp(-De*De-lt*lt),te=(X.jaw||0)*.05*Y((N-.081)/.027,(Re-.049)/.032),ce=(X.nose||0)*.1*Y((N-.041)/.014,re/.024),Se=Y((N-.072)/.017,re/.038),ae=Y(N/.017,(Re-.035)/.026);z[G]*=1+ee*(X.width+te+ce+Se*(X.mouth||0)*.095),(I==="head"||I.startsWith("lashes-"))&&(z[G]+=v*K*ae*(re-Math.sign(re)*.033)*(X.eyes||0)*.09,z[G+1]-=v*K*Se*(N-.071)*(X.lips||0)*.1),(I==="head"||I.startsWith("brows-"))&&(z[G+1]+=v*K*(X.brows||0)*.0025*Y((N+.021)/.012,(Re-.034)/.028)),z[G+1]-=ee*N*v*s.portrait.length}P.needsUpdate=!0,C||M.length||u&&(B===u.geometry||B===c)?B.computeVertexNormals():(B.attributes.normal.array.set(k),B.attributes.normal.needsUpdate=!0),B.computeBoundingBox(),B.computeBoundingSphere()}let A=s.model;for(let I=0;I<l.length;I++){let[R,P]=l[I],B=o+3*I;R.position.set(_(P.x,B),_(P.y,B+1),_(P.z,B+2)),R.quaternion.copy(s.joints.get(R.name)[1])}let S=new ge,y=new ge;A.updateWorldMatrix(!0,!0),S.copy(A.matrixWorld).invert();let b=A.getObjectByName("mesh_body").skeleton;b.bones.forEach((I,R)=>b.boneInverses[R].copy(y.multiplyMatrices(S,I.matrixWorld)).invert()),s.home.copy(l[0][0].position),s.seatFit=Eu(A),s.height=i.height*v,s.eye=A.getObjectByName("mesh_eyes").geometry.boundingBox.getCenter(new D).y}}function Xm(s){let e=v=>document.getElementById(v),t=new Map,n=[],i=$t.map(ES),r=0,o=0,a=!1,l,c,h=e("bustPreset");for(let v of Object.keys(la))h.add(new Option(v,v));h.onchange=()=>{Object.hasOwn(la,h.value)&&g({...i[o],cupsize:la[h.value]})};let u=e("buildPreset"),d,f;function p(){d=Hm($t[o]),f=Vm($t[o]).concat("height"),u.length=1;for(let v of Object.keys(d))u.add(new Option(v,v));for(let[v,_]of t)_.parentElement.hidden=!f.includes(v);h.parentElement.hidden=e("bustHint").hidden=Jt[o].family==="male"}let x=()=>{r++;let v=i[o];h.value=Object.keys(la).find(A=>la[A]===(v.cupsize??0))||"";let _=Object.keys(d).find(A=>f.every(S=>(d[A][S]||0)===(v[S]||0)));u.value=_||"",u.options[0].textContent="Custom build";for(let[A,S]of t)S.value=v[A]||0,S.nextElementSibling.textContent=S.value+"%";e("stature").textContent=(a?"Original \xB7 ":"Height target \xB7 ")+Math.round(Jt[o].height*(1+(a?0:v.height||0)*75e-5))+" cm",e("undoBody").disabled=!n.length,e("beforeBody").setAttribute("aria-pressed",a),e("beforeBody").textContent=a?"Show edits":"Original"},m=()=>{try{localStorage.setItem("body62-"+$t[o],JSON.stringify(i[o]))}catch{e("stature").textContent="Storage unavailable \xB7 preview only"}};function g(v){l=null,n.push(i[o]),n.length>32&&n.shift(),i[o]=Tu(v),a=!1,x(),m(),s()}function M(v,_){let A=document.createElement("label"),S={pectoral:"Chest muscle",dorsi:"Back width",vShape:"Torso taper",cupsize:"Bust volume",seat:"Seat volume",thigh:"Thigh girth",upperArm:"Upper arm girth",forearm:"Forearm girth",belly:"Abdomen"}[_]||_.replace(/[A-Z]/g,b=>" "+b.toLowerCase()).replace(/^./,b=>b.toUpperCase());A.innerHTML=S+'<input type="range" min="-100" max="100" value="0"><output>0%</output>';let y=A.querySelector("input");y.id="fit-"+_,y.oninput=()=>{l??=i[o],a=!1,i[o]=Tu({...i[o],[_]:+y.value}),x(),cancelAnimationFrame(c),c=requestAnimationFrame(s)},y.onchange=()=>{if(l){let b=i[o];i[o]=l,l=null,g(b)}},v.append(A),t.set(_,y)}M(e("regions"),"height");for(let[v,_]of Object.entries(Gm)){let A=document.createElement("details");A.innerHTML="<summary>"+v+"</summary>";for(let S of _.split(" "))M(A,S);if(v==="Torso")for(let S of Tc)M(A,S);e("regions").append(A)}return e("exportBuild").onclick=()=>{let v=document.createElement("a"),_=a?{}:i[o],A=new Blob([JSON.stringify({format:"hs-body/1",shape:_})],{type:"application/json"});v.href=URL.createObjectURL(A),v.download=$t[o]+"-build.json",v.click(),setTimeout(()=>URL.revokeObjectURL(v.href),3e4)},e("importBuild").onclick=()=>e("buildFile").click(),e("buildFile").onchange=async v=>{let _=v.target.files[0];if(v.target.value="",!_)return;let A=r;try{if(_.size>16384)throw Error();let S=Ac(JSON.parse(await _.text()));if(A!==r||e("bodyPanel").hidden||e("anatomy").hidden){e("status").textContent="Character changed. Choose the preset again.";return}let y=Object.keys(S).filter(b=>!f.includes(b));if(y.length&&!confirm("Apply shared proportions only? Omit "+y.join(", ")+" and reset other controls."))return;for(let b of y)delete S[b];g(S),e("status").textContent="Build applied. Undo restores the previous proportions."}catch{e("status").textContent="Choose a valid Studio body preset under 16 KB."}},u.onchange=()=>{Object.hasOwn(d,u.value)&&g(d[u.value])},e("undoBody").onclick=()=>{l=null,n.length&&(i[o]=n.pop(),a=!1,x(),m(),s())},e("beforeBody").onclick=()=>{a=!a,x(),s()},e("clearShape").onclick=()=>g(d.Balanced),p(),x(),{apply:g,select(v){o=v,p(),n.length=0,l=null,a=!1,x()},get(v){return a&&v===o?{}:i[v]}}}Zt();async function qm(s,e){let[t,n]=await Promise.all([Au(es(e).body),Au(es(e).moves)]);s.home=s.joints.get("Hips")[0].position.clone(),s.fit=Wm(s,t,e);let i=new Ht,r=[];for(let[p,x]of s.joints.values()){let m=new pt;m.name=p.name,m.position.copy(p.position),m.quaternion.copy(x),i.add(m),r.push([p,m])}let o=new Xo(i),a={},l=s.joints.get("Hips")[0],c=s.home.clone(),h=new Map;for(let[p,[x,m]]of s.joints)h.set(p,m);for(let[p,x]of Object.entries(JSON.parse(new TextDecoder().decode(n)))){let m=[];for(let[g,M,v,_]of x){if(!h.has(g)||g.endsWith("Eye"))continue;let A=M==="rotation",S=A?nn:Rn;m.push(new S(g+(A?".quaternion":".position"),v,_))}a[p]=o.clipAction(new hn(p,-1,m))}let u=Nm(s),d=null;function f(){o.stopAllAction();for(let[p,x]of s.joints.values())p.quaternion.copy(x);l.position.copy(s.home),d=null}s.stopMotion=f,s.playMotion=(p,x,m,g)=>{let M=Hn(p),v=M||["Dance","Wave","Sing"].includes(p),_=a[v?p==="Sing"?"Talk":"Idle":p];if(!_)return;if(d!==_&&(_.reset().play(),d&&m&&!M?_.crossFadeFrom(d,.19,!1):d&&d.stop(),d=_),M)_.stopFading().setEffectiveWeight(1),_.time=0,o.update(0);else if(m)g!=null&&(_.time=g*_.getClip().duration-m),o.update(m);else{let y=_.getClip().duration,b=y>4?x:x/4*Math.max(1,Math.round(4/y))*y,I=b%y;_.time=b&&!I?y:I,o.update(0)}for(let[y,b]of r)y.name.endsWith("Eye")||y.quaternion.copy(b.quaternion);l.position.copy(i.getObjectByName("Hips").position).sub(c).multiplyScalar(s.home.y/c.y).add(s.home);let A=x*Math.PI*2,S=(y,b,I,R)=>s.joints.get(y)[0].rotateX(b).rotateY(I).rotateZ(R);if(M&&u(M,x),p==="Dance"){let y=Math.sin(A);l.position.x+=y*.065,l.position.y-=.045*Math.sin(A*2)**2,S("Spine",0,.22*y,-.12*y);for(let b of["Left","Right"]){let I=b==="Left"?1:-1;S(b+"Arm",.45*I*y,0,-.34*I),S(b+"ForeArm",-.46+.18*y,0,0)}}if(p==="Wave"){let y=(b,I,R,P,B)=>{let U=s.joints.get(b)[0],k=s.joints.get(I)[0],z=U.parent.getWorldQuaternion(new Ue).invert(),X=new D(R,P,B).normalize().applyQuaternion(s.model.getWorldQuaternion(new Ue)).applyQuaternion(z),C=k.position.clone().normalize().applyQuaternion(U.quaternion);U.quaternion.premultiply(new Ue().setFromUnitVectors(C,X))};y("RightArm","RightForeArm",-.82,-.08,.5),y("RightForeArm","RightHand",.32*Math.sin(2*A),1,.25)}p==="Sing"&&S("Head",.05*Math.sin(A),.09*Math.cos(A*.5),0)},s.hasMotion=p=>!!Hn(p)||!!a[p]||["Wave","Dance","Sing"].includes(p),s.setCustom=p=>{f();let x=p.tracks.filter(m=>m.name.endsWith(".quaternion")&&h.has(m.name.split(".")[0]));if(x.length<6)throw Error("A compatible rig is required");a.Custom&&o.uncacheAction(a.Custom.getClip()),a.Custom=o.clipAction(new hn("Custom",-1,x))}}Zt();sd();function kS(s){s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_maps>",`
  #if defined( RE_IndirectSpecular ) && NUM_HEMI_LIGHTS > 0
   radiance = vec3( 0.0 );
  #endif
  #include <lights_fragment_maps>`).replace("#include <lights_fragment_end>",`
  #include <lights_fragment_end>
  #if NUM_HEMI_LIGHTS > 0
   reflectedLight.directDiffuse /= 0.96;
   reflectedLight.indirectDiffuse /= 0.96;
  #endif`)}function ng(s){return s.isMeshStandardMaterial&&!s.metalness&&!s.isMeshPhysicalMaterial&&(s.onBeforeCompile=kS),s}function zS(s,e){let t=Math.atan2(s.x,s.z),n=Math.atan2(s.y,Math.hypot(s.x,s.z)),i=Math.PI/180,r=1-Pe.smoothstep(Math.max(Math.abs(t),Math.abs(n)),24*i,35*i);return e.set(-Pe.clamp(n,-15*i,15*i)*r,Pe.clamp(t,-25*i,25*i)*r,0,"YXZ")}function ig(s){return/^mesh_tee-(fitted|cropped|plain)$/.test(s)?"shirt":/^mesh_(body|shorts|leggings|base-shorts|jeans)(-|$)/.test(s)?"body":"other"}var $n=s=>Math.exp(-s*s);async function $r(s){let e=new Jr,t=es(s),i=(typeof s=="string"?await e.loadAsync(s):await e.parseAsync(s,"")).scene,r=new Ht,o=new Ht;r.add(o),o.add(i);let a=(i.getObjectByName("Body")||i.getObjectByName("mesh_body")).skeleton.bones;if(a.length!==112)throw Error("Wrong rig");let l=new qo(i);l.material.depthTest=!1,l.renderOrder=10,l.matrix=new ge,l.matrixAutoUpdate=!0;let c=[],h=[],u=[],d=i.getObjectByName("mesh_eyes"),f=d?d.geometry.boundingBox.getCenter(new D).y:1.565,p=new Yi({color:12695978,side:un}),x=new Kn({color:2245447,wireframe:!0}),m=new Map(a.map(C=>[C.name,[C,C.quaternion.clone()]])),g=new Ue,M=new Nt;function v(C,G,N,K){let[ee,re]=m.get(C);ee.quaternion.copy(re).premultiply(g.setFromEuler(M.set(G,N,K)))}i.traverse(C=>{if(!C.isMesh)return;C.frustumCulled=!1;let G=ig(C.name);t&&ng(C.material),(t?.family==="male"||t?.hairTint)&&C.name.startsWith("mesh_hair-")&&(C.material.roughness=.79,C.material.alphaToCoverage=!0,t.hairTint&&C.material.color.set(t.hairTint)),t?.jersey&&G==="shirt"?GS(C,t.jersey,t.family==="male"):C.name==="mesh_shorts-denim"&&t?.jersey?(C.material.map=null,C.material.color.set(14476011)):G==="shirt"&&typeof s=="string"&&(C.material.map=null,C.material.color.set(t.color)),u.push([C,C.material]);let N=C.geometry.attributes.position;if(C.name.startsWith("mesh_")){C.morphTargetDictionary&&h.push(C),G!=="other"&&c.push([N,N.array.slice()]);return}if(["Body","Shorts","Jersey","Collar","Trainers"].includes(C.name)){c.push([N,N.array.slice()]);return}if(!["Face","Brows","Lashes","Mouth","Teeth"].includes(C.name))return;let K=Array.from({length:4},()=>new Float32Array(N.array.length));for(let ee=0;ee<N.count;ee++){let re=N.getX(ee),Re=N.getY(ee),Y=N.getZ(ee),te=Math.abs(re),ce=ee*3;if(Y<.086)continue;let Se=$n((te-.03)/.019);if(C.name==="Lashes"||C.name==="Face"){let De=Re-1.565,lt=C.name==="Lashes"?1:Se**.5*$n(De/.012);K[0][ce+1]=-De*lt,K[0][ce+2]=.003*lt}(C.name==="Brows"||C.name==="Face")&&(K[1][ce+1]=.004*(C.name==="Brows"?1:Se*$n((Re-1.583)/.011)));let ae=$n((Re-1.499)/.016)*$n((te-.019)/.016);C.name==="Face"&&(K[2][ce+1]=.0048*ae,K[2][ce]=Math.sign(re)*.003*ae),["Brows","Lashes"].includes(C.name)||(K[3][ce+1]=-.008*Pe.smoothstep(1.502-Re,0,.01)*$n((Re-1.482)/.031)*$n(re/.043))}C.geometry.morphAttributes.position=K.map(ee=>new mt(ee,3)),C.geometry.morphTargetsRelative=!0,C.updateMorphTargets(),h.push(C)});let _=[];for(let C of h)if(C.name.startsWith("mesh_")){let G=C.morphTargetDictionary;for(let[N,K,ee]of[["eyeBlinkLeft",1,1],["eyeBlinkRight",1,1],["browInnerUp",3,.6],["browOuterUpLeft",3,1],["browOuterUpRight",3,1],["mouthSmileLeft",0,1],["mouthSmileRight",0,1],["mouthPucker",7,1],["mouthFunnel",8,.32],["mouthUpperUp",9,.22],["mouthStretchLeft",9,.16],["mouthStretchRight",9,.16],["eyeSquintLeft",10,.15],["eyeSquintRight",10,.15],["jawOpen",2,.72],["mouthOpenLips",2,.38]])G[N]!=null&&_.push([C.morphTargetInfluences,G[N],K,ee])}let A=h.filter(C=>!C.name.startsWith("mesh_")),S="0,0,0,0,0",y="Studio",b=[];for(let[C,G]of u){let N=C.name.startsWith("mesh_hair-")?"hair":ig(C.name)==="shirt"?"shirt":/^mesh_(shorts|leggings|base-shorts|jeans)(-|$)/.test(C.name)?"bottom":null,K=/^mesh_(head|body)$/.test(C.name)?"skin":C.name==="mesh_eyes"?"iris":C.name.startsWith("mesh_brows-")?"brow":null;K&&b.push([K,G.color,G.color.clone()]),N&&b.push([N,G.color,G.color.clone()])}let I=u.slice(),R=m.get("Head")[0],P=R.getWorldQuaternion(new Ue).invert(),B=new D,U=new D,k=new Ue,z=new Ue,X={root:r,model:i,joints:m,replaceSurface(C,G){I[I.findIndex(([N])=>N===C)]=[G,G.material]},refreshSeat(){X.seatFit=Eu(i)},contact(C){R.getWorldQuaternion(z).multiply(P).invert();for(let G of["LeftEye","RightEye"]){let[N,K]=m.get(G);C.isPerspectiveCamera?C.getWorldPosition(U).sub(N.getWorldPosition(B)):C.getWorldDirection(U).negate(),k.setFromEuler(zS(U.applyQuaternion(z),M));let ee=N.parent.getWorldQuaternion(g).premultiply(z).normalize();N.quaternion.copy(ee).invert().multiply(k).multiply(ee).multiply(K)}},applyStyle(C={}){X.portrait=C.portrait;for(let[G,N,K]of b)if(N.copy(K),C[G])N.set(C[G]);else if(C.portrait?.[G]){let ee=new Me(C.portrait[G]);G==="iris"&&ee.multiplyScalar(1/Math.max(.04,ee.r,ee.g,ee.b)),N.lerp(ee,G==="iris"?.16:G==="skin"?.35:.55)}},dispose(){l.dispose();let C=new Set,G=new Set;for(let[N,K]of u){N.geometry.dispose(),N.skeleton&&G.add(N.skeleton);for(let ee of Object.values(K))ee?.isTexture&&C.add(ee);K.dispose()}for(let N of C)N.dispose(),N.image?.close?.();for(let N of G)N.dispose();p.dispose(),x.dispose()},pose(C,G,N){let[K,ee,re,Re,Y,te,ce]=C;X.fit&&X.fit(N.profile||{}),X.playing&&!X.hasMotion(N.move)&&(X.stopMotion(),X.playing=!1);let Se=N.zoom;if(o.scale.setScalar(Se?7:2.4),i.position.y=Se?-((X.eye??f)-.035):-.86,o.position.y=.25,N.rig&&!l.parent&&i.add(l),!N.rig&&l.parent&&l.removeFromParent(),y!==N.mode){y=N.mode;for(let[be,Oe]of I)be.material=N.mode==="Clay"?p:N.mode==="Wire"?x:Oe}let ae=N.shape.join();if(!X.fit&&ae!==S){S=ae;let[be,Oe,it,qe,Lt]=N.shape;for(let[vt,sn]of c){for(let ft=0;ft<vt.count;ft++){let pn=ft*3,Rt=sn[pn],Ft=sn[pn+1],mn=sn[pn+2],gn=1-Pe.smoothstep(Math.abs(Rt),.17,.31),F=(Oe*$n((Ft-1.24)/.089)+it*$n((Ft-1.035)/.085)+qe*$n((Ft-.88)/.085))*gn,yn=Lt*$n((Ft-.51)/.25)*gn;vt.setXYZ(ft,Rt*(1+F+be*$n((Ft-1.35)/.09)*Pe.smoothstep(Math.abs(Rt),.06,.15))+yn*(Rt-Math.sign(Rt)*.094),Ft,mn+(mn-.023)*(F+yn))}vt.needsUpdate=!0}}for(let[be,Oe,it,qe]of _)be[Oe]=qe*(it===7?N.pucker??0:it===8?N.round??0:it===9?N.spread??0:it===10?N.squint??0:C[it]);for(let be of A){let Oe=be.morphTargetInfluences;Oe[0]=ee,Oe[1]=Re,Oe[2]=K,Oe[3]=re}let De=Math.sin(2*Math.PI*G),lt=N.move==="Walk"?De*.28:0;v("Head",0,(Y-.5)*.72,(te-.5)*.42),v("Spine1",0,N.move==="Sway"?.12*De:0,0);for(let[be,Oe]of[["Left",1],["Right",-1]])v(be+"Eye",0,N.gaze,0),v(be+"UpLeg",Oe*lt,0,0),v(be+"Leg",Math.max(0,-Oe*lt)*.92,0,0),v(be+"Arm",-Oe*lt,0,Oe*(N.move==="Reach"?ce*.85:0)),v(be+"ForeArm",0,0,Oe*(N.move==="Reach"?ce*.57:0));if(X.hasMotion?.(N.move)&&(X.playing=!0,X.playMotion(N.move,G,N.dt,N.phase),m.get("Head")[0].rotateY((Y-.5)*.72).rotateZ((te-.5)*.42),N.move==="Sing"&&N.pucker==null))for(let[Oe,it,qe,Lt]of _)qe===2&&(Oe[it]=Lt*(.18+.22*Math.sin(15*G)**2));X.seatFit?.(N.move==="SitIdle")}};return typeof s=="string"&&await qm(X,s),X}function GS(s,e,t){let n=e%2===0,i=document.createElement("canvas");i.width=i.height=512;let r=i.getContext("2d");r.fillStyle=t?"#d2e4ec":"#fffafa",r.fillRect(0,0,512,512),r.fillStyle=n?"#153f4a":"#182649",r.textAlign="center",t||r.fillRect(0,0,512,27);for(let c of[0,256])r.save(),r.translate(c+128,0),r.font="italic bold 48px Georgia",r.fillText(c?"STUDIO":"Stadium",0,181,127),r.fillRect(-59,194,118,4),r.fillStyle=n?"#157566":"#c84a31",r.font="bold "+(c?100:38)+"px system-ui",r.fillText(String(e).padStart(2,"0"),c?0:37,c?299:242),r.restore();let o=s.geometry.attributes.position,a=s.geometry.attributes.uv,l=s.geometry.boundingBox;for(let c=0;c<o.count;c++){let h=o.getZ(c)>.01,u=o.getX(c),d=(o.getY(c)-l.min.y)/(l.max.y-l.min.y);if(!t&&d<.18&&(o.setY(c,o.getY(c)-.032*(1-d/.18)),o.setX(c,u*1.032),o.setZ(c,o.getZ(c)*1.045)),t){let f=Pe.clamp(u,-.23,.23);a.setXY(c,h?.25+f:.75-f,Math.abs(u)>.155?.94:d);continue}a.setXY(c,(h?.25:.75)+Pe.clamp(h?u:-u,-.235,.235),Math.abs(u)>.177&&d<.61?.99:d)}s.material.map=new Co(i),s.material.map.colorSpace=st,s.material.color.set(16777215)}function VS(s,e){let t=new Set(e.filter(n=>n.isMesh).flatMap(n=>Object.values(n.material)).filter(n=>n?.isTexture).map(n=>n.source));for(let{material:n}of s.filter(i=>i.isMesh))for(let[i,r]of Object.entries(n))!r?.isTexture||t.has(r.source)||(r.dispose(),r.image?.close?.(),n[i]=null)}async function ha(s,e={}){let{id:t,suffix:n,alt:i,kit:r,family:o,hair:a}=es(s);if((o==="male"||t==="f01")&&e.outfit&&e.outfit!==r&&e.haircut&&e.haircut!==a){let x=await $r(i+n+".glb");return x.applyStyle(e),x}let l=await $r(s),c=e.outfit||r,h=e.haircut||l.model.children.find(x=>x.name.startsWith("mesh_hair-")).name.slice(10);if(c===r&&l.model.getObjectByName("mesh_hair-"+h))return l.applyStyle(e),l;let u=new Map,d=[];async function f(x){return x===t?l:(u.has(x)||u.set(x,await $r(x+n+".glb")),u.get(x))}let p=l.dispose;l.dispose=()=>{for(let x of u.values())x.dispose();p()};try{let x=await f(c===r?t:i),m=await f(l.model.getObjectByName("mesh_hair-"+h)?t:i),g=l.model.getObjectByName("mesh_body"),M=g.skeleton,v=[];for(let[y,b]of[[x,/^mesh_(body$|tee-|leggings-|shorts-|base-shorts|jeans-|sneakers-)/],[m,/^mesh_hair-/]])if(y!==l)for(let I of y.model.children.filter(R=>b.test(R.name))){let R=I.clone(),P=R.name.split("-")[0],B=l.model.children.find(U=>U.name.split("-")[0]===P||/^mesh_(leggings|shorts|base-shorts|jeans)/.test(R.name)&&/^mesh_(leggings|shorts|base-shorts|jeans)/.test(U.name));if(!B||R.skeleton.bones.some((U,k)=>M.bones[k].name!==U.name))throw Error("Incompatible wardrobe");d.push([R,I]),l.replaceSurface(B,R),l.model.remove(B),l.model.add(R),v.push(B),R.bind(M,B.bindMatrix)}VS([...v,...Array.from(u.values(),y=>y.model.children).flat()],l.model.children);let _=l.fit,A=l.applyStyle,S;return l.fit=y=>{let b=JSON.stringify([y,l.portrait]);if(S!==b){S=b;for(let I of u.values())I.fit(y);_(y);for(let[I,R]of d){if(o==="male")continue;let P=R.skeleton,B=M.boneInverses.map((Y,te)=>new D().setFromMatrixPosition(Y.clone().invert()).sub(new D().setFromMatrixPosition(P.boneInverses[te].clone().invert()))),U=I.geometry,{position:k,skinIndex:z,skinWeight:X}=U.attributes,C=new D,G=l.model.getObjectByName("mesh_head").geometry.boundingBox,N=I.name==="mesh_body",K=I.name.startsWith("mesh_hair-"),ee=g.geometry.attributes.position,re=G.min.y,Re=[];if(N)for(let Y=0;Y<ee.count;Y++)ee.getY(Y)>re-.04&&Math.abs(ee.getX(Y))<.095&&Re.push(Y);for(let Y=0;Y<k.count;Y++){C.fromBufferAttribute(k,Y);for(let te=0;te<4;te++)C.addScaledVector(B[z.getComponent(Y,te)],X.getComponent(Y,te));if(N&&C.y>re-.035&&Math.abs(C.x)<.09){let te=4e-4,ce=-1;for(let Se of Re){let ae=(ee.getX(Se)-C.x)**2+(ee.getY(Se)-C.y)**2+(ee.getZ(Se)-C.z)**2;ae<te&&(te=ae,ce=Se)}if(ce!==-1){let Se=Pe.smoothstep(C.y-re,-.035,0);C.lerp(new D().fromBufferAttribute(ee,ce),Se)}}if(K){let te=Pe.smoothstep(C.y-re,.05,.18);C.x*=1+.035*te,C.y+=.006*te,C.z+=(C.z-.04)*.035*te}k.setXYZ(Y,C.x,C.y,C.z)}k.needsUpdate=!0,U.computeBoundingBox(),U.computeBoundingSphere()}l.refreshSeat()}},l.applyStyle=y=>{A(y);for(let b of u.values())b.applyStyle(y)},l.applyStyle(e),l}catch(x){throw l.dispose(),x}}Zt();Zt();var sg={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},Rs=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new cd(e)}),this.register(function(e){return new hd(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new md(e)}),this.register(function(e){return new gd(e)}),this.register(function(e){return new yd(e)}),this.register(function(e){return new ud(e)}),this.register(function(e){return new dd(e)}),this.register(function(e){return new fd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new _d(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new Sd(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,i){let r=new ld,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(e,t,i).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,i,r,t)})}},rt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},rd="KHR_mesh_quantization",Wn={};Wn[gt]=rt.NEAREST;Wn[Ts]=rt.NEAREST_MIPMAP_NEAREST;Wn[Js]=rt.NEAREST_MIPMAP_LINEAR;Wn[Dt]=rt.LINEAR;Wn[Vr]=rt.LINEAR_MIPMAP_NEAREST;Wn[Zn]=rt.LINEAR_MIPMAP_LINEAR;Wn[en]=rt.CLAMP_TO_EDGE;Wn[kn]=rt.REPEAT;Wn[fs]=rt.MIRRORED_REPEAT;var rg={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},HS=new Me,og=12,WS=1179937895,XS=2,ag=8,qS=1313821514,YS=5130562;function ns(s,e){return s.length===e.length&&s.every(function(t,n){return t===e[n]})}function jS(s){return new TextEncoder().encode(s).buffer}function KS(s){return ns(s.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function ZS(s,e,t){let n={min:new Array(s.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(s.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let i=e;i<e+t;i++)for(let r=0;r<s.itemSize;r++){let o;s.itemSize>4?o=s.array[i*s.itemSize+r]:(r===0?o=s.getX(i):r===1?o=s.getY(i):r===2?o=s.getZ(i):r===3&&(o=s.getW(i)),s.normalized===!0&&(o=Pe.normalize(o,s.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function lg(s){return Math.ceil(s/4)*4}function od(s,e=0){let t=lg(s.byteLength);if(t!==s.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(s)),e!==0)for(let i=s.byteLength;i<t;i++)n[i]=e;return n.buffer}return s}function ad(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function JS(s,e){if(typeof OffscreenCanvas<"u"&&s instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),s.convertToBlob({type:e,quality:t})}else return new Promise(t=>s.toBlob(t,e))}var ld=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let i=this,r=i.buffers,o=i.json;n=i.options;let a=i.extensionsUsed,l=i.extensionsRequired,c=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(l);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let d=new FileReader;d.readAsArrayBuffer(c),d.onloadend=function(){let f=od(d.result),p=new DataView(new ArrayBuffer(ag));p.setUint32(0,f.byteLength,!0),p.setUint32(4,YS,!0);let x=od(jS(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(ag));m.setUint32(0,x.byteLength,!0),m.setUint32(4,qS,!0);let g=new ArrayBuffer(og),M=new DataView(g);M.setUint32(0,WS,!0),M.setUint32(4,XS,!0);let v=og+m.byteLength+x.byteLength+p.byteLength+f.byteLength;M.setUint32(8,v,!0);let _=new Blob([g,m,x,p,f],{type:"application/octet-stream"}),A=new FileReader;A.readAsArrayBuffer(_),A.onloadend=function(){t(A.result)}}}else if(o.buffers&&o.buffers.length>0){let d=new FileReader;d.readAsDataURL(c),d.onloadend=function(){let f=d.result;o.buffers[0].uri=f,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,i=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&r.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in r.gltfExtensions)t.extensions[o]=r.gltfExtensions[o],i[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(t.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let i=new Map;i.set(!0,this.uid++),i.set(!1,this.uid++),this.uids.set(e,i)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new D;for(let i=0,r=e.count;i<r;i++)if(Math.abs(n.fromBufferAttribute(e,i).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),i=new D;for(let r=0,o=n.count;r<o;r++)i.fromBufferAttribute(n,r),i.x===0&&i.y===0&&i.z===0?i.setX(1):i.normalize(),n.setXYZ(r,i.x,i.y,i.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,i={};(t.offset.x!==0||t.offset.y!==0)&&(i.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(i.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(i.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=i,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(f){return f.colorSpace===st?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}e instanceof ys&&(e=await this.decompressTextureAsync(e)),t instanceof ys&&(t=await this.decompressTextureAsync(t));let i=e?e.image:null,r=t?t.image:null,o=Math.max(i?i.width:0,r?r.width:0),a=Math.max(i?i.height:0,r?r.height:0),l=ad();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let h=c.getImageData(0,0,o,a);if(i){c.drawImage(i,0,0,o,a);let f=n(e),p=c.getImageData(0,0,o,a).data;for(let x=2;x<p.length;x+=4)h.data[x]=f(p[x]/256)*256}if(r){c.drawImage(r,0,0,o,a);let f=n(t),p=c.getImageData(0,0,o,a).data;for(let x=1;x<p.length;x+=4)h.data[x]=f(p[x]/256)*256}c.putImageData(h,0,0);let d=(e||t).clone();return d.source=new zi(l),d.colorSpace=hi,d.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),d}async buildNormalMapTextureAsync(e,t,n){e instanceof ys&&(e=await this.decompressTextureAsync(e));let i=e.image,r=ad();r.width=i.width,r.height=i.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),l=a.data;for(let h=0;h<l.length;h+=4)t&&(l[h+0]=255-l[h+0]),n&&(l[h+1]=255-l[h+1]);o.putImageData(a,0,0);let c=e.clone();return c.source=new zi(r),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,i,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case rt.BYTE:case rt.UNSIGNED_BYTE:a=1;break;case rt.SHORT:case rt.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;r===rt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=lg(i*l),h=new DataView(new ArrayBuffer(c)),u=0;for(let p=n;p<n+i;p++){for(let x=0;x<e.itemSize;x++){let m;e.itemSize>4?m=e.array[p*e.itemSize+x]:(x===0?m=e.getX(p):x===1?m=e.getY(p):x===2?m=e.getZ(p):x===3&&(m=e.getW(p)),e.normalized===!0&&(m=Pe.normalize(m,e.array))),t===rt.FLOAT?h.setFloat32(u,m,!0):t===rt.INT?h.setInt32(u,m,!0):t===rt.UNSIGNED_INT?h.setUint32(u,m,!0):t===rt.SHORT?h.setInt16(u,m,!0):t===rt.UNSIGNED_SHORT?h.setUint16(u,m,!0):t===rt.BYTE?h.setInt8(u,m):t===rt.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%l!==0&&(u+=l-u%l)}let d={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(d.target=r),r===rt.ARRAY_BUFFER&&(d.byteStride=l),this.byteOffset+=c,o.bufferViews.push(d),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(i){let r=new FileReader;r.readAsArrayBuffer(e),r.onloadend=function(){let o=od(r.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,i(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,i){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=rt.FLOAT;else if(e.array.constructor===Int32Array)a=rt.INT;else if(e.array.constructor===Uint32Array)a=rt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=rt.SHORT;else if(e.array.constructor===Uint16Array)a=rt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=rt.BYTE;else if(e.array.constructor===Uint8Array)a=rt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(i===void 0||i===1/0)&&(i=e.count),i===0)return null;let l=ZS(e,n,i),c;t!==void 0&&(c=e===t.index?rt.ELEMENT_ARRAY_BUFFER:rt.ARRAY_BUFFER);let h=this.processBufferView(e,a,n,i,c),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:i,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(e,t,n,i="image/png"){if(e!==null){let r=this,o=r.cache,a=r.json,l=r.options,c=r.pending;o.images.has(e)||o.images.set(e,{});let h=o.images.get(e),u=i+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let d={mimeType:i},f=ad();f.width=Math.min(e.width,l.maxTextureSize),f.height=Math.min(e.height,l.maxTextureSize);let p=f.getContext("2d",{willReadFrequently:!0});if(n===!0&&(p.translate(0,f.height),p.scale(1,-1)),e.data!==void 0){t!==Pn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let g=0;g<m.length;g+=4)m[g+0]=e.data[g+0],m[g+1]=e.data[g+1],m[g+2]=e.data[g+2],m[g+3]=e.data[g+3];p.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)p.drawImage(e,0,0,f.width,f.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(JS(f,i).then(m=>r.processBufferViewImage(m)).then(m=>{d.bufferView=m})):d.uri=Ar.getDataURL(f,i);let x=a.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Wn[e.magFilter],minFilter:Wn[e.minFilter],wrapS:Wn[e.wrapS],wrapT:Wn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,i=this.cache,r=this.json;if(i.textures.has(e))return i.textures.get(e);r.textures||(r.textures=[]),e instanceof ys&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,o),l={sampler:this.processSampler(e)};o==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=a,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(e,l)});let c=r.textures.push(l)-1;return i.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,i=this.json,r=t!==void 0&&t.hasAttribute("tangent"),o=e.normalMap?e.uuid+":"+r:e.uuid;if(n.materials.has(o))return n.materials.get(o);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;i.materials||(i.materials=[]);let a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(ns(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let h=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),a.pbrMetallicRoughness.metallicRoughnessTexture=u}if(e.map){let h={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(h,e.map),a.pbrMetallicRoughness.baseColorTexture=h}if(e.emissive){let h=e.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let d={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(d,e.emissiveMap),a.emissiveTexture=d}}if(e.normalMap){let h=e.normalScale,u=h.x<0,d=r?h.y<0:h.y>0,f=e.normalMap;if(u||d){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let x=n.normalMaps.get(e.normalMap),m=`${u}:${d}`;x[m]===void 0&&(x[m]=await this.buildNormalMapTextureAsync(e.normalMap,u,d)),f=x[m]}let p={index:await this.processTextureAsync(f),texCoord:e.normalMap.channel};Math.abs(h.x)!==1&&(p.scale=Math.abs(h.x)),this.applyTextureTransform(p,e.normalMap),a.normalTexture=p}if(e.aoMap){let h={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(h.strength=e.aoMapIntensity),this.applyTextureTransform(h,e.aoMap),a.occlusionTexture=h}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===un&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(e,a)});let c=i.materials.push(a)-1;return n.materials.set(o,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,i=[e.geometry.uuid];if(Array.isArray(e.material))for(let _=0,A=e.material.length;_<A;_++)i.push(e.material[_].uuid);else i.push(e.material.uuid);let r=i.join(":");if(t.meshes.has(r))return t.meshes.get(r);let o=e.geometry,a;e.isLineSegments?a=rt.LINES:e.isLineLoop?a=rt.LINE_LOOP:e.isLine?a=rt.LINE_STRIP:e.isPoints?a=rt.POINTS:a=e.material.wireframe?rt.LINES:rt.TRIANGLES;let l={},c={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},f=o.getAttribute("normal");f!==void 0&&!this.isNormalizedNormalAttribute(f)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(f)));let p=null;for(let _ in o.attributes){if(_.slice(0,5)==="morph")continue;let A=o.attributes[_];if(_=d[_]||_.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(_)&&!_.startsWith("_")&&(_="_"+_),t.attributes.has(this.getUID(A))){c[_]=t.attributes.get(this.getUID(A));continue}p=null;let y=A.array;_==="JOINTS_0"&&!(y instanceof Uint16Array)&&!(y instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),p=Rs.Utils.toTypedBufferAttribute(A,Uint16Array)):(y instanceof Uint32Array||y instanceof Int32Array)&&!_.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${_}" converted to type FLOAT.`),p=Rs.Utils.toTypedBufferAttribute(A,Float32Array));let b=this.processAccessor(p||A,o);b!==null&&(_.startsWith("_")||this.detectMeshQuantization(_,A),c[_]=b,t.attributes.set(this.getUID(A),b))}if(f!==void 0&&o.setAttribute("normal",f),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let _=[],A=[],S={};if(e.morphTargetDictionary!==void 0)for(let y in e.morphTargetDictionary)S[e.morphTargetDictionary[y]]=y;for(let y=0;y<e.morphTargetInfluences.length;++y){let b={},I=!1;for(let R in o.morphAttributes){if(R!=="position"&&R!=="normal"){I||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),I=!0);continue}let P=o.morphAttributes[R][y],B=R.toUpperCase(),U=o.attributes[R];if(t.attributes.has(this.getUID(P,!0))){b[B]=t.attributes.get(this.getUID(P,!0));continue}let k=P.clone();if(!o.morphTargetsRelative)for(let z=0,X=P.count;z<X;z++)for(let C=0;C<P.itemSize;C++)C===0&&k.setX(z,P.getX(z)-U.getX(z)),C===1&&k.setY(z,P.getY(z)-U.getY(z)),C===2&&k.setZ(z,P.getZ(z)-U.getZ(z)),C===3&&k.setW(z,P.getW(z)-U.getW(z));b[B]=this.processAccessor(k,o),t.attributes.set(this.getUID(U,!0),b[B])}u.push(b),_.push(e.morphTargetInfluences[y]),e.morphTargetDictionary!==void 0&&A.push(S[y])}l.weights=_,A.length>0&&(l.extras={},l.extras.targetNames=A)}let x=Array.isArray(e.material);if(x&&o.groups.length===0)return null;let m=!1;if(x&&o.index===null){let _=[];for(let A=0,S=o.attributes.position.count;A<S;A++)_[A]=A;o.setIndex(_),m=!0}let g=x?e.material:[e.material],M=x?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let _=0,A=M.length;_<A;_++){let S={mode:a,attributes:c};if(this.serializeUserData(o,S),u.length>0&&(S.targets=u),o.index!==null){let b=this.getUID(o.index);(M[_].start!==void 0||M[_].count!==void 0)&&(b+=":"+M[_].start+":"+M[_].count),t.attributes.has(b)?S.indices=t.attributes.get(b):(S.indices=this.processAccessor(o.index,o,M[_].start,M[_].count),t.attributes.set(b,S.indices)),S.indices===null&&delete S.indices}let y=await this.processMaterialAsync(g[M[_].materialIndex],o);y!==null&&(S.material=y),h.push(S)}m===!0&&o.setIndex(null),l.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(_){_.writeMesh&&_.writeMesh(e,l)});let v=n.meshes.push(l)-1;return t.meshes.set(r,v),v}detectMeshQuantization(e,t){if(this.extensionsUsed[rd])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let i=e.split("_",1)[0];sg[i]&&sg[i].includes(n)&&(this.extensionsUsed[rd]=!0,this.extensionsRequired[rd]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,i={type:n?"orthographic":"perspective"};return n?i.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:i.perspective={aspectRatio:e.aspect,yfov:Pe.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(i.name=e.name),t.cameras.push(i)-1}processAnimation(e,t){let n=this.json,i=this.nodeMap;n.animations||(n.animations=[]),e=Rs.Utils.mergeMorphTargetTracks(e.clone(),t);let r=e.tracks,o=[],a=[];for(let c=0;c<r.length;++c){let h=r[c],u=tt.parseTrackName(h.name),d=tt.findNode(t,u.nodeName),f=rg[u.propertyName];if(u.objectName==="bones"&&(d.isSkinnedMesh===!0?d=d.skeleton.getBoneByName(u.objectIndex):d=void 0),!d||!f){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let p=1,x=h.values.length/h.times.length;f===rg.morphTargetInfluences&&(x/=d.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",x/=3):h.getInterpolation()===Bi?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new mt(h.times,p)),output:this.processAccessor(new mt(h.values,x)),interpolation:m}),o.push({sampler:a.length-1,target:{node:i.get(d),path:f}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,i=t.nodes[n.get(e)],r=e.skeleton;if(r===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(r.bones.length*16),c=new ge;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),c.copy(r.boneInverses[u]),c.multiply(e.bindMatrix).toArray(l,u*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new mt(l,16)),joints:a,skeleton:n.get(o)}),i.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,i=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let r={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();ns(a,[0,0,0,1])||(r.rotation=a),ns(l,[0,0,0])||(r.translation=l),ns(c,[1,1,1])||(r.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),KS(e.matrix)===!1&&(r.matrix=e.matrix.elements);if(e.name!==""&&(r.name=String(e.name)),this.serializeUserData(e,r),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(r.mesh=a)}else e.isCamera&&(r.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(r)-1;if(i.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let h=e.children[l];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,r)}),o}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,i=this.nodeMap,r=e.pivot,o={},a=e.quaternion.toArray(),l=[e.position.x+r.x,e.position.y+r.y,e.position.z+r.z],c=e.scale.toArray();ns(a,[0,0,0,1])||(o.rotation=a),ns(l,[0,0,0])||(o.translation=l),ns(c,[1,1,1])||(o.scale=c),o.extras={pivot:r.toArray()},e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o);let h=t.nodes.push(o)-1;i.set(e,h);let u={},d=[-r.x,-r.y,-r.z];if(ns(d,[0,0,0])||(u.translation=d),e.isMesh||e.isLine||e.isPoints){let x=await this.processMeshAsync(e);x!==null&&(u.mesh=x)}else e.isCamera&&(u.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let p=[t.nodes.push(u)-1];if(e.children.length>0){let x=[];for(let m=0,g=e.children.length;m<g;m++){let M=e.children[m];if(M.visible||n.onlyVisible===!1){let v=await this.processNodeAsync(M);v!==null&&x.push(v)}}x.length>0&&(u.children=x)}return o.children=p,await this._invokeAllAsync(function(x){x.writeNode&&x.writeNode(e,o)}),h}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let i={};e.name!==""&&(i.name=e.name),t.scenes.push(i);let r=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&r.push(c)}}r.length>0&&(i.nodes=r),this.serializeUserData(e,i)}async processObjectsAsync(e){let t=new ps;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(i){i.beforeParse&&i.beforeParse(e)});let n=[];for(let i=0;i<e.length;i++)e[i]instanceof ps?await this.processSceneAsync(e[i]):n.push(e[i]);n.length>0&&await this.processObjectsAsync(n);for(let i=0;i<this.skins.length;++i)this.processSkin(this.skins[i]);if(e.length===1)for(let i=0;i<t.animations.length;++i)this.processAnimation(t.animations[i],e[0]);else for(let i=0;i<e.length;i++){let r=t.animations[i]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],e[i])}await this._invokeAllAsync(function(i){i.afterParse&&i.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},cd=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,i=n.json,r=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(i.extensions=i.extensions||{},i.extensions[this.name]={lights:[]},r[this.name]=!0);let a=i.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},hd=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let i=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},i[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},ud=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),r.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},dd=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let i=this.writer.extensionsUsed,r={};r.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},fd=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=e.iridescenceIOR,r.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},pd=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),r.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},md=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,i=n.extensionsUsed,r={};if(r.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),r.thicknessTexture=o}e.attenuationDistance!==1/0&&(r.attenuationDistance=e.attenuationDistance),r.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},gd=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let i=this.writer.extensionsUsed,r={};r.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},yd=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(HS)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),r.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),r.specularColorTexture=o}r.specularFactor=e.specularIntensity,r.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},xd=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=e.sheenRoughness,r.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},_d=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(o,e.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=e.anisotropy,r.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},vd=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let i=this.writer.extensionsUsed,r={};r.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Md=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,i=n.extensionsUsed,r={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),r.bumpTexture=o}r.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=r,i[this.name]=!0}},Sd=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,i=e,r=new Float32Array(i.count*3),o=new Float32Array(i.count*4),a=new Float32Array(i.count*3),l=i.instanceColor?new Float32Array(i.count*3):null,c=new ge,h=new D,u=new Ue,d=new D,f=new Me;for(let x=0;x<i.count;x++)i.getMatrixAt(x,c),c.decompose(h,u,d),h.toArray(r,x*3),u.toArray(o,x*4),d.toArray(a,x*3),l!==null&&(i.getColorAt(x,f),f.toArray(l,x*3));let p={TRANSLATION:n.processAccessor(new mt(r,3)),ROTATION:n.processAccessor(new mt(o,4)),SCALE:n.processAccessor(new mt(a,3))};l!==null&&(p._COLOR_0=n.processAccessor(new mt(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:p},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};Rs.Utils={insertKeyframe:function(s,e){let n=s.getValueSize(),i=new s.TimeBufferType(s.times.length+1),r=new s.ValueBufferType(s.values.length+n),o=s.createInterpolant(new s.ValueBufferType(n)),a;if(s.times.length===0){i[0]=e;for(let l=0;l<n;l++)r[l]=0;a=0}else if(e<s.times[0]){if(Math.abs(s.times[0]-e)<.001)return 0;i[0]=e,i.set(s.times,1),r.set(o.evaluate(e),0),r.set(s.values,n),a=0}else if(e>s.times[s.times.length-1]){if(Math.abs(s.times[s.times.length-1]-e)<.001)return s.times.length-1;i[i.length-1]=e,i.set(s.times,0),r.set(s.values,0),r.set(o.evaluate(e),s.values.length),a=i.length-1}else for(let l=0;l<s.times.length;l++){if(Math.abs(s.times[l]-e)<.001)return l;if(s.times[l]<e&&s.times[l+1]>e){i.set(s.times.slice(0,l+1),0),i[l+1]=e,i.set(s.times.slice(l+1),l+2),r.set(s.values.slice(0,(l+1)*n),0),r.set(o.evaluate(e),(l+1)*n),r.set(s.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return s.times=i,s.values=r,a},mergeMorphTargetTracks:function(s,e){let t=[],n={},i=s.tracks;for(let r=0;r<i.length;++r){let o=i[r],a=tt.parseTrackName(o.name),l=tt.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(ki)}let c=l.morphTargetInfluences.length,h=l.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[l.uuid]===void 0){u=o.clone();let f=new u.ValueBufferType(c*u.times.length);for(let p=0;p<u.times.length;p++)f[p*c+h]=u.values[p];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=f,n[l.uuid]=u,t.push(u);continue}let d=o.createInterpolant(new o.ValueBufferType(1));u=n[l.uuid];for(let f=0;f<u.times.length;f++)u.values[f*c+h]=d.evaluate(u.times[f]);for(let f=0;f<o.times.length;f++){let p=this.insertKeyframe(u,o.times[f]);u.values[p*c+h]=o.values[f]}}return s.tracks=t,s},toTypedBufferAttribute:function(s,e){let t=new mt(new e(s.count*s.itemSize),s.itemSize,!1);if(!s.normalized&&!s.isInterleavedBufferAttribute)return t.array.set(s.array),t;for(let n=0,i=s.count;n<i;n++)for(let r=0;r<s.itemSize;r++)t.setComponent(n,r,s.getComponent(n,r));return t}};Zt();function cg(s){s.updateMatrixWorld(!0);for(let[t,n]of[["Left",1],["Right",-1]])for(let[i,r]of[["Arm","ForeArm"],["ForeArm","Hand"],["Hand","HandMiddle1"]]){let o=s.getObjectByName(t+i),a=s.getObjectByName(t+r).getWorldPosition(new D).sub(o.getWorldPosition(new D)).normalize(),l=o.parent.getWorldQuaternion(new Ue),c=new Ue().setFromUnitVectors(a,new D(n,0,0));o.quaternion.premultiply(l.clone().invert().multiply(c).multiply(l)),s.updateMatrixWorld(!0)}let e=new Set;s.traverse(t=>{if(!t.isSkinnedMesh)return;e.add(t.skeleton);let n=t.geometry,i=n.attributes.position,r=new D;for(let o=0;o<i.count;o++)t.applyBoneTransform(o,r.fromBufferAttribute(i,o)),i.setXYZ(o,r.x,r.y,r.z);if(/^mesh_(tee-|body)/.test(t.name)&&n.computeVertexNormals(),t.material.normalMap&&n.index&&n.attributes.uv){n.computeTangents();let{normal:o,tangent:a}=n.attributes,l=new D;for(let c=0;c<a.count;c++)r.fromBufferAttribute(a,c).lengthSq()>.999||(r.fromBufferAttribute(o,c),Math.abs(r.x)<.9?l.set(1,0,0):l.set(0,0,1),l.cross(r).normalize(),a.setXYZW(c,l.x,l.y,l.z,1))}n.computeBoundingBox(),n.computeBoundingSphere()});for(let t of e)t.calculateInverses()}function $S(s,e){let t={},n={};function i(r,o){let a=s.nodes.findIndex(l=>l.name===o);if(a<0)throw Error("Missing "+o);t[r]={node:a}}for(let[r,o]of Object.entries({hips:"Hips",spine:"Spine",chest:"Spine1",upperChest:"Spine2",neck:"Neck",head:"Head"}))i(r,o);for(let r of["Left","Right"]){let o=r.toLowerCase();for(let[a,l]of Object.entries({Eye:"Eye",Shoulder:"Shoulder",UpperArm:"Arm",LowerArm:"ForeArm",Hand:"Hand",UpperLeg:"UpLeg",LowerLeg:"Leg",Foot:"Foot",Toes:"ToeBase"}))i(o+a,r+l);for(let a of["Thumb","Index","Middle","Ring","Little"])(a==="Thumb"?["Metacarpal","Proximal","Distal"]:["Proximal","Intermediate","Distal"]).forEach((c,h)=>i(o+a+c,r+"Hand"+(a==="Little"?"Pinky":a)+(h+1)))}for(let[r,o]of Object.entries({blink:{eyeBlinkLeft:1,eyeBlinkRight:1},blinkLeft:{eyeBlinkLeft:1},blinkRight:{eyeBlinkRight:1},happy:{mouthSmileLeft:.88,mouthSmileRight:.88,eyeSquintLeft:.24,eyeSquintRight:.24},aa:{jawOpen:.65,mouthOpenLips:.45},ih:{mouthStretchLeft:.45,mouthStretchRight:.45,jawOpen:.18},ou:{mouthPucker:.72,jawOpen:.21},ee:{mouthSmileLeft:.37,mouthSmileRight:.37,mouthOpenLips:.23},oh:{mouthFunnel:.64,jawOpen:.43}})){let a=[];if(s.nodes.forEach((l,c)=>{s.meshes[l.mesh]?.extras?.targetNames?.forEach((u,d)=>{o[u]&&a.push({node:c,index:d,weight:o[u]})})}),!a.length)throw Error("Missing expression "+r);n[r]={morphTargetBinds:a}}return{specVersion:"1.0",meta:{name:e,authors:["Bui Cong Nguyen"],licenseUrl:"https://vrm.dev/licenses/1.0/",avatarPermission:"everyone",commercialUsage:"personalNonProfit",allowRedistribution:!1,modification:"allowModification",otherLicenseUrl:"https://buicongnguyen.github.io/human-studio-community/EXPORT_LICENSE.md"},humanoid:{humanBones:t},expressions:{preset:n}}}function hg(s,e){let t=s.slice(0,20),n=new DataView(t),i=20+n.getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(s,20,i-20))),o=r.scenes[r.scene??0].nodes,a=r.nodes[o[0]];a.children&&!a.matrix&&!a.rotation&&!a.translation&&!a.scale&&(a.children=a.children.filter(h=>r.nodes[h].skin===void 0?!0:(o.push(h),!1))),(r.extensionsUsed??=[]).push("VRMC_vrm"),(r.extensions??={}).VRMC_vrm=$S(r,e);let l=new TextEncoder().encode(JSON.stringify(r)),c=new Uint8Array(Math.ceil(l.length/4)*4).fill(32);return c.set(l),n.setUint32(8,s.byteLength-i+20+c.length,!0),n.setUint32(12,c.length,!0),new Blob([t,c,new Uint8Array(s,i)],{type:"model/gltf-binary"})}var bd=["smile","blink","jaw","brow","turn","tilt","wave"];function Qr(s){if(s?.format!=="hs-motion/1"||!Array.isArray(s.keys)||s.keys.length<2||s.keys.length>241)throw Error("Expected a 4-second Human Studio motion file.");let e=-1;for(let t of s.keys){if(!Array.isArray(t)||t.length!==bd.length+1||!t.every(Number.isFinite)||t[0]<=e||t[0]>4||t.slice(1).some(n=>n<0||n>1))throw Error("Invalid keyframe.");e=t[0]}if(s.keys[0][0]!==0||e!==4)throw Error("Missing endpoints.");return{format:"hs-motion/1",keys:s.keys.map(t=>t.slice())}}function Cc(s,e){e=Math.min(4,Math.max(0,e));let t=Math.max(1,s.findIndex(o=>o[0]>=e)),n=s[t-1],i=s[t];if(e===i[0])return i.slice(1);let r=(e-n[0])/(i[0]-n[0]);return n.slice(1).map((o,a)=>o+(i[a+1]-o)*r*r*(3-2*r))}function ug(s,e,t){let n=[Math.round(100*e)/100,...t],i=s.findIndex(r=>r[0]>=n[0]);if(i<0)throw Error("Outside timeline.");s.splice(i,+(s[i][0]===n[0]),n)}var ua=[[0,.23,0,0,.3,.48,.5,.08],[.43,.42,.02,.03,.53,.66,.55,.32],[.65,.46,1,0,.54,.65,.56,.56],[.78,.64,0,.37,.72,.64,.6,.83],[1.22,.96,0,.82,.84,.49,.76,1],[1.56,.9,.05,.28,.73,.44,.72,.78],[2,.98,.07,.58,.64,.43,.65,.99],[2.4,.89,0,.13,.56,.45,.6,.79],[2.82,.93,.03,.34,.57,.5,.4,1],[3.24,.78,0,.04,.49,.54,.38,.42],[3.42,.68,1,.02,.49,.53,.4,.25],[3.59,.5,0,0,.46,.51,.45,.16],[4,.23,0,0,.3,.48,.5,.08]],dg=[[0,.24,0,0,.26,.5,.5,0],[.66,.09,0,.3,.85,.27,.75,.06],[1.2,.12,.05,.48,1,.2,.84,.08],[1.49,.1,1,.1,.42,.32,.72,.07],[1.63,.26,0,.03,.48,.45,.57,.02],[2.3,.87,0,.16,.6,.76,.3,.16],[3,.92,0,.58,.79,.7,.39,.14],[4,.24,0,0,.26,.5,.5,0]],wd={Neutral:[0,0,0,0],Friendly:[.37,0,.03,.08],Happy:[.68,.15,.24,.1],Curious:[.14,0,.06,.42],Surprised:[0,0,.55,.76],Blink:[0,1,0,0]};function fg(s,e){return[...wd[s],...e.slice(4)]}function Ic(s,e){let t=document.createElement("a");t.href=URL.createObjectURL(s),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function pg({src:s,profile:e,style:t,move:n,gaze:i,keys:r,animated:o,vrm:a=!1}){if(!es(s)?.public||n==="Custom")throw Error("Unsupported model or action");let l=await ha(s,t);try{let c=l.model,h=[];if(l.fit(e),l.applyStyle(t),o){let d=[];c.traverse(g=>{g.isBone&&d.push([g,"quaternion",nn,[]]),g.name==="Hips"&&d.push([g,"position",Rn,[]]),g.morphTargetInfluences?.length&&d.push([g,"morphTargetInfluences",Vn,[]])});let f=Hn(n)?.seconds??4,p=Math.ceil(f*24),x=[...new Set([...Array.from({length:p+1},(g,M)=>M*f/p),...r.map(g=>g[0]*f/4)].map(Math.fround))].sort((g,M)=>g-M);for(let g of x){l.pose(Cc(r,Math.min(4,g*4/f)),g,{profile:e,gaze:i,move:n,shape:[],mode:"Studio"});for(let[M,v,,_]of d){let A=M[v];Array.isArray(A)?_.push(...A):A.toArray(_,_.length)}}let m=d.map(([g,M,v,_])=>new v(g.uuid+"."+M,x,_));h.push(new hn("Studio "+n,f,m)),c.traverse(g=>g.morphTargetInfluences?.fill(0));for(let[g,M]of l.joints.values())g.quaternion.copy(M);l.joints.get("Hips")[0].position.copy(l.home),c.position.set(0,0,0)}if(c.removeFromParent(),c.updateMatrixWorld(!0),c.userData={studio:"Human Studio Community",action:o?n:"Rest"},o){let d=await fetch("motion-credits.txt");if(!d.ok)throw Error("Missing motion credits");c.userData.credits=await d.text()}a&&cg(c);let u=await new Rs().parseAsync(c,{binary:!0,animations:h,trs:!0});return a?hg(u,"Human Studio "+s.split(".")[0]):new Blob([u],{type:"model/gltf-binary"})}finally{l.dispose()}}var QS=`Language|Langue|\u8A00\u8A9E|\uC5B8\uC5B4|Ng\xF4n ng\u1EEF|Idioma|Idioma|\u8BED\u8A00
Opening {0}\u2026|Ouverture de {0}\u2026|{0} \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026|{0} \uBD88\uB7EC\uC624\uB294 \uC911\u2026|\u0110ang m\u1EDF {0}\u2026|Abriendo {0}\u2026|Abrindo {0}\u2026|\u6B63\u5728\u6253\u5F00 {0}\u2026
Play song|Jouer la chanson|\u66F2\u3092\u518D\u751F|\uB178\uB798 \uC7AC\uC0DD|Ph\xE1t b\xE0i h\xE1t|Reproducir canci\xF3n|Tocar m\xFAsica|\u64AD\u653E\u6B4C\u66F2
Switch theme|Changer de th\xE8me|\u30C6\u30FC\u30DE\u3092\u5207\u308A\u66FF\u3048|\uD14C\uB9C8 \uC804\uD658|\u0110\u1ED5i giao di\u1EC7n|Cambiar tema|Alternar tema|\u5207\u6362\u4E3B\u9898
Workspace|Espace de travail|\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9|\uC791\uC5C5 \uACF5\uAC04|Kh\xF4ng gian l\xE0m vi\u1EC7c|Espacio de trabajo|Espa\xE7o de trabalho|\u5DE5\u4F5C\u533A
Focus viewport|Isoler la vue|\u30D3\u30E5\u30FC\u3092\u62E1\u5927|\uD654\uBA74 \uD655\uB300|Ph\xF3ng to khung xem|Enfocar la vista|Focar na visualiza\xE7\xE3o|\u4E13\u6CE8\u89C6\u56FE
Copy view link without local edits|Copier le lien sans les modifications locales|\u30ED\u30FC\u30AB\u30EB\u306E\u5909\u66F4\u3092\u542B\u3081\u305A\u306B\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC|\uB85C\uCEEC \uC218\uC815\uC744 \uC81C\uC678\uD55C \uB9C1\uD06C \uBCF5\uC0AC|Sao ch\xE9p li\xEAn k\u1EBFt kh\xF4ng k\xE8m ch\u1EC9nh s\u1EEDa c\u1EE5c b\u1ED9|Copiar enlace sin cambios locales|Copiar link sem edi\xE7\xF5es locais|\u590D\u5236\u89C6\u56FE\u94FE\u63A5\uFF0C\u4E0D\u542B\u672C\u5730\u66F4\u6539
Editor tools|Outils|\u7DE8\u96C6\u30C4\u30FC\u30EB|\uD3B8\uC9D1 \uB3C4\uAD6C|C\xF4ng c\u1EE5 ch\u1EC9nh s\u1EEDa|Herramientas|Ferramentas|\u7F16\u8F91\u5DE5\u5177
Character|Personnage|\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC|\uCE90\uB9AD\uD130|Nh\xE2n v\u1EADt|Personaje|Personagem|\u89D2\u8272
View|Vue|\u30D3\u30E5\u30FC|\uBCF4\uAE30|G\xF3c nh\xECn|Vista|Vista|\u89C6\u89D2
Front view|Vue de face|\u6B63\u9762|\uC815\uBA74|Ch\xEDnh di\u1EC7n|Vista frontal|Vista frontal|\u6B63\u9762
Face close-up|Gros plan du visage|\u9854\u3092\u62E1\u5927|\uC5BC\uAD74 \uD655\uB300|C\u1EADn m\u1EB7t|Primer plano|Rosto em close|\u9762\u90E8\u7279\u5199
Alignment grid|Grille d\u2019alignement|\u30B0\u30EA\u30C3\u30C9|\uACA9\uC790|L\u01B0\u1EDBi c\u0103n ch\u1EC9nh|Cuadr\xEDcula|Grade de alinhamento|\u5BF9\u9F50\u7F51\u683C
Save viewport PNG|Enregistrer la vue en PNG|\u30D3\u30E5\u30FC\u3092PNG\u3067\u4FDD\u5B58|\uD654\uBA74\uC744 PNG\uB85C \uC800\uC7A5|L\u01B0u \u1EA3nh PNG|Guardar vista en PNG|Salvar vista em PNG|\u4FDD\u5B58\u89C6\u56FE\u4E3A PNG
Timeline|Chronologie|\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3|\uD0C0\uC784\uB77C\uC778|D\xF2ng th\u1EDDi gian|L\xEDnea de tiempo|Linha do tempo|\u65F6\u95F4\u8F74
Expression timeline ready.|Chronologie des expressions pr\xEAte.|\u8868\u60C5\u306E\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3\u3092\u518D\u751F\u3067\u304D\u307E\u3059\u3002|\uD45C\uC815 \uD0C0\uC784\uB77C\uC778 \uC900\uBE44 \uC644\uB8CC.|\u0110\xE3 s\u1EB5n s\xE0ng ph\xE1t bi\u1EC3u c\u1EA3m.|Secuencia de expresiones lista.|Sequ\xEAncia de express\xF5es pronta.|\u8868\u60C5\u65F6\u95F4\u8F74\u5DF2\u5C31\u7EEA\u3002
Face Fit \xB7 Photo to 3D \u2197|Visage \xB7 Photo en 3D \u2197|\u9854\u5199\u771F\u30923D\u306B \u2197|\uC5BC\uAD74 \uC0AC\uC9C4\uC744 3D\uB85C \u2197|T\u1EA1o m\u1EB7t 3D t\u1EEB \u1EA3nh \u2197|Rostro \xB7 Foto a 3D \u2197|Rosto \xB7 Foto em 3D \u2197|\u4EBA\u8138 \xB7 \u7167\u7247\u8F6C 3D \u2197
Body preset|Pr\xE9r\xE9glage du corps|\u4F53\u578B\u30D7\u30EA\u30BB\u30C3\u30C8|\uCCB4\uD615 \uD504\uB9AC\uC14B|M\u1EABu c\u01A1 th\u1EC3|Tipo de cuerpo|Tipo de corpo|\u4F53\u578B\u9884\u8BBE
A\u2013G are relative levels, not bra sizes. Fine-tune in Torso.|A\u2013G sont des niveaux relatifs, pas des tailles de soutien-gorge. Ajustez dans Torse.|A\u301CG\u306F\u76F8\u5BFE\u7684\u306A\u6BB5\u968E\u3067\u3001\u4E0B\u7740\u306E\u30B5\u30A4\u30BA\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u80F4\u4F53\u3067\u5FAE\u8ABF\u6574\u3067\u304D\u307E\u3059\u3002|A\u2013G\uB294 \uC0C1\uB300\uC801\uC778 \uB2E8\uACC4\uC774\uBA70 \uBE0C\uB77C \uC0AC\uC774\uC988\uAC00 \uC544\uB2D9\uB2C8\uB2E4. \uBAB8\uD1B5\uC5D0\uC11C \uC870\uC815\uD558\uC138\uC694.|A\u2013G l\xE0 c\xE1c m\u1EE9c t\u01B0\u01A1ng \u0111\u1ED1i, kh\xF4ng ph\u1EA3i c\u1EE1 \xE1o ng\u1EF1c. Tinh ch\u1EC9nh \u1EDF ph\u1EA7n th\xE2n tr\xEAn.|A\u2013G son niveles relativos, no tallas de sujetador. Ajusta en Torso.|A\u2013G s\xE3o n\xEDveis relativos, n\xE3o tamanhos de suti\xE3. Ajuste em Tronco.|A\u2013G \u662F\u76F8\u5BF9\u7B49\u7EA7\uFF0C\u4E0D\u662F\u5185\u8863\u5C3A\u5BF8\u3002\u53EF\u5728\u8EAF\u5E72\u4E2D\u5FAE\u8C03\u3002
Reset returns to Balanced. Use Camera \u2192 Side to check depth. Use Files to save your project or export a 3D model.|R\xE9initialisez pour retrouver les proportions \xE9quilibr\xE9es. V\xE9rifiez le profil avec Cam\xE9ra \u2192 C\xF4t\xE9. Dans Fichiers, enregistrez ou exportez en 3D.|\u30EA\u30BB\u30C3\u30C8\u3067\u6A19\u6E96\u4F53\u578B\u306B\u623B\u308A\u307E\u3059\u3002\u30AB\u30E1\u30E9\u306E\u5074\u9762\u3067\u539A\u307F\u3092\u78BA\u8A8D\u3057\u3001\u30D5\u30A1\u30A4\u30EB\u304B\u3089\u4FDD\u5B58\u30843D\u51FA\u529B\u304C\u3067\u304D\u307E\u3059\u3002|\uCD08\uAE30\uD654\uD558\uBA74 \uAE30\uBCF8 \uCCB4\uD615\uC73C\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4. \uCE74\uBA54\uB77C\uC758 \uCE21\uBA74 \uBCF4\uAE30\uB85C \uB450\uAED8\uB97C \uD655\uC778\uD558\uC138\uC694. \uD30C\uC77C\uC5D0\uC11C \uC800\uC7A5\uD558\uAC70\uB098 3D \uBAA8\uB378\uC744 \uB0B4\uBCF4\uB0B4\uC138\uC694.|\u0110\u1EB7t l\u1EA1i \u0111\u1EC3 tr\u1EDF v\u1EC1 d\xE1ng c\xE2n \u0111\u1ED1i. Ch\u1ECDn g\xF3c nh\xECn b\xEAn \u0111\u1EC3 xem \u0111\u1ED9 d\xE0y. V\xE0o T\u1EC7p \u0111\u1EC3 l\u01B0u d\u1EF1 \xE1n ho\u1EB7c xu\u1EA5t m\xF4 h\xECnh 3D.|Restablece las proporciones equilibradas. Comprueba el perfil con la c\xE1mara lateral. En Archivos puedes guardar el proyecto o exportar el modelo 3D.|Redefina para voltar \xE0s propor\xE7\xF5es equilibradas. Confira o perfil na c\xE2mera lateral. Em Arquivos, salve o projeto ou exporte o modelo 3D.|\u91CD\u7F6E\u53EF\u6062\u590D\u5747\u8861\u4F53\u578B\u3002\u4F7F\u7528\u76F8\u673A\u4FA7\u89C6\u56FE\u68C0\u67E5\u539A\u5EA6\u3002\u5728\u6587\u4EF6\u4E2D\u4FDD\u5B58\u9879\u76EE\u6216\u5BFC\u51FA 3D \u6A21\u578B\u3002
Facial expressions|Expressions du visage|\u8868\u60C5|\uC5BC\uAD74 \uD45C\uC815|Bi\u1EC3u c\u1EA3m khu\xF4n m\u1EB7t|Expresiones faciales|Express\xF5es faciais|\u9762\u90E8\u8868\u60C5
Pose|Pose|\u30DD\u30FC\u30BA|\uD3EC\uC988|T\u01B0 th\u1EBF|Pose|Pose|\u59FF\u52BF
Support the studio \u2197|Soutenir le studio \u2197|\u30B9\u30BF\u30B8\u30AA\u3092\u652F\u63F4 \u2197|\uC2A4\uD29C\uB514\uC624 \uD6C4\uC6D0 \u2197|\u1EE6ng h\u1ED9 studio \u2197|Apoya al estudio \u2197|Apoie o est\xFAdio \u2197|\u652F\u6301\u5DE5\u4F5C\u5BA4 \u2197
Club \xB7 Choose a routine in Action, then start a song to dance and sing.|Club \xB7 Choisissez une danse dans Action, puis lancez une chanson.|\u30AF\u30E9\u30D6 \xB7 \u30A2\u30AF\u30B7\u30E7\u30F3\u3067\u30C0\u30F3\u30B9\u3092\u9078\u3073\u3001\u66F2\u3092\u518D\u751F\u3059\u308B\u3068\u6B4C\u3063\u3066\u8E0A\u308A\u307E\u3059\u3002|\uD074\uB7FD \xB7 \uB3D9\uC791\uC5D0\uC11C \uCDA4\uC744 \uACE0\uB974\uACE0 \uB178\uB798\uB97C \uC7AC\uC0DD\uD558\uBA74 \uD568\uAED8 \uCDA4\uCD94\uACE0 \uB178\uB798\uD569\uB2C8\uB2E4.|Club \xB7 Ch\u1ECDn \u0111i\u1EC7u nh\u1EA3y trong m\u1EE5c h\xE0nh \u0111\u1ED9ng r\u1ED3i ph\xE1t nh\u1EA1c \u0111\u1EC3 v\u1EEBa h\xE1t v\u1EEBa nh\u1EA3y.|Club \xB7 Elige un baile en Acci\xF3n y reproduce una canci\xF3n para bailar y cantar.|Clube \xB7 Escolha uma dan\xE7a em A\xE7\xE3o e toque uma m\xFAsica para dan\xE7ar e cantar.|\u821E\u5385 \xB7 \u5728\u52A8\u4F5C\u4E2D\u9009\u62E9\u821E\u8E48\uFF0C\u7136\u540E\u64AD\u653E\u6B4C\u66F2\u5373\u53EF\u8FB9\u5531\u8FB9\u8DF3\u3002
Local motion \xB7 GLB / FBX|Animation locale \xB7 GLB / FBX|\u30ED\u30FC\u30AB\u30EB\u30E2\u30FC\u30B7\u30E7\u30F3 \xB7 GLB / FBX|\uB85C\uCEEC \uB3D9\uC791 \xB7 GLB / FBX|Chuy\u1EC3n \u0111\u1ED9ng c\u1EE5c b\u1ED9 \xB7 GLB / FBX|Movimiento local \xB7 GLB / FBX|Movimento local \xB7 GLB / FBX|\u672C\u5730\u52A8\u4F5C \xB7 GLB / FBX
Studio|Studio|\u7DE8\u96C6|\uD3B8\uC9D1|Studio|Estudio|Est\xFAdio|\u5DE5\u4F5C\u5BA4
Explore|Explorer|\u63A2\u7D22|\uD0D0\uD5D8|Kh\xE1m ph\xE1|Explorar|Explorar|\u63A2\u7D22
Reel|D\xE9mo|\u6620\u50CF|\uC601\uC0C1|Video|V\xEDdeo|V\xEDdeo|\u77ED\u7247
Focus|Isoler|\u96C6\u4E2D|\uC9D1\uC911|T\u1EADp trung|Enfocar|Foco|\u4E13\u6CE8
Exit|Quitter|\u623B\u308B|\uC885\uB8CC|Tho\xE1t|Salir|Sair|\u9000\u51FA
Link|Lien|\u30EA\u30F3\u30AF|\uB9C1\uD06C|Li\xEAn k\u1EBFt|Enlace|Link|\u94FE\u63A5
Share|Partager|\u5171\u6709|\uACF5\uC720|Chia s\u1EBB|Compartir|Partilhar|\u5206\u4EAB
Copied|Copi\xE9|\u30B3\u30D4\u30FC\u6E08|\uBCF5\uC0AC\uB428|\u0110\xE3 sao ch\xE9p|Copiado|Copiado|\u5DF2\u590D\u5236
Body|Corps|\u4F53\u578B|\uCCB4\uD615|C\u01A1 th\u1EC3|Cuerpo|Corpo|\u8EAB\u4F53
Face|Visage|\u9854|\uC5BC\uAD74|Khu\xF4n m\u1EB7t|Cara|Rosto|\u9762\u90E8
Motion|Action|\u52D5\u304D|\uB3D9\uC791|\u0110\u1ED9ng t\xE1c|Acci\xF3n|A\xE7\xE3o|\u52A8\u4F5C
Scene|Sc\xE8ne|\u30B7\u30FC\u30F3|\uC7A5\uBA74|C\u1EA3nh|Escena|Cena|\u573A\u666F
Files|Fichiers|\u30D5\u30A1\u30A4\u30EB|\uD30C\uC77C|T\u1EC7p|Archivos|Arquivos|\u6587\u4EF6
Compare|Comparer|\u6BD4\u8F03|\uBE44\uAD50|So s\xE1nh|Comparar|Comparar|\u5BF9\u6BD4
Camera|Cam\xE9ra|\u30AB\u30E1\u30E9|\uCE74\uBA54\uB77C|M\xE1y quay|C\xE1mara|C\xE2mera|\u76F8\u673A
Full body|Corps entier|\u5168\u8EAB|\uC804\uC2E0|To\xE0n th\xE2n|Cuerpo entero|Corpo inteiro|\u5168\u8EAB
Upper|Buste|\u4E0A\u534A\u8EAB|\uC0C1\uBC18\uC2E0|Th\xE2n tr\xEAn|Torso|Tronco|\u4E0A\u534A\u8EAB
Portrait|Portrait|\u9854\u30A2\u30C3\u30D7|\uC5BC\uAD74 \uD655\uB300|Ch\xE2n dung|Retrato|Retrato|\u7279\u5199
Waist & hips|Taille et hanches|\u8170\u56DE\u308A|\uD5C8\uB9AC\uC640 \uACE8\uBC18|Eo v\xE0 h\xF4ng|Cintura y caderas|Cintura e quadril|\u8170\u81C0
Left 45\xB0|Gauche 45\xB0|\u5DE645\xB0|\uC67C\uCABD 45\xB0|Tr\xE1i 45\xB0|Izquierda 45\xB0|Esquerda 45\xB0|\u5DE645\xB0
Right 45\xB0|Droite 45\xB0|\u53F345\xB0|\uC624\uB978\uCABD 45\xB0|Ph\u1EA3i 45\xB0|Derecha 45\xB0|Direita 45\xB0|\u53F345\xB0
Side|Profil|\u6A2A|\uC606\uBA74|Nghi\xEAng|Perfil|Perfil|\u4FA7\u9762
Back|Dos|\u80CC\u9762|\uB4B7\uBA74|Sau|Espalda|Costas|\u80CC\u9762
360\xB0 view|Vue 360\xB0|360\xB0\u8868\u793A|360\xB0 \uBCF4\uAE30|Xem 360\xB0|Vista 360\xB0|Vis\xE3o 360\xB0|360\xB0\u89C6\u56FE
Play|Lire|\u518D\u751F|\uC7AC\uC0DD|Ph\xE1t|Reproducir|Reproduzir|\u64AD\u653E
Pause|Pause|\u4E00\u6642\u505C\u6B62|\uC77C\uC2DC \uC815\uC9C0|T\u1EA1m d\u1EEBng|Pausa|Pausa|\u6682\u505C
End song|Arr\xEAter|\u66F2\u3092\u505C\u6B62|\uB178\uB798 \uC885\uB8CC|D\u1EEBng nh\u1EA1c|Detener|Parar|\u505C\u6B62\u6B4C\u66F2
\u25B6 Play motion|\u25B6 Lire|\u25B6 \u52D5\u304D\u3092\u518D\u751F|\u25B6 \uB3D9\uC791 \uC7AC\uC0DD|\u25B6 Ph\xE1t \u0111\u1ED9ng t\xE1c|\u25B6 Animar|\u25B6 Animar|\u25B6 \u64AD\u653E\u52A8\u4F5C
Hair, wardrobe & photo|Coiffure, tenue et photo|\u9AEA\u578B\u30FB\u670D\u88C5\u30FB\u5199\u771F|\uBA38\uB9AC, \uC758\uC0C1 \uBC0F \uC0AC\uC9C4|T\xF3c, trang ph\u1EE5c v\xE0 \u1EA3nh|Pelo, ropa y foto|Cabelo, roupas e foto|\u53D1\u578B\u3001\u670D\u88C5\u548C\u7167\u7247
Fit from one photo|Ajuster avec une photo|\u5199\u771F\u304B\u3089\u8ABF\u6574|\uC0AC\uC9C4\uC73C\uB85C \uB9DE\uCD94\uAE30|Kh\u1EDBp theo \u1EA3nh|Ajustar con foto|Ajustar por foto|\u6839\u636E\u7167\u7247\u8C03\u6574
Reset face fit|R\xE9initialiser le visage|\u9854\u3092\u30EA\u30BB\u30C3\u30C8|\uC5BC\uAD74 \uCD08\uAE30\uD654|\u0110\u1EB7t l\u1EA1i m\u1EB7t|Restablecer cara|Redefinir rosto|\u91CD\u7F6E\u8138\u578B
Photo preview \xB7 5 points|Aper\xE7u \xB7 5 points|\u5199\u771F\u30D7\u30EC\u30D3\u30E5\u30FC\u30FB5\u70B9|\uC0AC\uC9C4 \uBBF8\uB9AC\uBCF4\uAE30 \xB7 5\uC810|Xem \u1EA3nh \xB7 5 \u0111i\u1EC3m|Vista previa \xB7 5 puntos|Pr\xE9via \xB7 5 pontos|\u7167\u7247\u9884\u89C8 \xB7 5\u70B9
Use a straight-on portrait. Photo stays in this tab.|Utilisez un portrait de face. Il reste dans cet onglet.|\u6B63\u9762\u306E\u5199\u771F\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5199\u771F\u306F\u3053\u306E\u30BF\u30D6\u5185\u306B\u7559\u307E\u308A\u307E\u3059\u3002|\uC815\uBA74 \uC0AC\uC9C4\uC744 \uC0AC\uC6A9\uD558\uC138\uC694. \uC0AC\uC9C4\uC740 \uC774 \uD0ED\uC5D0\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4.|D\xF9ng \u1EA3nh ch\u1EE5p ch\xEDnh di\u1EC7n. \u1EA2nh ch\u1EC9 \u1EDF trong th\u1EBB n\xE0y.|Usa un retrato frontal. La foto queda en esta pesta\xF1a.|Use uma foto de frente. Ela fica nesta aba.|\u8BF7\u7528\u6B63\u9762\u7167\u3002\u7167\u7247\u4EC5\u4FDD\u7559\u5728\u6B64\u6807\u7B7E\u9875\u4E2D\u3002
Undo|Annuler|\u5143\u306B\u623B\u3059|\uC2E4\uD589 \uCDE8\uC18C|Ho\xE0n t\xE1c|Deshacer|Desfazer|\u64A4\u9500
Redo|R\xE9tablir|\u3084\u308A\u76F4\u3059|\uB2E4\uC2DC \uC2E4\uD589|L\xE0m l\u1EA1i|Rehacer|Refazer|\u91CD\u505A
Cancel|Annuler|\u30AD\u30E3\u30F3\u30BB\u30EB|\uCDE8\uC18C|H\u1EE7y|Cancelar|Cancelar|\u53D6\u6D88
Apply fit|Appliquer|\u9069\u7528|\uC801\uC6A9|\xC1p d\u1EE5ng|Aplicar|Aplicar|\u5E94\u7528
Hairstyle|Coiffure|\u9AEA\u578B|\uD5E4\uC5B4\uC2A4\uD0C0\uC77C|Ki\u1EC3u t\xF3c|Peinado|Penteado|\u53D1\u578B
Original|Origine|\u5143\u306E\u72B6\u614B|\uC6D0\uBCF8|G\u1ED1c|Original|Original|\u539F\u59CB
Long hair|Cheveux longs|\u30ED\u30F3\u30B0|\uAE34 \uBA38\uB9AC|T\xF3c d\xE0i|Pelo largo|Cabelo longo|\u957F\u53D1
Ponytail|Queue de cheval|\u30DD\u30CB\u30FC\u30C6\u30FC\u30EB|\uD3EC\uB2C8\uD14C\uC77C|T\xF3c \u0111u\xF4i ng\u1EF1a|Coleta|Rabo de cavalo|\u9A6C\u5C3E
Outfit|Tenue|\u670D\u88C5|\uC758\uC0C1|Trang ph\u1EE5c|Ropa|Roupa|\u670D\u88C5
Jersey & shorts|Maillot et short|\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\u3068\u77ED\u30D1\u30F3|\uC720\uB2C8\uD3FC\uACFC \uBC18\uBC14\uC9C0|\xC1o th\u1EC3 thao v\xE0 qu\u1EA7n \u0111\xF9i|Camiseta y pantal\xF3n corto|Camisa e short|\u7403\u8863\u548C\u77ED\u88E4
Tee & leggings|T-shirt et legging|T\u30B7\u30E3\u30C4\u3068\u30EC\u30AE\u30F3\u30B9|\uD2F0\uC154\uCE20\uC640 \uB808\uAE45\uC2A4|\xC1o thun v\xE0 qu\u1EA7n b\xF3|Camiseta y mallas|Camiseta e legging|T\u6064\u548C\u7D27\u8EAB\u88E4
Hair|Cheveux|\u9AEA|\uBA38\uB9AC|T\xF3c|Pelo|Cabelo|\u5934\u53D1
Top|Haut|\u30C8\u30C3\u30D7\u30B9|\uC0C1\uC758|\xC1o|Parte superior|Parte de cima|\u4E0A\u88C5
Bottom|Bas|\u30DC\u30C8\u30E0\u30B9|\uD558\uC758|Qu\u1EA7n|Parte inferior|Parte de baixo|\u4E0B\u88C5
Reset wardrobe|R\xE9initialiser la tenue|\u670D\u88C5\u3092\u30EA\u30BB\u30C3\u30C8|\uC758\uC0C1 \uCD08\uAE30\uD654|\u0110\u1EB7t l\u1EA1i trang ph\u1EE5c|Restablecer ropa|Redefinir roupa|\u91CD\u7F6E\u670D\u88C5
Body proportions|Proportions|\u4F53\u306E\u30D0\u30E9\u30F3\u30B9|\uC2E0\uCCB4 \uBE44\uC728|T\u1EF7 l\u1EC7 c\u01A1 th\u1EC3|Proporciones|Propor\xE7\xF5es|\u8EAB\u4F53\u6BD4\u4F8B
Custom build|Sur mesure|\u30AB\u30B9\u30BF\u30E0\u4F53\u578B|\uC0AC\uC6A9\uC790 \uCCB4\uD615|T\xF9y ch\u1EC9nh|Personalizado|Personalizado|\u81EA\u5B9A\u4E49\u4F53\u578B
Custom|Sur mesure|\u30AB\u30B9\u30BF\u30E0|\uC0AC\uC6A9\uC790 \uC124\uC815|T\xF9y ch\u1EC9nh|Personalizado|Personalizado|\u81EA\u5B9A\u4E49
Bust volume|Volume de poitrine|\u30D0\u30B9\u30C8\u306E\u5927\u304D\u3055|\uAC00\uC2B4 \uD06C\uAE30|K\xEDch th\u01B0\u1EDBc ng\u1EF1c|Volumen del busto|Volume do busto|\u80F8\u90E8\u5927\u5C0F
Reset|R\xE9initialiser|\u30EA\u30BB\u30C3\u30C8|\uCD08\uAE30\uD654|\u0110\u1EB7t l\u1EA1i|Restablecer|Redefinir|\u91CD\u7F6E
Save build|Enregistrer|\u4F53\u578B\u3092\u4FDD\u5B58|\uCCB4\uD615 \uC800\uC7A5|L\u01B0u d\xE1ng|Guardar f\xEDsico|Salvar corpo|\u4FDD\u5B58\u4F53\u578B
Load build|Charger|\u4F53\u578B\u3092\u8AAD\u8FBC|\uCCB4\uD615 \uC5F4\uAE30|M\u1EDF d\xE1ng|Cargar f\xEDsico|Abrir corpo|\u52A0\u8F7D\u4F53\u578B
Show edits|Modifications|\u7DE8\u96C6\u5F8C\u3092\u8868\u793A|\uC218\uC815\uBCF8 \uBCF4\uAE30|Xem ch\u1EC9nh s\u1EEDa|Ver cambios|Ver altera\xE7\xF5es|\u663E\u793A\u4FEE\u6539
Build|Morphologie|\u4F53\u683C|\uCCB4\uACA9|V\xF3c d\xE1ng|Complexi\xF3n|Porte|\u4F53\u683C
Neck & shoulders|Cou et \xE9paules|\u9996\u3068\u80A9|\uBAA9\uACFC \uC5B4\uAE68|C\u1ED5 v\xE0 vai|Cuello y hombros|Pesco\xE7o e ombros|\u9888\u80A9
Torso|Torse|\u80F4\u4F53|\uBAB8\uD1B5|Th\xE2n m\xECnh|Torso|Tronco|\u8EAF\u5E72
Waist & pelvis|Taille et bassin|\u8170\u3068\u9AA8\u76E4|\uD5C8\uB9AC\uC640 \uACE8\uBC18|Eo v\xE0 x\u01B0\u01A1ng ch\u1EADu|Cintura y pelvis|Cintura e pelve|\u8170\u548C\u9AA8\u76C6
Arms & hands|Bras et mains|\u8155\u3068\u624B|\uD314\uACFC \uC190|C\xE1nh tay v\xE0 b\xE0n tay|Brazos y manos|Bra\xE7os e m\xE3os|\u624B\u81C2\u548C\u624B
Legs & feet|Jambes et pieds|\u811A\u3068\u8DB3|\uB2E4\uB9AC\uC640 \uBC1C|Ch\xE2n v\xE0 b\xE0n ch\xE2n|Piernas y pies|Pernas e p\xE9s|\u817F\u548C\u811A
Choose a static, upright humanoid in A or T pose. Face forward (+Z), with feet apart and arms clear of the body.|Choisissez un humano\xEFde statique debout en A ou T, face \xE0 +Z, pieds \xE9cart\xE9s et bras \xE9loign\xE9s du corps.|\u76F4\u7ACB\u3057\u305F\u9759\u6B62\u30E2\u30C7\u30EB\u3092\u9078\u629E\u3002\u6B63\u9762\u306F+Z\u3001\u8DB3\u3092\u958B\u304D\u3001\u8155\u306F\u4F53\u304B\u3089\u96E2\u3057\u305FA\u307E\u305F\u306FT\u30DD\u30FC\u30BA\u306B\u3057\u307E\u3059\u3002|+Z \uC815\uBA74\uC744 \uD5A5\uD574 \uC11C \uC788\uB294 \uC815\uC801 \uC778\uCCB4 \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694. \uBC1C\uC744 \uBC8C\uB9AC\uACE0 \uD314\uC744 \uBAB8\uC5D0\uC11C \uB5C0 A \uB610\uB294 T \uC790\uC138\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.|Ch\u1ECDn m\xF4 h\xECnh ng\u01B0\u1EDDi t\u0129nh \u0111\u1EE9ng th\u1EB3ng, t\u01B0 th\u1EBF A ho\u1EB7c T. M\u1EB7t h\u01B0\u1EDBng +Z, hai ch\xE2n c\xE1ch nhau, tay t\xE1ch kh\u1ECFi th\xE2n.|Elige un humanoide est\xE1tico de pie en A o T, mirando hacia +Z, con pies y brazos separados.|Escolha um humanoide est\xE1tico em p\xE9 na pose A ou T, de frente para +Z, com os p\xE9s separados e os bra\xE7os afastados do corpo.|\u9009\u62E9\u76F4\u7ACB\u7684\u9759\u6001\u4EBA\u5F62\u6A21\u578B\uFF0C\u9762\u671D +Z\uFF0C\u53CC\u811A\u5206\u5F00\uFF0C\u624B\u81C2\u79BB\u5F00\u8EAB\u4F53\uFF0C\u5448 A \u6216 T \u59FF\u52BF\u3002
Try sample character|Essayer le mod\xE8le|\u30B5\u30F3\u30D7\u30EB\u3092\u8A66\u3059|\uC0D8\uD50C \uCE90\uB9AD\uD130 \uCCB4\uD5D8|Th\u1EED nh\xE2n v\u1EADt m\u1EABu|Probar el ejemplo|Testar personagem|\u8BD5\u7528\u793A\u4F8B\u89D2\u8272
Your file stays on this device. Drag to orbit, pinch or scroll to zoom.|Le fichier reste ici. Glissez pour tourner, pincez ou d\xE9filez pour zoomer.|\u30D5\u30A1\u30A4\u30EB\u306F\u7AEF\u672B\u5185\u306B\u6B8B\u308A\u307E\u3059\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u30D4\u30F3\u30C1\u3084\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u62E1\u5927\u7E2E\u5C0F\u3002|\uD30C\uC77C\uC740 \uAE30\uAE30\uC5D0 \uB0A8\uC2B5\uB2C8\uB2E4. \uB4DC\uB798\uADF8\uB85C \uD68C\uC804\uD558\uACE0 \uB450 \uC190\uAC00\uB77D\uC774\uB098 \uD720\uB85C \uD655\uB300\uD558\uC138\uC694.|T\u1EC7p ch\u1EC9 \u1EDF tr\xEAn thi\u1EBFt b\u1ECB n\xE0y. K\xE9o \u0111\u1EC3 xoay, ch\u1EE5m ng\xF3n tay ho\u1EB7c cu\u1ED9n \u0111\u1EC3 thu ph\xF3ng.|El archivo queda en tu dispositivo. Arrastra para girar y usa dos dedos o la rueda para el zoom.|O arquivo fica neste dispositivo. Arraste para girar e use dois dedos ou a roda para ampliar.|\u6587\u4EF6\u4FDD\u7559\u5728\u672C\u673A\u3002\u62D6\u52A8\u65CB\u8F6C\uFF0C\u53CC\u6307\u634F\u5408\u6216\u6EDA\u8F6E\u7F29\u653E\u3002
Skeleton|Squelette|\u9AA8\u683C|\uACE8\uACA9|Khung x\u01B0\u01A1ng|Esqueleto|Esqueleto|\u9AA8\u67B6
Preview motion|Aper\xE7u anim\xE9|\u52D5\u304D\u3092\u78BA\u8A8D|\uB3D9\uC791 \uBBF8\uB9AC\uBCF4\uAE30|Xem th\u1EED chuy\u1EC3n \u0111\u1ED9ng|Ver movimiento|Pr\xE9via do movimento|\u9884\u89C8\u52A8\u4F5C
Include test motion in GLB|Inclure l\u2019animation test dans le GLB|\u30C6\u30B9\u30C8\u52D5\u4F5C\u3092GLB\u306B\u542B\u3081\u308B|GLB\uC5D0 \uD14C\uC2A4\uD2B8 \uB3D9\uC791 \uD3EC\uD568|L\u01B0u \u0111\u1ED9ng t\xE1c th\u1EED v\xE0o GLB|Incluir animaci\xF3n de prueba en GLB|Incluir anima\xE7\xE3o de teste no GLB|\u5728 GLB \u4E2D\u5305\u542B\u6D4B\u8BD5\u52A8\u4F5C
Download rigged GLB|T\xE9l\xE9charger le GLB articul\xE9|\u9AA8\u683C\u4ED8\u304DGLB\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9|\uB9AC\uAE45\uB41C GLB \uB2E4\uC6B4\uB85C\uB4DC|T\u1EA3i GLB \u0111\xE3 g\u1EAFn x\u01B0\u01A1ng|Descargar GLB con esqueleto|Baixar GLB com esqueleto|\u4E0B\u8F7D\u7ED1\u5B9A\u9AA8\u67B6\u7684 GLB
Experimental \xB7 21 body bones, no fingers or face. Use trusted, uncompressed GLBs with embedded assets only, up to 24 MB. No existing rigs, shape keys or extensions.|Exp\xE9rimental \xB7 21 os, sans doigts ni visage. GLB fiable non compress\xE9, ressources int\xE9gr\xE9es, 24 Mo max. Sans squelette, morphing ni extensions.|\u8A66\u9A13\u7248\u30FB\u4F53\u306E\u9AA821\u672C\u3002\u6307\u3068\u9854\u306F\u5BFE\u8C61\u5916\u3002\u4FE1\u983C\u3067\u304D\u308B\u975E\u5727\u7E2EGLB\uFF08\u7D20\u6750\u5185\u8535\u300124 MB\u4EE5\u4E0B\uFF09\u5C02\u7528\u3002\u30EA\u30B0\u3001\u30B7\u30A7\u30A4\u30D7\u30AD\u30FC\u3001\u62E1\u5F35\u6A5F\u80FD\u306F\u4E0D\u53EF\u3002|\uC2E4\uD5D8\uC6A9 \xB7 \uBAB8 \uBF08 21\uAC1C, \uC190\uAC00\uB77D\uACFC \uC5BC\uAD74 \uC81C\uC678. \uC2E0\uB8B0\uD560 \uC218 \uC788\uB294 \uBE44\uC555\uCD95 GLB\uB9CC \uC0AC\uC6A9\uD558\uC138\uC694. \uB9AC\uC18C\uC2A4 \uB0B4\uC7A5, \uCD5C\uB300 24MB. \uAE30\uC874 \uB9AC\uADF8, \uC170\uC774\uD504 \uD0A4, \uD655\uC7A5 \uC81C\uC678.|Th\u1EED nghi\u1EC7m \xB7 21 x\u01B0\u01A1ng, kh\xF4ng g\u1ED3m ng\xF3n tay v\xE0 m\u1EB7t. Ch\u1EC9 d\xF9ng GLB kh\xF4ng n\xE9n \u0111\xE1ng tin c\u1EADy, nh\xFAng s\u1EB5n t\xE0i nguy\xEAn, t\u1ED1i \u0111a 24 MB. Kh\xF4ng c\xF3 x\u01B0\u01A1ng s\u1EB5n, kh\xF3a h\xECnh d\u1EA1ng hay ph\u1EA7n m\u1EDF r\u1ED9ng.|Experimental \xB7 21 huesos, sin dedos ni cara. Solo GLB fiables sin comprimir, con recursos incluidos, hasta 24 MB. Sin esqueleto, claves de forma ni extensiones.|Experimental \xB7 21 ossos, sem dedos nem rosto. GLB confi\xE1vel sem compress\xE3o, recursos incorporados, at\xE9 24 MB. Sem esqueleto, chaves de forma ou extens\xF5es.|\u5B9E\u9A8C\u7248 \xB7 21 \u6839\u8EAB\u4F53\u9AA8\u9ABC\uFF0C\u4E0D\u542B\u624B\u6307\u548C\u9762\u90E8\u3002\u4EC5\u4F7F\u7528\u53EF\u4FE1\u4E14\u5185\u5D4C\u8D44\u6E90\u7684\u672A\u538B\u7F29 GLB\uFF0C\u6700\u5927 24 MB\u3002\u4E0D\u53EF\u5305\u542B\u5DF2\u6709\u9AA8\u67B6\u3001\u5F62\u6001\u952E\u6216\u6269\u5C55\u3002
Fitting locally\u2026|Ajustement local\u2026|\u7AEF\u672B\u3067\u51E6\u7406\u4E2D\u2026|\uAE30\uAE30\uC5D0\uC11C \uCC98\uB9AC \uC911\u2026|\u0110ang x\u1EED l\xFD tr\xEAn m\xE1y\u2026|Procesando en el dispositivo\u2026|Processando no dispositivo\u2026|\u6B63\u5728\u672C\u673A\u62DF\u5408\u2026
{0} vertices \xB7 {1} bones \xB7 {2} ms to rig. Check joints before export.|{0} sommets \xB7 {1} os \xB7 {2} ms. V\xE9rifiez les articulations avant l\u2019export.|\u9802\u70B9{0}\u500B\u30FB\u9AA8{1}\u672C\u30FB{2}\u30DF\u30EA\u79D2\u3002\u51FA\u529B\u524D\u306B\u95A2\u7BC0\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uC815\uC810 {0}\uAC1C \xB7 \uBF08 {1}\uAC1C \xB7 {2}ms. \uB0B4\uBCF4\uB0B4\uAE30 \uC804\uC5D0 \uAD00\uC808\uC744 \uD655\uC778\uD558\uC138\uC694.|{0} \u0111\u1EC9nh \xB7 {1} x\u01B0\u01A1ng \xB7 {2} ms. Ki\u1EC3m tra kh\u1EDBp tr\u01B0\u1EDBc khi xu\u1EA5t.|{0} v\xE9rtices \xB7 {1} huesos \xB7 {2} ms. Comprueba las articulaciones antes de exportar.|{0} v\xE9rtices \xB7 {1} ossos \xB7 {2} ms. Confira as articula\xE7\xF5es antes de exportar.|{0} \u4E2A\u9876\u70B9 \xB7 {1} \u6839\u9AA8\u9ABC \xB7 {2} \u6BEB\u79D2\u3002\u5BFC\u51FA\u524D\u8BF7\u68C0\u67E5\u5173\u8282\u3002
Choose a GLB under 24 MB.|GLB de 24 Mo maximum.|24 MB\u4EE5\u4E0B\u306EGLB\u3092\u9078\u629E\u3002|24MB \uC774\uD558 GLB\uB97C \uC120\uD0DD\uD558\uC138\uC694.|Ch\u1ECDn GLB t\u1ED1i \u0111a 24 MB.|Elige un GLB de hasta 24 MB.|Selecione um GLB de at\xE9 24 MB.|\u9009\u62E9\u4E0D\u8D85\u8FC7 24 MB \u7684 GLB\u3002
Choose a binary GLB.|Choisissez un GLB binaire.|\u30D0\u30A4\u30CA\u30EAGLB\u3092\u9078\u629E\u3002|\uBC14\uC774\uB108\uB9AC GLB\uB97C \uC120\uD0DD\uD558\uC138\uC694.|Ch\u1ECDn t\u1EC7p GLB nh\u1ECB ph\xE2n.|Elige un GLB binario.|Escolha um GLB bin\xE1rio.|\u8BF7\u9009\u62E9\u4E8C\u8FDB\u5236 GLB\u3002
Already rigged or animated. Use a static model.|D\xE9j\xE0 anim\xE9 ou articul\xE9. Utilisez un mod\xE8le statique.|\u30EA\u30B0\u307E\u305F\u306F\u52D5\u4F5C\u304C\u3042\u308A\u307E\u3059\u3002\u9759\u6B62\u30E2\u30C7\u30EB\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uC774\uBBF8 \uB9AC\uADF8\uB098 \uB3D9\uC791\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uC815\uC801 \uBAA8\uB378\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.|\u0110\xE3 c\xF3 x\u01B0\u01A1ng ho\u1EB7c ho\u1EA1t \u1EA3nh. H\xE3y d\xF9ng m\xF4 h\xECnh t\u0129nh.|Ya tiene esqueleto o animaci\xF3n. Usa un modelo est\xE1tico.|J\xE1 tem esqueleto ou anima\xE7\xE3o. Use um modelo est\xE1tico.|\u5DF2\u6709\u9AA8\u67B6\u6216\u52A8\u753B\u3002\u8BF7\u4F7F\u7528\u9759\u6001\u6A21\u578B\u3002
Use 1\u2013{0} vertices.|Utilisez de 1 \xE0 {0} sommets.|\u9802\u70B9\u6570\u306F1\uFF5E{0}\u500B\u3002|\uC815\uC810 \uC218\uB294 1~{0}\uAC1C\uC785\uB2C8\uB2E4.|D\xF9ng t\u1EEB 1 \u0111\u1EBFn {0} \u0111\u1EC9nh.|Usa de 1 a {0} v\xE9rtices.|Use de 1 a {0} v\xE9rtices.|\u8BF7\u4F7F\u7528 1 \u81F3 {0} \u4E2A\u9876\u70B9\u3002
Model too complex for Lite.|Mod\xE8le trop complexe pour Lite.|Lite\u3067\u306F\u8907\u96D1\u3059\u304E\u307E\u3059\u3002|Lite\uC5D0\uC11C \uCC98\uB9AC\uD558\uAE30\uC5D0 \uB108\uBB34 \uBCF5\uC7A1\uD569\uB2C8\uB2E4.|M\xF4 h\xECnh qu\xE1 ph\u1EE9c t\u1EA1p cho Lite.|Modelo demasiado complejo para Lite.|Modelo complexo demais para Lite.|\u6A21\u578B\u592A\u590D\u6742\uFF0C\u4E0D\u9002\u7528\u4E8E Lite\u3002
Export failed. Try a simpler file.|\xC9chec de l\u2019export. Essayez un fichier plus simple.|\u51FA\u529B\u5931\u6557\u3002\u7C21\u5358\u306A\u30E2\u30C7\u30EB\u3092\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uB0B4\uBCF4\uB0B4\uAE30 \uC2E4\uD328. \uB354 \uB2E8\uC21C\uD55C \uD30C\uC77C\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.|Xu\u1EA5t th\u1EA5t b\u1EA1i. H\xE3y th\u1EED t\u1EC7p \u0111\u01A1n gi\u1EA3n h\u01A1n.|Error al exportar. Prueba un archivo m\xE1s sencillo.|Falha na exporta\xE7\xE3o. Tente um arquivo mais simples.|\u5BFC\u51FA\u5931\u8D25\u3002\u8BF7\u5C1D\u8BD5\u66F4\u7B80\u5355\u7684\u6587\u4EF6\u3002
Use one upright person with arms spread, facing +Z.|Un seul personnage debout, bras \xE9cart\xE9s, face \xE0 +Z.|\u6B63\u9762+Z\u306E\u76F4\u7ACB\u3057\u305F1\u4EBA\u306E\u30E2\u30C7\u30EB\u3067\u8155\u3092\u5E83\u3052\u3066\u304F\u3060\u3055\u3044\u3002|+Z \uBC29\uD5A5\uC744 \uBCF4\uACE0 \uD314\uC744 \uBC8C\uB9B0 \uD55C \uBA85\uB9CC \uC0AC\uC6A9\uD558\uC138\uC694.|D\xF9ng m\u1ED9t ng\u01B0\u1EDDi \u0111\u1EE9ng th\u1EB3ng, dang tay, nh\xECn v\u1EC1 +Z.|Usa una persona de pie con brazos abiertos hacia +Z.|Use uma pessoa em p\xE9 de bra\xE7os abertos voltada para +Z.|\u8BF7\u4F7F\u7528\u4E00\u4E2A\u9762\u5411 +Z\u3001\u53CC\u81C2\u5F20\u5F00\u7684\u76F4\u7ACB\u4EBA\u5F62\u3002
Cannot find separated arms, torso and legs. Use a complete A/T pose.|Membres mal s\xE9par\xE9s. Utilisez une pose A/T compl\xE8te.|\u624B\u8DB3\u3068\u80F4\u4F53\u3092\u8B58\u5225\u3067\u304D\u307E\u305B\u3093\u3002\u5168\u8EAB\u306EA/T\u30DD\u30FC\u30BA\u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uD314\uB2E4\uB9AC\uC640 \uBAB8\uD1B5 \uAD6C\uBD84 \uC2E4\uD328. \uC804\uC2E0 A/T \uC790\uC138\uB97C \uC0AC\uC6A9\uD558\uC138\uC694.|Kh\xF4ng t\xE1ch \u0111\u01B0\u1EE3c tay, th\xE2n v\xE0 ch\xE2n. D\xF9ng t\u01B0 th\u1EBF A/T to\xE0n th\xE2n.|No se distinguen las extremidades. Usa una pose A/T completa.|N\xE3o foi poss\xEDvel separar os membros. Use a pose A/T completa.|\u65E0\u6CD5\u533A\u5206\u56DB\u80A2\u4E0E\u8EAF\u5E72\u3002\u8BF7\u4F7F\u7528\u5B8C\u6574 A/T \u59FF\u52BF\u3002
Performance|Animation|\u6F14\u6280|\uACF5\uC5F0|Bi\u1EC3u di\u1EC5n|Actuaci\xF3n|Atua\xE7\xE3o|\u8868\u6F14
Action|Action|\u52D5\u4F5C|\uD589\uB3D9|H\xE0nh \u0111\u1ED9ng|Acci\xF3n|A\xE7\xE3o|\u52A8\u4F5C
Still|Immobile|\u9759\u6B62|\uC815\uC9C0|\u0110\u1EE9ng y\xEAn|Quieto|Parado|\u9759\u6B62
Idle|Repos|\u5F85\u6A5F|\uB300\uAE30|Ngh\u1EC9|Reposo|Repouso|\u5F85\u673A
Walk|Marcher|\u6B69\u304F|\uAC77\uAE30|\u0110i b\u1ED9|Caminar|Andar|\u884C\u8D70
Run|Courir|\u8D70\u308B|\uB2EC\uB9AC\uAE30|Ch\u1EA1y|Correr|Correr|\u8DD1\u6B65
Skip|Sautiller|\u30B9\u30AD\u30C3\u30D7|\uAE61\uCDA9\uB6F0\uAE30|Nh\u1EA3y ch\xE2n s\xE1o|Saltar|Saltitar|\u8E66\u8DF3
Look around|Regarder autour|\u898B\u56DE\u3059|\uB458\uB7EC\uBCF4\uAE30|Nh\xECn quanh|Mirar alrededor|Olhar ao redor|\u73AF\u987E
Talk|Parler|\u8A71\u3059|\uB9D0\uD558\uAE30|N\xF3i|Hablar|Falar|\u8BF4\u8BDD
Sit|S\u2019asseoir|\u5EA7\u308B|\uC549\uAE30|Ng\u1ED3i|Sentarse|Sentar|\u5750\u4E0B
Wave|Saluer|\u624B\u3092\u632F\u308B|\uC190 \uD754\uB4E4\uAE30|V\u1EABy tay|Saludar|Acenar|\u6325\u624B
Dance|Danser|\u8E0A\u308B|\uCDA4\uCD94\uAE30|Nh\u1EA3y|Bailar|Dan\xE7ar|\u8DF3\u821E
Sing|Chanter|\u6B4C\u3046|\uB178\uB798|H\xE1t|Cantar|Cantar|\u5531\u6B4C
Sing gesture|Geste de chant|\u6B4C\u3046\u3057\u3050\u3055|\uB178\uB798 \uB3D9\uC791|\u0110\u1ED9ng t\xE1c h\xE1t|Gesto de canto|Gesto de canto|\u5531\u6B4C\u52A8\u4F5C
Sway|Se balancer|\u63FA\u308C\u308B|\uD754\uB4E4\uAE30|\u0110ung \u0111\u01B0a|Balancearse|Balan\xE7ar|\u6447\u6446
Reach|Tendre le bras|\u624B\u3092\u4F38\u3070\u3059|\uC190 \uBED7\uAE30|V\u01B0\u01A1n tay|Alcanzar|Estender o bra\xE7o|\u4F38\u624B
Sit on bench|S\u2019asseoir sur le banc|\u30D9\u30F3\u30C1\u306B\u5EA7\u308B|\uBCA4\uCE58\uC5D0 \uC549\uAE30|Ng\u1ED3i gh\u1EBF \u0111\xE1|Sentarse en el banco|Sentar no banco|\u5750\u957F\u6905
Sing along|Karaok\xE9|\u4E00\u7DD2\u306B\u6B4C\u3046|\uB530\uB77C \uBD80\uB974\uAE30|H\xE1t theo|Cantar juntos|Cantar junto|\u8DDF\u5531
\u266A Sing demo|\u266A D\xE9mo|\u266A \u6B4C\u306E\u30C7\u30E2|\u266A \uB178\uB798 \uB370\uBAA8|\u266A H\xE1t th\u1EED|\u266A Demo|\u266A Demo|\u266A \u8BD5\u5531
Choose song|Choisir un titre|\u66F2\u3092\u9078\u629E|\uB178\uB798 \uC120\uD0DD|Ch\u1ECDn b\xE0i|Elegir canci\xF3n|Escolher m\xFAsica|\u9009\u62E9\u6B4C\u66F2
Record video|Enregistrer une vid\xE9o|\u9332\u753B|\uB179\uD654|Quay video|Grabar v\xEDdeo|Gravar v\xEDdeo|\u5F55\u5236\u89C6\u9891
Stop & save|Arr\xEAter et sauver|\u505C\u6B62\u3057\u3066\u4FDD\u5B58|\uC911\uC9C0 \uBC0F \uC800\uC7A5|D\u1EEBng v\xE0 l\u01B0u|Parar y guardar|Parar e salvar|\u505C\u6B62\u5E76\u4FDD\u5B58
Eye contact \xB7 Off|Contact visuel \xB7 Non|\u8996\u7DDA\u8FFD\u5F93\u30FB\u30AA\u30D5|\uB208 \uB9DE\uCDA4 \xB7 \uB054|Giao ti\u1EBFp m\u1EAFt \xB7 T\u1EAFt|Contacto visual \xB7 No|Contato visual \xB7 N\xE3o|\u773C\u795E\u8DDF\u968F \xB7 \u5173
Eye contact \xB7 On|Contact visuel \xB7 Oui|\u8996\u7DDA\u8FFD\u5F93\u30FB\u30AA\u30F3|\uB208 \uB9DE\uCDA4 \xB7 \uCF2C|Giao ti\u1EBFp m\u1EAFt \xB7 B\u1EADt|Contacto visual \xB7 S\xED|Contato visual \xB7 Sim|\u773C\u795E\u8DDF\u968F \xB7 \u5F00
Gaze|Regard|\u8996\u7DDA|\uC2DC\uC120|\xC1nh m\u1EAFt|Mirada|Olhar|\u89C6\u7EBF
Expression|Expression|\u8868\u60C5|\uD45C\uC815|Bi\u1EC3u c\u1EA3m|Expresi\xF3n|Express\xE3o|\u8868\u60C5
Animation tracks|Pistes d\u2019animation|\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3|\uC560\uB2C8\uBA54\uC774\uC158 \uD2B8\uB799|K\xEAnh ho\u1EA1t \u1EA3nh|Pistas de animaci\xF3n|Faixas de anima\xE7\xE3o|\u52A8\u753B\u8F68\u9053
Hello|Bonjour|\u6328\u62F6|\uC778\uC0AC|Xin ch\xE0o|Hola|Ol\xE1|\u4F60\u597D
Listen|\xC9couter|\u805E\u304F|\uB4E3\uAE30|L\u1EAFng nghe|Escuchar|Ouvir|\u503E\u542C
Set keyframe|Image cl\xE9|\u30AD\u30FC\u3092\u8A2D\u5B9A|\uD0A4\uD504\uB808\uC784 \uC124\uC815|\u0110\u1EB7t khung kh\xF3a|Fotograma clave|Quadro-chave|\u8BBE\u5173\u952E\u5E27
Studio project|Projet Studio|\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8|\uD504\uB85C\uC81D\uD2B8|D\u1EF1 \xE1n Studio|Proyecto|Projeto|\u5DE5\u4F5C\u5BA4\u9879\u76EE
Save project|Enregistrer|\u4FDD\u5B58|\uC800\uC7A5|L\u01B0u d\u1EF1 \xE1n|Guardar|Salvar|\u4FDD\u5B58\u9879\u76EE
Open project|Ouvrir|\u958B\u304F|\uC5F4\uAE30|M\u1EDF d\u1EF1 \xE1n|Abrir|Abrir|\u6253\u5F00\u9879\u76EE
\xB7 Rig a static GLB|\xB7 Articuler un GLB statique|\xB7 \u9759\u6B62GLB\u306B\u9AA8\u683C\u3092\u8FFD\u52A0|\xB7 \uC815\uC801 GLB \uB9AC\uAE45|\xB7 G\u1EAFn x\u01B0\u01A1ng cho GLB t\u0129nh|\xB7 Articular GLB est\xE1tico|\xB7 Rig de GLB est\xE1tico|\xB7 \u7ED1\u5B9A\u9759\u6001 GLB
Character export|Export du personnage|\u30AD\u30E3\u30E9\u30AF\u30BF\u30FC\u51FA\u529B|\uCE90\uB9AD\uD130 \uB0B4\uBCF4\uB0B4\uAE30|Xu\u1EA5t nh\xE2n v\u1EADt|Exportar personaje|Exportar personagem|\u5BFC\u51FA\u89D2\u8272
Rig GLB|GLB articul\xE9|\u30EA\u30B0GLB|\uB9AC\uAE45 GLB|GLB c\xF3 x\u01B0\u01A1ng|GLB con rig|GLB com rig|\u9AA8\u67B6 GLB
Animated GLB|GLB anim\xE9|\u52D5\u753BGLB|\uB3D9\uC791 GLB|GLB \u0111\u1ED9ng|GLB animado|GLB animado|\u52A8\u753B GLB
Expression timeline|Chronologie des expressions|\u8868\u60C5\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3|\uD45C\uC815 \uD0C0\uC784\uB77C\uC778|D\xF2ng th\u1EDDi gian bi\u1EC3u c\u1EA3m|Secuencia facial|Linha de express\xF5es|\u8868\u60C5\u65F6\u95F4\u8F74
Import|Importer|\u8AAD\u8FBC|\uAC00\uC838\uC624\uAE30|Nh\u1EADp|Importar|Importar|\u5BFC\u5165
Save JSON|Sauver JSON|JSON\u4FDD\u5B58|JSON \uC800\uC7A5|L\u01B0u JSON|Guardar JSON|Salvar JSON|\u4FDD\u5B58 JSON
Recover|R\xE9cup\xE9rer|\u5FA9\u5143|\uBCF5\uAD6C|Kh\xF4i ph\u1EE5c|Recuperar|Recuperar|\u6062\u590D
Viewport|Vue|\u8868\u793A|\uD654\uBA74|Khung nh\xECn|Vista|Visor|\u89C6\u56FE
Lighting|\xC9clairage|\u7167\u660E|\uC870\uBA85|\xC1nh s\xE1ng|Iluminaci\xF3n|Ilumina\xE7\xE3o|\u706F\u5149
Daylight|Jour|\u663C\u5149|\uC8FC\uAD11|Ban ng\xE0y|D\xEDa|Dia|\u65E5\u5149
Sunset|Coucher de soleil|\u5915\u65E5|\uB178\uC744|Ho\xE0ng h\xF4n|Atardecer|P\xF4r do sol|\u65E5\u843D
Cinematic|Cin\xE9ma|\u6620\u753B\u98A8|\uC601\uD654\uD48D|\u0110i\u1EC7n \u1EA3nh|Cine|Cinema|\u7535\u5F71
Surface|Surface|\u8868\u9762|\uD45C\uBA74|B\u1EC1 m\u1EB7t|Superficie|Superf\xEDcie|\u8868\u9762
Textured|Textur\xE9|\u30C6\u30AF\u30B9\u30C1\u30E3|\uD14D\uC2A4\uCC98|C\xF3 h\u1ECDa ti\u1EBFt|Textura|Textura|\u8D34\u56FE
Clay|Argile|\u7C98\u571F|\uC810\uD1A0|\u0110\u1EA5t s\xE9t|Arcilla|Argila|\u9ECF\u571F
Wire|Filaire|\u30EF\u30A4\u30E4\u30FC|\uC640\uC774\uC5B4|Khung d\xE2y|Malla|Aramado|\u7EBF\u6846
Backdrop|Fond|\u80CC\u666F|\uBC30\uACBD|Ph\xF4ng n\u1EC1n|Fondo|Fundo|\u80CC\u666F
Slate|Ardoise|\u77F3\u677F\u8272|\uCCAD\uD68C\uC0C9|X\xE1m \u0111\xE1|Pizarra|Ard\xF3sia|\u77F3\u677F\u7070
Porcelain|Porcelaine|\u78C1\u5668\u8272|\uB3C4\uC790\uAE30\uC0C9|Tr\u1EAFng s\u1EE9|Porcelana|Porcelana|\u74F7\u767D
Warm grey|Gris chaud|\u6696\u7070\u8272|\uB530\uB73B\uD55C \uD68C\uC0C9|X\xE1m \u1EA5m|Gris c\xE1lido|Cinza quente|\u6696\u7070\u8272
Motion library|Mouvements|\u52D5\u4F5C\u4E00\u89A7|\uB3D9\uC791 \uBAA9\uB85D|Th\u01B0 vi\u1EC7n \u0111\u1ED9ng t\xE1c|Movimientos|Movimentos|\u52A8\u4F5C\u5E93
Play all|Tout lire|\u5168\u3066\u518D\u751F|\uBAA8\uB450 \uC7AC\uC0DD|Ph\xE1t t\u1EA5t c\u1EA3|Ver todo|Ver tudo|\u5168\u90E8\u64AD\u653E
Speed|Vitesse|\u901F\u5EA6|\uC18D\uB3C4|T\u1ED1c \u0111\u1ED9|Velocidad|Velocidade|\u901F\u5EA6
Support|Soutien|\u30B5\u30DD\u30FC\u30C8|\uC9C0\uC6D0|H\u1ED7 tr\u1EE3|Apoyo|Apoio|\u652F\u6301
Licenses & support|Licences et soutien|\u30E9\u30A4\u30BB\u30F3\u30B9\u3068\u652F\u63F4|\uB77C\uC774\uC120\uC2A4 \uBC0F \uD6C4\uC6D0|Gi\u1EA5y ph\xE9p v\xE0 h\u1ED7 tr\u1EE3|Licencias y apoyo|Licen\xE7as e apoio|\u8BB8\u53EF\u4E0E\u652F\u6301
Financial support|Soutien financier|\u5BC4\u4ED8|\uD6C4\uC6D0|\u1EE6ng h\u1ED9 t\xE0i ch\xEDnh|Apoyo econ\xF3mico|Apoio financeiro|\u8D5E\u52A9
Support Bui Cong Nguyen on PayPal \u2197|Soutenir Bui Cong Nguyen sur PayPal \u2197|PayPal\u3067Bui Cong Nguyen\u3092\u652F\u63F4 \u2197|PayPal\uB85C Bui Cong Nguyen \uD6C4\uC6D0 \u2197|\u1EE6ng h\u1ED9 Bui Cong Nguyen qua PayPal \u2197|Apoya a Bui Cong Nguyen en PayPal \u2197|Apoie Bui Cong Nguyen no PayPal \u2197|\u901A\u8FC7 PayPal \u652F\u6301 Bui Cong Nguyen \u2197
Height target \xB7 {0} cm|Taille cible \xB7 {0} cm|\u76EE\u6A19\u8EAB\u9577 \xB7 {0} cm|\uBAA9\uD45C \uD0A4 \xB7 {0} cm|Chi\u1EC1u cao m\u1EE5c ti\xEAu \xB7 {0} cm|Altura objetivo \xB7 {0} cm|Altura alvo \xB7 {0} cm|\u76EE\u6807\u8EAB\u9AD8 \xB7 {0} cm
Height|Taille|\u8EAB\u9577|\uD0A4|Chi\u1EC1u cao|Altura|Altura|\u8EAB\u9AD8
Weight|Poids|\u4F53\u91CD|\uCCB4\uC911|C\xE2n n\u1EB7ng|Peso|Peso|\u4F53\u91CD
Muscle|Muscles|\u7B4B\u8089|\uADFC\uC721|C\u01A1 b\u1EAFp|M\xFAsculo|M\xFAsculos|\u808C\u8089
Proportions|Proportions|\u6BD4\u7387|\uBE44\uC728|T\u1EF7 l\u1EC7|Proporciones|Propor\xE7\xF5es|\u6BD4\u4F8B
Balanced|\xC9quilibr\xE9|\u6A19\u6E96|\uADE0\uD615|C\xE2n \u0111\u1ED1i|Equilibrado|Equilibrado|\u5747\u8861
Athletic|Sportif|\u30B9\u30DD\u30FC\u30C4|\uC6B4\uB3D9\uD615|Th\u1EC3 thao|Atl\xE9tico|Atl\xE9tico|\u8FD0\u52A8\u578B
Lean|Mince|\u7D30\u8EAB|\uC2AC\uB9BC|M\u1EA3nh mai|Delgado|Magro|\u7EA4\u7626
Fuller|Rond|\u3075\u304F\u3088\u304B|\uD1B5\uD1B5|\u0110\u1EA7y \u0111\u1EB7n|Robusto|Robusto|\u4E30\u6EE1
Long legs|Jambes longues|\u811A\u9577|\uAE34 \uB2E4\uB9AC|Ch\xE2n d\xE0i|Piernas largas|Pernas longas|\u957F\u817F
Curved|Galb\xE9|\u66F2\u7DDA\u7684|\uACE1\uC120\uD615|\u0110\u01B0\u1EDDng cong|Curvil\xEDneo|Curvil\xEDneo|\u66F2\u7EBF\u578B
Broad shoulders|\xC9paules larges|\u5E83\u3044\u80A9|\uB113\uC740 \uC5B4\uAE68|Vai r\u1ED9ng|Hombros anchos|Ombros largos|\u5BBD\u80A9
Strong|Muscl\xE9|\u7B4B\u8089\u8CEA|\uADFC\uC721\uD615|C\u01A1 b\u1EAFp|Fuerte|Forte|\u5F3A\u58EE
Broad frame|Carrure large|\u5927\u67C4|\uD070 \uCCB4\uACA9|Khung r\u1ED9ng|Complexi\xF3n ancha|Porte largo|\u5BBD\u9AA8\u67B6
Runner|Coureur|\u30E9\u30F3\u30CA\u30FC|\uB7EC\uB108|Ch\u1EA1y b\u1ED9|Corredor|Corredor|\u8DD1\u8005
Smile|Sourire|\u7B11\u9854|\uBBF8\uC18C|C\u01B0\u1EDDi|Sonrisa|Sorriso|\u5FAE\u7B11
Blink|Cligner|\u307E\u3070\u305F\u304D|\uB208 \uAE5C\uBC15\uC784|Ch\u1EDBp m\u1EAFt|Parpadeo|Piscar|\u7728\u773C
Jaw|M\xE2choire|\u984E|\uD131|H\xE0m|Mand\xEDbula|Mand\xEDbula|\u4E0B\u5DF4
Brow|Sourcil|\u7709|\uB208\uC379|L\xF4ng m\xE0y|Ceja|Sobrancelha|\u7709\u6BDB
Turn|Rotation|\u56DE\u8EE2|\uD68C\uC804|Xoay|Giro|Giro|\u8F6C\u5934
Tilt|Inclinaison|\u50BE\u304D|\uAE30\uC6B8\uAE30|Nghi\xEAng \u0111\u1EA7u|Inclinaci\xF3n|Inclina\xE7\xE3o|\u503E\u659C
Opening character\u2026|Chargement\u2026|\u8AAD\u8FBC\u4E2D\u2026|\uBD88\uB7EC\uC624\uB294 \uC911\u2026|\u0110ang m\u1EDF nh\xE2n v\u1EADt\u2026|Cargando\u2026|Carregando\u2026|\u6B63\u5728\u52A0\u8F7D\u89D2\u8272\u2026
Left stick to move \xB7 Drag to look|Joystick gauche pour avancer \xB7 Glissez pour regarder|\u5DE6\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u79FB\u52D5\u30FB\u30C9\u30E9\u30C3\u30B0\u3067\u8996\u70B9\u5909\u66F4|\uC67C\uCABD \uC2A4\uD2F1 \uC774\uB3D9 \xB7 \uB4DC\uB798\uADF8\uB85C \uB458\uB7EC\uBCF4\uAE30|C\u1EA7n tr\xE1i \u0111\u1EC3 di chuy\u1EC3n \xB7 K\xE9o \u0111\u1EC3 nh\xECn|Palanca izquierda para moverse \xB7 Arrastra para mirar|Controle esquerdo para mover \xB7 Arraste para olhar|\u5DE6\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u67E5\u770B
WASD to move  /  Shift to run  /  Drag to look|WASD : marcher / Maj : courir / Glisser : regarder|WASD\u3067\u79FB\u52D5 / Shift\u3067\u8D70\u308B / \u30C9\u30E9\u30C3\u30B0\u3067\u8996\u70B9\u5909\u66F4|WASD \uC774\uB3D9 / Shift \uB2EC\uB9AC\uAE30 / \uB4DC\uB798\uADF8\uB85C \uBCF4\uAE30|WASD di chuy\u1EC3n / Shift ch\u1EA1y / K\xE9o \u0111\u1EC3 nh\xECn|WASD mover / Shift correr / Arrastrar para mirar|WASD mover / Shift correr / Arraste para olhar|WASD \u79FB\u52A8 / Shift \u8DD1\u6B65 / \u62D6\u52A8\u67E5\u770B
\u2039 Studio|\u2039 Studio|\u2039 \u7DE8\u96C6|\u2039 \uD3B8\uC9D1|\u2039 Studio|\u2039 Estudio|\u2039 Est\xFAdio|\u2039 \u5DE5\u4F5C\u5BA4
Use a self-contained, uncompressed triangle GLB without extensions or shape keys.|GLB triangul\xE9 non compress\xE9 et autonome, sans extension ni morphing.|\u62E1\u5F35\u3084\u30B7\u30A7\u30A4\u30D7\u30AD\u30FC\u306E\u306A\u3044\u5358\u4F53\u306E\u975E\u5727\u7E2E\u4E09\u89D2\u5F62GLB\u3092\u4F7F\u7528\u3002|\uD655\uC7A5 \uBC0F \uC170\uC774\uD504 \uD0A4 \uC5C6\uB294 \uBE44\uC555\uCD95 \uB0B4\uC7A5 \uC0BC\uAC01\uD615 GLB\uB97C \uC0AC\uC6A9\uD558\uC138\uC694.|D\xF9ng GLB l\u01B0\u1EDBi tam gi\xE1c kh\xF4ng n\xE9n, nh\xFAng s\u1EB5n d\u1EEF li\u1EC7u, kh\xF4ng ph\u1EA7n m\u1EDF r\u1ED9ng ho\u1EB7c kh\xF3a h\xECnh d\u1EA1ng.|GLB triangular aut\xF3nomo sin comprimir, sin extensiones ni claves de forma.|GLB triangular aut\xF4nomo sem compress\xE3o, extens\xF5es ou chaves de forma.|\u4F7F\u7528\u8D44\u6E90\u5185\u5D4C\u7684\u672A\u538B\u7F29\u4E09\u89D2\u7F51\u683C GLB\uFF0C\u65E0\u6269\u5C55\u6216\u5F62\u6001\u952E\u3002
Sample unavailable. Try your own GLB.|Exemple indisponible. Essayez votre GLB.|\u30B5\u30F3\u30D7\u30EB\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3002\u81EA\u5206\u306EGLB\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002|\uC0D8\uD50C\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC9C1\uC811 GLB\uB97C \uC120\uD0DD\uD558\uC138\uC694.|Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c m\u1EABu. H\xE3y ch\u1ECDn GLB c\u1EE7a b\u1EA1n.|Ejemplo no disponible. Prueba tu GLB.|Exemplo indispon\xEDvel. Tente seu GLB.|\u793A\u4F8B\u4E0D\u53EF\u7528\u3002\u8BF7\u5C1D\u8BD5\u81EA\u5DF1\u7684 GLB\u3002
Rig worker unavailable.|Moteur indisponible.|\u51E6\u7406\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3002|\uB9AC\uAE45\uC744 \uC2DC\uC791\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.|Kh\xF4ng th\u1EC3 kh\u1EDFi \u0111\u1ED9ng b\u1ED9 g\u1EAFn x\u01B0\u01A1ng.|Motor no disponible.|Motor indispon\xEDvel.|\u7ED1\u5B9A\u5F15\u64CE\u4E0D\u53EF\u7528\u3002
Use at most 128 mesh parts.|128 parties maximum.|\u30E1\u30C3\u30B7\u30E5\u306F128\u500B\u307E\u3067\u3002|\uBA54\uC2DC \uCD5C\uB300 128\uAC1C.|T\u1ED1i \u0111a 128 ph\u1EA7n l\u01B0\u1EDBi.|M\xE1ximo 128 piezas.|M\xE1ximo de 128 partes.|\u7F51\u683C\u90E8\u4EF6\u6700\u591A128\u4E2A\u3002
Embedded data only.|Donn\xE9es int\xE9gr\xE9es uniquement.|\u57CB\u3081\u8FBC\u307F\u30C7\u30FC\u30BF\u306E\u307F\u3002|\uB0B4\uC7A5 \uB370\uC774\uD130\uB9CC \uAC00\uB2A5.|Ch\u1EC9 d\xF9ng d\u1EEF li\u1EC7u nh\xFAng.|Solo datos integrados.|Apenas dados incorporados.|\u4EC5\u652F\u6301\u5185\u5D4C\u6570\u636E\u3002
Too many parts or images for Lite.|Trop de pi\xE8ces ou d\u2019images.|\u90E8\u54C1\u307E\u305F\u306F\u753B\u50CF\u304C\u591A\u3059\u304E\u307E\u3059\u3002|\uBD80\uD488 \uB610\uB294 \uC774\uBBF8\uC9C0\uAC00 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4.|Qu\xE1 nhi\u1EC1u b\u1ED9 ph\u1EADn ho\u1EB7c \u1EA3nh.|Demasiadas piezas o im\xE1genes.|Muitas pe\xE7as ou imagens.|\u90E8\u4EF6\u6216\u56FE\u7247\u8FC7\u591A\u3002
Apply transforms and remove existing rigs or instances.|Appliquez les transformations, retirez squelettes et instances.|\u5909\u63DB\u3092\u9069\u7528\u3057\u30EA\u30B0\u3084\u30A4\u30F3\u30B9\u30BF\u30F3\u30B9\u3092\u524A\u9664\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uBCC0\uD658\uC744 \uC801\uC6A9\uD558\uACE0 \uB9AC\uADF8\uC640 \uC778\uC2A4\uD134\uC2A4\uB97C \uC81C\uAC70\uD558\uC138\uC694.|\xC1p d\u1EE5ng bi\u1EBFn \u0111\u1ED5i v\xE0 b\u1ECF khung x\u01B0\u01A1ng ho\u1EB7c b\u1EA3n th\u1EC3 hi\u1EC7n.|Aplica transformaciones y elimina esqueletos o instancias.|Aplique transforma\xE7\xF5es e remova rigs ou inst\xE2ncias.|\u5E94\u7528\u53D8\u6362\u5E76\u79FB\u9664\u9AA8\u67B6\u6216\u5B9E\u4F8B\u3002
Use standard float positions.|Positions flottantes standard requises.|\u6A19\u6E96\u306E\u6D6E\u52D5\u5C0F\u6570\u70B9\u5EA7\u6A19\u3092\u4F7F\u7528\u3002|\uD45C\uC900 \uC2E4\uC218 \uC88C\uD45C\uB97C \uC0AC\uC6A9\uD558\uC138\uC694.|D\xF9ng t\u1ECDa \u0111\u1ED9 d\u1EA5u ph\u1EA9y \u0111\u1ED9ng chu\u1EA9n.|Usa coordenadas de coma flotante est\xE1ndar.|Use coordenadas de ponto flutuante padr\xE3o.|\u8BF7\u4F7F\u7528\u6807\u51C6\u6D6E\u70B9\u5750\u6807\u3002
Neutral|Neutre|\u7121\u8868\u60C5|\uBB34\uD45C\uC815|Trung t\xEDnh|Neutro|Neutro|\u81EA\u7136
Friendly|Amical|\u89AA\u3057\u307F|\uCE5C\uADFC\uD568|Th\xE2n thi\u1EC7n|Amistoso|Amig\xE1vel|\u53CB\u597D
Happy|Joyeux|\u559C\u3073|\uD589\uBCF5|Vui v\u1EBB|Feliz|Feliz|\u5F00\u5FC3
Curious|Curieux|\u597D\u5947\u5FC3|\uD638\uAE30\uC2EC|T\xF2 m\xF2|Curioso|Curioso|\u597D\u5947
Surprised|Surpris|\u9A5A\u304D|\uB180\uB78C|Ng\u1EA1c nhi\xEAn|Sorpresa|Surpresa|\u60CA\u8BB6
Neck girth|Tour de cou|\u9996\u5468\u308A|\uBAA9\uB458\uB808|V\xF2ng c\u1ED5|Contorno de cuello|Circunfer\xEAncia do pesco\xE7o|\u9888\u56F4
Neck length|Longueur du cou|\u9996\u306E\u9577\u3055|\uBAA9 \uAE38\uC774|Chi\u1EC1u d\xE0i c\u1ED5|Largo de cuello|Comprimento do pesco\xE7o|\u9888\u957F
Shoulder width|Largeur des \xE9paules|\u80A9\u5E45|\uC5B4\uAE68\uB108\uBE44|R\u1ED9ng vai|Ancho de hombros|Largura dos ombros|\u80A9\u5BBD
Shoulder muscle|Muscles des \xE9paules|\u80A9\u306E\u7B4B\u8089|\uC5B4\uAE68 \uADFC\uC721|C\u01A1 vai|M\xFAsculo de hombros|M\xFAsculo dos ombros|\u80A9\u90E8\u808C\u8089
Chest width|Largeur du thorax|\u80F8\u5E45|\uAC00\uC2B4 \uB108\uBE44|R\u1ED9ng ng\u1EF1c|Ancho del pecho|Largura do peito|\u80F8\u5BBD
Chest depth|\xC9paisseur du thorax|\u80F8\u306E\u539A\u307F|\uAC00\uC2B4 \uB450\uAED8|\u0110\u1ED9 d\xE0y ng\u1EF1c|Fondo del pecho|Profundidade do peito|\u80F8\u539A
Torso length|Longueur du torse|\u80F4\u306E\u9577\u3055|\uBAB8\uD1B5 \uAE38\uC774|Chi\u1EC1u d\xE0i th\xE2n|Largo de torso|Comprimento do tronco|\u8EAF\u5E72\u957F\u5EA6
Bust height|Hauteur de poitrine|\u30D0\u30B9\u30C8\u4F4D\u7F6E|\uAC00\uC2B4 \uB192\uC774|\u0110\u1ED9 cao ng\u1EF1c|Altura del busto|Altura do busto|\u80F8\u90E8\u9AD8\u5EA6
Bust spacing|\xC9cart de poitrine|\u30D0\u30B9\u30C8\u9593\u9694|\uAC00\uC2B4 \uAC04\uACA9|Kho\u1EA3ng c\xE1ch ng\u1EF1c|Separaci\xF3n de busto|Espa\xE7amento do busto|\u80F8\u8DDD
Chest muscle|Pectoraux|\u80F8\u7B4B|\uAC00\uC2B4 \uADFC\uC721|C\u01A1 ng\u1EF1c|Pectorales|Peitorais|\u80F8\u808C
Back width|Largeur du dos|\u80CC\u5E45|\uB4F1 \uB108\uBE44|R\u1ED9ng l\u01B0ng|Ancho de espalda|Largura das costas|\u80CC\u5BBD
Torso taper|Torse en V|\u80F4\u306E\u7D5E\u308A|\uC0C1\uCCB4 \uACBD\uC0AC|\u0110\u1ED9 thu\xF4n th\xE2n|Torso en V|Tronco em V|\u8EAF\u5E72\u6536\u7A84
Waist|Tour de taille|\u30A6\u30A8\u30B9\u30C8|\uD5C8\uB9AC|Eo|Cintura|Cintura|\u8170\u56F4
Abdomen|Ventre|\u8179\u90E8|\uBCF5\uBD80|B\u1EE5ng|Abdomen|Abd\xF4men|\u8179\u90E8
Hip width|Largeur des hanches|\u8170\u5E45|\uACE8\uBC18 \uB108\uBE44|R\u1ED9ng h\xF4ng|Ancho de cadera|Largura do quadril|\u80EF\u5BBD
Hip depth|\xC9paisseur des hanches|\u8170\u306E\u539A\u307F|\uACE8\uBC18 \uB450\uAED8|\u0110\u1ED9 d\xE0y h\xF4ng|Fondo de cadera|Profundidade do quadril|\u80EF\u539A
Seat volume|Volume des fesses|\u30D2\u30C3\u30D7\u306E\u5927\u304D\u3055|\uC5C9\uB369\uC774 \uD06C\uAE30|K\xEDch th\u01B0\u1EDBc m\xF4ng|Volumen de gl\xFAteos|Volume dos gl\xFAteos|\u81C0\u90E8\u5927\u5C0F
Upper arm length|Longueur du bras|\u4E0A\u8155\u9577|\uC704\uD314 \uAE38\uC774|D\xE0i b\u1EAFp tay|Largo del brazo|Comprimento do bra\xE7o|\u4E0A\u81C2\u957F\u5EA6
Forearm length|Longueur de l\u2019avant-bras|\u524D\u8155\u9577|\uC544\uB798\uD314 \uAE38\uC774|D\xE0i c\u1EB3ng tay|Largo del antebrazo|Comprimento do antebra\xE7o|\u524D\u81C2\u957F\u5EA6
Upper arm girth|Tour de bras|\u4E0A\u8155\u5468\u308A|\uC704\uD314 \uB458\uB808|V\xF2ng b\u1EAFp tay|Contorno de brazo|Circunfer\xEAncia do bra\xE7o|\u4E0A\u81C2\u56F4
Forearm girth|Tour d\u2019avant-bras|\u524D\u8155\u5468\u308A|\uC544\uB798\uD314 \uB458\uB808|V\xF2ng c\u1EB3ng tay|Contorno del antebrazo|Circunfer\xEAncia do antebra\xE7o|\u524D\u81C2\u56F4
Hand size|Taille des mains|\u624B\u306E\u5927\u304D\u3055|\uC190 \uD06C\uAE30|C\u1EE1 b\xE0n tay|Tama\xF1o de mano|Tamanho da m\xE3o|\u624B\u638C\u5927\u5C0F
Finger length|Longueur des doigts|\u6307\u306E\u9577\u3055|\uC190\uAC00\uB77D \uAE38\uC774|D\xE0i ng\xF3n tay|Largo de dedos|Comprimento dos dedos|\u624B\u6307\u957F\u5EA6
Thigh length|Longueur de cuisse|\u592A\u3082\u3082\u306E\u9577\u3055|\uD5C8\uBC85\uC9C0 \uAE38\uC774|D\xE0i \u0111\xF9i|Largo del muslo|Comprimento da coxa|\u5927\u817F\u957F\u5EA6
Shin length|Longueur du tibia|\u3059\u306D\u306E\u9577\u3055|\uC815\uAC15\uC774 \uAE38\uC774|D\xE0i c\u1EB3ng ch\xE2n|Largo de tibia|Comprimento da canela|\u5C0F\u817F\u957F\u5EA6
Thigh girth|Tour de cuisse|\u592A\u3082\u3082\u5468\u308A|\uD5C8\uBC85\uC9C0 \uB458\uB808|V\xF2ng \u0111\xF9i|Contorno de muslo|Circunfer\xEAncia da coxa|\u5927\u817F\u56F4
Calf|Mollet|\u3075\u304F\u3089\u306F\u304E|\uC885\uC544\uB9AC|B\u1EAFp ch\xE2n|Pantorrilla|Panturrilha|\u5C0F\u817F\u809A
Ankle|Cheville|\u8DB3\u9996|\uBC1C\uBAA9|C\u1ED5 ch\xE2n|Tobillo|Tornozelo|\u811A\u8E1D
Foot width|Largeur du pied|\u8DB3\u5E45|\uBC1C \uB108\uBE44|R\u1ED9ng b\xE0n ch\xE2n|Ancho del pie|Largura do p\xE9|\u811A\u5BBD
Foot length|Longueur du pied|\u8DB3\u9577|\uBC1C \uAE38\uC774|D\xE0i b\xE0n ch\xE2n|Largo del pie|Comprimento do p\xE9|\u811A\u957F
Short crop|Coupe courte|\u30B7\u30E7\u30FC\u30C8|\uC9E7\uC740 \uBA38\uB9AC|T\xF3c ng\u1EAFn|Corte corto|Corte curto|\u77ED\u53D1
Slicked back|Plaqu\xE9 en arri\xE8re|\u30AA\u30FC\u30EB\u30D0\u30C3\u30AF|\uC62C\uBC31|Vu\u1ED1t ng\u01B0\u1EE3c|Hacia atr\xE1s|Penteado para tr\xE1s|\u80CC\u5934
Tee & straight jeans|T-shirt et jean droit|T\u30B7\u30E3\u30C4\u3068\u30B8\u30FC\u30F3\u30BA|\uD2F0\uC154\uCE20\uC640 \uCCAD\uBC14\uC9C0|\xC1o thun v\xE0 qu\u1EA7n jean|Camiseta y vaqueros|Camiseta e jeans|T\u6064\u548C\u76F4\u7B52\u725B\u4ED4\u88E4
Jersey & sport shorts|Maillot et short de sport|\u30E6\u30CB\u30D5\u30A9\u30FC\u30E0\u3068\u77ED\u30D1\u30F3|\uC720\uB2C8\uD3FC\uACFC \uC6B4\uB3D9 \uBC18\uBC14\uC9C0|\xC1o v\xE0 qu\u1EA7n \u0111\xF9i th\u1EC3 thao|Camiseta y pantal\xF3n deportivo|Camisa e short esportivo|\u7403\u8863\u548C\u8FD0\u52A8\u77ED\u88E4
Drag to turn \xB7 Pinch to zoom.|Glissez pour tourner \xB7 Pincez pour zoomer.|\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u30FB\u30D4\u30F3\u30C1\u3067\u30BA\u30FC\u30E0\u3002|\uB4DC\uB798\uADF8\uB85C \uD68C\uC804 \xB7 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300.|K\xE9o \u0111\u1EC3 xoay \xB7 Ch\u1EE5m ng\xF3n tay \u0111\u1EC3 thu ph\xF3ng.|Arrastra para girar \xB7 Pellizca para ampliar.|Arraste para girar \xB7 Pin\xE7a para ampliar.|\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E\u3002
Drag to turn \xB7 Space plays.|Glissez pour tourner \xB7 Espace pour lire.|\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u30FB\u30B9\u30DA\u30FC\u30B9\u3067\u518D\u751F\u3002|\uB4DC\uB798\uADF8\uB85C \uD68C\uC804 \xB7 \uC2A4\uD398\uC774\uC2A4\uB85C \uC7AC\uC0DD.|K\xE9o \u0111\u1EC3 xoay \xB7 Ph\xEDm c\xE1ch \u0111\u1EC3 ph\xE1t.|Arrastra para girar \xB7 Espacio para reproducir.|Arraste para girar \xB7 Espa\xE7o para reproduzir.|\u62D6\u52A8\u65CB\u8F6C \xB7 \u7A7A\u683C\u64AD\u653E\u3002
Choose static GLB|Choisir un GLB statique|\u9759\u6B62GLB\u3092\u9078\u629E|\uC815\uC801 GLB \uC120\uD0DD|Ch\u1ECDn GLB t\u0129nh|Elegir GLB est\xE1tico|Escolher GLB est\xE1tico|\u9009\u62E9\u9759\u6001 GLB
Show original face|Voir le visage initial|\u5143\u306E\u9854\u3092\u8868\u793A|\uC6D0\uB798 \uC5BC\uAD74 \uBCF4\uAE30|Xem m\u1EB7t g\u1ED1c|Ver cara original|Ver rosto original|\u663E\u793A\u539F\u59CB\u8138\u578B
Use estimated colors|Utiliser les couleurs estim\xE9es|\u63A8\u5B9A\u8272\u3092\u4F7F\u7528|\uCD94\uC815 \uC0C9\uC0C1 \uC0AC\uC6A9|D\xF9ng m\xE0u \u01B0\u1EDBc t\xEDnh|Usar colores estimados|Usar cores estimadas|\u4F7F\u7528\u4F30\u8BA1\u989C\u8272
Auto|Auto|\u81EA\u52D5|\uC790\uB3D9|T\u1EF1 \u0111\u1ED9ng|Auto|Auto|\u81EA\u52A8
Manual \xB7 5 points|Manuel \xB7 5 points|\u624B\u52D5\u30FB5\u70B9|\uC218\uB3D9 \xB7 5\uC810|Th\u1EE7 c\xF4ng \xB7 5 \u0111i\u1EC3m|Manual \xB7 5 puntos|Manual \xB7 5 pontos|\u624B\u52A8 \xB7 5\u70B9
Detecting on this device\u2026|D\xE9tection sur cet appareil\u2026|\u7AEF\u672B\u3067\u691C\u51FA\u4E2D\u2026|\uAE30\uAE30\uC5D0\uC11C \uAC10\uC9C0 \uC911\u2026|\u0110ang nh\u1EADn di\u1EC7n tr\xEAn thi\u1EBFt b\u1ECB\u2026|Detectando en el dispositivo\u2026|Detectando no dispositivo\u2026|\u6B63\u5728\u672C\u673A\u68C0\u6D4B\u2026
Face detected. Check the points and apply.|Visage d\xE9tect\xE9. V\xE9rifiez les points et appliquez.|\u9854\u3092\u691C\u51FA\u3002\u5404\u70B9\u3092\u78BA\u8A8D\u3057\u9069\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uC5BC\uAD74 \uAC10\uC9C0 \uC644\uB8CC. \uC810\uC744 \uD655\uC778\uD558\uACE0 \uC801\uC6A9\uD558\uC138\uC694.|\u0110\xE3 ph\xE1t hi\u1EC7n m\u1EB7t. Ki\u1EC3m tra c\xE1c \u0111i\u1EC3m r\u1ED3i \xE1p d\u1EE5ng.|Cara detectada. Revisa los puntos y aplica.|Rosto detectado. Confira os pontos e aplique.|\u5DF2\u68C0\u6D4B\u5230\u9762\u90E8\u3002\u786E\u8BA4\u6807\u8BB0\u540E\u5E94\u7528\u3002
Open mouth: lip shape and face length skipped.|Bouche ouverte : l\xE8vres et longueur du visage conserv\xE9es.|\u53E3\u304C\u958B\u3044\u3066\u3044\u308B\u305F\u3081\u5507\u3068\u9854\u306E\u9577\u3055\u306F\u7DAD\u6301\u3057\u307E\u3059\u3002|\uC785\uC774 \uC5F4\uB824 \uC785\uC220\uACFC \uC5BC\uAD74 \uAE38\uC774\uB97C \uC720\uC9C0\uD569\uB2C8\uB2E4.|Mi\u1EC7ng m\u1EDF: gi\u1EEF nguy\xEAn m\xF4i v\xE0 chi\u1EC1u d\xE0i m\u1EB7t.|Boca abierta: se conservan los labios y la longitud facial.|Boca aberta: l\xE1bios e comprimento facial mantidos.|\u5634\u5DF4\u5F20\u5F00\uFF1A\u4FDD\u7559\u5507\u5F62\u548C\u8138\u957F\u3002
Detector unavailable. Mark five points instead.|D\xE9tection indisponible. Marquez cinq points.|\u691C\u51FA\u4E0D\u53EF\u30025\u70B9\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uAC10\uC9C0 \uBD88\uAC00. \uB2E4\uC12F \uC810\uC744 \uD45C\uC2DC\uD558\uC138\uC694.|Kh\xF4ng th\u1EC3 t\u1EF1 \u0111\u1ED9ng nh\u1EADn di\u1EC7n. H\xE3y \u0111\xE1nh d\u1EA5u 5 \u0111i\u1EC3m.|Detector no disponible. Marca cinco puntos.|Detector indispon\xEDvel. Marque cinco pontos.|\u68C0\u6D4B\u5668\u4E0D\u53EF\u7528\uFF0C\u8BF7\u624B\u52A8\u6807\u8BB0\u4E94\u70B9\u3002
Use a photo of one person or mark five points.|Une seule personne ou marquez cinq points.|1\u4EBA\u306E\u5199\u771F\u3092\u9078\u3076\u304B5\u70B9\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uD55C \uBA85\uC758 \uC0AC\uC9C4\uC744 \uC4F0\uAC70\uB098 \uB2E4\uC12F \uC810\uC744 \uD45C\uC2DC\uD558\uC138\uC694.|Ch\u1ECDn \u1EA3nh m\u1ED9t ng\u01B0\u1EDDi ho\u1EB7c \u0111\xE1nh d\u1EA5u 5 \u0111i\u1EC3m.|Usa una foto individual o marca cinco puntos.|Use uma foto individual ou marque cinco pontos.|\u4F7F\u7528\u5355\u4EBA\u7167\u6216\u6807\u8BB0\u4E94\u70B9\u3002
Use a closer, straight-on photo with open eyes or mark five points.|Choisissez un gros plan de face, yeux ouverts, ou marquez cinq points.|\u76EE\u3092\u958B\u3051\u305F\u6B63\u9762\u306E\u8FD1\u5F71\u3092\u4F7F\u3046\u304B5\u70B9\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uB208\uC744 \uB72C \uC815\uBA74 \uC0AC\uC9C4\uC744 \uAC00\uAE5D\uAC8C \uCC0D\uAC70\uB098 \uB2E4\uC12F \uC810\uC744 \uD45C\uC2DC\uD558\uC138\uC694.|D\xF9ng \u1EA3nh c\u1EADn m\u1EB7t ch\xEDnh di\u1EC7n, m\u1EDF m\u1EAFt ho\u1EB7c \u0111\xE1nh d\u1EA5u 5 \u0111i\u1EC3m.|Usa un primer plano frontal con ojos abiertos o marca cinco puntos.|Use um retrato de frente com olhos abertos ou marque cinco pontos.|\u4F7F\u7528\u7741\u773C\u7684\u6B63\u9762\u8FD1\u7167\u6216\u6807\u8BB0\u4E94\u70B9\u3002
Left pupil (your left)|Pupille \xE0 votre gauche|\u753B\u9762\u5DE6\u306E\u77B3\u5B54|\uD654\uBA74 \uC67C\uCABD \uB3D9\uACF5|\u0110\u1ED3ng t\u1EED b\xEAn tr\xE1i m\xE0n h\xECnh|Pupila a tu izquierda|Pupila \xE0 sua esquerda|\u753B\u9762\u5DE6\u4FA7\u77B3\u5B54
Right pupil|Pupille droite|\u53F3\u306E\u77B3\u5B54|\uC624\uB978\uCABD \uB3D9\uACF5|\u0110\u1ED3ng t\u1EED ph\u1EA3i|Pupila derecha|Pupila direita|\u53F3\u4FA7\u77B3\u5B54
Left outer cheek below the eye|Bord gauche de la joue sous l\u2019\u0153il|\u5DE6\u76EE\u306E\u4E0B\u306E\u982C\u306E\u5916\u5074|\uC67C\uCABD \uB208 \uC544\uB798 \uBCFC \uAC00\uC7A5\uC790\uB9AC|Vi\u1EC1n m\xE1 tr\xE1i d\u01B0\u1EDBi m\u1EAFt|Borde de mejilla izquierda bajo el ojo|Borda da bochecha esquerda abaixo do olho|\u5DE6\u773C\u4E0B\u65B9\u8138\u988A\u5916\u7F18
Right outer cheek at the same height|Bord droit \xE0 la m\xEAme hauteur|\u540C\u3058\u9AD8\u3055\u306E\u53F3\u982C\u306E\u5916\u5074|\uAC19\uC740 \uB192\uC774\uC758 \uC624\uB978\uCABD \uBCFC \uAC00\uC7A5\uC790\uB9AC|Vi\u1EC1n m\xE1 ph\u1EA3i c\xF9ng \u0111\u1ED9 cao|Mejilla derecha a la misma altura|Bochecha direita na mesma altura|\u540C\u9AD8\u5EA6\u53F3\u8138\u988A\u5916\u7F18
Bottom of chin|Bas du menton|\u984E\u306E\u4E0B\u7AEF|\uD131 \uB05D|\u0110\xE1y c\u1EB1m|Base de la barbilla|Base do queixo|\u4E0B\u5DF4\u5E95\u7AEF
Face shape|Forme du visage|\u9854\u306E\u5F62|\uC5BC\uAD74\uD615|H\xECnh d\xE1ng m\u1EB7t|Forma del rostro|Formato do rosto|\u8138\u578B
Face width|Largeur du visage|\u9854\u5E45|\uC5BC\uAD74 \uB108\uBE44|Chi\u1EC1u r\u1ED9ng m\u1EB7t|Ancho del rostro|Largura do rosto|\u8138\u5BBD
Face length|Longueur du visage|\u9854\u306E\u9577\u3055|\uC5BC\uAD74 \uAE38\uC774|Chi\u1EC1u d\xE0i m\u1EB7t|Largo del rostro|Comprimento do rosto|\u8138\u957F
Jaw width|Largeur de la m\xE2choire|\u984E\u5E45|\uD131 \uB108\uBE44|Chi\u1EC1u r\u1ED9ng h\xE0m|Ancho de mand\xEDbula|Largura da mand\xEDbula|\u4E0B\u988C\u5BBD\u5EA6
Nose width|Largeur du nez|\u9F3B\u5E45|\uCF54 \uB108\uBE44|Chi\u1EC1u r\u1ED9ng m\u0169i|Ancho de nariz|Largura do nariz|\u9F3B\u5BBD
Mouth width|Largeur de la bouche|\u53E3\u5E45|\uC785 \uB108\uBE44|Chi\u1EC1u r\u1ED9ng mi\u1EC7ng|Ancho de boca|Largura da boca|\u5634\u5BBD
Eye width|Largeur des yeux|\u76EE\u5E45|\uB208 \uB108\uBE44|Chi\u1EC1u r\u1ED9ng m\u1EAFt|Ancho de ojos|Largura dos olhos|\u773C\u5BBD
Brow height|Hauteur des sourcils|\u7709\u306E\u9AD8\u3055|\uB208\uC379 \uB192\uC774|\u0110\u1ED9 cao l\xF4ng m\xE0y|Altura de cejas|Altura das sobrancelhas|\u7709\u9AD8
Lip fullness|\xC9paisseur des l\xE8vres|\u5507\u306E\u539A\u307F|\uC785\uC220 \uB450\uAED8|\u0110\u1ED9 d\xE0y m\xF4i|Grosor de labios|Espessura dos l\xE1bios|\u5507\u539A
Photo poses|Poses photo|\u64AE\u5F71\u30DD\u30FC\u30BA|\uC0AC\uC9C4 \uD3EC\uC988|T\u1EA1o d\xE1ng|Poses para fotos|Poses para fotos|\u62CD\u7167\u59FF\u52BF
Relaxed|D\xE9tente|\u30EA\u30E9\u30C3\u30AF\u30B9|\uD3B8\uC548\uD558\uAC8C|Th\u01B0 gi\xE3n|Relajado|Relaxado|\u653E\u677E
Greeting|Salut|\u624B\u3092\u632F\u308B|\uC778\uC0AC|Ch\xE0o h\u1ECFi|Saludo|Sauda\xE7\xE3o|\u62DB\u624B
Mid-stride|En marche|\u6B69\u304F\u59FF|\uAC77\uB294 \uBAA8\uC2B5|S\u1EA3i b\u01B0\u1EDBc|Caminando|Caminhando|\u8FC8\u6B65
Seated portrait|Portrait assis|\u5EA7\u308A\u59FF|\uC549\uC740 \uBAA8\uC2B5|Ng\u1ED3i|Retrato sentado|Retrato sentado|\u5750\u59FF
Dance pose|Pose de danse|\u30C0\u30F3\u30B9\u30DD\u30FC\u30BA|\uB304\uC2A4 \uD3EC\uC988|D\xE1ng nh\u1EA3y|Pose de baile|Pose de dan\xE7a|\u821E\u59FF
Looking around|Regard de c\xF4t\xE9|\u898B\u56DE\u3059|\uB458\uB7EC\uBCF4\uAE30|Nh\xECn quanh|Mirar alrededor|Olhar ao redor|\u73AF\u987E
Photo desk|Atelier photo|\u64AE\u5F71|\uC0AC\uC9C4 \uB3C4\uAD6C|G\xF3c ch\u1EE5p \u1EA3nh|Estudio de fotos|Est\xFAdio de fotos|\u6444\u5F71\u53F0
Transparent PNG|PNG transparent|\u900F\u904EPNG|\uD22C\uBA85 PNG|PNG n\u1EC1n trong|PNG transparente|PNG transparente|\u900F\u660E PNG
5 angles \xB7 PNG|5 angles \xB7 PNG|5\u65B9\u5411\u30FBPNG|5\uAC1C \uAC01\uB3C4 \xB7 PNG|5 g\xF3c \xB7 PNG|5 \xE1ngulos \xB7 PNG|5 \xE2ngulos \xB7 PNG|5 \u4E2A\u89D2\u5EA6 \xB7 PNG
Saved on this device|Sur cet appareil|\u7AEF\u672B\u5185\u306E\u4FDD\u5B58\u30C7\u30FC\u30BF|\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5|L\u01B0u tr\xEAn thi\u1EBFt b\u1ECB|En este dispositivo|Neste dispositivo|\u672C\u673A\u5B58\u6863
Save|Sauver|\u4FDD\u5B58|\uC800\uC7A5|L\u01B0u|Guardar|Salvar|\u4FDD\u5B58
Open|Ouvrir|\u958B\u304F|\uC5F4\uAE30|M\u1EDF|Abrir|Abrir|\u6253\u5F00
Delete|Supprimer|\u524A\u9664|\uC0AD\uC81C|X\xF3a|Eliminar|Excluir|\u5220\u9664
Project name|Nom du projet|\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u540D|\uD504\uB85C\uC81D\uD2B8 \uC774\uB984|T\xEAn d\u1EF1 \xE1n|Nombre del proyecto|Nome do projeto|\u9879\u76EE\u540D
Preview speed|Vitesse de lecture|\u518D\u751F\u901F\u5EA6|\uBBF8\uB9AC\uBCF4\uAE30 \uC18D\uB3C4|T\u1ED1c \u0111\u1ED9 xem|Velocidad de vista previa|Velocidade da pr\xE9via|\u9884\u89C8\u901F\u5EA6
Previous frame|Image pr\xE9c\xE9dente|\u524D\u306E\u30D5\u30EC\u30FC\u30E0|\uC774\uC804 \uD504\uB808\uC784|Khung tr\u01B0\u1EDBc|Fotograma anterior|Quadro anterior|\u4E0A\u4E00\u5E27
Next frame|Image suivante|\u6B21\u306E\u30D5\u30EC\u30FC\u30E0|\uB2E4\uC74C \uD504\uB808\uC784|Khung sau|Fotograma siguiente|Pr\xF3ximo quadro|\u4E0B\u4E00\u5E27
Pose paused. Save a PNG in Scene.|Pose fig\xE9e. Enregistrez un PNG dans Sc\xE8ne.|\u30B7\u30FC\u30F3\u304B\u3089PNG\u3092\u4FDD\u5B58\u3067\u304D\u307E\u3059\u3002|\uC7A5\uBA74\uC5D0\uC11C PNG\uB85C \uC800\uC7A5\uD558\uC138\uC694.|\u0110\xE3 d\u1EEBng t\u1EA1o d\xE1ng. L\u01B0u PNG \u1EDF m\u1EE5c C\u1EA3nh.|Pose en pausa. Guarda un PNG en Escena.|Pose pausada. Salve um PNG em Cena.|\u5DF2\u6682\u505C\u3002\u8BF7\u5728\u573A\u666F\u4E2D\u4FDD\u5B58 PNG\u3002
Project saved on this device.|Projet enregistr\xE9 sur cet appareil.|\u7AEF\u672B\u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F\u3002|\uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uD588\uC2B5\uB2C8\uB2E4.|\u0110\xE3 l\u01B0u d\u1EF1 \xE1n tr\xEAn thi\u1EBFt b\u1ECB.|Proyecto guardado aqu\xED.|Projeto salvo neste dispositivo.|\u9879\u76EE\u5DF2\u4FDD\u5B58\u5728\u672C\u673A\u3002
Viewport PNG|PNG de la vue|\u8868\u793A\u3092PNG\u4FDD\u5B58|\uD654\uBA74 PNG|PNG khung nh\xECn|PNG de vista|PNG da tela|\u89C6\u56FE PNG
5 portraits \xB7 PNG|5 portraits \xB7 PNG|\u98545\u65B9\u5411\u30FBPNG|\uC5BC\uAD74 5\uCEF7 \xB7 PNG|5 \u1EA3nh m\u1EB7t \xB7 PNG|5 retratos \xB7 PNG|5 retratos \xB7 PNG|5 \u5F20\u8096\u50CF \xB7 PNG`,fa={en:"English",fr:"Fran\xE7ais",ja:"\u65E5\u672C\u8A9E",ko:"\uD55C\uAD6D\uC5B4",vi:"Ti\u1EBFng Vi\u1EC7t",es:"Espa\xF1ol",pt:"Portugu\xEAs (BR)",zh:"\u7B80\u4F53\u4E2D\u6587"};function mg(s,e){if(Object.hasOwn(fa,s))return s;let t=e?.toLowerCase().split("-")[0];return Object.hasOwn(fa,t)?t:"en"}var gg=Object.keys(fa),da=new Map;for(let s of QS.split(`
`)){let e=s.split("|");if(e.length!==gg.length||da.has(e[0]))throw Error("Invalid locale: "+e[0]);da.set(e[0],e)}var eb=[[/^Opening ([A-Z]\d+.*)…$/,"Opening {0}\u2026"],[/^(.+) vertices · (\d+) bones · (\d+) ms to rig\. Check joints before export\.$/,"{0} vertices \xB7 {1} bones \xB7 {2} ms to rig. Check joints before export."],[/^Use 1–(\d+) vertices\.$/,"Use 1\u2013{0} vertices."],[/^Height target · (\d+) cm$/,"Height target \xB7 {0} cm"]];function Pc(s,e){if(e==="en")return s;let t=gg.indexOf(e);if(da.has(s))return da.get(s)[t]??s;for(let[n,i]of eb){let r=s.match(n);if(r)return(da.get(i)?.[t]??i).replace(/\{(\d+)\}/g,(o,a)=>r[+a+1])}return s}var is=document.getElementById("language");for(let[s,e]of Object.entries(fa))is.add(new Option(e,s));var xg;try{xg=localStorage.getItem("hs-language")}catch{}is.value=mg(xg,navigator.language);var pa=new WeakMap;function yg(s){let e=s.parentElement;if(!e||e.closest("script,style,svg,#language,#languageCode,#lyrics,#take,textarea,output"))return;let t=s.data.trim(),n=pa.get(s)??t;if(!n)return;let i=Pc(n,is.value);t!==i&&(e.tagName==="OPTION"&&!e.hasAttribute("value")&&(e.value=n),pa.set(s,n),s.data=s.data.replace(t,()=>i))}function _g(s){if(s.nodeType===Node.TEXT_NODE)return yg(s);if(s.nodeType!==Node.ELEMENT_NODE)return;let e=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);for(;e.nextNode();)yg(e.currentNode)}function vg(){document.documentElement.lang=is.value,document.getElementById("shot").dataset.loading=Pc("Opening character\u2026",is.value),document.getElementById("languageCode").textContent=is.value.toUpperCase(),_g(document.body);for(let s of document.querySelectorAll("[aria-label],[title],[placeholder]"))for(let e of["title","aria-label","placeholder"]){let t=s.getAttributeNode(e);t&&(pa.has(t)||pa.set(t,t.value),t.value=Pc(pa.get(t),is.value))}}is.onchange=()=>{try{localStorage.setItem("hs-language",is.value)}catch{}vg()};document.addEventListener("DOMContentLoaded",()=>{vg();let s=new MutationObserver(e=>{for(let t of e)for(let n of t.addedNodes)_g(n)});for(let e of document.querySelectorAll("header,aside,.tools,#play,#songEnd"))s.observe(e,{childList:!0,subtree:!0})},{once:!0});Zt();function tb(s=globalThis){return typeof s.WeakRef=="function"&&typeof s.FinalizationRegistry=="function"}function Mg(s){try{if(!tb())throw Error("Missing weak-reference support");return new _c(s)}catch(e){throw location.replace("reel.html"),e}}function Sg(s,e){if(!s||typeof s!="object"||Array.isArray(s))throw Error("Invalid style");let t={};for(let[n,i]of Object.entries(s)){if(n==="portrait"){if(![i?.width,i?.length].every(r=>Number.isFinite(r)&&Math.abs(r)<=.065))throw Error("Invalid portrait");t.portrait={width:i.width,length:i.length};continue}if(["haircut","outfit"].includes(n)&&typeof i=="string"&&Object.hasOwn(bc[Kr(e)?.family||"female"][n],i)){t[n]=i;continue}if(!["hair","shirt","bottom"].includes(n)||typeof i!="string"||!/^#[a-f0-9]{6}$/i.test(i))throw Error("Invalid tint");t[n]=i}return t}function bg(s){try{return Sg(JSON.parse(localStorage.getItem("look-"+s)),s)}catch{return{}}}function Td(s){if(s?.format!=="hs-project/1"||!$t.includes(s.id)||!Hn(s.move)&&!["Still","Idle","Walk","Run","Skip","LookAround","Talk","SitIdle","Wave","Dance","Sing","Sway","Reach"].includes(s.move)||!Number.isFinite(s.gaze)||Math.abs(s.gaze)>.22||!Number.isFinite(s.time)||s.time<0||s.time>4)throw Error("Invalid project");if(s.contact!==void 0&&typeof s.contact!="boolean")throw Error("Invalid contact");return{...s.contact===void 0?{}:{contact:s.contact},format:s.format,id:s.id,style:Sg(s.style,s.id),shape:Ac({format:"hs-body/1",shape:s.shape},s.id),move:s.move,gaze:s.gaze,time:s.time,keys:Qr({format:"hs-motion/1",keys:s.keys}).keys}}Zt();var wg={type:"change"},Ed={type:"start"},Ag={type:"end"},Lc=new Gi,Tg=new Bn,nb=Math.cos(70*Pe.DEG2RAD),Yt=new D,Ln=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ad=1e-6,Dc=class extends Yo{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ss.ROTATE,MIDDLE:Ss.DOLLY,RIGHT:Ss.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ue,this._lastTargetPosition=new D,this._quat=new Ue().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new D,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new D,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sb.bind(this),this._onPointerDown=ib.bind(this),this._onPointerUp=rb.bind(this),this._onContextMenu=db.bind(this),this._onMouseWheel=lb.bind(this),this._onKeyDown=cb.bind(this),this._onTouchStart=hb.bind(this),this._onTouchMove=ub.bind(this),this._onMouseDown=ob.bind(this),this._onMouseMove=ab.bind(this),this._interceptControlDown=fb.bind(this),this._interceptControlUp=pb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(wg),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Yt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lc.origin.copy(this.object.position),Lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lc.direction))<nb?this.object.lookAt(this.target):(Tg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lc.intersectPlane(Tg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ad||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ad||this._lastTargetPosition.distanceToSquared(this.target)>Ad?(this.dispatchEvent(wg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Yt.copy(i).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ib(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function sb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function rb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ag),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ob(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ht.DOLLY;break;case Ss.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}break;case Ss.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Ed)}function ab(s){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function lb(s){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(s.preventDefault(),this.dispatchEvent(Ed),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Ag))}function cb(s){this.enabled!==!1&&this._handleKeyDown(s)}function hb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1){this.state=ht.NONE;break}this._handleTouchStartRotate(s),this.state=ht.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1){this.state=ht.NONE;break}this._handleTouchStartPan(s),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ht.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Ed)}function ub(s){switch(this._trackPointer(s),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ht.NONE}}function db(s){this.enabled!==!1&&s.preventDefault()}function fb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}Zt();var Qt,rs,q=s=>document.getElementById(s),fn=document.querySelector("canvas"),zc=Mg({canvas:fn,antialias:!0,alpha:!0,preserveDrawingBuffer:!1});zc.setPixelRatio(Math.min(devicePixelRatio,1.65));var Ii=new ps,yt=new Zi(-2,2,2,-2,.01,20);yt.position.z=7;Ii.add(new Go(16775935,16768989,1.86));for(let[s,e,t,n,i]of[[16773592,2.29,-4,5,5],[14085375,.92,3,2,4],[16768970,3,1,3,-3]]){let r=new Ji(s,e);r.position.set(t,n,i),Ii.add(r)}var zd=Jt.map(s=>s.label),Vd=Object.fromEntries(zd.map((s,e)=>[e+3,Um(e+3)])),_t=[],xa=null,Tn=!1,no=[],Fe=3,wn=1.22,Hb=0,Wb=0;var tr=!1,Kg=0,Zg=0,Hd=0,Un=structuredClone(ua),Gd=structuredClone(ua),nr=[],Cs=[],ir=!1,nt={mode:"Studio",zoom:!1,rig:!1,shape:[0,0,0,0,0],move:"Still",gaze:0},Xb=bd.map((s,e)=>{let t=document.createElement("label");t.append(s[0].toUpperCase()+s.slice(1));let n=document.createElement("input"),i=document.createElement("input");return Object.assign(n,{type:"range",min:0,max:100,id:s}),Object.assign(i,{type:"number",min:0,max:100}),i.setAttribute("aria-label",s+" value"),i.onchange=()=>{if(!i.value){i.value=n.value;return}n.value=i.value,i.value=n.value,n.oninput(),Is()},n.onchange=()=>{Is()&&Xe("Saved locally \xB7 Recover restores the latest motion.")},n.oninput=()=>{ei(),nr[e]=+n.value/100,ir=!0,Xe("Preview only \xB7 set a keyframe to save your change."),Ot()},t.append(n,i),q("controls").append(t),[n,i]});for(let s of Object.keys(wd)){let e=document.createElement("button");e.textContent=s,e.onclick=()=>{ei(),nr=fg(s,nr),ir=!0,Ot(),Xe(s+" preview \xB7 Set keyframe to keep it.")},q("looks").append(e)}function Xe(s){q("status").textContent=s}function Ot(){if(q("shot").classList.contains("preview"))return;let s=Vd[Fe];q("take").textContent=Tn?s.map(l=>zd[l-3].split(" ")[0]).join("  /  "):zd[Fe-3];let e=Qt?.active?Qt.sample():null,t=e?Math.min(e.open,e.round):0,n=e?e.open-t:0,i=e?.5+.5*Math.sin(e.t*3.6):0,r=e?[.07+n*(.23+.12*i),Math.max(0,1-Math.abs(e.t%3.7-2)/.11),.79*e.open,.06+.23*e.open*i,.5,.5,.3]:nr,o=e?{...nt,move:Hn(nt.move)?nt.move:"Sing",pucker:.58*t,round:t,spread:n,squint:n*i}:nt;_t.forEach((l,c)=>{l.root.visible=Tn?s.includes(c):c===Fe,l.root.position.set(Tn?(s.indexOf(c)-.5)*(nt.zoom?1.64:xa==="Head"?1.59:2.95):0,0,0).applyQuaternion(yt.quaternion),l.root.visible&&(l.root.rotation.set(Wb,Hb,0,"YXZ"),c>=3&&(o.profile=Ma.get(c-3)),l.pose(r,e?e.t:wn*(Hn(o.move)?.seconds??4)/4,o),c>=3&&nt.contact&&l.contact(yt))}),zc.render(Ii,yt),Kb(),Xb.forEach(([l,c],h)=>{l.value=Math.round(nr[h]*100),document.activeElement!==c&&(c.value=l.value)}),q("time").value=Math.round(wn*100);let a=Hn(nt.move)?.seconds??4;q("clock").value=a===4?wn.toFixed(2)+" / 4 s":(wn*a/4).toFixed(1)+" / "+Number(a.toFixed(1))+" s",q("undo").disabled=!Cs.length,q("redo").disabled=!no.length}function Ps(s){wn=s,nr=Cc(Un,s),ir=!1,Ot()}function Gc(){q("ticks").replaceChildren(...Un.map(([s])=>{let e=document.createElement("b");return e.style.left=s*25+"%",e}))}function rr(){q("play").hasAttribute("data-song")&&(q("play").removeAttribute("data-song"),q("play").removeAttribute("aria-describedby"),q("play").textContent="Play")}function ei(){sr(),Qt?.active&&Qt.close(),cancelAnimationFrame(Hd),tr&&(q("play").textContent="Play"),tr=!1}function Jg(s){tr&&(Ps(((s-Kg)/1e3*4/(Hn(nt.move)?.seconds??4)+4)%4),Hd=requestAnimationFrame(Jg))}function Is(){if(ei(),!ir)return!0;let s=structuredClone(Un);return ug(s,wn,nr),s.length>241?(Xe("Maximum 241 frames. Edit an existing key."),!1):(no=[],Cs.push(Un),Cs.length>40&&Cs.shift(),Un=s,Wd(),ir=!1,Gc(),Ot(),Xe("Keyframe saved at "+wn.toFixed(2)+" s."),!0)}q("key").onclick=()=>{wn=Math.round(wn*100)/100,ir=!0,Is()};q("play").onclick=()=>{if(Qt?.active)return Qt.toggle();if(q("intro").hidden){if(q("play").hasAttribute("data-song"))return Qt.playWelcome();if(tr)return ei();Is()&&(Kg=performance.now()-250*wn*(Hn(nt.move)?.seconds??4),tr=!0,q("play").textContent="Pause",Hd=requestAnimationFrame(Jg))}};q("undo").onclick=()=>{ei(),Cs.length&&(no.push(Un),Un=Cs.pop(),Wd(),Gc(),Ps(wn),Xe("Undid last edit."))};function Wd(){try{localStorage.setItem("studio-take",JSON.stringify({format:"hs-motion/1",keys:Un}))}catch{Xe("Local storage unavailable. Save JSON instead.")}}q("restore").onclick=()=>{try{io(Qr(JSON.parse(localStorage.getItem("studio-take"))).keys,2)}catch{Xe("No saved motion on this device.")}};q("redo").onclick=()=>{ei(),no.length&&(Cs.push(Un),Un=no.pop(),Wd(),Gc(),Ps(wn))};document.addEventListener("keydown",s=>{if((s.ctrlKey||s.metaKey)&&s.key.toLowerCase()==="z"){if(s.target.closest("#bodyPanel")){s.shiftKey||(s.preventDefault(),q("undoBody").click());return}s.preventDefault(),q(s.shiftKey?"redo":"undo").click()}});q("time").oninput=s=>{rr(),ei(),Ps(+s.target.value/100),Xe("Set a keyframe after editing.")};function io(s,e){rr(),ei(),Gd=structuredClone(s),Un=structuredClone(Gd),Zg=e,Cs=[],no=[],q("take").textContent=["01 / HELLO","02 / LISTEN","03 / IMPORT"][e],document.querySelectorAll("[data-preset]").forEach(t=>t.setAttribute("aria-pressed",+t.dataset.preset===e)),Gc(),Ps(e===2?0:1.22),Xe("Adjust a slider, then set a keyframe.")}q("reset").onclick=()=>io(Gd,Zg);document.querySelectorAll("[data-preset]").forEach(s=>s.onclick=()=>io([ua,dg][+s.dataset.preset],+s.dataset.preset));q("file").onchange=async s=>{let e=s.target.files[0];if(s.target.value="",!!e)try{if(e.size>131072)throw Error("Choose a motion file smaller than 128 KiB.");let t=Qr(JSON.parse(await e.text()));io(t.keys,2),Xe("Loaded "+t.keys.length+" keys on this device.")}catch{Xe("Could not load this file. Use a valid hs-motion/1 JSON under 128 KiB.")}};q("save").onclick=()=>{if(!Is())return;let s=document.createElement("a"),e=Qr({format:"hs-motion/1",keys:Un});s.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),s.download="human-studio-motion.json",s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e3),Xe("Motion saved. No character or images in the file.")};var Nn=new Dc(yt,fn);Nn.minZoom=.45;Nn.maxZoom=9;Nn.target.set(0,.28,0);yt.position.set(0,.28,7);Nn.update();Nn.addEventListener("change",Ot);fn.addEventListener("webglcontextrestored",()=>Ot());function _a(s=0,e=.28,t=1){xa=null;let n=s*Math.PI/180;yt.position.set(7*Math.sin(n),e,7*Math.cos(n)),Nn.target.set(0,e,0),yt.zoom=t,yt.updateProjectionMatrix(),Nn.update(),Ot()}q("center").onclick=()=>nt.zoom?q("zoom").click():_a();function $g(s){xa=s,yt.position.set(0,.28,7),Nn.target.set(0,.28,0),Nn.update(),Ot();let e=new D,t=_t[Fe];if(!t)return;let n=s==="Head";t.joints.get(n?"Head":"Hips")[0].getWorldPosition(e);let r=yt.top-yt.bottom,o=n?.51:.81,a=(n?.54:.93)+(Tn?n?.795:1.475:0);if(Tn){let h=_t[Vd[Fe].find(u=>u!==Fe)].joints.get(n?"Head":"Hips")[0].getWorldPosition(new D);e.lerp(h,.5)}let l=Math.min(r/(2*o),(yt.right-yt.left)/(2*a));e.y+=n?.135:-.13,yt.zoom=Pe.clamp(l,.45,9),Nn.target.copy(e),yt.position.copy(e).add(new D(0,0,7)),yt.updateProjectionMatrix(),Nn.update(),Ot()}q("view").onchange=s=>{let e=s.target.value;nt.zoom&&q("zoom").click(),e==="Head"||e==="Hips"?$g(e):e==="Upper"?_a(0,1.27,1.7):_a(Number(e)),s.target.selectedIndex=0};q("surface").onchange=s=>{nt.mode=s.target.value,Ot()};var Bc=Ii.children.filter(s=>s.isLight);q("lights").onchange=s=>{let[e,t,n]=[[16773592,16768970,1],[16776696,13691647,1.13],[16758137,16750933,.86],[14807039,7929844,.64]][s.target.selectedIndex];Bc[0].intensity=1.86*n,Bc[1].color.setHex(e),Bc[3].color.setHex(t),Bc[2].intensity=n*.92,Ot()};fn.onkeydown=s=>{["ArrowLeft","ArrowRight","+","-"].includes(s.key)&&(s.preventDefault(),s.key.startsWith("Arrow")?yt.position.sub(Nn.target).applyAxisAngle(yt.up,s.key==="ArrowLeft"?-.2:.2).add(Nn.target):yt.zoom=Pe.clamp(yt.zoom*(s.key==="+"?1.2:1/1.2),.45,9),yt.updateProjectionMatrix(),Nn.update(),Ot())};function Vc(){let s=fn.clientWidth,e=fn.clientHeight;if(zc.setSize(s,e,!1),!s||!e)return;let t=Math.max(nt.zoom?1.49:Jt[Fe-3].family==="male"?2.73:2.45,(nt.zoom?.91:1.55)*(Tn?2:1)*e/s),n=nt.zoom?.28:0;yt.top=t+n,yt.bottom=n-t,yt.right=t*s/e,yt.left=-yt.right,yt.updateProjectionMatrix(),Ot()}io(ua,0);Ps(0);Vc();q("shot").classList.add("waiting");new ResizeObserver(()=>{Vc(),xa&&$g(xa)}).observe(fn);var Xd=matchMedia("(max-width:900px), (pointer:coarse)").matches;zc.setPixelRatio(Math.min(devicePixelRatio,Xd?1.15:1.65));var va=Object.fromEntries(Jt.map((s,e)=>[e+3,s.route.toUpperCase()]));for(let[s,e]of Jt.entries())q("cast").querySelector('[value="'+(s+3)+'"]')||q("cast").add(new Option(e.label,s+3),q("cast").querySelector("optgroup"));var qb={"14ca17eca0676db117269254d224d4c87375488a7d43e8a6b1d8de5754542c79":3,cadd8cd1fe4852fc6f2770dc7747e9d80c982a2cfa2ed69508ac91f464a8fd4d:3,e36c5c59e9080e6fc6fa824ff71e0b39504c2f66fd824912cc3765c85e7d32d1:4,"12dae537882c92e5b9f03a410a1a45e8ecaf49998e4f860dc9e98ebf253a5ef9":4},St=new Map;function qd(){for(let s of[3,4])q("cast").querySelector('[value="'+s+'"]').textContent=va[s]+(St.has(s)?" \xB7 Local":" \xB7 Community");q("restoreCommunity").hidden=!St.size}q("restoreCommunity").onclick=()=>{for(let s of St.keys())_t[s]&&(Ii.remove(_t[s].root),_t[s].dispose(),delete _t[s]);St.clear(),qd(),or(Fe>=3?Fe:3,Fe>=3&&Tn)};qd();q("open").onclick=()=>q("models").click();q("models").onchange=async s=>{let e=[...s.target.files];s.target.value="";try{let t=new Map;for(let n of e){if(n.size>3e7)throw Error();let i=await crypto.subtle.digest("SHA-256",await n.arrayBuffer()),r=qb[Array.from(new Uint8Array(i),o=>o.toString(16).padStart(2,"0")).join("")];if(!r||t.has(r))throw Error();t.set(r,n)}for(let[n,i]of t)St.get(n)!==i&&_t[n]&&(_t[n].dispose(),Ii.remove(_t[n].root),delete _t[n]),St.set(n,i);qd(),t.size&&await or(t.has(3)?3:4,t.size===2)}catch{Xe("Choose one R26 edition per character. Other GLBs are not supported.")}};function Yb(){ei(),q("shot").classList.add("preview"),q("editing").hidden=!0,q("anatomy").hidden=!0,q("intro").hidden=!1,q("cast").value=3,q("compare").setAttribute("aria-pressed",!1),q("take").textContent="A06 \xB7 R14 RENDER",q("play").parentElement.hidden=!0,q("watch").hidden=!1,Xe("Load both R26 files together for synchronized comparison.")}var Dn=0;async function Yd(s){return $t[s-3]+(Xd?"-lite":"")+".glb"}q("demo").onclick=s=>{s.preventDefault(),or(3,!0)};async function or(s,e=!1){let t=++Dn;(e||St.has(s))&&rr(),q("play").disabled=!_t[Fe],ei();try{let n=e?Vd[s]:[s];for(let i of n){if(_t[i])continue;Xe("Opening "+va[i]+"\u2026");let r=St.has(i)?await $r(await St.get(i).arrayBuffer()):await ha(await Yd(i),pi[i-3]);if(t!==Dn){r.dispose();return}_t[i]=r,r.root.visible=!1,Ii.add(r.root)}if(t!==Dn)return;q("shot").classList.remove("preview"),q("editing").hidden=q("play").parentElement.hidden=!1,q("intro").hidden=q("watch").hidden=!0,Fe=s,Tn=e;for(let i of n)i>=3&&!St.has(i)&&_t[i].applyStyle(pi[i-3]);if(s>=3)for(let[i,r]of Object.entries(bc[Jt[s-3].family]))q(i).replaceChildren(new Option("Original",""),...Object.entries(r).map(([o,a])=>new Option(a,o)));if($d(),q("shot").classList.toggle("paired",e&&s>=3),s>=3&&Ma.select(s-3),q("bodyPanel").hidden=St.has(s),q("sing").hidden=St.has(s),q("motionFile").hidden=St.has(s)||e,Xd)for(let i=3;i<_t.length;i++)_t[i]&&!n.includes(i)&&(Ii.remove(_t[i].root),_t[i].dispose(),delete _t[i]);q("pose").querySelector('[value="Custom"]')?.remove(),(nt.move==="Custom"||St.has(s))&&(nt.move="Still",q("pose").value="Still");for(let i of q("pose").options)i.disabled=St.has(s)&&!["Still","Walk","Sway","Reach"].includes(i.value);return q("explore").href="explore.html#"+($t[s-3]||"s06"),q("anatomy").hidden=!1,jb(),q("cast").value=s,q("compare").setAttribute("aria-pressed",e),q("shot").classList.toggle("alt",!0),q("shot").classList.remove("waiting"),Xe(e?"Same pose, time and view.":matchMedia("(pointer:coarse)").matches?"Drag to turn \xB7 Pinch to zoom.":"Drag to turn \xB7 Space plays."),Vc(),_a(),!0}catch(n){if(t!==Dn)return;q("cast").value=Fe,q("shot").classList.remove("waiting"),_t.slice(3).some(Boolean)||Yb(),Xe("Load failed. Try again, or open the rendered reel."),console.error(n)}finally{t===Dn&&(q("play").disabled=!_t[Fe])}}q("compare").onclick=()=>q("intro").hidden?or(Fe,!Tn):q("models").click();q("cast").onchange=s=>or(+s.target.value);for(let s of["zoom","rig"])q(s).onclick=()=>{nt[s]=!nt[s],s==="zoom"&&_a(),q(s).setAttribute("aria-pressed",nt[s]),Vc()};Dm(q("pose"));q("pose").onchange=s=>{let e=s.target.value;if(rr(),!Is()){q("pose").value=nt.move;return}nt.move=e,Ps(0),e!=="Still"&&q("play").click()};function jd(s){nt.contact=s,q("contact").setAttribute("aria-pressed",s),q("contact").textContent="Eye contact \xB7 "+(s?"On":"Off"),q("gaze").disabled=s,Ot()}q("contact").onclick=()=>jd(!nt.contact);q("gaze").oninput=s=>{nt.gaze=s.target.value*.01,Ot()};q("importClip").onclick=()=>q("clip").click();q("clip").onchange=async s=>{let e=s.target.files[0],t=Dn,n=_t[Fe];if(s.target.value="",!(!e||!n?.setCustom||Tn))try{let{readMotion:i,retarget:r}=await Promise.resolve().then(()=>(Yg(),qg)),o=await i(e);if(Dn!==t||_t[Fe]!==n)return Xe("Character changed. Choose the clip again.");n.setCustom(r(n,o)),q("pose").querySelector('[value="Custom"]')||q("pose").add(new Option("Local clip","Custom")),q("pose").value="Custom",q("pose").dispatchEvent(new Event("change")),Xe("Local rotation preview \xB7 first compatible clip \xB7 no uploads.")}catch{Xe("Could not import. Use a self-contained GLB or FBX with Mixamo or Studio bones.")}};var Ma=Xm(Ot);Qt=zm(q,Ot,ei,Xe,()=>{rr(),sr(),Ot(),Xe("Expression timeline ready.")});var Kd=[...document.querySelectorAll("[data-panel]")];function Zd(s){["Face","Files"].includes(s)&&(rr(),Qt.active&&Qt.close());for(let e of Kd)e.setAttribute("aria-pressed",e.dataset.panel===s);for(let e of document.querySelectorAll("[data-tool]"))e.hidden=e.dataset.tool!==s;q("panelTitle").textContent=s,q("scroll").scrollTop=0}function jb(){q("stylePanel").hidden=St.has(Fe),q("saveProject").disabled=Fe<3||St.has(Fe)||Tn,q("rigExport").hidden=Fe<3||St.has(Fe)||Tn,q("record").hidden=St.has(Fe)||!window.MediaRecorder||!fn.captureStream;for(let s of Kd){let e=s.dataset.panel;s.disabled=e==="Body"&&St.has(Fe),s.disabled&&s.matches("[aria-pressed=true]")&&Zd("Face")}for(let s of["zoom","rig","finish"])q(s).hidden=Fe<3}for(let s of Kd)s.onclick=()=>Zd(s.dataset.panel);q("grid").onclick=()=>q("grid").setAttribute("aria-pressed",q("shot").classList.toggle("showGrid"));q("backdrop").onchange=s=>q("shot").dataset.bg=s.target.selectedIndex;q("capture").onclick=()=>{let s=document.createElement("canvas");s.width=fn.width,s.height=fn.height;let e=s.getContext("2d"),t=q("backdrop").selectedIndex,[n,i]=[["#8a93a2","#414855"],["#fff","#c6cfda"],["#f4e9dd","#968981"]][t];e.save(),e.scale(s.width,s.height);let r=t?.5:.4,o=e.createRadialGradient(.5,r,0,.5,r,Math.SQRT2*(1-r));o.addColorStop(0,n),o.addColorStop(t?1:.88,i),e.fillStyle=o,e.fillRect(0,0,1,1),e.restore(),Ot(),e.drawImage(fn,0,0),s.toBlob(a=>{if(!a)return Xe("PNG export failed.");let l=document.createElement("a");l.href=URL.createObjectURL(a),l.download="Human-Studio.png",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),3e4)})};function Kb(){if(!rs)return;let{ctx:s,out:e}=rs;s.fillStyle=["#596272","#e5eaf0","#bbaea4"][q("backdrop").selectedIndex],s.fillRect(0,0,e.width,e.height),s.drawImage(fn,0,0,e.width,e.height)}q("record").onclick=()=>{if(rs){sr();return}if(Qt.active&&q("music").paused)return Xe("Resume the song before recording.");if(!Qt.active&&!tr&&(rr(),q("play").click()),!Qt.active&&!tr)return;let s;try{let e=document.createElement("canvas"),t=Math.min(1,1280/fn.width,720/fn.height);e.width=Math.max(2,2*Math.round(fn.width*t/2)),e.height=Math.max(2,2*Math.round(fn.height*t/2));let n=e.getContext("2d");s=e.captureStream(30);let i=Qt.active?Qt.recordAudio():null;i&&s.addTrack(i);let r=["video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(l=>MediaRecorder.isTypeSupported(l)),o=new MediaRecorder(s,r?{mimeType:r}:{}),a=[];o.ondataavailable=l=>{l.data.size&&a.push(l.data)},o.onstop=()=>{if(s.getTracks().forEach(c=>c.stop()),rs?.recorder!==o)return;if(clearTimeout(rs.timer),rs=null,q("record").textContent="Record video",!a.length)return Xe("No frames recorded.");let l=o.mimeType.includes("mp4")?"mp4":"webm";Ic(new Blob(a,{type:o.mimeType}),"Studio."+l),Xe("Video saved \xB7 "+l.toUpperCase())},o.start(1e3),rs={ctx:n,out:e,recorder:o,timer:setTimeout(sr,9e4)},q("record").textContent="Stop & save",Xe("Recording \xB7 up to 90 seconds"),Ot()}catch{s?.getTracks().forEach(e=>e.stop()),Xe("Recording unavailable. Try current Chrome.")}};function sr(){rs?.recorder.state==="recording"&&rs.recorder.stop()}q("music").addEventListener("ended",sr);q("music").addEventListener("pause",()=>{Qt.active&&sr()});async function Jd(s,e=!1){if(Fe<3||Tn||St.has(Fe)||nt.move==="Custom")return Xe("Choose one public human and a built-in action.");if(s&&!Is())return;let t=Fe,n={...pi[t-3]},i={...Ma.get(t-3)},r=nt.move,o=nt.contact?0:nt.gaze,a=structuredClone(Un);q("vrm").disabled=q("glb").disabled=q("animated").disabled=!0,Xe("Preparing your rig\u2026");try{let l=await Yd(t),c=await pg({src:l,profile:i,style:n,move:r,gaze:o,keys:a,animated:s,vrm:e});Ic(c,va[t]+(e?".vrm":(s?"-motion":"-rig")+".glb")),Xe((e?"VRM":"GLB")+" ready \xB7 see Files for export terms.")}catch(l){console.error(l),Xe("Export failed. Reload the public character and try again.")}finally{q("vrm").disabled=q("glb").disabled=q("animated").disabled=!1}}q("vrm").onclick=()=>Jd(!1,!0);q("glb").onclick=()=>Jd(!1);q("animated").onclick=()=>Jd(!0);var pi=$t.map(bg),Qg=["hair","shirt","bottom"];function $d(){let s=pi[Fe-3];if(!(!s||St.has(Fe))){for(let e of["haircut","outfit"])q(e).value=s[e]||"";for(let e of Qg)q("color-"+e).value=s[e]||"#ffffff";_t[Fe]?.applyStyle(s)}}function kc(s){if(!(Fe<3||St.has(Fe))){pi[Fe-3]=s;try{localStorage.setItem("look-"+$t[Fe-3],JSON.stringify(s))}catch{Xe("Colors available this session only.")}$d(),Ot()}}for(let s of Qg)q("color-"+s).oninput=e=>kc({...pi[Fe-3],[s]:e.target.value});var jg=0;async function Qd(s){let e=Fe,t=_t[e],n=pi[e-3];if(e<3||St.has(e))return!1;let i=++Dn;if(q("cast").value=e,n.haircut===s.haircut&&n.outfit===s.outfit)return kc(s),!0;q("stylePanel").querySelectorAll("input,button,select").forEach(r=>r.disabled=!0),Xe("Fitting wardrobe\u2026"),jg++;try{let r=await ha(await Yd(e),s);return i!==Dn||Fe!==e?(r.dispose(),!1):(nt.move==="Custom"&&(nt.move="Still",q("pose").value="Still",q("pose").querySelector('[value="Custom"]')?.remove()),Ii.remove(t.root),t.dispose(),_t[e]=r,Ii.add(r.root),kc(s),Xe("Wardrobe fitted."),!0)}catch{return i===Dn&&($d(),Xe("Cannot fit outfit. Please retry.")),!1}finally{--jg||q("stylePanel").querySelectorAll("input,button,select").forEach(r=>r.disabled=!1)}}for(let s of["haircut","outfit"])q(s).onchange=()=>{let e={...pi[Fe-3]};for(let t of["haircut","outfit"])q(t).value?e[t]=q(t).value:delete e[t];Qd(e)};q("clearColors").onclick=()=>{let s=pi[Fe-3]?.portrait;Qd(s?{portrait:s}:{})};q("saveProject").onclick=()=>{if(Tn||Fe<3||St.has(Fe)||nt.move==="Custom")return Xe("Choose one public human with a built-in action.");if(ir&&(wn=Math.round(wn*100)/100),!Is())return;let s=$t[Fe-3],e=Td({format:"hs-project/1",id:s,shape:Ma.get(Fe-3),style:pi[Fe-3],move:nt.move,contact:!!nt.contact,gaze:nt.gaze,time:wn,keys:Un});Ic(new Blob([JSON.stringify(e)],{type:"application/json"}),s+".studio.json"),Xe("Share this file to recreate your build, colors and motion.")};q("loadProject").onclick=()=>q("projectFile").click();q("projectFile").onchange=async s=>{let e=s.target.files[0],t=Dn;if(s.target.value="",!!e)try{if(e.size>131072)throw Error();let n=Td(JSON.parse(await e.text())),i=3+$t.indexOf(n.id);if(St.has(i))return Xe("Restore Community models before opening this project.");if(t!==Dn)return Xe("Character changed. Choose your project again.");if(!confirm("Replace the expression timeline and saved build and colors for "+va[i]+"?"))return;let r=Dn+1;if(!await or(i,!1)||r!==Dn||!await Qd(n.style)||Fe!==i)return;Ma.apply(n.shape),jd(!!n.contact),nt.move=q("pose").value=n.move,nt.gaze=n.gaze,q("gaze").value=Math.round(n.gaze*100),io(n.keys,2),Ps(n.time),Xe("Project opened \xB7 press Play to preview.")}catch{Xe("Choose a valid .studio.json file under 128 KB.")}};window.publicView=()=>q("intro").hidden?Tn?Jt[Fe-3]?.pair||"compare":va[Fe].toLowerCase():"a06";df(q,()=>Fe,s=>{let e={...pi[Fe-3]};s?e.portrait=s:delete e.portrait,kc(e),Xe(s?"Preview fitted \xB7 only proportions are saved.":"Portrait proportions reset.")});jd(!0);var fi=location.hash.slice(1);(!fi||fi==="sing")&&(q("play").setAttribute("data-song",""),q("play").setAttribute("aria-describedby","welcomeTitle"),q("play").textContent="Play song");fi==="club"&&(nt.move=q("pose").value=Sc[0].id);(fi==="sing"||fi==="club")&&Zd("Motion");var Zb=fi==="club"?3+$t.indexOf("f01"):fi==="sing"?5:Jt.findIndex(s=>s.route===fi)+3,kd=Jt.findIndex(s=>s.pair===fi);or(fi==="compare"?3:kd>=0?kd+3:Math.max(3,Zb),fi==="compare"||kd>=0);document.addEventListener("visibilitychange",()=>{document.hidden&&sr(),document.hidden&&(Qt.active?Qt.pause():ei())});})();
