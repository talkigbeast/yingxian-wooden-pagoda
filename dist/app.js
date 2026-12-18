(()=>{var bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bp=0,iu=1,Ep=2;var md=1,ah=2,wi=3,Zi=0,En=1,fe=2,pi=0,Js=1,Zo=2,su=3,ru=4,Mp=5,hs=100,Sp=101,wp=102,Tp=103,Rp=104,Ap=200,Cp=201,Pp=202,Ip=203,kl=204,zl=205,Lp=206,Dp=207,Up=208,Np=209,Hp=210,Fp=211,Op=212,kp=213,zp=214,Bl=0,Vl=1,Gl=2,er=3,Wl=4,Xl=5,ql=6,Yl=7,gd=0,Bp=1,Vp=2,qi=0,lh=1,ch=2,hh=3,ro=4,Gp=5,uh=6,dh=7;var yd=300,nr=301,ir=302,Zl=303,$l=304,Sa=306,$i=1e3,ui=1001,Kl=1002,Fn=1003,Wp=1004;var yo=1005;var di=1006,ol=1007;var fs=1008;var Ai=1009,xd=1010,_d=1011,qr=1012,fh=1013,ps=1014,fi=1015,kn=1016,ph=1017,mh=1018,sr=1020,vd=35902,bd=1021,Ed=1022,ei=1023,Md=1024,Sd=1025,js=1026,rr=1027,gh=1028,yh=1029,wd=1030,xh=1031;var _h=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Jl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,yc=37821,Yo=36492,xc=36494,_c=36495,Td=36283,vc=36284,bc=36285,Ec=36286;var $o=2300,Mc=2301,al=2302,ou=2400,au=2401,lu=2402;var Xp=3200,qp=3201;var Rd=0,Yp=1,Xi="",bn="srgb",pr="srgb-linear",wa="linear",Me="srgb";var Ds=7680;var cu=519,Zp=512,$p=513,Kp=514,Ad=515,Jp=516,jp=517,Qp=518,t0=519,hu=35044;var uu="300 es",Ti=2e3,Ko=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,Br=Math.PI/180,or=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function e0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function n0(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function i0(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function s0(i,t=1){return t-Math.abs(vh(i,t*2)-t)}function r0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function o0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function a0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l0(i,t){return i+Math.random()*(t-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(du=i);let t=du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u0(i){return i*Br}function d0(i){return i*or}function f0(i){return(i&i-1)===0&&i!==0}function p0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function m0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ce={DEG2RAD:Br,RAD2DEG:or,generateUUID:Ms,clamp:an,euclideanModulo:vh,mapLinear:e0,inverseLerp:n0,lerp:Vr,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:m0,setQuaternionFromProperEuler:g0,normalize:Rn,denormalize:Zs},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],b=s[4],_=s[7],H=s[2],S=s[5],L=s[8];return r[0]=a*x+o*M+c*H,r[3]=a*m+o*b+c*S,r[6]=a*g+o*_+c*L,r[1]=l*x+h*M+u*H,r[4]=l*m+h*b+u*S,r[7]=l*g+h*_+u*L,r[2]=f*x+d*M+p*H,r[5]=f*m+d*b+p*S,r[8]=f*g+d*_+p*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ll.makeScale(t,e)),this}rotate(t){return this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new re;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=Jo("canvas");return i.style.display="block",i}var fu={};function kr(i){i in fu||(fu[i]=!0,console.warn(i))}function x0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function v0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ye={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?wa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pu=[.64,.33,.3,.6,.15,.06],mu=[.2126,.7152,.0722],gu=[.3127,.329],yu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[pr]:{primaries:pu,whitePoint:gu,transfer:wa,toXYZ:yu,fromXYZ:xu,luminanceCoefficients:mu,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:pu,whitePoint:gu,transfer:Me,toXYZ:yu,fromXYZ:xu,luminanceCoefficients:mu,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}});var Us,Sc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Jo("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b0=0,jo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,In=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=di,a=fs,o=ei,c=Ai,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ms(),this.name="",this.source=new jo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $i:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $i:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=yd;In.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(d+1)/2,H=(g+1)/2,S=(h+f)/4,L=(u+x)/4,U=(p+m)/4;return b>_&&b>H?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=L/n):_>H?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=U/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=L/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new In(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new jo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qo=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let m=1-o,g=c*f+l*d+h*p+u*x,M=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let H=Math.sqrt(b),S=Math.atan2(H,g*M);m=Math.sin(m*S)/H,o=Math.sin(o*S)/H}let _=o*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+p*_,u=u*m+x*_,m===1-o){let H=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=H,l*=H,h*=H,u*=H}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hl=new A,_u=new ae,On=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),_o.subVectors(this.max,Lr),Ns.subVectors(t.a,Lr),Hs.subVectors(t.b,Lr),Fs.subVectors(t.c,Lr),ki.subVectors(Hs,Ns),zi.subVectors(Fs,Hs),is.subVectors(Ns,Fs);let e=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-is.z,is.y,ki.z,0,-ki.x,zi.z,0,-zi.x,is.z,0,-is.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-is.y,is.x,0];return!ul(e,Ns,Hs,Fs,_o)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,Ns,Hs,Fs,_o))?!1:(vo.crossVectors(ki,zi),e=[vo.x,vo.y,vo.z],ul(e,Ns,Hs,Fs,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new A,new A,new A,new A,new A,new A,new A,new A],Jn=new A,xo=new On,Ns=new A,Hs=new A,Fs=new A,ki=new A,zi=new A,is=new A,Lr=new A,_o=new A,vo=new A,ss=new A;function ul(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var M0=new On,Dr=new A,dl=new A,ms=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(dl)),this.expandByPoint(Dr.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new A,fl=new A,bo=new A,Bi=new A,pl=new A,Eo=new A,ml=new A,ar=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=Bi.dot(this.direction),c=-Bi.dot(bo),l=Bi.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fl).addScaledVector(bo,f),d}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){pl.subVectors(e,t),Eo.subVectors(n,t),ml.crossVectors(pl,Eo);let a=this.direction.dot(ml),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);let c=o*this.direction.dot(Eo.crossVectors(Bi,Eo));if(c<0)return null;let l=o*this.direction.dot(pl.cross(Bi));if(l<0||c+l>a)return null;let h=-o*Bi.dot(ml);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S0,t,w0)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Vi.crossVectors(n,Nn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Vi.crossVectors(n,Nn)),Vi.normalize(),Mo.crossVectors(Nn,Vi),s[0]=Vi.x,s[4]=Mo.x,s[8]=Nn.x,s[1]=Vi.y,s[5]=Mo.y,s[9]=Nn.y,s[2]=Vi.z,s[6]=Mo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],b=n[7],_=n[11],H=n[15],S=s[0],L=s[4],U=s[8],w=s[12],v=s[1],F=s[5],D=s[9],O=s[13],K=s[2],Q=s[6],k=s[10],dt=s[14],j=s[3],J=s[7],ft=s[11],ot=s[15];return r[0]=a*S+o*v+c*K+l*j,r[4]=a*L+o*F+c*Q+l*J,r[8]=a*U+o*D+c*k+l*ft,r[12]=a*w+o*O+c*dt+l*ot,r[1]=h*S+u*v+f*K+d*j,r[5]=h*L+u*F+f*Q+d*J,r[9]=h*U+u*D+f*k+d*ft,r[13]=h*w+u*O+f*dt+d*ot,r[2]=p*S+x*v+m*K+g*j,r[6]=p*L+x*F+m*Q+g*J,r[10]=p*U+x*D+m*k+g*ft,r[14]=p*w+x*O+m*dt+g*ot,r[3]=M*S+b*v+_*K+H*j,r[7]=M*L+b*F+_*Q+H*J,r[11]=M*U+b*D+_*k+H*ft,r[15]=M*w+b*O+_*dt+H*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+g*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=u*m*l-x*f*l+x*c*d-o*m*d-u*c*g+o*f*g,b=p*f*l-h*m*l-p*c*d+a*m*d+h*c*g-a*f*g,_=h*x*l-p*u*l+p*o*d-a*x*d-h*o*g+a*u*g,H=p*u*c-h*x*c-p*o*f+a*x*f+h*o*m-a*u*m,S=e*M+n*b+s*_+r*H;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/S;return t[0]=M*L,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*g-n*f*g)*L,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*g+n*c*g)*L,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*L,t[4]=b*L,t[5]=(h*m*r-p*f*r+p*s*d-e*m*d-h*s*g+e*f*g)*L,t[6]=(p*c*r-a*m*r-p*s*l+e*m*l+a*s*g-e*c*g)*L,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*L,t[8]=_*L,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*g-e*u*g)*L,t[10]=(a*x*r-p*o*r+p*n*l-e*x*l-a*n*g+e*o*g)*L,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*L,t[12]=H*L,t[13]=(h*x*s-p*u*s+p*n*f-e*x*f-h*n*m+e*u*m)*L,t[14]=(p*o*s-a*x*s-p*n*c+e*x*c+a*n*m-e*o*m)*L,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,M=c*l,b=c*h,_=c*u,H=n.x,S=n.y,L=n.z;return s[0]=(1-(x+g))*H,s[1]=(d+_)*H,s[2]=(p-b)*H,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+g))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+b)*L,s[9]=(m-M)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let l=1/r,h=1/a,u=1/o;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Ti)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Ko)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ti){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h,p,x;if(o===Ti)p=(a+r)*u,x=-2*u;else if(o===Ko)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new A,jn=new Kt,S0=new A(0,0,0),w0=new A(1,1,1),Vi=new A,Mo=new A,Nn=new A,vu=new Kt,bu=new ae,Be=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T0=0,Eu=new A,ks=new ae,Ei=new Kt,So=new A,Ur=new A,R0=new A,A0=new ae,Mu=new A(1,0,0),Su=new A(0,1,0),wu=new A(0,0,1),Tu={type:"added"},C0={type:"removed"},zs={type:"childadded",child:null},gl={type:"childremoved",child:null},gn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new Be,n=new ae,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new re}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ur,So,this.up):Ei.lookAt(So,Ur,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ei),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C0),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,A0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};gn.DEFAULT_UP=new A(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new A,Mi=new A,yl=new A,Si=new A,Bs=new A,Vs=new A,Ru=new A,xl=new A,_l=new A,vl=new A,bl=new Ae,El=new Ae,Ml=new Ae,us=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Mi.subVectors(n,e),yl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Mi),c=Qn.dot(yl),l=Mi.dot(Mi),h=Mi.dot(yl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(a,Si.y),c.addScaledVector(o,Si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return bl.setScalar(0),El.setScalar(0),Ml.setScalar(0),bl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Mi.subVectors(t,e),Qn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Vs.subVectors(r,n),xl.subVectors(t,n);let c=Bs.dot(xl),l=Vs.dot(xl);if(c<=0&&l<=0)return e.copy(n);_l.subVectors(t,s);let h=Bs.dot(_l),u=Vs.dot(_l);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Bs,a);vl.subVectors(t,r);let d=Bs.dot(vl),p=Vs.dot(vl);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Vs,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ru.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ru,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Bs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=vh(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return ye.fromWorkingColorSpace(vn.copy(this),t),Math.round(an(vn.r*255,0,255))*65536+Math.round(an(vn.g*255,0,255))*256+Math.round(an(vn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=bn){ye.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(wo);let n=Vr(Gi.h,wo.h,e),s=Vr(Gi.s,wo.s,e),r=Vr(Gi.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Dt;Dt.NAMES=Pd;var P0=0,gs=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ms(),this.name="",this.blending=Js,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kl&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends gs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new A,To=new At,fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hu&&(t.usage=this.usage),t}};var ta=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},I0=0,Wn=new Kt,wl=new gn,Gs=new A,Hn=new On,Nr=new On,dn=new A,se=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Hn.min,Nr.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,Nr.max),Hn.expandByPoint(dn)):(Hn.expandByPoint(Nr.min),Hn.expandByPoint(Nr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(t,l),dn.add(Gs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new A,c[U]=new A;let l=new A,h=new A,u=new A,f=new At,d=new At,p=new At,x=new A,m=new A;function g(U,w,v){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let F=1/(d.x*p.y-p.x*d.y);isFinite(F)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(F),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(F),o[U].add(x),o[w].add(x),o[v].add(x),c[U].add(m),c[w].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,w=M.length;U<w;++U){let v=M[U],F=v.start,D=v.count;for(let O=F,K=F+D;O<K;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new A,_=new A,H=new A,S=new A;function L(U){H.fromBufferAttribute(s,U),S.copy(H);let w=o[U];b.copy(w),b.sub(H.multiplyScalar(H.dot(w))).normalize(),_.crossVectors(S,w);let F=_.dot(c[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,F)}for(let U=0,w=M.length;U<w;++U){let v=M[U],F=v.start,D=v.count;for(let O=F,K=F+D;O<K;O+=3)L(t.getX(O+0)),L(t.getX(O+1)),L(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new Kt,rs=new ar,Ro=new ms,Cu=new A,Ao=new A,Co=new A,Po=new A,Tl=new A,Io=new A,Pu=new A,Lo=new A,lt=class extends gn{constructor(t=new se,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Tl.fromBufferAttribute(u,t),a?Io.addScaledVector(Tl,h):Io.addScaledVector(Tl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Ro.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ro,Cu)===null||rs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Au),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,H=b;_<H;_+=3){let S=o.getX(_),L=o.getX(_+1),U=o.getX(_+2);s=Do(this,g,t,n,l,h,u,S,L,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Do(this,a,t,n,l,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,H=b;_<H;_+=3){let S=_,L=_+1,U=_+2;s=Do(this,g,t,n,l,h,u,S,L,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,b=m+1,_=m+2;s=Do(this,a,t,n,l,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function L0(i,t,e,n,s,r,a,o){let c;if(t.side===En?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zi,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:i}}function Do(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ao),i.getVertexPosition(c,Co),i.getVertexPosition(l,Po);let h=L0(i,t,e,n,Ao,Co,Po,Pu);if(h){let u=new A;us.getBarycoord(Pu,Ao,Co,Po,u),s&&(h.uv=us.getInterpolatedAttribute(s,o,c,l,u,new At)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,c,l,u,new At)),a&&(h.normal=us.getInterpolatedAttribute(a,o,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new A,materialIndex:0};us.getNormal(Ao,Co,Po,f.normal),h.face=f,h.barycoord=u}return h}var pe=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function p(x,m,g,M,b,_,H,S,L,U,w){let v=_/L,F=H/U,D=_/2,O=H/2,K=S/2,Q=L+1,k=U+1,dt=0,j=0,J=new A;for(let ft=0;ft<k;ft++){let ot=ft*F-O;for(let wt=0;wt<Q;wt++){let Tt=wt*v-D;J[x]=Tt*M,J[m]=ot*b,J[g]=K,l.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(wt/L),u.push(1-ft/U),dt+=1}}for(let ft=0;ft<U;ft++)for(let ot=0;ot<L;ot++){let wt=f+ot+Q*ft,Tt=f+ot+Q*(ft+1),ct=f+(ot+1)+Q*(ft+1),yt=f+(ot+1)+Q*ft;c.push(wt,Tt,yt),c.push(Tt,ct,yt),j+=6}o.addGroup(d,j,w),d+=j,f+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function D0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Id(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Ji={clone:lr,merge:An},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends gs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=D0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},na=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new A,Iu=new At,Lu=new At,pn=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,Rc=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new pn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new pn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let c=new pn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new pn(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ia=class extends In{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ac=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:pi});r.uniforms.tEquirect.value=e;let a=new lt(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=di),new Rc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Rl=new A,H0=new A,F0=new re,ti=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rl.subVectors(n,e).cross(H0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||F0.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new ms,Uo=new A,Zr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],m=s[11],g=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-g).normalize(),n[1].setComponents(c+r,f+l,m+d,_+g).normalize(),n[2].setComponents(c+a,f+h,m+p,_+M).normalize(),n[3].setComponents(c-a,f-h,m-p,_-M).normalize(),n[4].setComponents(c-o,f-u,m-x,_-b).normalize(),e===Ti)n[5].setComponents(c+o,f+u,m+x,_+b).normalize();else if(e===Ko)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O0(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ke=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let M=g*f-a;for(let b=0;b<l;b++){let _=b*u-r;p.push(_,-M,0),x.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){let b=M+l*g,_=M+l*(g+1),H=M+1+l*(g+1),S=M+1+l*g;d.push(b,_,S),d.push(_,H,S)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},k0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Fm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Om=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,km=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`#include <common>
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
}`,Xg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qg=`#define DISTANCE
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
}`,Yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,d1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:k0,alphahash_pars_fragment:z0,alphamap_fragment:B0,alphamap_pars_fragment:V0,alphatest_fragment:G0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:K0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:om,color_vertex:am,common:lm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:ym,envmap_common_pars_fragment:xm,envmap_pars_fragment:_m,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:bm,fog_vertex:Em,fog_pars_vertex:Mm,fog_fragment:Sm,fog_pars_fragment:wm,gradientmap_pars_fragment:Tm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Cm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Um,lights_phong_pars_fragment:Nm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:km,lights_fragment_end:zm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Vm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Km,morphinstance_vertex:Jm,morphcolor_vertex:jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:rg,normal_vertex:og,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:yg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:vg,shadowmap_pars_vertex:bg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Rg,specularmap_fragment:Ag,specularmap_pars_fragment:Cg,tonemapping_fragment:Pg,tonemapping_pars_fragment:Ig,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ug,uv_pars_vertex:Ng,uv_vertex:Hg,worldpos_vertex:Fg,background_vert:Og,background_frag:kg,backgroundCube_vert:zg,backgroundCube_frag:Bg,cube_vert:Vg,cube_frag:Gg,depth_vert:Wg,depth_frag:Xg,distanceRGBA_vert:qg,distanceRGBA_frag:Yg,equirect_vert:Zg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Jg,meshbasic_vert:jg,meshbasic_frag:Qg,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:l1,meshphysical_frag:c1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:d1,points_frag:f1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:y1},Bt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},hi={basic:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:An([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:An([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:An([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:An([Bt.points,Bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:An([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:An([Bt.common,Bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:An([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:An([Bt.sprite,Bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:An([Bt.common,Bt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:An([Bt.lights,Bt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hi.physical={uniforms:An([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var No={r:0,b:0,g:0},as=new Be,x1=new Kt;function _1(i,t,e,n,s,r,a){let o=new Dt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1,_=p(M);_===null?g(o,c):_&&_.isColor&&(g(_,1),b=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,a):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===Sa)?(h===void 0&&(h=new lt(new pe(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:lr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(H,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(b.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(as)),h.material.toneMapped=ye.getTransfer(_.colorSpace)!==Me,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new lt(new Ke(2,2),new Qe({name:"BackgroundMaterial",uniforms:lr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ye.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,b){M.getRGB(No,Id(i)),n.buffers.color.setClear(No.r,No.g,No.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,g(o,c)},render:x,addToRenderList:m}}function v1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(v,F,D,O,K){let Q=!1,k=u(O,D,F);r!==k&&(r=k,l(r.object)),Q=d(v,O,D,K),Q&&p(v,O,D,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(v,F,D,O),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,F,D){let O=D.wireframe===!0,K=n[v.id];K===void 0&&(K={},n[v.id]=K);let Q=K[F.id];Q===void 0&&(Q={},K[F.id]=Q);let k=Q[O];return k===void 0&&(k=f(c()),Q[O]=k),k}function f(v){let F=[],D=[],O=[];for(let K=0;K<e;K++)F[K]=0,D[K]=0,O[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,F,D,O){let K=r.attributes,Q=F.attributes,k=0,dt=D.getAttributes();for(let j in dt)if(dt[j].location>=0){let ft=K[j],ot=Q[j];if(ot===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ft===void 0||ft.attribute!==ot||ot&&ft.data!==ot.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function p(v,F,D,O){let K={},Q=F.attributes,k=0,dt=D.getAttributes();for(let j in dt)if(dt[j].location>=0){let ft=Q[j];ft===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ft=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ft=v.instanceColor));let ot={};ot.attribute=ft,ft&&ft.data&&(ot.data=ft.data),K[j]=ot,k++}r.attributes=K,r.attributesNum=k,r.index=O}function x(){let v=r.newAttributes;for(let F=0,D=v.length;F<D;F++)v[F]=0}function m(v){g(v,0)}function g(v,F){let D=r.newAttributes,O=r.enabledAttributes,K=r.attributeDivisors;D[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),K[v]!==F&&(i.vertexAttribDivisor(v,F),K[v]=F)}function M(){let v=r.newAttributes,F=r.enabledAttributes;for(let D=0,O=F.length;D<O;D++)F[D]!==v[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function b(v,F,D,O,K,Q,k){k===!0?i.vertexAttribIPointer(v,F,D,K,Q):i.vertexAttribPointer(v,F,D,O,K,Q)}function _(v,F,D,O){x();let K=O.attributes,Q=D.getAttributes(),k=F.defaultAttributeValues;for(let dt in Q){let j=Q[dt];if(j.location>=0){let J=K[dt];if(J===void 0&&(dt==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),dt==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let ft=J.normalized,ot=J.itemSize,wt=t.get(J);if(wt===void 0)continue;let Tt=wt.buffer,ct=wt.type,yt=wt.bytesPerElement,Mt=ct===i.INT||ct===i.UNSIGNED_INT||J.gpuType===fh;if(J.isInterleavedBufferAttribute){let gt=J.data,Pt=gt.stride,Ft=J.offset;if(gt.isInstancedInterleavedBuffer){for(let kt=0;kt<j.locationSize;kt++)g(j.location+kt,gt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let kt=0;kt<j.locationSize;kt++)m(j.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let kt=0;kt<j.locationSize;kt++)b(j.location+kt,ot/j.locationSize,ct,ft,Pt*yt,(Ft+ot/j.locationSize*kt)*yt,Mt)}else{if(J.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)g(j.location+gt,J.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let gt=0;gt<j.locationSize;gt++)m(j.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let gt=0;gt<j.locationSize;gt++)b(j.location+gt,ot/j.locationSize,ct,ft,ot*yt,ot/j.locationSize*gt*yt,Mt)}}else if(k!==void 0){let ft=k[dt];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(j.location,ft);break;case 3:i.vertexAttrib3fv(j.location,ft);break;case 4:i.vertexAttrib4fv(j.location,ft);break;default:i.vertexAttrib1fv(j.location,ft)}}}}M()}function H(){U();for(let v in n){let F=n[v];for(let D in F){let O=F[D];for(let K in O)h(O[K].object),delete O[K];delete F[D]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let F=n[v.id];for(let D in F){let O=F[D];for(let K in O)h(O[K].object),delete O[K];delete F[D]}delete n[v.id]}function L(v){for(let F in n){let D=n[F];if(D[v.id]===void 0)continue;let O=D[v.id];for(let K in O)h(O[K].object),delete O[K];delete D[v.id]}}function U(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:H,releaseStatesOfGeometry:S,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function b1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)a(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function E1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==ei&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let U=L===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ai&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==fi&&!U)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:H,maxSamples:S}}function M1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ti,o=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,b=M*4,_=g.clippingState||null;c.value=_,_=h(p,f,b,d);for(let H=0;H!==b;++H)_[H]=e[H];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function S1(i){let t=new WeakMap;function e(a,o){return o===Zl?a.mapping=nr:o===$l&&(a.mapping=ir),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Zl||o===$l)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ac(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,Du=[.125,.215,.35,.446,.526,.582],ds=20,Al=new cr,Uu=new Dt,Cl=null,Pl=0,Il=0,Ll=!1,cs=(1+Math.sqrt(5))/2,qs=1/cs,Nu=[new A(-cs,qs,0),new A(cs,qs,0),new A(-qs,0,cs),new A(qs,0,cs),new A(0,cs,-qs),new A(0,cs,qs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Pl,Il),this._renderer.xr.enabled=Ll,t.scissorTest=!1,Ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:kn,format:ei,colorSpace:pr,depthBuffer:!1},s=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(r)),this._blurMaterial=T1(r,t,e)}return s}_compileMaterial(t){let e=new lt(this._lodPlanes[0],t);this._renderer.compile(e,Al)}_sceneToCubeUV(t,e,n,s){let o=new pn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Uu),h.toneMapping=qi,h.autoClear=!1;let d=new Mn({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),p=new lt(new pe,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Uu),x=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):M===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));let b=this._cubeSize;Ho(s,M*b,g>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ho(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Al)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new lt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),x=r/p,m=isFinite(r)?1+Math.floor(h*x):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let g=[],M=0;for(let L=0;L<ds;++L){let U=L/x,w=Math.exp(-U*U/2);g.push(w),L===0?M+=w:L<m&&(M+=2*w)}for(let L=0;L<g.length;L++)g[L]=g[L]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;let _=this._sizeLods[s],H=3*_*(s>b-$s?s-b+$s:0),S=4*(this._cubeSize-_);Ho(e,H,S,3*_,2*_),c.setRenderTarget(e),c.render(u,Al)}};function w1(i){let t=[],e=[],n=[],s=i,r=i-$s+1+Du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-$s?c=Du[a-i+$s-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,m=2,g=1,M=new Float32Array(x*p*d),b=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let S=0;S<d;S++){let L=S%3*2/3-1,U=S>2?0:-1,w=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];M.set(w,x*p*S),b.set(f,m*p*S);let v=[S,S,S,S,S,S];_.set(v,g*p*S)}let H=new se;H.setAttribute("position",new fn(M,x)),H.setAttribute("uv",new fn(b,m)),H.setAttribute("faceIndex",new fn(_,g)),t.push(H),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(i,t,e){let n=new mn(i,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T1(i,t,e){let n=new Float32Array(ds),s=new A(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Fu(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ou(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function bh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function R1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Zl||c===$l,h=c===nr||c===ir;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new sa(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new sa(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function A1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C1(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let b=0,_=M.length;b<_;b+=3){let H=M[b+0],S=M[b+1],L=M[b+2];f.push(H,S,S,L,L,H)}}else if(p!==void 0){let M=p.array;x=p.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let H=b+0,S=b+1,L=b+2;f.push(H,S,S,L,L,H)}}else return;let m=new(Cd(f)?ea:ta)(f,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function P1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}function u(f,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/a,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let M=0;M<p;M++)g+=d[M]*x[M];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function I1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L1(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,H=1;_>t.maxTextureSize&&(H=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*H*4*u),L=new Qo(S,_,H,u);L.type=fi,L.needsUpdate=!0;let U=b*4;for(let v=0;v<u;v++){let F=m[v],D=g[v],O=M[v],K=_*H*4*v;for(let Q=0;Q<F.count;Q++){let k=Q*U;d===!0&&(s.fromBufferAttribute(F,Q),S[K+k+0]=s.x,S[K+k+1]=s.y,S[K+k+2]=s.z,S[K+k+3]=0),p===!0&&(s.fromBufferAttribute(D,Q),S[K+k+4]=s.x,S[K+k+5]=s.y,S[K+k+6]=s.z,S[K+k+7]=0),x===!0&&(s.fromBufferAttribute(O,Q),S[K+k+8]=s.x,S[K+k+9]=s.y,S[K+k+10]=s.z,S[K+k+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new At(_,H)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function D1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ra=class extends In{constructor(t,e,n,s,r,a,o,c,l,h=js){if(h!==js&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===js&&(n=ps),n===void 0&&h===rr&&(n=sr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new In,ku=new ra(1,1),Ud=new Qo,Nd=new Tc,Hd=new ia,zu=[],Bu=[],Vu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),cn(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),cn(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),cn(e,n)}}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=Ad,r=ku):r=Dd,e.setTexture2D(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nd,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hd,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function Q1(i){switch(i){case 5126:return U1;case 35664:return N1;case 35665:return H1;case 35666:return F1;case 35674:return O1;case 35675:return k1;case 35676:return z1;case 5124:case 35670:return B1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}function ty(i,t){i.uniform1fv(this.addr,t)}function ey(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function ny(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function iy(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function sy(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ry(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ay(i,t){i.uniform1iv(this.addr,t)}function ly(i,t){i.uniform2iv(this.addr,t)}function cy(i,t){i.uniform3iv(this.addr,t)}function hy(i,t){i.uniform4iv(this.addr,t)}function uy(i,t){i.uniform1uiv(this.addr,t)}function dy(i,t){i.uniform2uiv(this.addr,t)}function fy(i,t){i.uniform3uiv(this.addr,t)}function py(i,t){i.uniform4uiv(this.addr,t)}function my(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dd,r[a])}function gy(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nd,r[a])}function yy(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hd,r[a])}function xy(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function _y(i){switch(i){case 5126:return ty;case 35664:return ey;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return xy}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_y(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function vy(i,t,e){let n=i.name,s=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xu(e,l===void 0?new Cc(o,i,t):new Pc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ic(o),Xu(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);vy(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var by=37297,Ey=0;function My(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yu=new re;function Sy(i){ye._getMatrix(Yu,ye.workingColorSpace,i);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case wa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+My(i.getShaderSource(t),a)}else return s}function wy(i,t){let e=Sy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ty(i,t){let e;switch(t){case lh:e="Linear";break;case ch:e="Reinhard";break;case hh:e="Cineon";break;case ro:e="ACESFilmic";break;case uh:e="AgX";break;case dh:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new A;function Ry(){ye.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Cy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Py(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function zr(i){return i!==""}function $u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Iy,Dy)}var Ly=new Map;function Dy(i,t){let e=oe[t];if(e===void 0){let n=Ly.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(Uy,Ny)}function Ny(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Fy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Oy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ir&&(t="ENVMAP_MODE_REFRACTION"),t}function ky(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case Vp:t="ENVMAP_BLENDING_ADD";break}return t}function zy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function By(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Hy(e),l=Fy(e),h=Oy(e),u=ky(e),f=zy(e),d=Ay(e),p=Cy(r),x=s.createProgram(),m,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?oe.tonemapping_pars_fragment:"",e.toneMapping!==qi?Ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),Ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Lc(a),a=$u(a,e),a=Ku(a,e),o=Lc(o),o=$u(o,e),o=Ku(o,e),a=Ju(a),o=Ju(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=M+m+a,_=M+g+o,H=qu(s,s.VERTEX_SHADER,b),S=qu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,H),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(F){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(H).trim(),K=s.getShaderInfoLog(S).trim(),Q=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,H,S);else{let dt=Zu(s,H,"vertex"),j=Zu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+dt+`
`+j)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||K==="")&&(k=!1);k&&(F.diagnostics={runnable:Q,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:K,prefix:g}})}s.deleteShader(H),s.deleteShader(S),U=new tr(s,x),w=Py(s,x)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,by)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=H,this.fragmentShader=S,this}var Vy=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uc(t),e.set(t,n)),n}},Uc=class{constructor(t){this.id=Vy++,this.code=t,this.usedTimes=0}};function Gy(i,t,e,n,s,r,a){let o=new Yr,c=new Dc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,F,D,O){let K=D.fog,Q=O.geometry,k=w.isMeshStandardMaterial?D.environment:null,dt=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),j=dt&&dt.mapping===Sa?dt.image.height:null,J=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ft=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ot=ft!==void 0?ft.length:0,wt=0;Q.morphAttributes.position!==void 0&&(wt=1),Q.morphAttributes.normal!==void 0&&(wt=2),Q.morphAttributes.color!==void 0&&(wt=3);let Tt,ct,yt,Mt;if(J){let ne=hi[J];Tt=ne.vertexShader,ct=ne.fragmentShader}else Tt=w.vertexShader,ct=w.fragmentShader,c.update(w),yt=c.getVertexShaderID(w),Mt=c.getFragmentShaderID(w);let gt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,kt=O.isBatchedMesh===!0,nt=!!w.map,q=!!w.matcap,Y=!!dt,E=!!w.aoMap,et=!!w.lightMap,z=!!w.bumpMap,ht=!!w.normalMap,vt=!!w.displacementMap,Rt=!!w.emissiveMap,Et=!!w.metalnessMap,T=!!w.roughnessMap,y=w.anisotropy>0,I=w.clearcoat>0,N=w.dispersion>0,R=w.iridescence>0,C=w.sheen>0,V=w.transmission>0,W=y&&!!w.anisotropyMap,B=I&&!!w.clearcoatMap,Z=I&&!!w.clearcoatNormalMap,G=I&&!!w.clearcoatRoughnessMap,st=R&&!!w.iridescenceMap,ut=R&&!!w.iridescenceThicknessMap,at=C&&!!w.sheenColorMap,rt=C&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,Lt=!!w.specularColorMap,Nt=!!w.specularIntensityMap,X=V&&!!w.transmissionMap,St=V&&!!w.thicknessMap,pt=!!w.gradientMap,bt=!!w.alphaMap,Ht=w.alphaTest>0,Ot=!!w.alphaHash,Jt=!!w.extensions,de=qi;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(de=i.toneMapping);let me={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:ct,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:kt,batchingColor:kt&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:pr,alphaToCoverage:!!w.alphaToCoverage,map:nt,matcap:q,envMap:Y,envMapMode:Y&&dt.mapping,envMapCubeUVHeight:j,aoMap:E,lightMap:et,bumpMap:z,normalMap:ht,displacementMap:f&&vt,emissiveMap:Rt,normalMapObjectSpace:ht&&w.normalMapType===Yp,normalMapTangentSpace:ht&&w.normalMapType===Rd,metalnessMap:Et,roughnessMap:T,anisotropy:y,anisotropyMap:W,clearcoat:I,clearcoatMap:B,clearcoatNormalMap:Z,clearcoatRoughnessMap:G,dispersion:N,iridescence:R,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:C,sheenColorMap:at,sheenRoughnessMap:rt,specularMap:Ct,specularColorMap:Lt,specularIntensityMap:Nt,transmission:V,transmissionMap:X,thicknessMap:St,gradientMap:pt,opaque:w.transparent===!1&&w.blending===Js&&w.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ht,alphaHash:Ot,combine:w.combine,mapUv:nt&&x(w.map.channel),aoMapUv:E&&x(w.aoMap.channel),lightMapUv:et&&x(w.lightMap.channel),bumpMapUv:z&&x(w.bumpMap.channel),normalMapUv:ht&&x(w.normalMap.channel),displacementMapUv:vt&&x(w.displacementMap.channel),emissiveMapUv:Rt&&x(w.emissiveMap.channel),metalnessMapUv:Et&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:W&&x(w.anisotropyMap.channel),clearcoatMapUv:B&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:rt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ct&&x(w.specularMap.channel),specularColorMapUv:Lt&&x(w.specularColorMap.channel),specularIntensityMapUv:Nt&&x(w.specularIntensityMap.channel),transmissionMapUv:X&&x(w.transmissionMap.channel),thicknessMapUv:St&&x(w.thicknessMap.channel),alphaMapUv:bt&&x(w.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ht||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Q.attributes.uv&&(nt||bt),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:O.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:wt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:nt&&w.map.isVideoTexture===!0&&ye.getTransfer(w.map.colorSpace)===Me,decodeVideoTextureEmissive:Rt&&w.emissiveMap.isVideoTexture===!0&&ye.getTransfer(w.emissiveMap.colorSpace)===Me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fe,flipSided:w.side===En,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function g(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)v.push(F),v.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(M(v,w),b(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function M(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let v=p[w.type],F;if(v){let D=hi[v];F=Ji.clone(D.uniforms)}else F=w.uniforms;return F}function H(w,v){let F;for(let D=0,O=h.length;D<O;D++){let K=h[D];if(K.cacheKey===v){F=K,++F.usedTimes;break}}return F===void 0&&(F=new By(i,v,w,r),h.push(F)),F}function S(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function L(w){c.remove(w)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:H,releaseProgram:S,releaseShaderCache:L,programs:h,dispose:U}}function Wy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,x,m){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:m},i[t]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function o(u,f,d,p,x,m){let g=a(u,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,f,d,p,x,m){let g=a(u,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function l(u,f){e.length>1&&e.sort(u||Xy),n.length>1&&n.sort(f||Qu),s.length>1&&s.sort(f||Qu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function qy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Dt};break;case"SpotLight":e={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $y=0;function Ky(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jy(i){let t=new Yy,e=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new Kt,a=new Kt;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,M=0,b=0,_=0,H=0,S=0,L=0;l.sort(Ky);for(let w=0,v=l.length;w<v;w++){let F=l[w],D=F.color,O=F.intensity,K=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(F.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(F.sh.coefficients[k],O);L++}else if(F.isDirectionalLight){let k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let dt=F.shadow,j=e.get(F);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=F.shadow.matrix,M++}n.directional[d]=k,d++}else if(F.isSpotLight){let k=t.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(D).multiplyScalar(O),k.distance=K,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,n.spot[x]=k;let dt=F.shadow;if(F.map&&(n.spotLightMap[H]=F.map,H++,dt.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[x]=dt.matrix,F.castShadow){let j=e.get(F);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=Q,_++}x++}else if(F.isRectAreaLight){let k=t.get(F);k.color.copy(D).multiplyScalar(O),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=k,m++}else if(F.isPointLight){let k=t.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){let dt=F.shadow,j=e.get(F);j.shadowIntensity=dt.intensity,j.shadowBias=dt.bias,j.shadowNormalBias=dt.normalBias,j.shadowRadius=dt.radius,j.shadowMapSize=dt.mapSize,j.shadowCameraNear=dt.camera.near,j.shadowCameraFar=dt.camera.far,n.pointShadow[p]=j,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=F.shadow.matrix,b++}n.point[p]=k,p++}else if(F.isHemisphereLight){let k=t.get(F);k.skyColor.copy(F.color).multiplyScalar(O),k.groundColor.copy(F.groundColor).multiplyScalar(O),n.hemi[g]=k,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==g||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==_||U.numSpotMaps!==H||U.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+H-S,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=L,U.directionalLength=d,U.pointLength=p,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=g,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=_,U.numSpotMaps=H,U.numLightProbes=L,n.version=$y++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){let b=l[g];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function ed(i){let t=new Jy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function jy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nc=class extends gs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends gs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ex(i,t,e){let n=new Zr,s=new At,r=new At,a=new Ae,o=new Nc({depthPacking:qp}),c=new Hc,l={},h=e.maxTextureSize,u={[Zi]:En,[En]:Zi,[fe]:fe},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Qy,fragmentShader:tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let g=this.type;this.render=function(S,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(pi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=g!==wi&&this.type===wi,K=g===wi&&this.type!==wi;for(let Q=0,k=S.length;Q<k;Q++){let dt=S[Q],j=dt.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let J=j.getFrameExtents();if(s.multiply(J),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,j.mapSize.y=r.y)),j.map===null||O===!0||K===!0){let ot=this.type!==wi?{minFilter:Fn,magFilter:Fn}:{};j.map!==null&&j.map.dispose(),j.map=new mn(s.x,s.y,ot),j.map.texture.name=dt.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let ft=j.getViewportCount();for(let ot=0;ot<ft;ot++){let wt=j.getViewport(ot);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),D.viewport(a),j.updateMatrices(dt,ot),n=j.getFrustum(),_(L,U,j.camera,dt,this.type)}j.isPointLightShadow!==!0&&this.type===wi&&M(j,U),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,v,F)};function M(S,L){let U=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(L,null,U,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(L,null,U,d,x,null)}function b(S,L,U,w){let v=null,F=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)v=F;else if(v=U.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let D=v.uuid,O=L.uuid,K=l[D];K===void 0&&(K={},l[D]=K);let Q=K[O];Q===void 0&&(Q=v.clone(),K[O]=Q,L.addEventListener("dispose",H)),v=Q}if(v.visible=L.visible,v.wireframe=L.wireframe,w===wi?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=U}return v}function _(S,L,U,w,v){if(S.visible===!1)return;if(S.layers.test(L.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let O=t.update(S),K=S.material;if(Array.isArray(K)){let Q=O.groups;for(let k=0,dt=Q.length;k<dt;k++){let j=Q[k],J=K[j.materialIndex];if(J&&J.visible){let ft=b(S,J,w,v);S.onBeforeShadow(i,S,L,U,O,ft,j),i.renderBufferDirect(U,null,O,ft,S,j),S.onAfterShadow(i,S,L,U,O,ft,j)}}}else if(K.visible){let Q=b(S,K,w,v);S.onBeforeShadow(i,S,L,U,O,Q,null),i.renderBufferDirect(U,null,O,Q,S,null),S.onAfterShadow(i,S,L,U,O,Q,null)}}let D=S.children;for(let O=0,K=D.length;O<K;O++)_(D[O],L,U,w,v)}function H(S){S.target.removeEventListener("dispose",H);for(let U in l){let w=l[U],v=S.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var nx={[Bl]:Vl,[Gl]:ql,[Wl]:Yl,[er]:Xl,[Vl]:Bl,[ql]:Gl,[Yl]:Wl,[Xl]:er};function ix(i,t){function e(){let X=!1,St=new Ae,pt=null,bt=new Ae(0,0,0,0);return{setMask:function(Ht){pt!==Ht&&!X&&(i.colorMask(Ht,Ht,Ht,Ht),pt=Ht)},setLocked:function(Ht){X=Ht},setClear:function(Ht,Ot,Jt,de,me){me===!0&&(Ht*=de,Ot*=de,Jt*=de),St.set(Ht,Ot,Jt,de),bt.equals(St)===!1&&(i.clearColor(Ht,Ot,Jt,de),bt.copy(St))},reset:function(){X=!1,pt=null,bt.set(-1,0,0,0)}}}function n(){let X=!1,St=!1,pt=null,bt=null,Ht=null;return{setReversed:function(Ot){if(St!==Ot){let Jt=t.get("EXT_clip_control");St?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let de=Ht;Ht=null,this.setClear(de)}St=Ot},getReversed:function(){return St},setTest:function(Ot){Ot?gt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(Ot){pt!==Ot&&!X&&(i.depthMask(Ot),pt=Ot)},setFunc:function(Ot){if(St&&(Ot=nx[Ot]),bt!==Ot){switch(Ot){case Bl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Gl:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Ot}},setLocked:function(Ot){X=Ot},setClear:function(Ot){Ht!==Ot&&(St&&(Ot=1-Ot),i.clearDepth(Ot),Ht=Ot)},reset:function(){X=!1,pt=null,bt=null,Ht=null,St=!1}}}function s(){let X=!1,St=null,pt=null,bt=null,Ht=null,Ot=null,Jt=null,de=null,me=null;return{setTest:function(ne){X||(ne?gt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ne){St!==ne&&!X&&(i.stencilMask(ne),St=ne)},setFunc:function(ne,rn,yn){(pt!==ne||bt!==rn||Ht!==yn)&&(i.stencilFunc(ne,rn,yn),pt=ne,bt=rn,Ht=yn)},setOp:function(ne,rn,yn){(Ot!==ne||Jt!==rn||de!==yn)&&(i.stencilOp(ne,rn,yn),Ot=ne,Jt=rn,de=yn)},setLocked:function(ne){X=ne},setClear:function(ne){me!==ne&&(i.clearStencil(ne),me=ne)},reset:function(){X=!1,St=null,pt=null,bt=null,Ht=null,Ot=null,Jt=null,de=null,me=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,b=null,_=null,H=null,S=null,L=new Dt(0,0,0),U=0,w=!1,v=null,F=null,D=null,O=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,dt=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=dt>=1):j.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=dt>=2);let J=null,ft={},ot=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Tt=new Ae().fromArray(ot),ct=new Ae().fromArray(wt);function yt(X,St,pt,bt){let Ht=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(X,Ot),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<pt;Jt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(St+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return Ot}let Mt={};Mt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(er),z(!1),ht(iu),gt(i.CULL_FACE),E(pi);function gt(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Pt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Ft(X,St){return u[X]!==St?(i.bindFramebuffer(X,St),u[X]=St,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=St),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=St),!0):!1}function kt(X,St){let pt=d,bt=!1;if(X){pt=f.get(St),pt===void 0&&(pt=[],f.set(St,pt));let Ht=X.textures;if(pt.length!==Ht.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,Jt=Ht.length;Ot<Jt;Ot++)pt[Ot]=i.COLOR_ATTACHMENT0+Ot;pt.length=Ht.length,bt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(pt)}function nt(X){return p!==X?(i.useProgram(X),p=X,!0):!1}let q={[hs]:i.FUNC_ADD,[Sp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};q[Tp]=i.MIN,q[Rp]=i.MAX;let Y={[Ap]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Np]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Op]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function E(X,St,pt,bt,Ht,Ot,Jt,de,me,ne){if(X===pi){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),X!==Mp){if(X!==m||ne!==w){if((g!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),g=hs,_=hs),ne)switch(X){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,b=null,H=null,S=null,L.set(0,0,0),U=0,m=X,w=ne}return}Ht=Ht||St,Ot=Ot||pt,Jt=Jt||bt,(St!==g||Ht!==_)&&(i.blendEquationSeparate(q[St],q[Ht]),g=St,_=Ht),(pt!==M||bt!==b||Ot!==H||Jt!==S)&&(i.blendFuncSeparate(Y[pt],Y[bt],Y[Ot],Y[Jt]),M=pt,b=bt,H=Ot,S=Jt),(de.equals(L)===!1||me!==U)&&(i.blendColor(de.r,de.g,de.b,me),L.copy(de),U=me),m=X,w=!1}function et(X,St){X.side===fe?Pt(i.CULL_FACE):gt(i.CULL_FACE);let pt=X.side===En;St&&(pt=!pt),z(pt),X.blending===Js&&X.transparent===!1?E(pi):E(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let bt=X.stencilWrite;o.setTest(bt),bt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Rt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function ht(X){X!==bp?(gt(i.CULL_FACE),X!==F&&(X===iu?i.cullFace(i.BACK):X===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),F=X}function vt(X){X!==D&&(k&&i.lineWidth(X),D=X)}function Rt(X,St,pt){X?(gt(i.POLYGON_OFFSET_FILL),(O!==St||K!==pt)&&(i.polygonOffset(St,pt),O=St,K=pt)):Pt(i.POLYGON_OFFSET_FILL)}function Et(X){X?gt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function T(X){X===void 0&&(X=i.TEXTURE0+Q-1),J!==X&&(i.activeTexture(X),J=X)}function y(X,St,pt){pt===void 0&&(J===null?pt=i.TEXTURE0+Q-1:pt=J);let bt=ft[pt];bt===void 0&&(bt={type:void 0,texture:void 0},ft[pt]=bt),(bt.type!==X||bt.texture!==St)&&(J!==pt&&(i.activeTexture(pt),J=pt),i.bindTexture(X,St||Mt[X]),bt.type=X,bt.texture=St)}function I(){let X=ft[J];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function N(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function R(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function C(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function V(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function W(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function B(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function G(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(X){Tt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Tt.copy(X))}function rt(X){ct.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ct.copy(X))}function Ct(X,St){let pt=l.get(St);pt===void 0&&(pt=new WeakMap,l.set(St,pt));let bt=pt.get(X);bt===void 0&&(bt=i.getUniformBlockIndex(St,X.name),pt.set(X,bt))}function Lt(X,St){let bt=l.get(St).get(X);c.get(St)!==bt&&(i.uniformBlockBinding(St,bt,X.__bindingPointIndex),c.set(St,bt))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,ft={},u={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,M=null,b=null,_=null,H=null,S=null,L=new Dt(0,0,0),U=0,w=!1,v=null,F=null,D=null,O=null,K=null,Tt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Pt,bindFramebuffer:Ft,drawBuffers:kt,useProgram:nt,setBlending:E,setMaterial:et,setFlipSided:z,setCullFace:ht,setLineWidth:vt,setPolygonOffset:Rt,setScissorTest:Et,activeTexture:T,bindTexture:y,unbindTexture:I,compressedTexImage2D:N,compressedTexImage3D:R,texImage2D:st,texImage3D:ut,updateUBOMapping:Ct,uniformBlockBinding:Lt,texStorage2D:Z,texStorage3D:G,texSubImage2D:C,texSubImage3D:V,compressedTexSubImage2D:W,compressedTexSubImage3D:B,scissor:at,viewport:rt,reset:Nt}}function nd(i,t,e,n){let s=sx(n);switch(e){case bd:return i*t;case Md:return i*t;case Sd:return i*t*2;case gh:return i*t/s.components*s.byteLength;case yh:return i*t/s.components*s.byteLength;case wd:return i*t*2/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case Ed:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case _h:return i*t*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Jl:case Ql:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Td:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sx(i){switch(i){case Ai:case xd:return{byteLength:1,components:1};case qr:case _d:case kn:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case ps:case fh:case fi:return{byteLength:4,components:1};case vd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,y){return d?new OffscreenCanvas(T,y):Jo("canvas")}function x(T,y,I){let N=1,R=Et(T);if((R.width>I||R.height>I)&&(N=I/Math.max(R.width,R.height)),N<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(N*R.width),V=Math.floor(N*R.height);u===void 0&&(u=p(C,V));let W=y?p(C,V):u;return W.width=C,W.height=V,W.getContext("2d").drawImage(T,0,0,C,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+C+"x"+V+")."),W}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),T;return T}function m(T){return T.generateMipmaps}function g(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,y,I,N,R=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=y;if(y===i.RED&&(I===i.FLOAT&&(C=i.R32F),I===i.HALF_FLOAT&&(C=i.R16F),I===i.UNSIGNED_BYTE&&(C=i.R8)),y===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(C=i.R8UI),I===i.UNSIGNED_SHORT&&(C=i.R16UI),I===i.UNSIGNED_INT&&(C=i.R32UI),I===i.BYTE&&(C=i.R8I),I===i.SHORT&&(C=i.R16I),I===i.INT&&(C=i.R32I)),y===i.RG&&(I===i.FLOAT&&(C=i.RG32F),I===i.HALF_FLOAT&&(C=i.RG16F),I===i.UNSIGNED_BYTE&&(C=i.RG8)),y===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(C=i.RG8UI),I===i.UNSIGNED_SHORT&&(C=i.RG16UI),I===i.UNSIGNED_INT&&(C=i.RG32UI),I===i.BYTE&&(C=i.RG8I),I===i.SHORT&&(C=i.RG16I),I===i.INT&&(C=i.RG32I)),y===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(C=i.RGB8UI),I===i.UNSIGNED_SHORT&&(C=i.RGB16UI),I===i.UNSIGNED_INT&&(C=i.RGB32UI),I===i.BYTE&&(C=i.RGB8I),I===i.SHORT&&(C=i.RGB16I),I===i.INT&&(C=i.RGB32I)),y===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),I===i.UNSIGNED_INT&&(C=i.RGBA32UI),I===i.BYTE&&(C=i.RGBA8I),I===i.SHORT&&(C=i.RGBA16I),I===i.INT&&(C=i.RGBA32I)),y===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),y===i.RGBA){let V=R?wa:ye.getTransfer(N);I===i.FLOAT&&(C=i.RGBA32F),I===i.HALF_FLOAT&&(C=i.RGBA16F),I===i.UNSIGNED_BYTE&&(C=V===Me?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function _(T,y){let I;return T?y===null||y===ps||y===sr?I=i.DEPTH24_STENCIL8:y===fi?I=i.DEPTH32F_STENCIL8:y===qr&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ps||y===sr?I=i.DEPTH_COMPONENT24:y===fi?I=i.DEPTH_COMPONENT32F:y===qr&&(I=i.DEPTH_COMPONENT16),I}function H(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Fn&&T.minFilter!==di?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function S(T){let y=T.target;y.removeEventListener("dispose",S),U(y),y.isVideoTexture&&h.delete(y)}function L(T){let y=T.target;y.removeEventListener("dispose",L),v(y)}function U(T){let y=n.get(T);if(y.__webglInit===void 0)return;let I=T.source,N=f.get(I);if(N){let R=N[y.__cacheKey];R.usedTimes--,R.usedTimes===0&&w(T),Object.keys(N).length===0&&f.delete(I)}n.remove(T)}function w(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let I=T.source,N=f.get(I);delete N[y.__cacheKey],a.memory.textures--}function v(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(y.__webglFramebuffer[N]))for(let R=0;R<y.__webglFramebuffer[N].length;R++)i.deleteFramebuffer(y.__webglFramebuffer[N][R]);else i.deleteFramebuffer(y.__webglFramebuffer[N]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[N])}else{if(Array.isArray(y.__webglFramebuffer))for(let N=0;N<y.__webglFramebuffer.length;N++)i.deleteFramebuffer(y.__webglFramebuffer[N]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let N=0;N<y.__webglColorRenderbuffer.length;N++)y.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[N]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let I=T.textures;for(let N=0,R=I.length;N<R;N++){let C=n.get(I[N]);C.__webglTexture&&(i.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(I[N])}n.remove(T)}let F=0;function D(){F=0}function O(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function K(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Q(T,y){let I=n.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){let N=T.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(I,T,y);return}}e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+y)}function k(T,y){let I=n.get(T);if(T.version>0&&I.__version!==T.version){ct(I,T,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+y)}function dt(T,y){let I=n.get(T);if(T.version>0&&I.__version!==T.version){ct(I,T,y);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+y)}function j(T,y){let I=n.get(T);if(T.version>0&&I.__version!==T.version){yt(I,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+y)}let J={[$i]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},ft={[Fn]:i.NEAREST,[Wp]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},ot={[Zp]:i.NEVER,[t0]:i.ALWAYS,[$p]:i.LESS,[Ad]:i.LEQUAL,[Kp]:i.EQUAL,[Qp]:i.GEQUAL,[Jp]:i.GREATER,[jp]:i.NOTEQUAL};function wt(T,y){if(y.type===fi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===di||y.magFilter===ol||y.magFilter===yo||y.magFilter===fs||y.minFilter===di||y.minFilter===ol||y.minFilter===yo||y.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,J[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,J[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,J[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ft[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Fn||y.minFilter!==yo&&y.minFilter!==fs||y.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Tt(T,y){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",S));let N=y.source,R=f.get(N);R===void 0&&(R={},f.set(N,R));let C=K(y);if(C!==T.__cacheKey){R[C]===void 0&&(R[C]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),R[C].usedTimes++;let V=R[T.__cacheKey];V!==void 0&&(R[T.__cacheKey].usedTimes--,V.usedTimes===0&&w(y)),T.__cacheKey=C,T.__webglTexture=R[C].texture}return I}function ct(T,y,I){let N=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(N=i.TEXTURE_3D);let R=Tt(T,y),C=y.source;e.bindTexture(N,T.__webglTexture,i.TEXTURE0+I);let V=n.get(C);if(C.version!==V.__version||R===!0){e.activeTexture(i.TEXTURE0+I);let W=ye.getPrimaries(ye.workingColorSpace),B=y.colorSpace===Xi?null:ye.getPrimaries(y.colorSpace),Z=y.colorSpace===Xi||W===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let G=x(y.image,!1,s.maxTextureSize);G=Rt(y,G);let st=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),at=b(y.internalFormat,st,ut,y.colorSpace,y.isVideoTexture);wt(N,y);let rt,Ct=y.mipmaps,Lt=y.isVideoTexture!==!0,Nt=V.__version===void 0||R===!0,X=C.dataReady,St=H(y,G);if(y.isDepthTexture)at=_(y.format===rr,y.type),Nt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,at,G.width,G.height):e.texImage2D(i.TEXTURE_2D,0,at,G.width,G.height,0,st,ut,null));else if(y.isDataTexture)if(Ct.length>0){Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,St,at,Ct[0].width,Ct[0].height);for(let pt=0,bt=Ct.length;pt<bt;pt++)rt=Ct[pt],Lt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,st,ut,rt.data):e.texImage2D(i.TEXTURE_2D,pt,at,rt.width,rt.height,0,st,ut,rt.data);y.generateMipmaps=!1}else Lt?(Nt&&e.texStorage2D(i.TEXTURE_2D,St,at,G.width,G.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,st,ut,G.data)):e.texImage2D(i.TEXTURE_2D,0,at,G.width,G.height,0,st,ut,G.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Lt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,at,Ct[0].width,Ct[0].height,G.depth);for(let pt=0,bt=Ct.length;pt<bt;pt++)if(rt=Ct[pt],y.format!==ei)if(st!==null)if(Lt){if(X)if(y.layerUpdates.size>0){let Ht=nd(rt.width,rt.height,y.format,y.type);for(let Ot of y.layerUpdates){let Jt=rt.data.subarray(Ot*Ht/rt.data.BYTES_PER_ELEMENT,(Ot+1)*Ht/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ot,rt.width,rt.height,1,st,Jt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,G.depth,st,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,at,rt.width,rt.height,G.depth,0,rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,G.depth,st,ut,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,at,rt.width,rt.height,G.depth,0,st,ut,rt.data)}else{Lt&&Nt&&e.texStorage2D(i.TEXTURE_2D,St,at,Ct[0].width,Ct[0].height);for(let pt=0,bt=Ct.length;pt<bt;pt++)rt=Ct[pt],y.format!==ei?st!==null?Lt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,st,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,at,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,st,ut,rt.data):e.texImage2D(i.TEXTURE_2D,pt,at,rt.width,rt.height,0,st,ut,rt.data)}else if(y.isDataArrayTexture)if(Lt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,at,G.width,G.height,G.depth),X)if(y.layerUpdates.size>0){let pt=nd(G.width,G.height,y.format,y.type);for(let bt of y.layerUpdates){let Ht=G.data.subarray(bt*pt/G.data.BYTES_PER_ELEMENT,(bt+1)*pt/G.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,G.width,G.height,1,st,ut,Ht)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,st,ut,G.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,G.width,G.height,G.depth,0,st,ut,G.data);else if(y.isData3DTexture)Lt?(Nt&&e.texStorage3D(i.TEXTURE_3D,St,at,G.width,G.height,G.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,st,ut,G.data)):e.texImage3D(i.TEXTURE_3D,0,at,G.width,G.height,G.depth,0,st,ut,G.data);else if(y.isFramebufferTexture){if(Nt)if(Lt)e.texStorage2D(i.TEXTURE_2D,St,at,G.width,G.height);else{let pt=G.width,bt=G.height;for(let Ht=0;Ht<St;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,at,pt,bt,0,st,ut,null),pt>>=1,bt>>=1}}else if(Ct.length>0){if(Lt&&Nt){let pt=Et(Ct[0]);e.texStorage2D(i.TEXTURE_2D,St,at,pt.width,pt.height)}for(let pt=0,bt=Ct.length;pt<bt;pt++)rt=Ct[pt],Lt?X&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st,ut,rt):e.texImage2D(i.TEXTURE_2D,pt,at,st,ut,rt);y.generateMipmaps=!1}else if(Lt){if(Nt){let pt=Et(G);e.texStorage2D(i.TEXTURE_2D,St,at,pt.width,pt.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,ut,G)}else e.texImage2D(i.TEXTURE_2D,0,at,st,ut,G);m(y)&&g(N),V.__version=C.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function yt(T,y,I){if(y.image.length!==6)return;let N=Tt(T,y),R=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+I);let C=n.get(R);if(R.version!==C.__version||N===!0){e.activeTexture(i.TEXTURE0+I);let V=ye.getPrimaries(ye.workingColorSpace),W=y.colorSpace===Xi?null:ye.getPrimaries(y.colorSpace),B=y.colorSpace===Xi||V===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let Z=y.isCompressedTexture||y.image[0].isCompressedTexture,G=y.image[0]&&y.image[0].isDataTexture,st=[];for(let bt=0;bt<6;bt++)!Z&&!G?st[bt]=x(y.image[bt],!0,s.maxCubemapSize):st[bt]=G?y.image[bt].image:y.image[bt],st[bt]=Rt(y,st[bt]);let ut=st[0],at=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),Ct=b(y.internalFormat,at,rt,y.colorSpace),Lt=y.isVideoTexture!==!0,Nt=C.__version===void 0||N===!0,X=R.dataReady,St=H(y,ut);wt(i.TEXTURE_CUBE_MAP,y);let pt;if(Z){Lt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ct,ut.width,ut.height);for(let bt=0;bt<6;bt++){pt=st[bt].mipmaps;for(let Ht=0;Ht<pt.length;Ht++){let Ot=pt[Ht];y.format!==ei?at!==null?Lt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,0,0,Ot.width,Ot.height,at,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,Ct,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,0,0,Ot.width,Ot.height,at,rt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht,Ct,Ot.width,Ot.height,0,at,rt,Ot.data)}}}else{if(pt=y.mipmaps,Lt&&Nt){pt.length>0&&St++;let bt=Et(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ct,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(G){Lt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st[bt].width,st[bt].height,at,rt,st[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ct,st[bt].width,st[bt].height,0,at,rt,st[bt].data);for(let Ht=0;Ht<pt.length;Ht++){let Jt=pt[Ht].image[bt].image;Lt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,0,0,Jt.width,Jt.height,at,rt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,Ct,Jt.width,Jt.height,0,at,rt,Jt.data)}}else{Lt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,at,rt,st[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Ct,at,rt,st[bt]);for(let Ht=0;Ht<pt.length;Ht++){let Ot=pt[Ht];Lt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,0,0,at,rt,Ot.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht+1,Ct,at,rt,Ot.image[bt])}}}m(y)&&g(i.TEXTURE_CUBE_MAP),C.__version=R.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Mt(T,y,I,N,R,C){let V=r.convert(I.format,I.colorSpace),W=r.convert(I.type),B=b(I.internalFormat,V,W,I.colorSpace),Z=n.get(y),G=n.get(I);if(G.__renderTarget=y,!Z.__hasExternalTextures){let st=Math.max(1,y.width>>C),ut=Math.max(1,y.height>>C);R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?e.texImage3D(R,C,B,st,ut,y.depth,0,V,W,null):e.texImage2D(R,C,B,st,ut,0,V,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,R,G.__webglTexture,0,z(y)):(R===i.TEXTURE_2D||R>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,R,G.__webglTexture,C),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(T,y,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let N=y.depthTexture,R=N&&N.isDepthTexture?N.type:null,C=_(y.stencilBuffer,R),V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=z(y);ht(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,C,y.width,y.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,C,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,C,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,T)}else{let N=y.textures;for(let R=0;R<N.length;R++){let C=N[R],V=r.convert(C.format,C.colorSpace),W=r.convert(C.type),B=b(C.internalFormat,V,W,C.colorSpace),Z=z(y);I&&ht(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,B,y.width,y.height):ht(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,B,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,B,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(y.depthTexture);N.__renderTarget=y,(!N.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let R=N.__webglTexture,C=z(y);if(y.depthTexture.format===js)ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,R,0);else if(y.depthTexture.format===rr)ht(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function Ft(T){let y=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let N=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),N){let R=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,N.removeEventListener("dispose",R)};N.addEventListener("dispose",R),y.__depthDisposeCallback=R}y.__boundDepthTexture=N}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Pt(y.__webglFramebuffer,T)}else if(I){y.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[N]),y.__webglDepthbuffer[N]===void 0)y.__webglDepthbuffer[N]=i.createRenderbuffer(),gt(y.__webglDepthbuffer[N],T,!1);else{let R=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=y.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,R,i.RENDERBUFFER,C)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),gt(y.__webglDepthbuffer,T,!1);else{let N=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,R)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(T,y,I){let N=n.get(T);y!==void 0&&Mt(N.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ft(T)}function nt(T){let y=T.texture,I=n.get(T),N=n.get(y);T.addEventListener("dispose",L);let R=T.textures,C=T.isWebGLCubeRenderTarget===!0,V=R.length>1;if(V||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=y.version,a.memory.textures++),C){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let B=0;B<y.mipmaps.length;B++)I.__webglFramebuffer[W][B]=i.createFramebuffer()}else I.__webglFramebuffer[W]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<y.mipmaps.length;W++)I.__webglFramebuffer[W]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(V)for(let W=0,B=R.length;W<B;W++){let Z=n.get(R[W]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<R.length;W++){let B=R[W];I.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let Z=r.convert(B.format,B.colorSpace),G=r.convert(B.type),st=b(B.internalFormat,Z,G,B.colorSpace,T.isXRRenderTarget===!0),ut=z(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,I.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(I.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),wt(i.TEXTURE_CUBE_MAP,y);for(let W=0;W<6;W++)if(y.mipmaps&&y.mipmaps.length>0)for(let B=0;B<y.mipmaps.length;B++)Mt(I.__webglFramebuffer[W][B],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,B);else Mt(I.__webglFramebuffer[W],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);m(y)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let W=0,B=R.length;W<B;W++){let Z=R[W],G=n.get(Z);e.bindTexture(i.TEXTURE_2D,G.__webglTexture),wt(i.TEXTURE_2D,Z),Mt(I.__webglFramebuffer,T,Z,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,0),m(Z)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(W=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,N.__webglTexture),wt(W,y),y.mipmaps&&y.mipmaps.length>0)for(let B=0;B<y.mipmaps.length;B++)Mt(I.__webglFramebuffer[B],T,y,i.COLOR_ATTACHMENT0,W,B);else Mt(I.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,W,0);m(y)&&g(W),e.unbindTexture()}T.depthBuffer&&Ft(T)}function q(T){let y=T.textures;for(let I=0,N=y.length;I<N;I++){let R=y[I];if(m(R)){let C=M(T),V=n.get(R).__webglTexture;e.bindTexture(C,V),g(C),e.unbindTexture()}}}let Y=[],E=[];function et(T){if(T.samples>0){if(ht(T)===!1){let y=T.textures,I=T.width,N=T.height,R=i.COLOR_BUFFER_BIT,C=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(T),W=y.length>1;if(W)for(let B=0;B<y.length;B++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let B=0;B<y.length;B++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(R|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(R|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[B]);let Z=n.get(y[B]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,I,N,0,0,I,N,R,i.NEAREST),c===!0&&(Y.length=0,E.length=0,Y.push(i.COLOR_ATTACHMENT0+B),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Y.push(C),E.push(C),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let B=0;B<y.length;B++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,V.__webglColorRenderbuffer[B]);let Z=n.get(y[B]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,Z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function z(T){return Math.min(s.maxSamples,T.samples)}function ht(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Rt(T,y){let I=T.colorSpace,N=T.format,R=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==pr&&I!==Xi&&(ye.getTransfer(I)===Me?(N!==ei||R!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),y}function Et(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=Q,this.setTexture2DArray=k,this.setTexture3D=dt,this.setTextureCube=j,this.rebindTextures=kt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ht}function ox(i,t){function e(n,s=Xi){let r,a=ye.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return i.BYTE;if(n===_d)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===bd)return i.ALPHA;if(n===Ed)return i.RGB;if(n===ei)return i.RGBA;if(n===Md)return i.LUMINANCE;if(n===Sd)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===wd)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===_h)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Td||n===vc||n===bc||n===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Se=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=new Oc,m=e.getContextAttributes(),g=null,M=null,b=[],_=[],H=new At,S=null,L=new pn;L.viewport=new Ae;let U=new pn;U.viewport=new Ae;let w=[L,U],v=new Fc,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let yt=b[ct];return yt===void 0&&(yt=new Gr,b[ct]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ct){let yt=b[ct];return yt===void 0&&(yt=new Gr,b[ct]=yt),yt.getGripSpace()},this.getHand=function(ct){let yt=b[ct];return yt===void 0&&(yt=new Gr,b[ct]=yt),yt.getHandSpace()};function O(ct){let yt=_.indexOf(ct.inputSource);if(yt===-1)return;let Mt=b[yt];Mt!==void 0&&(Mt.update(ct.inputSource,ct.frame,l||a),Mt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function K(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Q);for(let ct=0;ct<b.length;ct++){let yt=_[ct];yt!==null&&(_[ct]=null,b[ct].disconnect(yt))}F=null,D=null,x.reset(),t.setRenderTarget(g),d=null,f=null,u=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(H),s.renderState.layers===void 0){let yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new mn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let yt=null,Mt=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?rr:js,Mt=m.stencil?sr:ps);let Pt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new mn(f.textureWidth,f.textureHeight,{format:ei,type:Ai,depthTexture:new ra(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(ct){for(let yt=0;yt<ct.removed.length;yt++){let Mt=ct.removed[yt],gt=_.indexOf(Mt);gt>=0&&(_[gt]=null,b[gt].disconnect(Mt))}for(let yt=0;yt<ct.added.length;yt++){let Mt=ct.added[yt],gt=_.indexOf(Mt);if(gt===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=_.length){_.push(Mt),gt=Ft;break}else if(_[Ft]===null){_[Ft]=Mt,gt=Ft;break}if(gt===-1)break}let Pt=b[gt];Pt&&Pt.connect(Mt)}}let k=new A,dt=new A;function j(ct,yt,Mt){k.setFromMatrixPosition(yt.matrixWorld),dt.setFromMatrixPosition(Mt.matrixWorld);let gt=k.distanceTo(dt),Pt=yt.projectionMatrix.elements,Ft=Mt.projectionMatrix.elements,kt=Pt[14]/(Pt[10]-1),nt=Pt[14]/(Pt[10]+1),q=(Pt[9]+1)/Pt[5],Y=(Pt[9]-1)/Pt[5],E=(Pt[8]-1)/Pt[0],et=(Ft[8]+1)/Ft[0],z=kt*E,ht=kt*et,vt=gt/(-E+et),Rt=vt*-E;if(yt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Rt),ct.translateZ(vt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Pt[10]===-1)ct.projectionMatrix.copy(yt.projectionMatrix),ct.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let Et=kt+vt,T=nt+vt,y=z-Rt,I=ht+(gt-Rt),N=q*nt/T*Et,R=Y*nt/T*Et;ct.projectionMatrix.makePerspective(y,I,N,R,Et,T),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function J(ct,yt){yt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(yt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let yt=ct.near,Mt=ct.far;x.texture!==null&&(x.depthNear>0&&(yt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),v.near=U.near=L.near=yt,v.far=U.far=L.far=Mt,(F!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),F=v.near,D=v.far),L.layers.mask=ct.layers.mask|2,U.layers.mask=ct.layers.mask|4,v.layers.mask=L.layers.mask|U.layers.mask;let gt=ct.parent,Pt=v.cameras;J(v,gt);for(let Ft=0;Ft<Pt.length;Ft++)J(Pt[Ft],gt);Pt.length===2?j(v,L,U):v.projectionMatrix.copy(L.projectionMatrix),ft(ct,v,gt)};function ft(ct,yt,Mt){Mt===null?ct.matrix.copy(yt.matrixWorld):(ct.matrix.copy(Mt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(yt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(yt.projectionMatrix),ct.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=or*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ct){c=ct,f!==null&&(f.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ot=null;function wt(ct,yt){if(h=yt.getViewerPose(l||a),p=yt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,gt=!0);for(let Ft=0;Ft<Mt.length;Ft++){let kt=Mt[Ft],nt=null;if(d!==null)nt=d.getViewport(kt);else{let Y=u.getViewSubImage(f,kt);nt=Y.viewport,Ft===0&&(t.setRenderTargetTextures(M,Y.colorTexture,f.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(M))}let q=w[Ft];q===void 0&&(q=new pn,q.layers.enable(Ft),q.viewport=new Ae,w[Ft]=q),q.matrix.fromArray(kt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(kt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(nt.x,nt.y,nt.width,nt.height),Ft===0&&(v.matrix.copy(q.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),gt===!0&&v.cameras.push(q)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){let Ft=u.getDepthInformation(Mt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let Mt=0;Mt<b.length;Mt++){let gt=_[Mt],Pt=b[Mt];gt!==null&&Pt!==void 0&&Pt.update(gt,yt,l||a)}ot&&ot(ct,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Tt=new Ld;Tt.setAnimationLoop(wt),this.setAnimationLoop=function(ct){ot=ct},this.dispose=function(){}}},ls=new Be,hx=new Kt;function ux(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Id(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,M,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,ls.copy(_),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(ls)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function l(M,b){let _=s[M.id];_===void 0&&(p(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let H=b.program;n.updateUBOMapping(M,H);let S=t.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),H=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,H,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],_=M.uniforms,H=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,L=_.length;S<L;S++){let U=Array.isArray(_[S])?_[S]:[_[S]];for(let w=0,v=U.length;w<v;w++){let F=U[w];if(d(F,S,w,H)===!0){let D=F.__offset,O=Array.isArray(F.value)?F.value:[F.value],K=0;for(let Q=0;Q<O.length;Q++){let k=O[Q],dt=x(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+K,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,K),K+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,b,_,H){let S=M.value,L=b+"_"+_;if(H[L]===void 0)return typeof S=="number"||typeof S=="boolean"?H[L]=S:H[L]=S.clone(),!0;{let U=H[L];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return H[L]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function p(M){let b=M.uniforms,_=0,H=16;for(let L=0,U=b.length;L<U;L++){let w=Array.isArray(b[L])?b[L]:[b[L]];for(let v=0,F=w.length;v<F;v++){let D=w[v],O=Array.isArray(D.value)?D.value:[D.value];for(let K=0,Q=O.length;K<Q;K++){let k=O[K],dt=x(k),j=_%H,J=j%dt.boundary,ft=j+J;_+=J,ft!==0&&H-ft<dt.storage&&(_+=H-ft),D.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=dt.storage}}}let S=_%H;return S>0&&(_+=H-S),M.__size=_,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var oa=class{constructor(t={}){let{canvas:e=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=qi,this.toneMappingExposure=1;let _=this,H=!1,S=0,L=0,U=null,w=-1,v=null,F=new Ae,D=new Ae,O=null,K=new Dt(0),Q=0,k=e.width,dt=e.height,j=1,J=null,ft=null,ot=new Ae(0,0,k,dt),wt=new Ae(0,0,k,dt),Tt=!1,ct=new Zr,yt=!1,Mt=!1,gt=new Kt,Pt=new Kt,Ft=new A,kt=new Ae,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function Y(){return U===null?j:1}let E=n;function et(P,it){return e.getContext(P,it)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),E===null){let it="webgl2";if(E=et(it,P),E===null)throw et(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let z,ht,vt,Rt,Et,T,y,I,N,R,C,V,W,B,Z,G,st,ut,at,rt,Ct,Lt,Nt,X;function St(){z=new A1(E),z.init(),Lt=new ox(E,z),ht=new E1(E,z,t,Lt),vt=new ix(E,z),ht.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Rt=new I1(E),Et=new Wy,T=new rx(E,z,vt,Et,ht,Lt,Rt),y=new S1(_),I=new R1(_),N=new O0(E),Nt=new v1(E,N),R=new C1(E,N,Rt,Nt),C=new D1(E,R,N,Rt),at=new L1(E,ht,T),G=new M1(Et),V=new Gy(_,y,I,z,ht,Nt,G),W=new ux(_,Et),B=new qy,Z=new jy(z),ut=new _1(_,y,I,vt,C,d,c),st=new ex(_,C,ht),X=new dx(E,Rt,ht,vt),rt=new b1(E,z,Rt),Ct=new P1(E,z,Rt),Rt.programs=V.programs,_.capabilities=ht,_.extensions=z,_.properties=Et,_.renderLists=B,_.shadowMap=st,_.state=vt,_.info=Rt}St();let pt=new kc(_,E);this.xr=pt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let P=z.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=z.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(k,dt,!1))},this.getSize=function(P){return P.set(k,dt)},this.setSize=function(P,it,mt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,dt=it,e.width=Math.floor(P*j),e.height=Math.floor(it*j),mt===!0&&(e.style.width=P+"px",e.style.height=it+"px"),this.setViewport(0,0,P,it)},this.getDrawingBufferSize=function(P){return P.set(k*j,dt*j).floor()},this.setDrawingBufferSize=function(P,it,mt){k=P,dt=it,j=mt,e.width=Math.floor(P*mt),e.height=Math.floor(it*mt),this.setViewport(0,0,P,it)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(ot)},this.setViewport=function(P,it,mt,xt){P.isVector4?ot.set(P.x,P.y,P.z,P.w):ot.set(P,it,mt,xt),vt.viewport(F.copy(ot).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(wt)},this.setScissor=function(P,it,mt,xt){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,it,mt,xt),vt.scissor(D.copy(wt).multiplyScalar(j).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(P){vt.setScissorTest(Tt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){ft=P},this.getClearColor=function(P){return P.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(P=!0,it=!0,mt=!0){let xt=0;if(P){let tt=!1;if(U!==null){let It=U.texture.format;tt=It===_h||It===xh||It===yh}if(tt){let It=U.texture.type,Vt=It===Ai||It===ps||It===qr||It===sr||It===ph||It===mh,Yt=ut.getClearColor(),Zt=ut.getClearAlpha(),te=Yt.r,ie=Yt.g,Xt=Yt.b;Vt?(p[0]=te,p[1]=ie,p[2]=Xt,p[3]=Zt,E.clearBufferuiv(E.COLOR,0,p)):(x[0]=te,x[1]=ie,x[2]=Xt,x[3]=Zt,E.clearBufferiv(E.COLOR,0,x))}else xt|=E.COLOR_BUFFER_BIT}it&&(xt|=E.DEPTH_BUFFER_BIT),mt&&(xt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),B.dispose(),Z.dispose(),Et.dispose(),y.dispose(),I.dispose(),C.dispose(),Nt.dispose(),X.dispose(),V.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",xi),pt.removeEventListener("sessionend",Fe),le.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let P=Rt.autoReset,it=st.enabled,mt=st.autoUpdate,xt=st.needsUpdate,tt=st.type;St(),Rt.autoReset=P,st.enabled=it,st.autoUpdate=mt,st.needsUpdate=xt,st.type=tt}function Ot(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Jt(P){let it=P.target;it.removeEventListener("dispose",Jt),de(it)}function de(P){me(P),Et.remove(P)}function me(P){let it=Et.get(P).programs;it!==void 0&&(it.forEach(function(mt){V.releaseProgram(mt)}),P.isShaderMaterial&&V.releaseShaderCache(P))}this.renderBufferDirect=function(P,it,mt,xt,tt,It){it===null&&(it=nt);let Vt=tt.isMesh&&tt.matrixWorld.determinant()<0,Yt=on(P,it,mt,xt,tt);vt.setMaterial(xt,Vt);let Zt=mt.index,te=1;if(xt.wireframe===!0){if(Zt=R.getWireframeAttribute(mt),Zt===void 0)return;te=2}let ie=mt.drawRange,Xt=mt.attributes.position,ge=ie.start*te,Ue=(ie.start+ie.count)*te;It!==null&&(ge=Math.max(ge,It.start*te),Ue=Math.min(Ue,(It.start+It.count)*te)),Zt!==null?(ge=Math.max(ge,0),Ue=Math.min(Ue,Zt.count)):Xt!=null&&(ge=Math.max(ge,0),Ue=Math.min(Ue,Xt.count));let ke=Ue-ge;if(ke<0||ke===1/0)return;Nt.setup(tt,xt,Yt,mt,Zt);let Pn,be=rt;if(Zt!==null&&(Pn=N.get(Zt),be=Ct,be.setIndex(Pn)),tt.isMesh)xt.wireframe===!0?(vt.setLineWidth(xt.wireframeLinewidth*Y()),be.setMode(E.LINES)):be.setMode(E.TRIANGLES);else if(tt.isLine){let $t=xt.linewidth;$t===void 0&&($t=1),vt.setLineWidth($t*Y()),tt.isLineSegments?be.setMode(E.LINES):tt.isLineLoop?be.setMode(E.LINE_LOOP):be.setMode(E.LINE_STRIP)}else tt.isPoints?be.setMode(E.POINTS):tt.isSprite&&be.setMode(E.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)be.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))be.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let $t=tt._multiDrawStarts,_i=tt._multiDrawCounts,Ee=tt._multiDrawCount,Kn=Zt?N.get(Zt).bytesPerElement:1,Ls=Et.get(xt).currentProgram.getUniforms();for(let Un=0;Un<Ee;Un++)Ls.setValue(E,"_gl_DrawID",Un),be.render($t[Un]/Kn,_i[Un])}else if(tt.isInstancedMesh)be.renderInstances(ge,ke,tt.count);else if(mt.isInstancedBufferGeometry){let $t=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,_i=Math.min(mt.instanceCount,$t);be.renderInstances(ge,ke,_i)}else be.render(ge,ke)};function ne(P,it,mt){P.transparent===!0&&P.side===fe&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,we(P,it,mt),P.side=Zi,P.needsUpdate=!0,we(P,it,mt),P.side=fe):we(P,it,mt)}this.compile=function(P,it,mt=null){mt===null&&(mt=P),g=Z.get(mt),g.init(it),b.push(g),mt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(it.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),P!==mt&&P.traverseVisible(function(tt){tt.isLight&&tt.layers.test(it.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights();let xt=new Set;return P.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let It=tt.material;if(It)if(Array.isArray(It))for(let Vt=0;Vt<It.length;Vt++){let Yt=It[Vt];ne(Yt,mt,tt),xt.add(Yt)}else ne(It,mt,tt),xt.add(It)}),b.pop(),g=null,xt},this.compileAsync=function(P,it,mt=null){let xt=this.compile(P,it,mt);return new Promise(tt=>{function It(){if(xt.forEach(function(Vt){Et.get(Vt).currentProgram.isReady()&&xt.delete(Vt)}),xt.size===0){tt(P);return}setTimeout(It,10)}z.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let rn=null;function yn(P){rn&&rn(P)}function xi(){le.stop()}function Fe(){le.start()}let le=new Ld;le.setAnimationLoop(yn),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(P){rn=P,pt.setAnimationLoop(P),P===null?le.stop():le.start()},pt.addEventListener("sessionstart",xi),pt.addEventListener("sessionend",Fe),this.render=function(P,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(it),it=pt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,it,U),g=Z.get(P,b.length),g.init(it),b.push(g),Pt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),ct.setFromProjectionMatrix(Pt),Mt=this.localClippingEnabled,yt=G.init(this.clippingPlanes,Mt),m=B.get(P,M.length),m.init(),M.push(m),pt.enabled===!0&&pt.isPresenting===!0){let It=_.xr.getDepthSensingMesh();It!==null&&_e(It,it,-1/0,_.sortObjects)}_e(P,it,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,ft),q=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,q&&ut.addToRenderList(m,P),this.info.render.frame++,yt===!0&&G.beginShadows();let mt=g.state.shadowsArray;st.render(mt,P,it),yt===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let xt=m.opaque,tt=m.transmissive;if(g.setupLights(),it.isArrayCamera){let It=it.cameras;if(tt.length>0)for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){let Zt=It[Vt];Oe(xt,tt,P,Zt)}q&&ut.render(P);for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){let Zt=It[Vt];Ie(m,P,Zt,Zt.viewport)}}else tt.length>0&&Oe(xt,tt,P,it),q&&ut.render(P),Ie(m,P,it);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),P.isScene===!0&&P.onAfterRender(_,P,it),Nt.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(g=b[b.length-1],yt===!0&&G.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function _e(P,it,mt,xt){if(P.visible===!1)return;if(P.layers.test(it.layers)){if(P.isGroup)mt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(it);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ct.intersectsSprite(P)){xt&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Pt);let Vt=C.update(P),Yt=P.material;Yt.visible&&m.push(P,Vt,Yt,mt,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ct.intersectsObject(P))){let Vt=C.update(P),Yt=P.material;if(xt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),kt.copy(Vt.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(Pt)),Array.isArray(Yt)){let Zt=Vt.groups;for(let te=0,ie=Zt.length;te<ie;te++){let Xt=Zt[te],ge=Yt[Xt.materialIndex];ge&&ge.visible&&m.push(P,Vt,ge,mt,kt.z,Xt)}}else Yt.visible&&m.push(P,Vt,Yt,mt,kt.z,null)}}let It=P.children;for(let Vt=0,Yt=It.length;Vt<Yt;Vt++)_e(It[Vt],it,mt,xt)}function Ie(P,it,mt,xt){let tt=P.opaque,It=P.transmissive,Vt=P.transparent;g.setupLightsView(mt),yt===!0&&G.setGlobalState(_.clippingPlanes,mt),xt&&vt.viewport(F.copy(xt)),tt.length>0&&qe(tt,it,mt),It.length>0&&qe(It,it,mt),Vt.length>0&&qe(Vt,it,mt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Oe(P,it,mt,xt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[xt.id]===void 0&&(g.state.transmissionRenderTarget[xt.id]=new mn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?kn:Ai,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let It=g.state.transmissionRenderTarget[xt.id],Vt=xt.viewport||F;It.setSize(Vt.z,Vt.w);let Yt=_.getRenderTarget();_.setRenderTarget(It),_.getClearColor(K),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),q&&ut.render(mt);let Zt=_.toneMapping;_.toneMapping=qi;let te=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),g.setupLightsView(xt),yt===!0&&G.setGlobalState(_.clippingPlanes,xt),qe(P,mt,xt),T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It),z.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Xt=0,ge=it.length;Xt<ge;Xt++){let Ue=it[Xt],ke=Ue.object,Pn=Ue.geometry,be=Ue.material,$t=Ue.group;if(be.side===fe&&ke.layers.test(xt.layers)){let _i=be.side;be.side=En,be.needsUpdate=!0,$e(ke,mt,xt,Pn,be,$t),be.side=_i,be.needsUpdate=!0,ie=!0}}ie===!0&&(T.updateMultisampleRenderTarget(It),T.updateRenderTargetMipmap(It))}_.setRenderTarget(Yt),_.setClearColor(K,Q),te!==void 0&&(xt.viewport=te),_.toneMapping=Zt}function qe(P,it,mt){let xt=it.isScene===!0?it.overrideMaterial:null;for(let tt=0,It=P.length;tt<It;tt++){let Vt=P[tt],Yt=Vt.object,Zt=Vt.geometry,te=xt===null?Vt.material:xt,ie=Vt.group;Yt.layers.test(mt.layers)&&$e(Yt,it,mt,Zt,te,ie)}}function $e(P,it,mt,xt,tt,It){P.onBeforeRender(_,it,mt,xt,tt,It),P.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),tt.onBeforeRender(_,it,mt,xt,P,It),tt.transparent===!0&&tt.side===fe&&tt.forceSinglePass===!1?(tt.side=En,tt.needsUpdate=!0,_.renderBufferDirect(mt,it,xt,tt,P,It),tt.side=Zi,tt.needsUpdate=!0,_.renderBufferDirect(mt,it,xt,tt,P,It),tt.side=fe):_.renderBufferDirect(mt,it,xt,tt,P,It),P.onAfterRender(_,it,mt,xt,tt,It)}function we(P,it,mt){it.isScene!==!0&&(it=nt);let xt=Et.get(P),tt=g.state.lights,It=g.state.shadowsArray,Vt=tt.state.version,Yt=V.getParameters(P,tt.state,It,it,mt),Zt=V.getProgramCacheKey(Yt),te=xt.programs;xt.environment=P.isMeshStandardMaterial?it.environment:null,xt.fog=it.fog,xt.envMap=(P.isMeshStandardMaterial?I:y).get(P.envMap||xt.environment),xt.envMapRotation=xt.environment!==null&&P.envMap===null?it.environmentRotation:P.envMapRotation,te===void 0&&(P.addEventListener("dispose",Jt),te=new Map,xt.programs=te);let ie=te.get(Zt);if(ie!==void 0){if(xt.currentProgram===ie&&xt.lightsStateVersion===Vt)return je(P,Yt),ie}else Yt.uniforms=V.getUniforms(P),P.onBeforeCompile(Yt,_),ie=V.acquireProgram(Yt,Zt),te.set(Zt,ie),xt.uniforms=Yt.uniforms;let Xt=xt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=G.uniform),je(P,Yt),xt.needsLights=Cn(P),xt.lightsStateVersion=Vt,xt.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.lightProbe.value=tt.state.probe,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.directionalShadowMap.value=tt.state.directionalShadowMap,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotShadowMap.value=tt.state.spotShadowMap,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMap.value=tt.state.pointShadowMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),xt.currentProgram=ie,xt.uniformsList=null,ie}function We(P){if(P.uniformsList===null){let it=P.currentProgram.getUniforms();P.uniformsList=tr.seqWithValue(it.seq,P.uniforms)}return P.uniformsList}function je(P,it){let mt=Et.get(P);mt.outputColorSpace=it.outputColorSpace,mt.batching=it.batching,mt.batchingColor=it.batchingColor,mt.instancing=it.instancing,mt.instancingColor=it.instancingColor,mt.instancingMorph=it.instancingMorph,mt.skinning=it.skinning,mt.morphTargets=it.morphTargets,mt.morphNormals=it.morphNormals,mt.morphColors=it.morphColors,mt.morphTargetsCount=it.morphTargetsCount,mt.numClippingPlanes=it.numClippingPlanes,mt.numIntersection=it.numClipIntersection,mt.vertexAlphas=it.vertexAlphas,mt.vertexTangents=it.vertexTangents,mt.toneMapping=it.toneMapping}function on(P,it,mt,xt,tt){it.isScene!==!0&&(it=nt),T.resetTextureUnits();let It=it.fog,Vt=xt.isMeshStandardMaterial?it.environment:null,Yt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:pr,Zt=(xt.isMeshStandardMaterial?I:y).get(xt.envMap||Vt),te=xt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ie=!!mt.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),Xt=!!mt.morphAttributes.position,ge=!!mt.morphAttributes.normal,Ue=!!mt.morphAttributes.color,ke=qi;xt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ke=_.toneMapping);let Pn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,be=Pn!==void 0?Pn.length:0,$t=Et.get(xt),_i=g.state.lights;if(yt===!0&&(Mt===!0||P!==v)){let Gn=P===v&&xt.id===w;G.setState(xt,P,Gn)}let Ee=!1;xt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==_i.state.version||$t.outputColorSpace!==Yt||tt.isBatchedMesh&&$t.batching===!1||!tt.isBatchedMesh&&$t.batching===!0||tt.isBatchedMesh&&$t.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&$t.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&$t.instancing===!1||!tt.isInstancedMesh&&$t.instancing===!0||tt.isSkinnedMesh&&$t.skinning===!1||!tt.isSkinnedMesh&&$t.skinning===!0||tt.isInstancedMesh&&$t.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&$t.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&$t.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&$t.instancingMorph===!1&&tt.morphTexture!==null||$t.envMap!==Zt||xt.fog===!0&&$t.fog!==It||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==G.numPlanes||$t.numIntersection!==G.numIntersection)||$t.vertexAlphas!==te||$t.vertexTangents!==ie||$t.morphTargets!==Xt||$t.morphNormals!==ge||$t.morphColors!==Ue||$t.toneMapping!==ke||$t.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,$t.__version=xt.version);let Kn=$t.currentProgram;Ee===!0&&(Kn=we(xt,it,tt));let Ls=!1,Un=!1,Pr=!1,ze=Kn.getUniforms(),ci=$t.uniforms;if(vt.useProgram(Kn.program)&&(Ls=!0,Un=!0,Pr=!0),xt.id!==w&&(w=xt.id,Un=!0),Ls||v!==P){vt.buffers.depth.getReversed()?(gt.copy(P.projectionMatrix),_0(gt),v0(gt),ze.setValue(E,"projectionMatrix",gt)):ze.setValue(E,"projectionMatrix",P.projectionMatrix),ze.setValue(E,"viewMatrix",P.matrixWorldInverse);let Fi=ze.map.cameraPosition;Fi!==void 0&&Fi.setValue(E,Ft.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&ze.setValue(E,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&ze.setValue(E,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,Un=!0,Pr=!0)}if(tt.isSkinnedMesh){ze.setOptional(E,tt,"bindMatrix"),ze.setOptional(E,tt,"bindMatrixInverse");let Gn=tt.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),ze.setValue(E,"boneTexture",Gn.boneTexture,T))}tt.isBatchedMesh&&(ze.setOptional(E,tt,"batchingTexture"),ze.setValue(E,"batchingTexture",tt._matricesTexture,T),ze.setOptional(E,tt,"batchingIdTexture"),ze.setValue(E,"batchingIdTexture",tt._indirectTexture,T),ze.setOptional(E,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ze.setValue(E,"batchingColorTexture",tt._colorsTexture,T));let Ir=mt.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&at.update(tt,mt,Kn),(Un||$t.receiveShadow!==tt.receiveShadow)&&($t.receiveShadow=tt.receiveShadow,ze.setValue(E,"receiveShadow",tt.receiveShadow)),xt.isMeshGouraudMaterial&&xt.envMap!==null&&(ci.envMap.value=Zt,ci.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),xt.isMeshStandardMaterial&&xt.envMap===null&&it.environment!==null&&(ci.envMapIntensity.value=it.environmentIntensity),Un&&(ze.setValue(E,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&xn(ci,Pr),It&&xt.fog===!0&&W.refreshFogUniforms(ci,It),W.refreshMaterialUniforms(ci,xt,j,dt,g.state.transmissionRenderTarget[P.id]),tr.upload(E,We($t),ci,T)),xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(tr.upload(E,We($t),ci,T),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&ze.setValue(E,"center",tt.center),ze.setValue(E,"modelViewMatrix",tt.modelViewMatrix),ze.setValue(E,"normalMatrix",tt.normalMatrix),ze.setValue(E,"modelMatrix",tt.matrixWorld),xt.isShaderMaterial||xt.isRawShaderMaterial){let Gn=xt.uniformsGroups;for(let Fi=0,Oi=Gn.length;Fi<Oi;Fi++){let nu=Gn[Fi];X.update(nu,Kn),X.bind(nu,Kn)}}return Kn}function xn(P,it){P.ambientLightColor.needsUpdate=it,P.lightProbe.needsUpdate=it,P.directionalLights.needsUpdate=it,P.directionalLightShadows.needsUpdate=it,P.pointLights.needsUpdate=it,P.pointLightShadows.needsUpdate=it,P.spotLights.needsUpdate=it,P.spotLightShadows.needsUpdate=it,P.rectAreaLights.needsUpdate=it,P.hemisphereLights.needsUpdate=it}function Cn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(P,it,mt){Et.get(P.texture).__webglTexture=it,Et.get(P.depthTexture).__webglTexture=mt;let xt=Et.get(P);xt.__hasExternalTextures=!0,xt.__autoAllocateDepthBuffer=mt===void 0,xt.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,it){let mt=Et.get(P);mt.__webglFramebuffer=it,mt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(P,it=0,mt=0){U=P,S=it,L=mt;let xt=!0,tt=null,It=!1,Vt=!1;if(P){let Zt=Et.get(P);if(Zt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(E.FRAMEBUFFER,null),xt=!1;else if(Zt.__webglFramebuffer===void 0)T.setupRenderTarget(P);else if(Zt.__hasExternalTextures)T.rebindTextures(P,Et.get(P.texture).__webglTexture,Et.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xt=P.depthTexture;if(Zt.__boundDepthTexture!==Xt){if(Xt!==null&&Et.has(Xt)&&(P.width!==Xt.image.width||P.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(P)}}let te=P.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Vt=!0);let ie=Et.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ie[it])?tt=ie[it][mt]:tt=ie[it],It=!0):P.samples>0&&T.useMultisampledRTT(P)===!1?tt=Et.get(P).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[mt]:tt=ie,F.copy(P.viewport),D.copy(P.scissor),O=P.scissorTest}else F.copy(ot).multiplyScalar(j).floor(),D.copy(wt).multiplyScalar(j).floor(),O=Tt;if(vt.bindFramebuffer(E.FRAMEBUFFER,tt)&&xt&&vt.drawBuffers(P,tt),vt.viewport(F),vt.scissor(D),vt.setScissorTest(O),It){let Zt=Et.get(P.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+it,Zt.__webglTexture,mt)}else if(Vt){let Zt=Et.get(P.texture),te=it||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Zt.__webglTexture,mt||0,te)}w=-1},this.readRenderTargetPixels=function(P,it,mt,xt,tt,It,Vt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){vt.bindFramebuffer(E.FRAMEBUFFER,Yt);try{let Zt=P.texture,te=Zt.format,ie=Zt.type;if(!ht.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=P.width-xt&&mt>=0&&mt<=P.height-tt&&E.readPixels(it,mt,xt,tt,Lt.convert(te),Lt.convert(ie),It)}finally{let Zt=U!==null?Et.get(U).__webglFramebuffer:null;vt.bindFramebuffer(E.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(P,it,mt,xt,tt,It,Vt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Et.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){let Zt=P.texture,te=Zt.format,ie=Zt.type;if(!ht.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(it>=0&&it<=P.width-xt&&mt>=0&&mt<=P.height-tt){vt.bindFramebuffer(E.FRAMEBUFFER,Yt);let Xt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Xt),E.bufferData(E.PIXEL_PACK_BUFFER,It.byteLength,E.STREAM_READ),E.readPixels(it,mt,xt,tt,Lt.convert(te),Lt.convert(ie),0);let ge=U!==null?Et.get(U).__webglFramebuffer:null;vt.bindFramebuffer(E.FRAMEBUFFER,ge);let Ue=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await x0(E,Ue,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Xt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,It),E.deleteBuffer(Xt),E.deleteSync(Ue),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,it=null,mt=0){P.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),it=arguments[0]||null,P=arguments[1]);let xt=Math.pow(2,-mt),tt=Math.floor(P.image.width*xt),It=Math.floor(P.image.height*xt),Vt=it!==null?it.x:0,Yt=it!==null?it.y:0;T.setTexture2D(P,0),E.copyTexSubImage2D(E.TEXTURE_2D,mt,0,0,Vt,Yt,tt,It),vt.unbindTexture()},this.copyTextureToTexture=function(P,it,mt=null,xt=null,tt=0){P.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),xt=arguments[0]||null,P=arguments[1],it=arguments[2],tt=arguments[3]||0,mt=null);let It,Vt,Yt,Zt,te,ie,Xt,ge,Ue,ke=P.isCompressedTexture?P.mipmaps[tt]:P.image;mt!==null?(It=mt.max.x-mt.min.x,Vt=mt.max.y-mt.min.y,Yt=mt.isBox3?mt.max.z-mt.min.z:1,Zt=mt.min.x,te=mt.min.y,ie=mt.isBox3?mt.min.z:0):(It=ke.width,Vt=ke.height,Yt=ke.depth||1,Zt=0,te=0,ie=0),xt!==null?(Xt=xt.x,ge=xt.y,Ue=xt.z):(Xt=0,ge=0,Ue=0);let Pn=Lt.convert(it.format),be=Lt.convert(it.type),$t;it.isData3DTexture?(T.setTexture3D(it,0),$t=E.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(T.setTexture2DArray(it,0),$t=E.TEXTURE_2D_ARRAY):(T.setTexture2D(it,0),$t=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,it.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,it.unpackAlignment);let _i=E.getParameter(E.UNPACK_ROW_LENGTH),Ee=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Kn=E.getParameter(E.UNPACK_SKIP_PIXELS),Ls=E.getParameter(E.UNPACK_SKIP_ROWS),Un=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ke.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ke.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Zt),E.pixelStorei(E.UNPACK_SKIP_ROWS,te),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ie);let Pr=P.isDataArrayTexture||P.isData3DTexture,ze=it.isDataArrayTexture||it.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let ci=Et.get(P),Ir=Et.get(it),Gn=Et.get(ci.__renderTarget),Fi=Et.get(Ir.__renderTarget);vt.bindFramebuffer(E.READ_FRAMEBUFFER,Gn.__webglFramebuffer),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<Yt;Oi++)Pr&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Et.get(P).__webglTexture,tt,ie+Oi),P.isDepthTexture?(ze&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Et.get(it).__webglTexture,tt,Ue+Oi),E.blitFramebuffer(Zt,te,It,Vt,Xt,ge,It,Vt,E.DEPTH_BUFFER_BIT,E.NEAREST)):ze?E.copyTexSubImage3D($t,tt,Xt,ge,Ue+Oi,Zt,te,It,Vt):E.copyTexSubImage2D($t,tt,Xt,ge,Ue+Oi,Zt,te,It,Vt);vt.bindFramebuffer(E.READ_FRAMEBUFFER,null),vt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ze?P.isDataTexture||P.isData3DTexture?E.texSubImage3D($t,tt,Xt,ge,Ue,It,Vt,Yt,Pn,be,ke.data):it.isCompressedArrayTexture?E.compressedTexSubImage3D($t,tt,Xt,ge,Ue,It,Vt,Yt,Pn,ke.data):E.texSubImage3D($t,tt,Xt,ge,Ue,It,Vt,Yt,Pn,be,ke):P.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,tt,Xt,ge,It,Vt,Pn,be,ke.data):P.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,tt,Xt,ge,ke.width,ke.height,Pn,ke.data):E.texSubImage2D(E.TEXTURE_2D,tt,Xt,ge,It,Vt,Pn,be,ke);E.pixelStorei(E.UNPACK_ROW_LENGTH,_i),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ee),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Kn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ls),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Un),tt===0&&it.generateMipmaps&&E.generateMipmap($t),vt.unbindTexture()},this.copyTextureToTexture3D=function(P,it,mt=null,xt=null,tt=0){return P.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,xt=arguments[1]||null,P=arguments[2],it=arguments[3],tt=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,it,mt,xt,tt)},this.initRenderTarget=function(P){Et.get(P).__webglFramebuffer===void 0&&T.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?T.setTextureCube(P,0):P.isData3DTexture?T.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?T.setTexture2DArray(P,0):T.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){S=0,L=0,U=null,vt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}},aa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var la=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Be,this.environmentIntensity=1,this.environmentRotation=new Be,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zc=class extends In{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Fn,h=Fn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new Kt,id=new Kt,Oo=[],sd=new On,fx=new Kt,Hr=new lt,Fr=new ms,Je=class extends lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),sd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Fr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),id.multiplyMatrices(n,Ys),Hr.matrixWorld=id,Hr.raycast(t,Oo);for(let a=0,o=Oo.length;a<o;a++){let c=Oo[a];c.instanceId=r,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zc(new Float32Array(s*this.count),s,this.count,gh,fi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ca=class extends In{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new At:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],a=[],o=new A,c=new Kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(an(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(an(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bc=class extends Kr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ko=new A,Ul=new Eh,Nl=new Eh,Hl=new Eh,qn=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ko.subVectors(s[0],s[1]).add(s[0]),l=ko);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ul.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,m),Nl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,m),Hl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Nl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Hl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ul.calc(c),Nl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function px(i,t){let e=1-i;return e*e*t}function mx(i,t){return 2*(1-i)*i*t}function gx(i,t){return i*i*t}function Wr(i,t,e,n){return px(i,t)+mx(i,e)+gx(i,n)}function yx(i,t){let e=1-i;return e*e*e*t}function xx(i,t){let e=1-i;return 3*e*e*i*t}function _x(i,t){return 3*(1-i)*i*i*t}function vx(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return yx(i,t)+xx(i,e)+_x(i,n)+vx(i,s)}var ha=class extends Xn{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends Xn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Xn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends Xn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Xn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Xn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(rd(o,c.x,l.x,h.x,u.x),rd(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:qn,CubicBezierCurve:ha,CubicBezierCurve3:Vc,EllipseCurve:Kr,LineCurve:ua,LineCurve3:Gc,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),Wc=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},Jr=class extends Wc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ha(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Kr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ys=class i extends se{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new A,f=new At,d=new A,p=new A,x=new A,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){let b=n+M*h*s,_=Math.sin(b),H=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*H,a.push(u.x,u.y,u.z),f.x=M/e,f.y=S/(t.length-1),o.push(f.x,f.y);let L=c[3*S+0]*_,U=c[3*S+1],w=c[3*S+0]*H;l.push(L,U,w)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,H=_,S=_+t.length,L=_+t.length+1,U=_+1;r.push(H,S,U),r.push(L,U,S)}this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("uv",new zt(o,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mi=class i extends ys{constructor(t=1,e=1,n=4,s=8){let r=new Jr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},hr=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new A,h=new At;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jt=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function M(){let _=new A,H=new A,S=0,L=(e-t)/n;for(let U=0;U<=r;U++){let w=[],v=U/r,F=v*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,K=O*c+o,Q=Math.sin(K),k=Math.cos(K);H.x=F*Q,H.y=-v*n+m,H.z=F*k,u.push(H.x,H.y,H.z),_.set(Q,L,k).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-v),w.push(p++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){let v=x[w][U],F=x[w+1][U],D=x[w+1][U+1],O=x[w][U+1];(t>0||w!==0)&&(h.push(v,F,O),S+=3),(e>0||w!==r-1)&&(h.push(F,D,O),S+=3)}l.addGroup(g,S,0),g+=S}function b(_){let H=p,S=new At,L=new A,U=0,w=_===!0?t:e,v=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),p++;let F=p;for(let D=0;D<=s;D++){let K=D/s*c+o,Q=Math.cos(K),k=Math.sin(K);L.x=w*k,L.y=m*v,L.z=w*Q,u.push(L.x,L.y,L.z),f.push(0,v,0),S.x=Q*.5+.5,S.y=k*.5*v+.5,d.push(S.x,S.y),p++}for(let D=0;D<s;D++){let O=H+D,K=F+D;_===!0?h.push(K,K+1,O):h.push(K+1,K,O),U+=3}l.addGroup(g,U,_===!0?1:2),g+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sn=class i extends jt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ki=class extends Jr{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}},bx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=Tx(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return jr(r,a,e,o,c,d,0),a}};function Fd(i,t,e,n,s){let r,a;if(s===Fx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=od(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=od(r,i[r],i[r+1],a);return a&&Ra(a,a.next)&&(to(a),a=a.next),a}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ra(e,e.next)||Ye(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ix(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Mx(i,n,s,r):Ex(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),to(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Sx(xs(i),t,e),jr(i,t,e,n,s,r,2)):a===2&&wx(i,t,e,n,s,r):jr(xs(i),t,e,n,s,r,1);break}}}function Ex(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ks(s,o,r,c,a,l,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,g=Xc(d,p,t,e,n),M=Xc(x,m,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=g&&_&&_.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,c,u,l,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Ks(o,h,c,u,l,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,c,u,l,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Ks(o,h,c,u,l,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Sx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ra(s,r)&&Od(s,n,n.next,r)&&Qr(s,r)&&Qr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),to(n),to(n.next),n=i=r),n=n.next}while(n!==i);return xs(n)}function wx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ux(a,o)){let c=kd(a,o);a=xs(a,a.next),c=xs(c,c.next),jr(a,t,e,n,s,r,0),jr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tx(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Fd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Dx(l));for(s.sort(Rx),r=0;r<s.length;r++)e=Ax(s[r],e);return e}function Rx(i,t){return i.x-t.x}function Ax(i,t){let e=Cx(i,t);if(!e)return t;let n=kd(e,i);return xs(n,n.next),xs(e,e.next)}function Cx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ks(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Qr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Px(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Px(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Ix(i,t,e,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lx(s)}function Lx(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ks(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ux(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nx(i,t)&&(Qr(i,t)&&Qr(t,i)&&Hx(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Ra(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ra(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=Bo(Ye(i,t,e)),r=Bo(Ye(i,t,n)),a=Bo(Ye(e,n,i)),o=Bo(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&zo(i,e,t)||r===0&&zo(i,n,t)||a===0&&zo(e,i,n)||o===0&&zo(e,t,n))}function zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Nx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Hx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kd(i,t){let e=new qc(i.i,i.x,i.y),n=new qc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function od(i,t,e,n){let s=new qc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ad(t),ld(n,t);let a=t.length;e.forEach(ad);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,ld(n,e[c]);let o=bx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ad(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ga=class i extends se{constructor(t=new Ki([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Ox,b,_=!1,H,S,L,U;g&&(b=g.getSpacedPoints(h),_=!0,f=!1,H=g.computeFrenetFrames(h,!1),S=new A,L=new A,U=new A),f||(m=0,d=0,p=0,x=0);let w=o.extractPoints(l),v=w.shape,F=w.holes;if(!Yi.isClockWise(v)){v=v.reverse();for(let q=0,Y=F.length;q<Y;q++){let E=F[q];Yi.isClockWise(E)&&(F[q]=E.reverse())}}let O=Yi.triangulateShape(v,F),K=v;for(let q=0,Y=F.length;q<Y;q++){let E=F[q];v=v.concat(E)}function Q(q,Y,E){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Y,E)}let k=v.length,dt=O.length;function j(q,Y,E){let et,z,ht,vt=q.x-Y.x,Rt=q.y-Y.y,Et=E.x-q.x,T=E.y-q.y,y=vt*vt+Rt*Rt,I=vt*T-Rt*Et;if(Math.abs(I)>Number.EPSILON){let N=Math.sqrt(y),R=Math.sqrt(Et*Et+T*T),C=Y.x-Rt/N,V=Y.y+vt/N,W=E.x-T/R,B=E.y+Et/R,Z=((W-C)*T-(B-V)*Et)/(vt*T-Rt*Et);et=C+vt*Z-q.x,z=V+Rt*Z-q.y;let G=et*et+z*z;if(G<=2)return new At(et,z);ht=Math.sqrt(G/2)}else{let N=!1;vt>Number.EPSILON?Et>Number.EPSILON&&(N=!0):vt<-Number.EPSILON?Et<-Number.EPSILON&&(N=!0):Math.sign(Rt)===Math.sign(T)&&(N=!0),N?(et=-Rt,z=vt,ht=Math.sqrt(y)):(et=vt,z=Rt,ht=Math.sqrt(y/2))}return new At(et/ht,z/ht)}let J=[];for(let q=0,Y=K.length,E=Y-1,et=q+1;q<Y;q++,E++,et++)E===Y&&(E=0),et===Y&&(et=0),J[q]=j(K[q],K[E],K[et]);let ft=[],ot,wt=J.concat();for(let q=0,Y=F.length;q<Y;q++){let E=F[q];ot=[];for(let et=0,z=E.length,ht=z-1,vt=et+1;et<z;et++,ht++,vt++)ht===z&&(ht=0),vt===z&&(vt=0),ot[et]=j(E[et],E[ht],E[vt]);ft.push(ot),wt=wt.concat(ot)}for(let q=0;q<m;q++){let Y=q/m,E=d*Math.cos(Y*Math.PI/2),et=p*Math.sin(Y*Math.PI/2)+x;for(let z=0,ht=K.length;z<ht;z++){let vt=Q(K[z],J[z],et);gt(vt.x,vt.y,-E)}for(let z=0,ht=F.length;z<ht;z++){let vt=F[z];ot=ft[z];for(let Rt=0,Et=vt.length;Rt<Et;Rt++){let T=Q(vt[Rt],ot[Rt],et);gt(T.x,T.y,-E)}}}let Tt=p+x;for(let q=0;q<k;q++){let Y=f?Q(v[q],wt[q],Tt):v[q];_?(L.copy(H.normals[0]).multiplyScalar(Y.x),S.copy(H.binormals[0]).multiplyScalar(Y.y),U.copy(b[0]).add(L).add(S),gt(U.x,U.y,U.z)):gt(Y.x,Y.y,0)}for(let q=1;q<=h;q++)for(let Y=0;Y<k;Y++){let E=f?Q(v[Y],wt[Y],Tt):v[Y];_?(L.copy(H.normals[q]).multiplyScalar(E.x),S.copy(H.binormals[q]).multiplyScalar(E.y),U.copy(b[q]).add(L).add(S),gt(U.x,U.y,U.z)):gt(E.x,E.y,u/h*q)}for(let q=m-1;q>=0;q--){let Y=q/m,E=d*Math.cos(Y*Math.PI/2),et=p*Math.sin(Y*Math.PI/2)+x;for(let z=0,ht=K.length;z<ht;z++){let vt=Q(K[z],J[z],et);gt(vt.x,vt.y,u+E)}for(let z=0,ht=F.length;z<ht;z++){let vt=F[z];ot=ft[z];for(let Rt=0,Et=vt.length;Rt<Et;Rt++){let T=Q(vt[Rt],ot[Rt],et);_?gt(T.x,T.y+b[h-1].y,b[h-1].x+E):gt(T.x,T.y,u+E)}}}ct(),yt();function ct(){let q=s.length/3;if(f){let Y=0,E=k*Y;for(let et=0;et<dt;et++){let z=O[et];Pt(z[2]+E,z[1]+E,z[0]+E)}Y=h+m*2,E=k*Y;for(let et=0;et<dt;et++){let z=O[et];Pt(z[0]+E,z[1]+E,z[2]+E)}}else{for(let Y=0;Y<dt;Y++){let E=O[Y];Pt(E[2],E[1],E[0])}for(let Y=0;Y<dt;Y++){let E=O[Y];Pt(E[0]+k*h,E[1]+k*h,E[2]+k*h)}}n.addGroup(q,s.length/3-q,0)}function yt(){let q=s.length/3,Y=0;Mt(K,Y),Y+=K.length;for(let E=0,et=F.length;E<et;E++){let z=F[E];Mt(z,Y),Y+=z.length}n.addGroup(q,s.length/3-q,1)}function Mt(q,Y){let E=q.length;for(;--E>=0;){let et=E,z=E-1;z<0&&(z=q.length-1);for(let ht=0,vt=h+m*2;ht<vt;ht++){let Rt=k*ht,Et=k*(ht+1),T=Y+et+Rt,y=Y+z+Rt,I=Y+z+Et,N=Y+et+Et;Ft(T,y,I,N)}}}function gt(q,Y,E){c.push(q),c.push(Y),c.push(E)}function Pt(q,Y,E){kt(q),kt(Y),kt(E);let et=s.length/3,z=M.generateTopUV(n,s,et-3,et-2,et-1);nt(z[0]),nt(z[1]),nt(z[2])}function Ft(q,Y,E,et){kt(q),kt(Y),kt(et),kt(Y),kt(E),kt(et);let z=s.length/3,ht=M.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);nt(ht[0]),nt(ht[1]),nt(ht[3]),nt(ht[1]),nt(ht[2]),nt(ht[3])}function kt(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function nt(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ma[s.type]().fromJSON(s)),new i(n,t.options)}},Ox={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,c),new At(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new At(a,1-c),new At(l,1-u),new At(f,1-p),new At(x,1-g)]:[new At(o,1-c),new At(h,1-u),new At(d,1-p),new At(m,1-g)]}};function kx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ya=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new A,p=new At;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let M=g+m,b=M,_=M+n+1,H=M+n+2,S=M+1;o.push(b,_,S),o.push(_,H,S)}}this.setIndex(o),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends se{constructor(t=new Ki([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(a,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Yi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Yi.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=Yi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],b=M[0]+u,_=M[1]+u,H=M[2]+u;n.push(b,_,H),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function zx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xe=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,f=new A,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],b=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let H=0;H<=e;H++){let S=H/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+b*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+_,1-b),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let b=h[g][M+1],_=h[g][M],H=h[g+1][M],S=h[g+1][M+1];(g!==0||a>0)&&d.push(b,_,S),(g!==n-1||c<Math.PI)&&d.push(_,H,S)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ce=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,M=(s+1)*d+p;a.push(x,m,M),a.push(m,g,M)}this.setIndex(a),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ni=class i extends se{constructor(t=new fa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new At,h=new A,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),g()}function m(b){h=t.getPointAt(b/e,h);let _=a.normals[b],H=a.binormals[b];for(let S=0;S<=s;S++){let L=S/s*Math.PI*2,U=Math.sin(L),w=-Math.cos(L);c.x=w*_.x+U*H.x,c.y=w*_.y+U*H.y,c.z=w*_.z+U*H.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let H=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),L=(s+1)*b+_,U=(s+1)*(b-1)+_;p.push(H,S,U),p.push(S,L,U)}}function M(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)l.x=b/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _a=class extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},wn=class extends gs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Vo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends ur{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case au:r=t,o=2*e-n;break;case lu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case au:a=t,c=2*n-e;break;case lu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let H=0;H!==o;++H)r[H]=g*a[h+H]+M*a[l+H]+b*a[c+H]+_*a[u+H];return r}},Zc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},$c=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $o:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Bx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Mc;var _s=class extends ii{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=$o;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ii{};Kc.prototype.ValueTypeName="color";var Jc=class extends ii{};Jc.prototype.ValueTypeName="number";var jc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ae.slerpFlat(r,0,a,l-o,a,l,c);return r}},va=class extends ii{InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ii{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=$o;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ii{};Qc.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Vx=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ba=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new Kt,cd=new A,hd=new A,eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nh=class extends eo{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ea=class extends dr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ud=new Kt,Or=new A,Ol=new A,ih=class extends eo{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(t.matrixWorld),n.position.copy(Or),Ol.copy(n.position),Ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ol),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud)}},Yn=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sh=class extends eo{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=dd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=dd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function dd(){return performance.now()}var Mh="\\[\\]\\.:\\/",Gx=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",Wx="[^"+Mh.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",Sh),qx=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),$x=new RegExp("^"+Xx+qx+Yx+Zx+"$"),Kx=["material","materials","bones","map"],rh=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gx,"")}static parseTrackName(t){let e=$x.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=rh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x2=new Float32Array(1);var fd=new Kt,io=class{constructor(t,e,n=0,s=1/0){this.ray=new ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fd),this}intersectObject(t,e=!0,n=[]){return oh(t,this,n,e),n.sort(pd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)oh(t[s],this,n,e);return n.sort(pd),n}};function pd(i,t){return i.distance-t.distance}function oh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)oh(r[a],t,e,!0)}}var so=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(an(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ma=class extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var zd={type:"change"},Th={type:"start"},Vd={type:"end"},Aa=new ar,Bd=new ti,Jx=Math.cos(70*Ce.DEG2RAD),hn=new A,Ln=2*Math.PI,Pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,Ca=class extends Ma{constructor(t,e=null){super(t,e),this.state=Pe.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new ae,this._lastTargetPosition=new A,this._quat=new ae().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new A,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new A,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qx.bind(this),this._onPointerDown=jx.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=a_.bind(this),this._onMouseWheel=i_.bind(this),this._onKeyDown=s_.bind(this),this._onTouchStart=r_.bind(this),this._onTouchMove=o_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=n_.bind(this),this._interceptControlDown=l_.bind(this),this._interceptControlUp=c_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zd),this.update(),this.state=Pe.NONE}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=hn.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new A(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<Jx?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent(zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ln/60*this.autoRotateSpeed*t:Ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function jx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Qx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function t_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=Pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function e_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Pe.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Pe.PAN}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Th)}function n_(i){switch(this.state){case Pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function i_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Pe.NONE||(i.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vd))}function s_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function r_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Pe.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Pe.TOUCH_PAN;break;default:this.state=Pe.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Pe.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Pe.TOUCH_DOLLY_ROTATE;break;default:this.state=Pe.NONE}break;default:this.state=Pe.NONE}this.state!==Pe.NONE&&this.dispatchEvent(Th)}function o_(i){switch(this._trackPointer(i),this.state){case Pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Pe.NONE}}function a_(i){this.enabled!==!1&&i.preventDefault()}function l_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},h_=new cr(-1,1,1,-1,0,1),Rh=class extends se{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},u_=new Rh,ji=class{constructor(t){this._mesh=new lt(u_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,h_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ia=class extends zn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ji.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var oo=class extends zn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},La=class extends zn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Da=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ia(Pa),this.copyPass.material.blending=pi,this.clock=new fr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oo!==void 0&&(a instanceof oo?n=!0:a instanceof La&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ua=class extends zn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Gd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var gr=class i extends zn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new mn(r,a,{type:kn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new mn(r,a,{type:kn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Gd;this.highPassUniforms=Ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Pa;this.copyUniforms=Ji.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zo,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Mn,this.fsQuad=new ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};gr.BlurDirectionX=new At(1,0);gr.BlurDirectionY=new At(0,1);var Wd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Na=class extends zn{constructor(){super();let t=Wd;this.uniforms=Ji.clone(t.uniforms),this.material=new _a({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var K2=Math.PI*2,Xd=Math.PI/8,Qt=Math.tan(Xd),nn=1/Math.cos(Xd),d_=i=>i/(2*Qt),yr=[12.53,9.83,9.31,8.94,8.47,8.02],he=yr.map(d_),De=4.4,Dn={side:40,h:1.66},qd={a:17.735,h:De-Dn.h,diameter:35.47},Qi={fujie:{yEave:9,aOut:he[0]+2.3,yTop:11.2,aTop:10.45,lift:.38,curvePow:1.3},f1:{yEave:13.05,aOut:he[1]+3.05,yTop:18.3,aTop:he[2]-.14,lift:.5,curvePow:1.42},f2:{yEave:23.7,aOut:he[2]+3,yTop:27.54,aTop:he[3]-.14,lift:.46,curvePow:1.42},f3:{yEave:32.49,aOut:he[3]+2.9,yTop:36.4,aTop:he[4]-.14,lift:.46,curvePow:1.42},f4:{yEave:41,aOut:he[4]+2.75,yTop:44.25,aTop:he[5]-.14,lift:.46,curvePow:1.42},f5:{yEave:49.27,aOut:he[5]+3.5,yTop:55.54,aTop:.92,lift:.82,curvePow:1.5}},Le=[{id:"f1",floorY:4.4,height:14.65,apothem:he[1],side:yr[1],bodyH:7.3,name:"\u4E00\u5C42\uFF08\u660E\u5C42\uFF09"},{id:"f2",floorY:19.05,height:8.84,apothem:he[2],side:yr[2],bodyH:3.3,name:"\u4E8C\u5C42\uFF08\u660E\u5C42\uFF09"},{id:"f3",floorY:27.89,height:8.85,apothem:he[3],side:yr[3],bodyH:3.3,name:"\u4E09\u5C42\uFF08\u660E\u5C42\uFF09"},{id:"f4",floorY:36.74,height:7.83,apothem:he[4],side:yr[4],bodyH:3,name:"\u56DB\u5C42\uFF08\u660E\u5C42\uFF09"},{id:"f5",floorY:44.57,height:10.97,heightDoc:10.01,apothem:he[5],side:yr[5],bodyH:3.35,name:"\u4E94\u5C42\uFF08\u660E\u5C42\uFF09"}],Yd={baseY:55.54,height:11.77,topY:67.31},Zd=[{key:"fujie",ringIndex:0,apothem:he[0],tiers:2,angs:1,count:40,slant:45,dgH:1,step:.44,kind:"fujie"},{key:"f1",ringIndex:1,apothem:he[1],tiers:4,angs:2,count:48,slant:45,dgH:1.35,step:.46,kind:"eave"},{key:"f2",ringIndex:2,apothem:he[2],tiers:4,angs:2,count:48,slant:60,dgH:1.35,step:.45,kind:"eave"},{key:"f3",ringIndex:3,apothem:he[3],tiers:3,angs:1,count:48,slant:45,dgH:1.3,step:.46,kind:"eave"},{key:"f4",ringIndex:4,apothem:he[4],tiers:3,angs:1,count:40,slant:45,dgH:1.25,step:.45,kind:"eave"},{key:"f5",ringIndex:5,apothem:he[5],tiers:3,angs:0,count:40,slant:45,dgH:1.35,step:.46,kind:"eave"}],$d=[{key:"p2",floorY:Le[1].floorY,apothem:Le[1].apothem,tiers:2,count:40,step:.36},{key:"p3",floorY:Le[2].floorY,apothem:Le[2].apothem,tiers:2,count:40,step:.36},{key:"p4",floorY:Le[3].floorY,apothem:Le[3].apothem,tiers:2,count:40,step:.36},{key:"p5",floorY:Le[4].floorY,apothem:Le[4].apothem,tiers:2,count:32,step:.34}],ue={fujieA:he[0],outerWallOuterA:he[1],outerWallInnerA:10.366,corridorInnerA:7.985,innerShrineA:5.125,southDoorW:2.8,southDoorH:6,northDoorW:2.5,northDoorH:5.4,innerDoorW:2.2,innerDoorH:5.6,corridorCeilY:4.4+6.2,shrineWallTopY:4.4+7,domeBaseY:4.4+9.2,domeTopY:4.4+9.2+3.14};var xr={golden:{label:"\u5915\u7167",sunDir:[-.58,.3,.52],sunColor:"#ffd6ac",sunIntensity:3,hemiSky:"#94abd4",hemiGround:"#6a5446",hemiIntensity:.86,fillColor:"#ffc6a0",fillIntensity:.26,topColor:"#2f5f9f",horizonColor:"#f8c28b",bottomColor:"#c9946c",skySun:"#ffd7a3",cloudColor:"#ffd1a0",cloudShadow:"#5c5d88",cloudiness:.62,fogColor:"#e2b48d",fogDensity:.00145,exposure:1.06,windowGlow:.09,uplight:.14,stars:0,bloom:.24},day:{label:"\u6674\u663C",sunDir:[.42,.7,.36],sunColor:"#fff3df",sunIntensity:3.25,hemiSky:"#b7d4ff",hemiGround:"#7a6149",hemiIntensity:.85,fillColor:"#dbe9ff",fillIntensity:.28,topColor:"#1f58a4",horizonColor:"#cfe3f5",bottomColor:"#c3cdd2",skySun:"#fff6e6",cloudColor:"#ffffff",cloudShadow:"#9aa9bf",cloudiness:.5,fogColor:"#cfdfee",fogDensity:.00125,exposure:.96,windowGlow:.16,uplight:0,stars:0,bloom:.14},night:{label:"\u591C\u9611",sunDir:[.38,.52,-.34],sunColor:"#bcd0ff",sunIntensity:.62,hemiSky:"#2a4477",hemiGround:"#14110f",hemiIntensity:.36,fillColor:"#ffb26b",fillIntensity:.16,topColor:"#030817",horizonColor:"#122244",bottomColor:"#0a101c",skySun:"#d7e4ff",cloudColor:"#2f426d",cloudShadow:"#080e1d",cloudiness:.3,fogColor:"#0b1528",fogDensity:.0017,exposure:1.12,windowGlow:2.4,uplight:1,stars:1,bloom:.55}},Ss={hero:{pos:[63,31,110],target:[-20,29.8,0],fov:39.5,label:"\u5168\u666F"},overview:{pos:[58,34,109],target:[-17.5,31.5,0],fov:38,label:"\u5168\u666F"},front:{pos:[0,14,126],target:[0,31,0],fov:38,label:"\u6B63\u89C6"},top:{pos:[38,98,94],target:[0,27,0],fov:40,label:"\u4FEF\u77B0"},base:{pos:[15.5,8.6,39.5],target:[0,10.2,7.5],fov:45,label:"\u5854\u57FA"},brackets:{pos:[20.5,21.6,26.5],target:[9.4,21.4,8.2],fov:34,label:"\u6597\u62F1"},finial:{pos:[23,64,34],target:[0,60.2,0],fov:35,label:"\u5854\u5239"},cutaway:{pos:[68,41,98],target:[0,34,0],fov:38,label:"\u89E3\u5256"}};function Ze(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Te(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Re(i,{repeat:t=null,srgb:e=!0,clamp:n=!1}={}){let s=new ca(i);return e&&(s.colorSpace=bn),s.wrapS=n?ui:$i,s.wrapT=n?ui:$i,t&&s.repeat.set(t[0],t[1]),s.anisotropy=8,s.needsUpdate=!0,s}function Ts(i,t=1,e=1){let n=i.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n}function Jd(i,t,e,n,s,r=!0){let a=Ze(n),o=s.base,c=s.dark,l=s.light;i.save(),r||(i.translate(t,0),i.rotate(Math.PI/2),[t,e]=[e,t],i.scale(1,1)),i.fillStyle=o,i.fillRect(0,0,t,e);for(let h=0;h<26;h++){let u=a()*t,f=8+a()*46,d=i.createLinearGradient(u,0,u+f,0);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(.5,a()>.5?ws(l,.08+a()*.12):ws(c,.1+a()*.16)),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(u,0,f,e)}for(let h=0;h<360;h++){let u=a()*t,f=1+a()*5,d=.008+a()*.02,p=a()*10;i.beginPath();for(let x=-10;x<=e+10;x+=14){let m=u+Math.sin(x*d+p)*f+Math.sin(x*d*2.7+p)*f*.35;x===-10?i.moveTo(m,x):i.lineTo(m,x)}i.strokeStyle=a()>.42?ws(c,.06+a()*.2):ws(l,.05+a()*.15),i.lineWidth=.5+a()*1.8,i.stroke()}for(let h=0;h<4;h++){let u=a()*t,f=a()*e,d=4+a()*10;for(let p=4;p>=0;p--)i.beginPath(),i.ellipse(u,f,d*(p+1)*.55,d*(p+1)*1.1,0,0,Math.PI*2),i.strokeStyle=ws(c,.12+p*.04),i.lineWidth=1.2,i.stroke();i.fillStyle=ws(c,.4),i.beginPath(),i.ellipse(u,f,d*.45,d*.9,0,0,Math.PI*2),i.fill()}for(let h=0;h<2400;h++)i.fillStyle=a()>.5?"rgba(255,235,200,0.035)":"rgba(0,0,0,0.05)",i.fillRect(a()*t,a()*e,1+a()*2,1+a()*3);i.restore()}function ws(i,t){let n=new Dt(i).clone().convertLinearToSRGB();return`rgba(${Math.round(n.r*255)},${Math.round(n.g*255)},${Math.round(n.b*255)},${t})`}function Bn({seed:i=1,base:t="#7d4a2c",dark:e="#3a1c10",light:n="#c0854f",vertical:s=!0,repeat:r=[1,1]}={}){let a=Te(512,512);return Jd(a.getContext("2d"),512,512,i,{base:t,dark:e,light:n},s),Re(a,{repeat:r})}function jd(){let s=Te(512,512),r=s.getContext("2d"),a=Ze(77),o=512/8,c=512/11;r.fillStyle="#34373a",r.fillRect(0,0,512,512);for(let h=-1;h<9;h++){let u=h*o,f=o*.52,d=u+(o-f)/2,p=r.createLinearGradient(u,0,u+o,0);p.addColorStop(0,"#26282a"),p.addColorStop(.2,"#45494d"),p.addColorStop(.5,"#393d41"),p.addColorStop(.8,"#45494d"),p.addColorStop(1,"#212325"),r.fillStyle=p,r.fillRect(u,0,o,512);let x=r.createLinearGradient(d,0,d+f,0);x.addColorStop(0,"#36393c"),x.addColorStop(.16,"#63676c"),x.addColorStop(.45,"#9298a0"),x.addColorStop(.62,"#7e848b"),x.addColorStop(.86,"#505459"),x.addColorStop(1,"#2c2f32");for(let m=0;m<11;m++){let g=m*c;r.fillStyle=x,r.fillRect(d,g+1.5,f,c-2.5);let M=r.createLinearGradient(0,g,0,g+c);M.addColorStop(0,"rgba(10,10,9,0.72)"),M.addColorStop(.12,"rgba(10,10,9,0.28)"),M.addColorStop(.3,"rgba(255,255,255,0)"),M.addColorStop(.8,"rgba(255,250,235,0.08)"),M.addColorStop(.94,"rgba(20,18,15,0.35)"),M.addColorStop(1,"rgba(8,8,7,0.85)"),r.fillStyle=M,r.fillRect(d,g+1,f,c-1.5),r.fillStyle="rgba(206,208,204,0.34)",r.beginPath(),r.ellipse(d+f*.5,g+c-4.5,f*.36,2.2,0,0,Math.PI*2),r.fill()}r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(d-2,0,2.5,512),r.fillRect(d+f-1,0,2.5,512)}for(let h=0;h<180;h++){let u=a()*512,f=a()*512,d=4+a()*34,p=r.createRadialGradient(u,f,0,u,f,d),x=a()>.35;p.addColorStop(0,x?"rgba(22,22,19,0.26)":"rgba(210,203,186,0.12)"),p.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=p,r.fillRect(u-d,f-d,d*2,d*2)}for(let h=0;h<26;h++){let u=a()*512,f=a()*512,d=8+a()*28,p=r.createRadialGradient(u,f,0,u,f,d);p.addColorStop(0,"rgba(86,94,74,0.2)"),p.addColorStop(1,"rgba(86,94,62,0)"),r.fillStyle=p,r.fillRect(u-d,f-d,d*2,d*2)}let l=Re(s);return l.wrapS=$i,l.wrapT=$i,l}function Ha({seed:i=11,base:t="#b6ad9d",rows:e=4,cols:n=3,size:s=512,joint:r="#5f574c"}={}){let a=Te(s,s),o=a.getContext("2d"),c=Ze(i);o.fillStyle=r,o.fillRect(0,0,s,s);let l=s/e;for(let h=0;h<e;h++){let u=h*l,f=h%2*(s/n/2)+(c()-.5)*14;for(let d=-1;d<n+1;d++){let p=d*(s/n)+f,x=s/n,m=new Dt(t).offsetHSL((c()-.5)*.02,(c()-.5)*.05,(c()-.5)*.08);o.fillStyle="#"+m.getHexString(),o.fillRect(p+2.2,u+2.2,x-4.4,l-4.4);let g=o.createLinearGradient(p,u,p+x,u+l);g.addColorStop(0,"rgba(255,250,240,0.1)"),g.addColorStop(.5,"rgba(255,255,255,0)"),g.addColorStop(1,"rgba(30,25,18,0.14)"),o.fillStyle=g,o.fillRect(p+2.2,u+2.2,x-4.4,l-4.4),o.fillStyle="rgba(255,248,235,0.13)",o.fillRect(p+2.2,u+2.2,x-4.4,2),o.fillStyle="rgba(20,16,12,0.2)",o.fillRect(p+2.2,u+l-4,x-4.4,2)}}for(let h=0;h<1700;h++){let u=c()*s,f=c()*s;o.fillStyle=c()>.5?"rgba(60,52,42,0.07)":"rgba(255,246,230,0.07)",o.fillRect(u,f,1+c()*3,1+c()*3)}for(let h=0;h<16;h++){let u=c()*s,f=c()*s,d=o.createRadialGradient(u,f,0,u,f,30+c()*50);d.addColorStop(0,"rgba(74,72,52,0.14)"),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(u-80,f-80,160,160)}return Re(a)}function Qd(i=5){let e=Te(1024,1024),n=e.getContext("2d"),s=Ze(i);n.fillStyle="#5e5a52",n.fillRect(0,0,1024,1024);let r=7,a=7,o=1024/r,c=1024/a;for(let l=0;l<a;l++){let h=l%2*o*.5;for(let u=-1;u<r+1;u++){let f=u*o+h,d=l*c,p=.36+(s()-.5)*.08,x=new Dt().setHSL(.09+(s()-.5)*.02,.06,p);n.fillStyle="#"+x.getHexString(),n.fillRect(f+2.5,d+2.5,o-5,c-5);let m=n.createRadialGradient(f+o*.4,d+c*.35,4,f+o*.5,d+c*.5,o*.8);m.addColorStop(0,"rgba(255,240,215,0.1)"),m.addColorStop(1,"rgba(0,0,0,0.12)"),n.fillStyle=m,n.fillRect(f+2.5,d+2.5,o-5,c-5)}}for(let l=0;l<5200;l++)n.fillStyle=s()>.5?"rgba(30,25,20,0.07)":"rgba(255,240,220,0.05)",n.fillRect(s()*1024,s()*1024,1+s()*3,1+s()*3);for(let l=0;l<40;l++){let h=s()*1024,u=s()*1024,f=20+s()*70,d=n.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,s()>.5?"rgba(50,54,36,0.16)":"rgba(190,170,140,0.1)"),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(h-f,u-f,f*2,f*2)}return Re(e)}function Fa({seed:i=21,base:t="#bcae98",dark:e="#84745f"}={}){let s=Te(512,512),r=s.getContext("2d"),a=Ze(i);r.fillStyle=t,r.fillRect(0,0,512,512);for(let o=0;o<90;o++){let c=a()*512,l=a()*512,h=20+a()*90,u=r.createRadialGradient(c,l,0,c,l,h),f=a()>.4;u.addColorStop(0,f?ws(e,.16+a()*.14):"rgba(255,246,225,0.16)"),u.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=u,r.fillRect(c-h,l-h,h*2,h*2)}for(let o=0;o<26;o++){let c=a()*512,l=3+a()*12,h=r.createLinearGradient(0,0,0,512);h.addColorStop(0,"rgba(70,55,40,0.18)"),h.addColorStop(.6,"rgba(70,55,40,0.06)"),h.addColorStop(1,"rgba(70,55,40,0)"),r.fillStyle=h,r.fillRect(c,a()*512*.3,l,512*(.4+a()*.6))}for(let o=0;o<7;o++){let c=a()*512,l=a()*512;r.beginPath(),r.moveTo(c,l);for(let h=0;h<8;h++)c+=(a()-.5)*44,l+=12+a()*28,r.lineTo(c,l);r.strokeStyle="rgba(52,42,32,0.28)",r.lineWidth=1+a(),r.stroke()}for(let o=0;o<1500;o++)r.fillStyle=a()>.5?"rgba(60,48,35,0.05)":"rgba(255,245,225,0.05)",r.fillRect(a()*512,a()*512,1+a()*2,1+a()*2);return Re(s)}function tf({door:i=!1,leaves:t=4,seed:e=1,W:n=512,H:s=768}={}){let r=Ze(e),a=Te(n,s),o=Te(n,s),c=a.getContext("2d"),l=o.getContext("2d"),h=i?s*.68:s;function u(m){let g=m.createLinearGradient(0,0,0,h);g.addColorStop(0,"#57524a"),g.addColorStop(.35,"#837c70"),g.addColorStop(.7,"#6c665c"),g.addColorStop(1,"#413c36"),m.fillStyle=g,m.fillRect(0,0,n,h);for(let M=0;M<70;M++){let b=r()*n,_=r()*h,H=10+r()*60,S=m.createRadialGradient(b,_,0,b,_,H);S.addColorStop(0,r()>.5?"rgba(90,60,25,0.09)":"rgba(255,246,220,0.12)"),S.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=S,m.fillRect(b-H,_-H,H*2,H*2)}}function f(m){let g=m.createLinearGradient(0,0,0,h);g.addColorStop(0,"#fff3d6"),g.addColorStop(.5,"#ffe2ae"),g.addColorStop(1,"#f5c987"),m.fillStyle=g,m.fillRect(0,0,n,h)}function d(m,g){let M=g==="black"?"#000":"#3a2218",b=g==="black"?"#000":"#6c4631",_=n*.04;m.fillStyle=M,m.fillRect(0,0,n,_),m.fillRect(0,s-_,n,_),m.fillRect(0,0,_,s),m.fillRect(n-_,0,_,s),g==="color"&&(m.fillStyle=b,m.fillRect(_*.5,_*.45,n-_,3),m.fillRect(_*.45,_,3,s-_*2));let H=_,S=_,L=n-_*2,U=h-_*2,w=Math.max(22,L/14);m.strokeStyle=M,m.lineCap="square";for(let v=H+w;v<H+L-2;v+=w)m.lineWidth=Math.round((v-H)/w)%3===0?8:5,m.beginPath(),m.moveTo(v,S),m.lineTo(v,S+U),m.stroke(),g==="color"&&(m.strokeStyle="rgba(150,104,72,0.36)",m.lineWidth=1.4,m.beginPath(),m.moveTo(v-1.5,S),m.lineTo(v-1.5,S+U),m.stroke(),m.strokeStyle=M);for(let v=S+w;v<S+U-2;v+=w)m.lineWidth=Math.round((v-S)/w)%3===0?8:5,m.beginPath(),m.moveTo(H,v),m.lineTo(H+L,v),m.stroke(),g==="color"&&(m.strokeStyle="rgba(150,104,72,0.36)",m.lineWidth=1.4,m.beginPath(),m.moveTo(H,v-1.5),m.lineTo(H+L,v-1.5),m.stroke(),m.strokeStyle=M);for(let v=0;v<t;v++){let F=_+L/t*v,D=L/t;m.fillStyle=M,m.fillRect(F-7,0,14,s),g==="color"&&(m.fillStyle=b,m.fillRect(F-5.5,_+6,2.2,s-_*2-12));let O=Math.max(2,Math.round(D/w)),K=D/O,Q=Math.max(3,Math.round(U/w)),k=U/Q;m.strokeStyle=M,m.lineWidth=4;for(let dt=0;dt<O;dt++)for(let j=0;j<Q;j++)if((dt+j)%2===0){let J=F+dt*K+K*.24,ft=S+j*k+k*.24;m.strokeRect(J,ft,K*.52,k*.52)}}if(i){let v=h,F=s-h;m.fillStyle=g==="black"?"#000":"#3b1b10",m.fillRect(0,v,n,F),m.fillStyle=g==="black"?"#000":"#5a2a17",m.fillRect(0,v-6,n,14);for(let D=0;D<t;D++){let O=_+L/t*D,K=L/t;if(g==="color"){let Q=m.createLinearGradient(O,v,O+K,s);Q.addColorStop(0,"#5f2e1a"),Q.addColorStop(.5,"#48200f"),Q.addColorStop(1,"#34150b"),m.fillStyle=Q,m.fillRect(O+8,v+14,K-16,F-28),m.strokeStyle="#8b4a28",m.lineWidth=3,m.strokeRect(O+K*.16,v+28,K*.68,F*.34),m.strokeStyle="rgba(0,0,0,0.4)",m.lineWidth=2,m.strokeRect(O+K*.16+3,v+31,K*.68,F*.34),m.strokeStyle="#7a3f22",m.strokeRect(O+K*.16,v+F*.56,K*.68,F*.28)}}m.fillStyle=g==="black"?"#000":"#3b1b10",m.fillRect(0,s-_,n,_)}}u(c),d(c,"color"),l.fillStyle="#000",l.fillRect(0,0,n,s),i?(l.save(),l.beginPath(),l.rect(0,0,n,h),l.clip(),f(l),l.restore(),i&&(l.fillStyle="#000",l.fillRect(0,h,n,s-h))):f(l),d(l,"black");for(let m=0;m<900;m++)c.fillStyle=r()>.5?"rgba(20,10,5,0.06)":"rgba(255,220,170,0.04)",c.fillRect(r()*n,r()*s,1+r()*2,1+r()*5);let p=Re(a,{clamp:!0}),x=Re(o,{clamp:!0});return{map:p,glow:x}}function ef(i,{vertical:t=!1,seal:e="\u5FA1\u7B14",tone:n="blue"}={}){let s=t?420:1100,r=t?1100:400,a=Te(s,r),o=a.getContext("2d"),c=Ze(i.length*97+(t?3:7)),l=n==="aged",h=l?["#b7a37c","#cbb88f","#9c8862"]:n==="wood"?["#1c130d","#2a1c12","#0d0806"]:["#0d131d","#182438","#090d14"],u=o.createLinearGradient(0,0,s,r);u.addColorStop(0,h[0]),u.addColorStop(.45,h[1]),u.addColorStop(1,h[2]),o.fillStyle=u,o.fillRect(0,0,s,r);for(let S=0;S<160;S++){let L=c()*r;o.strokeStyle=c()>.5?"rgba(255,220,160,0.035)":"rgba(0,0,0,0.16)",o.lineWidth=.6+c()*2,o.beginPath(),o.moveTo(0,L),o.bezierCurveTo(s*.3,L+(c()-.5)*14,s*.7,L+(c()-.5)*14,s,L+(c()-.5)*8),o.stroke()}let f=16,d=16,p=l?"#4a3521":"#c79a4d",x=l?"rgba(86,64,40,0.85)":"rgba(243,214,150,0.75)",m=l?"#33241a":"#8e672d";o.strokeStyle=p,o.lineWidth=l?22:8,o.strokeRect(f,d,s-f*2,r-d*2),o.strokeStyle=x,o.lineWidth=2.5,o.strokeRect(f+(l?18:12),d+(l?18:12),s-(f+(l?18:12))*2,r-(d+(l?18:12))*2),l||(o.strokeStyle=m,o.lineWidth=2,o.strokeRect(f+22,d+22,s-(f+22)*2,r-(d+22)*2));let g=[[f+24,d+24,1,1],[s-f-24,d+24,-1,1],[f+24,r-d-24,1,-1],[s-f-24,r-d-24,-1,-1]];for(let[S,L,U,w]of g)o.save(),o.translate(S,L),o.scale(U,w),o.strokeStyle=l?"rgba(52,38,24,0.7)":"#d9b46a",o.lineWidth=4,o.beginPath(),o.moveTo(0,46),o.quadraticCurveTo(0,0,46,0),o.stroke(),o.beginPath(),o.arc(22,22,13,Math.PI*.2,Math.PI*1.5),o.stroke(),o.beginPath(),o.arc(48,10,5,0,Math.PI*2),o.stroke(),o.restore();let M=[...i],b=o.createLinearGradient(0,d+30,0,r-d-30);l?(b.addColorStop(0,"#2e2318"),b.addColorStop(.3,"#241b12"),b.addColorStop(.6,"#38291b"),b.addColorStop(.85,"#1f160f"),b.addColorStop(1,"#2c2117")):(b.addColorStop(0,"#fff0bf"),b.addColorStop(.28,"#e9c476"),b.addColorStop(.55,"#c99745"),b.addColorStop(.78,"#f0d18b"),b.addColorStop(1,"#a5742f")),o.textAlign="center",o.textBaseline="middle";let _=(S,L,U,w)=>{o.font=`900 ${w}px "KaiTi","STKaiti","Noto Serif SC","SimSun",serif`,o.fillStyle=l?"rgba(40,28,16,0.35)":"rgba(0,0,0,0.72)",o.fillText(S,L+(l?4:5),U+(l?5:7)),o.lineWidth=l?8:5,o.strokeStyle=l?"rgba(46,34,20,0.55)":"#5a3a16",o.strokeText(S,L,U),o.fillStyle=b,o.fillText(S,L,U),o.save(),o.globalCompositeOperation="source-atop",o.restore()};if(t){let S=Math.min(230,(r-190)/M.length*.92),L=(r-190)/M.length;M.forEach((U,w)=>_(U,s/2,95+L*(w+.5)+4,S)),o.save(),o.font='400 34px "KaiTi","Noto Serif SC",serif',o.fillStyle=l?"rgba(52,38,22,0.8)":"rgba(224,196,138,0.82)",o.textAlign="center",[..."\u91D1\u660E\u660C\u4E94\u5E74\u4E03\u6708\u5341\u4E94\u65E5\u5EFA"].forEach((U,w)=>o.fillText(U,62,120+w*38)),o.restore(),Kd(o,s-96,r-128,70,e)}else{let S=Math.min(250,(s-250)/M.length*.9,r*.68),U=(s-250)/M.length;M.forEach((w,v)=>_(w,s-95-U*(v+.5),r/2+6,S)),Kd(o,78,r/2-46,74,e)}return Re(a,{clamp:!0})}function Kd(i,t,e,n,s){i.save(),i.fillStyle="#a63426",i.strokeStyle="#d9b06a",i.lineWidth=3,i.beginPath(),i.roundRect(t-n/2,e-n/2,n,n,8),i.fill(),i.stroke(),i.fillStyle="#f5e3c2",i.font=`700 ${s.length>2?n*.36:n*.5}px "KaiTi","Noto Serif SC",serif`,i.textAlign="center",i.textBaseline="middle",s.length>2?(i.fillText(s.slice(0,2),t,e-n*.2),i.fillText(s.slice(2),t,e+n*.2)):i.fillText(s,t,e+2),i.restore()}function nf(i){let n=Te(560,720),s=n.getContext("2d"),r=Ze(1e3+i*37),a=[{bg1:"#4b2a1c",bg2:"#241510",halo:["#c7933f","#3d6e62","#8f2f22"],robe:["#a34027","#d07a3f"],trim:"#2f6a62"},{bg1:"#263c36",bg2:"#131c1b",halo:["#d2a24e","#7b2e22","#2f6f66"],robe:["#8f2c22","#c56b36"],trim:"#c9a154"},{bg1:"#4a211e",bg2:"#1f1010",halo:["#d8a955","#31615e","#a94a2c"],robe:["#2f6d62","#9a3a26"],trim:"#d4a650"},{bg1:"#3e2d1d",bg2:"#1b130c",halo:["#c99846","#7e2d21","#3a6e64"],robe:["#9c3a24","#cc7c44"],trim:"#3c7268"},{bg1:"#1f3345",bg2:"#0e1720",halo:["#d9ae5a","#8c3224","#2f6f6b"],robe:["#7d2a22","#bf6f38"],trim:"#d6aa55"},{bg1:"#44291b",bg2:"#1f130c",halo:["#d3a34d","#3d665d","#a03a25"],robe:["#a34528","#d38545"],trim:"#2e655f"}],o=a[i%a.length],c=s.createLinearGradient(0,0,0,720);c.addColorStop(0,o.bg1),c.addColorStop(1,o.bg2),s.fillStyle=c,s.fillRect(0,0,560,720),s.save();for(let p=0;p<26;p++){let x=r()*560,m=r()*720,g=30+r()*90,M=s.createRadialGradient(x,m,0,x,m,g);M.addColorStop(0,r()>.5?"rgba(213,170,95,0.12)":"rgba(45,110,100,0.14)"),M.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=M,s.fillRect(x-g,m-g,g*2,g*2)}s.strokeStyle="rgba(222,186,116,0.34)",s.lineWidth=3;for(let p=0;p<9;p++){let x=40+r()*480,m=60+r()*600,g=.6+r()*.8;s.save(),s.translate(x,m),s.scale(g,g),s.beginPath(),s.moveTo(-48,10),s.bezierCurveTo(-40,-16,-10,-20,-4,2),s.bezierCurveTo(2,24,-24,28,-26,10),s.bezierCurveTo(-28,-2,-10,-4,-8,8),s.stroke(),s.beginPath(),s.moveTo(0,14),s.bezierCurveTo(20,2,42,6,58,22),s.stroke(),s.restore()}let l=560/2,h=720*.4;s.lineWidth=14,s.strokeStyle=o.halo[1],s.beginPath(),s.arc(l,h,205,0,Math.PI*2),s.stroke(),s.lineWidth=6,s.strokeStyle=o.halo[0],s.beginPath(),s.arc(l,h,192,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(232,198,128,0.6)",s.lineWidth=3,s.beginPath(),s.arc(l,h,178,0,Math.PI*2),s.stroke();for(let p=0;p<34;p++){let x=p/34*Math.PI*2;s.fillStyle=p%2?"rgba(235,201,130,0.65)":"rgba(60,110,100,0.7)",s.beginPath(),s.arc(l+Math.cos(x)*164,h+Math.sin(x)*164,4.5,0,Math.PI*2),s.fill()}s.strokeStyle=o.halo[2],s.lineWidth=12,s.beginPath(),s.ellipse(l,h+170,150,250,0,0,Math.PI*2),s.stroke(),s.strokeStyle="rgba(226,190,116,0.55)",s.lineWidth=4,s.beginPath(),s.ellipse(l,h+170,136,236,0,0,Math.PI*2),s.stroke(),s.fillStyle="#2b6a60",s.beginPath(),s.ellipse(l,720*.86,190,44,0,0,Math.PI*2),s.fill();for(let p=0;p<11;p++){let x=-Math.PI+(p+.5)*(Math.PI/11),m=l+Math.cos(x)*150,g=720*.855+Math.sin(x)*26;s.save(),s.translate(m,g),s.rotate(x+Math.PI/2);let M=s.createLinearGradient(0,-48,0,10);M.addColorStop(0,"#e6c88e"),M.addColorStop(.6,"#c77f52"),M.addColorStop(1,o.halo[2]),s.fillStyle=M,s.beginPath(),s.moveTo(0,-50),s.bezierCurveTo(28,-24,24,6,0,12),s.bezierCurveTo(-24,6,-28,-24,0,-50),s.fill(),s.strokeStyle="rgba(60,30,20,0.5)",s.lineWidth=2,s.stroke(),s.restore()}let u=s.createLinearGradient(l-140,h,l+140,720*.84);u.addColorStop(0,o.robe[1]),u.addColorStop(.5,o.robe[0]),u.addColorStop(1,"#5e1f18"),s.fillStyle=u,s.beginPath(),s.moveTo(l-188,720*.82),s.bezierCurveTo(l-175,720*.72,l-110,720*.69,l-40,720*.72),s.bezierCurveTo(l-15,720*.67,l+15,720*.67,l+40,720*.72),s.bezierCurveTo(l+110,720*.69,l+175,720*.72,l+188,720*.82),s.bezierCurveTo(l+130,720*.89,l+50,720*.865,l,720*.88),s.bezierCurveTo(l-50,720*.865,l-130,720*.89,l-188,720*.82),s.fill(),s.beginPath(),s.moveTo(l-124,h+118),s.bezierCurveTo(l-156,h+176,l-120,h+240,l-72,h+282),s.bezierCurveTo(l-30,h+306,l+30,h+306,l+72,h+282),s.bezierCurveTo(l+120,h+240,l+156,h+176,l+124,h+118),s.bezierCurveTo(l+82,h+70,l+46,h+58,l+30,h+52),s.lineTo(l-30,h+52),s.bezierCurveTo(l-46,h+58,l-82,h+70,l-124,h+118),s.fill(),s.strokeStyle="rgba(55,20,14,0.5)",s.lineWidth=5,s.lineCap="round";for(let p=0;p<6;p++)s.beginPath(),s.moveTo(l-104+p*9,h+136+p*22),s.quadraticCurveTo(l-30+p*6,h+190+p*17,l+10+p*10,h+168+p*20),s.stroke();s.fillStyle=o.trim,s.beginPath(),s.moveTo(l-116,h+126),s.bezierCurveTo(l-60,h+95,l+20,h+112,l+88,h+178),s.bezierCurveTo(l+108,h+208,l+96,h+250,l+60,h+268),s.bezierCurveTo(l+24,h+210,l-30,h+160,l-110,h+154),s.closePath(),s.fill(),s.strokeStyle="rgba(226,190,116,0.7)",s.lineWidth=4,s.stroke(),s.fillStyle="#d9b07a",s.beginPath(),s.ellipse(l,720*.755,62,24,0,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(90,50,30,0.55)",s.lineWidth=3,s.beginPath(),s.ellipse(l,720*.745,30,11,0,0,Math.PI*2),s.stroke(),s.fillStyle="#d9b07a",s.fillRect(l-30,h+4,60,58),s.beginPath(),s.ellipse(l,h-54,66,80,0,0,Math.PI*2),s.fill();let f=s.createLinearGradient(l-60,h-120,l+60,h+10);f.addColorStop(0,"#f0d2a0"),f.addColorStop(.55,"#dab27c"),f.addColorStop(1,"#b98756"),s.fillStyle=f,s.beginPath(),s.ellipse(l,h-54,62,76,0,0,Math.PI*2),s.fill(),s.fillStyle="#20273b",s.beginPath(),s.ellipse(l,h-104,62,44,0,Math.PI,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(l,h-140,28,22,0,0,Math.PI*2),s.fill(),s.fillStyle="#c99a68",s.beginPath(),s.ellipse(l-64,h-44,11,32,0,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(l+64,h-44,11,32,0,0,Math.PI*2),s.fill(),s.strokeStyle="#3a2418",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(l-40,h-60),s.quadraticCurveTo(l-26,h-70,l-12,h-60),s.stroke(),s.beginPath(),s.moveTo(l+12,h-60),s.quadraticCurveTo(l+26,h-70,l+40,h-60),s.stroke(),s.lineWidth=3,s.beginPath(),s.moveTo(l-42,h-82),s.quadraticCurveTo(l-26,h-90,l-10,h-84),s.stroke(),s.beginPath(),s.moveTo(l+10,h-84),s.quadraticCurveTo(l+26,h-90,l+42,h-82),s.stroke(),s.fillStyle="#fff3dc",s.beginPath(),s.arc(l,h-80,6,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(105,62,40,0.75)",s.lineWidth=3,s.beginPath(),s.moveTo(l-8,h-54),s.lineTo(l-11,h-36),s.quadraticCurveTo(l,h-28,l+10,h-36),s.stroke(),s.fillStyle="#9c4436",s.beginPath(),s.ellipse(l,h-14,16,7,0,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(70,30,22,0.7)",s.lineWidth=2.5,s.beginPath(),s.moveTo(l-14,h-14),s.quadraticCurveTo(l,h-10,l+14,h-14),s.stroke();for(let p of[-1,1]){let x=l+p*215,m=720*.56;s.save(),s.translate(x,m),s.globalAlpha=.92,s.fillStyle="rgba(218,182,120,0.9)",s.beginPath(),s.ellipse(0,-78,26,30,0,0,Math.PI*2),s.fill(),s.fillStyle="#2a6a62",s.beginPath(),s.ellipse(0,-104,27,18,0,Math.PI,Math.PI*2),s.fill();let g=s.createLinearGradient(0,-50,0,160);g.addColorStop(0,o.trim),g.addColorStop(1,o.robe[0]),s.fillStyle=g,s.beginPath(),s.moveTo(-22,-48),s.bezierCurveTo(-46,10,-40,110,-34,170),s.lineTo(34,170),s.bezierCurveTo(40,110,46,10,22,-48),s.closePath(),s.fill(),s.strokeStyle="rgba(230,200,130,0.6)",s.lineWidth=3,s.stroke(),s.fillStyle="rgba(218,182,120,0.9)",s.beginPath(),s.ellipse(0,-28,16,22,0,0,Math.PI*2),s.fill(),s.restore()}s.strokeStyle="rgba(224,188,118,0.5)",s.lineWidth=3;for(let p=0;p<5;p++)s.beginPath(),s.moveTo(l+(r()-.5)*120,40),s.bezierCurveTo(l+(r()-.5)*420,100,l+(r()-.5)*420,160,l+(r()-.5)*300,210),s.stroke();s.restore();let d=s.createLinearGradient(0,0,0,720);d.addColorStop(0,"rgba(15,8,4,0.34)"),d.addColorStop(.3,"rgba(15,8,4,0.04)"),d.addColorStop(.8,"rgba(20,10,5,0.1)"),d.addColorStop(1,"rgba(12,6,3,0.38)"),s.fillStyle=d,s.fillRect(0,0,560,720);for(let p=0;p<900;p++){s.fillStyle=r()>.5?"rgba(18,10,6,0.12)":"rgba(230,200,150,0.05)";let x=1+r()*6;s.beginPath(),s.arc(r()*560,r()*720,x,0,Math.PI*2),s.fill()}for(let p=0;p<22;p++){let x=r()*560,m=r()*720;s.beginPath(),s.moveTo(x,m);for(let g=0;g<5;g++)x+=(r()-.5)*30,m+=(r()-.5)*40,s.lineTo(x,m);s.strokeStyle="rgba(20,12,8,0.3)",s.lineWidth=1+r(),s.stroke()}return s.strokeStyle="rgba(30,16,10,0.85)",s.lineWidth=14,s.strokeRect(7,7,546,706),s.strokeStyle="rgba(205,163,88,0.55)",s.lineWidth=3,s.strokeRect(20,20,520,680),Re(n,{clamp:!0})}function sf(i=31){let n=Te(512,1024),s=n.getContext("2d"),r=Ze(i),a=s.createLinearGradient(0,0,512,1024);a.addColorStop(0,"#7e2619"),a.addColorStop(.5,"#5c1a12"),a.addColorStop(1,"#3e100c"),s.fillStyle=a,s.fillRect(0,0,512,1024);for(let f=0;f<6;f++){let d=(f+.5)*85.33333333333333;s.fillStyle="rgba(20,6,4,0.42)",s.fillRect(d-2,0,4,1024),s.fillStyle="rgba(255,180,130,0.08)",s.fillRect(d+2,0,2,1024)}for(let f=0;f<70;f++){s.strokeStyle=r()>.5?"rgba(30,8,5,0.25)":"rgba(215,125,85,0.1)",s.lineWidth=1+r()*2;let d=r()*512;s.beginPath(),s.moveTo(d,0),s.bezierCurveTo(d+8,1024*.3,d-8,1024*.6,d+3,1024),s.stroke()}let o=7,c=5;for(let f=0;f<o;f++)for(let d=0;d<c;d++){let p=62+d*(388/(c-1)),x=90+f*(834/(o-1)),m=s.createRadialGradient(p-6,x-8,2,p,x,22);m.addColorStop(0,"#ffe6a8"),m.addColorStop(.35,"#c79a45"),m.addColorStop(.8,"#7c5720"),m.addColorStop(1,"#3a240c"),s.fillStyle=m,s.beginPath(),s.arc(p,x,19,0,Math.PI*2),s.fill(),s.fillStyle="rgba(0,0,0,0.35)",s.beginPath(),s.arc(p+3,x+5,20,0,Math.PI*2),s.globalCompositeOperation="destination-over",s.fill(),s.globalCompositeOperation="source-over"}let l=512/2,h=1024*.58;s.strokeStyle="#a97c35",s.lineWidth=14,s.beginPath(),s.arc(l,h+74,52,0,Math.PI*2),s.stroke(),s.strokeStyle="#e0bd76",s.lineWidth=3,s.beginPath(),s.arc(l,h+74,58,0,Math.PI*2),s.stroke();let u=s.createRadialGradient(l-12,h-12,4,l,h,52);return u.addColorStop(0,"#f0cf86"),u.addColorStop(.6,"#a8762f"),u.addColorStop(1,"#4b3011"),s.fillStyle=u,s.beginPath(),s.arc(l,h,48,0,Math.PI*2),s.fill(),s.fillStyle="#5b3a14",s.beginPath(),s.arc(l-16,h-6,8,0,Math.PI*2),s.arc(l+16,h-6,8,0,Math.PI*2),s.fill(),s.fillStyle="rgba(90,25,15,0.65)",s.fillRect(l-40,h+28,80,22),Re(n,{clamp:!0})}function rf(){let e=Te(768,1024),n=e.getContext("2d");n.fillStyle="#1c0e0a",n.fillRect(0,0,768,1024);let s=768/2;n.save(),n.beginPath(),n.moveTo(s,24),n.bezierCurveTo(s+170,160,s+352,360,s+352,610),n.bezierCurveTo(s+352,830,s+190,988,s,1e3),n.bezierCurveTo(s-190,988,s-352,830,s-352,610),n.bezierCurveTo(s-352,360,s-170,160,s,24),n.closePath(),n.clip();let r=n.createRadialGradient(s,600,40,s,600,520);r.addColorStop(0,"#ffd88c"),r.addColorStop(.25,"#c9863a"),r.addColorStop(.55,"#8e3320"),r.addColorStop(.8,"#3d6260"),r.addColorStop(1,"#1d2626"),n.fillStyle=r,n.fillRect(0,0,768,1024);let a=(o,c,l,h,u)=>{n.strokeStyle=h,n.lineWidth=u,n.lineCap="round";for(let f=0;f<o;f++){let d=f/o*Math.PI*2,p=c+Math.sin(f*3.1)*14;n.save(),n.translate(s+Math.cos(d)*p,610+Math.sin(d)*p*1.12),n.rotate(d+Math.PI/2),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(20,-34,-8,-66,6,-112+f%3*8),n.bezierCurveTo(26,-70,24,-30,0,0),n.stroke(),n.restore()}};a(34,395,520,"rgba(245,206,128,0.9)",6),a(28,330,460,"rgba(255,232,170,0.62)",4),a(22,250,380,"rgba(50,120,110,0.8)",5);for(let o=0;o<6;o++)n.strokeStyle=o%2?"rgba(247,215,148,0.7)":"rgba(55,120,108,0.72)",n.lineWidth=o%2?4:8,n.beginPath(),n.ellipse(s,590,150+o*30,190+o*34,0,0,Math.PI*2),n.stroke();for(let o=0;o<12;o++){let c=o/12*Math.PI*2+.26,l=s+Math.cos(c)*278,h=600+Math.sin(c)*320;n.fillStyle="rgba(28,18,14,0.55)",n.beginPath(),n.arc(l,h,32,0,Math.PI*2),n.fill(),n.strokeStyle="#f1cf8b",n.lineWidth=3,n.beginPath(),n.arc(l,h,32,0,Math.PI*2),n.stroke(),n.fillStyle="#f3d28f",n.beginPath(),n.arc(l,h-8,8,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(l-13,h+16),n.quadraticCurveTo(l,h-4,l+13,h+16),n.closePath(),n.fill()}return n.restore(),n.strokeStyle="#e8c37c",n.lineWidth=10,n.beginPath(),n.moveTo(s,24),n.bezierCurveTo(s+170,160,s+352,360,s+352,610),n.bezierCurveTo(s+352,830,s+190,988,s,1e3),n.bezierCurveTo(s-190,988,s-352,830,s-352,610),n.bezierCurveTo(s-352,360,s-170,160,s,24),n.stroke(),n.strokeStyle="rgba(40,100,95,0.85)",n.lineWidth=4,n.stroke(),Re(e,{clamp:!0})}function of(){let t=Te(512,512),e=t.getContext("2d");e.fillStyle="#0f2e30",e.fillRect(0,0,512,512),e.translate(512/2,512/2);for(let n=4;n>=0;n--)e.strokeStyle=n%2?"#c69a4c":"#2d6e68",e.lineWidth=8-n,e.beginPath(),e.arc(0,0,40+n*46,0,Math.PI*2),e.stroke();e.strokeStyle="#e6bd6d",e.lineWidth=20,e.lineCap="round",e.beginPath();for(let n=0;n<150;n++){let s=n/150,r=s*Math.PI*3.2,a=20+s*168,o=Math.cos(r)*a,c=Math.sin(r)*a;n===0?e.moveTo(o,c):e.lineTo(o,c)}e.stroke(),e.strokeStyle="#8c3a22",e.lineWidth=6,e.stroke();for(let n=0;n<70;n++){let s=n/70,r=s*Math.PI*3.2,a=20+s*168;e.fillStyle="rgba(255,235,180,0.75)",e.beginPath(),e.arc(Math.cos(r)*a+Math.sin(r)*9,Math.sin(r)*a-Math.cos(r)*9,3.2,0,Math.PI*2),e.fill()}return e.fillStyle="#b64027",e.beginPath(),e.arc(16,-10,26,0,Math.PI*2),e.fill(),e.fillStyle="#f2d38f",e.beginPath(),e.arc(8,-16,5,0,Math.PI*2),e.fill(),e.fillStyle="#d8a34a",e.beginPath(),e.arc(0,0,16,0,Math.PI*2),e.fill(),Re(t,{clamp:!0})}function af(){let e=Te(512,128),n=e.getContext("2d");n.fillStyle="#2a1512",n.fillRect(0,0,512,128),n.fillStyle="#6e2219",n.fillRect(0,0,512,16),n.fillRect(0,112,512,16),n.fillStyle="#c59b52",n.fillRect(0,14,512,4),n.fillRect(0,110,512,4);for(let s=0;s<8;s++){let r=32+s*64;n.fillStyle="rgba(37,92,86,0.85)",n.beginPath(),n.arc(r,64,26,0,Math.PI*2),n.fill(),n.strokeStyle="#d3aa5c",n.lineWidth=4,n.stroke(),n.fillStyle="#e4c282",n.beginPath(),n.arc(r,56,7,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(r-12,82),n.quadraticCurveTo(r,58,r+12,82),n.closePath(),n.fill()}return Re(e)}function lf(){let t=Te(512,512),e=t.getContext("2d"),n=Ze(303);e.fillStyle="#8c8a67",e.fillRect(0,0,512,512);for(let s=0;s<150;s++){let r=n()*512,a=n()*512,o=14+n()*60,c=e.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,n()>.5?"rgba(116,120,80,0.5)":"rgba(150,128,92,0.4)"),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<3e3;s++)e.fillStyle=n()>.5?"rgba(60,60,40,0.2)":"rgba(190,180,130,0.15)",e.fillRect(n()*512,n()*512,1+n()*3,1+n()*3);return Re(t,{repeat:[40,40]})}function cf(){let i=Te(256,256);return Jd(i.getContext("2d"),256,256,909,{base:"#5a4a3a",dark:"#2e241c",light:"#8c7a62"},!0),Re(i,{repeat:[2,2]})}function hf(){let t=Te(1024,1024),e=t.getContext("2d"),n=Ze(20261);e.fillStyle="#8f8a66",e.fillRect(0,0,1024,1024);let s=["#8f9465","#778459","#63764f","#9a8a5f","#a89a6d","#6d724d","#54694a","#9c906b","#807656","#657452"],r=13,a=-10;for(let o=0;o<r;o++){let c=1024/r*(.75+n()*.5),l=-30-n()*60;for(;l<1064;){let h=68.26666666666667*(.6+n()*1.4);e.fillStyle=s[Math.floor(n()*s.length)],e.fillRect(l,a,h+1,c+1);let u=n()>.45,f=6+Math.floor(n()*10);e.strokeStyle=n()>.5?"rgba(50,55,30,0.16)":"rgba(235,222,170,0.13)",e.lineWidth=1+n()*1.2;for(let d=1;d<f;d++){if(e.beginPath(),u){let p=a+c*d/f;e.moveTo(l+2,p),e.lineTo(l+h-2,p)}else{let p=l+h*d/f;e.moveTo(p,a+2),e.lineTo(p,a+c-2)}e.stroke()}if(e.fillStyle="rgba(46,64,36,0.38)",n()>.35){let d=2+Math.floor(n()*4);for(let p=0;p<d;p++){let x=l+n()*h,m=a+(n()>.5?1:c-1);e.beginPath(),e.arc(x,m,1.4+n()*2,0,Math.PI*2),e.fill()}}n()>.82&&(e.strokeStyle="rgba(212,201,170,0.65)",e.lineWidth=2+n()*2.5,e.beginPath(),e.moveTo(l,a+c),e.lineTo(l+h,a+c+(n()-.5)*4),e.stroke()),l+=h}e.fillStyle="rgba(58,66,42,0.34)",e.fillRect(-10,a+c-1.2,1044,2.4),a+=c}for(let o=0;o<7;o++){let c=n()*1024,l=n()*1024,h=10+Math.floor(n()*16);for(let u=0;u<h;u++){let f=c+(n()-.5)*64,d=l+(n()-.5)*46,p=5+n()*9,x=4+n()*7;e.fillStyle=n()>.3?"rgba(126,119,106,0.9)":"rgba(154,138,114,0.9)",e.fillRect(f,d,p,x),e.fillStyle="rgba(66,62,56,0.65)",e.fillRect(f,d,p,2)}}e.strokeStyle="rgba(206,192,160,0.6)",e.lineWidth=4,e.lineCap="round",e.beginPath(),e.moveTo(60,980),e.bezierCurveTo(260,760,180,520,380,330),e.bezierCurveTo(520,200,760,180,980,60),e.stroke();for(let o=0;o<900;o++)e.fillStyle=n()>.5?"rgba(40,45,25,0.05)":"rgba(245,232,190,0.05)",e.fillRect(n()*1024,n()*1024,2+n()*4,2+n()*4);return Re(t,{repeat:[1.6,1.6]})}function uf(i="broadleaf"){let e=Te(512,512),n=e.getContext("2d");n.clearRect(0,0,512,512);let s=Ze(i==="pine"?7301:i==="cypress"?5203:4107),r=(c,l,h,u=1)=>`hsla(${c.toFixed(0)},${l.toFixed(0)}%,${h.toFixed(0)}%,${u})`;function a(c,l,h,u,f,d,p,x,m=!0){n.save(),n.translate(c,l),n.rotate(f),n.fillStyle=r(d,p,x),n.beginPath(),n.moveTo(-h*.5,0),n.bezierCurveTo(-h*.28,-u,h*.22,-u*.86,h*.5,0),n.bezierCurveTo(h*.22,u*.86,-h*.28,u,-h*.5,0),n.closePath(),n.fill(),m&&(n.strokeStyle=r(d+8,p*.75,x+10,.5),n.lineWidth=1.1,n.beginPath(),n.moveTo(-h*.44,0),n.lineTo(h*.42,0),n.stroke()),n.restore()}if(i==="broadleaf"){for(let l=0;l<11;l++){let h=l/11*Math.PI*2+(s()-.5)*.55,u=158+s()*74,f=256+Math.cos(h)*10,d=256+Math.sin(h)*10;n.strokeStyle=r(30,26,24),n.lineWidth=2.4,n.lineCap="round",n.beginPath(),n.moveTo(f,d),n.quadraticCurveTo(f+Math.cos(h+.1)*u*.5,d+Math.sin(h+.1)*u*.5,f+Math.cos(h)*u,d+Math.sin(h)*u),n.stroke();let p=8+Math.floor(s()*4),x=s();for(let g=0;g<p;g++){let M=.2+.74*((g+.5)/p),b=f+Math.cos(h)*u*M,_=d+Math.sin(h)*u*M;for(let H of[-1,1]){if(g===0&&H===1)continue;let S=(36+s()*14)*(1-M*.28),L=h+H*(1.02+s()*.22)+(s()-.5)*.15,U=s()>.945,w=U?54+s()*10:88+s()*26+x*8;a(b+Math.cos(L)*S*.42,_+Math.sin(L)*S*.42,S,9.5+s()*4.2,L,w,36+s()*14,U?36+s()*8:19+s()*11+x*4)}}let m=42+s()*12;a(f+Math.cos(h)*(u+m*.4),d+Math.sin(h)*(u+m*.4),m,10+s()*4,h,90+s()*24,38+s()*12,22+s()*10)}for(let l=0;l<14;l++){let h=s()*6.283,u=20+s()*70;a(256+Math.cos(h)*u,256+Math.sin(h)*u,32+s()*10,9.5+s()*3,h+(s()-.5),92+s()*24,36+s()*12,18+s()*9)}}else if(i==="cypress"){let c=(l,h,u,f,d)=>{let p=Math.floor(f/11),x=l,m=h,g=u;for(let M=0;M<p;M++){let b=M/p;g+=(s()-.5)*.12;let _=x+Math.cos(g)*11,H=m+Math.sin(g)*11;n.strokeStyle=r(118+s()*14,26,20+s()*5),n.lineWidth=2.6*(1-b*.5),n.beginPath(),n.moveTo(x,m),n.lineTo(_,H),n.stroke();let S=(30+s()*26)*(1-b*.62);for(let L of[-1,1]){if(s()>.9)continue;let U=g+L*(.72+s()*.3),w=_+Math.cos(U)*S,v=H+Math.sin(U)*S;n.strokeStyle=r(128+s()*16,24,21+s()*5),n.lineWidth=1.8,n.beginPath(),n.moveTo(_,H),n.quadraticCurveTo(_+Math.cos(U)*S*.55,H+Math.sin(U)*S*.55-2,w,v),n.stroke();let F=Math.max(3,Math.floor(S/6));for(let D=0;D<F;D++){let O=(D+.5)/F,K=_+(w-_)*O,Q=H+(v-H)*O,k=U+L*.5*(D%2?1:-1)+(s()-.5)*.4;n.save(),n.translate(K,Q),n.rotate(k),n.fillStyle=r(112+s()*22,24+s()*10,20+s()*9+(d?3:0)),n.beginPath(),n.ellipse(0,0,7.2,2.7,0,0,Math.PI*2),n.fill(),n.restore()}}n.fillStyle=r(118+s()*20,26,24+s()*8),n.beginPath(),n.ellipse(_,H,6.5,3.2,g+.6,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(_,H,6.5,3.2,g-.6,0,Math.PI*2),n.fill(),x=_,m=H}};for(let l=0;l<7;l++){let h=256+(s()-.5)*90+(l-3)*12,u=492-s()*16,f=-Math.PI/2+(l-3)*.13+(s()-.5)*.14;c(h,u,f,330+s()*90,l%2)}}else{for(let u=0;u<8;u++){let f=-Math.PI+.32+u/7*(Math.PI-.64)+(s()-.5)*.2,d=130+s()*60;n.strokeStyle=r(28,28,24),n.lineWidth=3.2,n.lineCap="round";let p=256+Math.cos(f)*d*.82,x=408+Math.sin(f)*d*.82;n.beginPath(),n.moveTo(256,408),n.lineTo(p,x),n.stroke();let m=26+Math.floor(s()*12);for(let g=0;g<m;g++){let M=(g/(m-1)-.5)*1.18+(s()-.5)*.1,b=f+M,_=d*(.72+s()*.42)*(1-Math.abs(M)*.22),H=256+Math.cos(f)*(10+s()*26),S=408+Math.sin(f)*(10+s()*26)-4,L=H+Math.cos(b)*_,U=S+Math.sin(b)*_,w=104+s()*30,v=26+s()*14,F=15+s()*11;n.strokeStyle=r(w,v,F),n.lineWidth=2.7+s()*1.2,n.beginPath(),n.moveTo(H,S),n.quadraticCurveTo(H+Math.cos(b)*_*.5+(s()-.5)*12,S+Math.sin(b)*_*.5+(s()-.5)*12,L,U),n.stroke()}}for(let u=0;u<60;u++){let f=-Math.PI+s()*Math.PI,d=50+s()*80;n.strokeStyle=r(112+s()*24,28+s()*10,15+s()*9),n.lineWidth=2.9,n.beginPath(),n.moveTo(256+(s()-.5)*26,408),n.lineTo(256+Math.cos(f)*d,408+Math.sin(f)*d),n.stroke()}}let o=Re(e,{clamp:!0});return o.anisotropy=4,o}function df(){let t=Te(256,256),e=t.getContext("2d"),n=Ze(311);e.clearRect(0,0,256,256);let s=(r,a,o,c)=>{let l=e.createRadialGradient(r,a,o*.12,r,a,o);l.addColorStop(0,`rgba(18,14,9,${c})`),l.addColorStop(.55,`rgba(18,14,9,${c*.62})`),l.addColorStop(1,"rgba(18,14,9,0)"),e.fillStyle=l,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()};s(128,128,112,.5);for(let r=0;r<9;r++){let a=n()*6.28,o=20+n()*52;s(128+Math.cos(a)*o,128+Math.sin(a)*o,38+n()*34,.2+n()*.18)}return Re(t,{clamp:!0})}function ao(i,t,e,n,s,r,a=9){let o=Array.from({length:a},()=>r()*6.283),c=34;i.beginPath();for(let l=0;l<=c;l++){let h=l/c*6.283,u=1+.13*Math.sin(h*3+o[0])+.08*Math.sin(h*5+o[1])+.05*Math.sin(h*7+o[2])+.04*Math.sin(h*4+o[3]),f=t+Math.cos(h)*n*u,d=e+Math.sin(h)*s*u;l===0?i.moveTo(f,d):i.lineTo(f,d)}i.closePath()}function ff(){let e=Te(1024,1024),n=e.getContext("2d"),s=Ze(8801),r=n.createLinearGradient(0,1024,0,0);r.addColorStop(0,"#74542f"),r.addColorStop(.22,"#a67a43"),r.addColorStop(.46,"#bf9152"),r.addColorStop(.68,"#b3854a"),r.addColorStop(.86,"#946b3c"),r.addColorStop(1,"#684a2c"),n.fillStyle=r,n.fillRect(0,0,1024,1024);let a=[[474,200,44,30,.46],[548,204,38,26,.4],[510,152,52,20,.4],[512,214,86,24,.3],[392,320,30,96,.5],[634,320,30,96,.5],[414,320,16,100,.3],[610,320,16,100,.3],[512,840,64,40,.26],[512,990,120,36,.42]];for(let[l,h,u,f,d]of a){ao(n,l,h,u,f,s);let p=n.createRadialGradient(l,h,4,l,h,Math.max(u,f));p.addColorStop(0,`rgba(36,26,18,${d})`),p.addColorStop(.6,`rgba(44,32,20,${d*.6})`),p.addColorStop(1,"rgba(44,32,20,0)"),n.fillStyle=p,n.fill()}let o=n.createRadialGradient(512,566,6,512,566,96);o.addColorStop(0,"rgba(214,162,94,0.5)"),o.addColorStop(.55,"rgba(198,144,78,0.28)"),o.addColorStop(1,"rgba(190,140,76,0)"),n.fillStyle=o,n.fillRect(0,0,1024,1024);for(let l=0;l<26;l++){let h=424+s()*176,u=210+s()*300,f=12+s()*34;ao(n,h,u,f,f*(.6+s()*.7),s),n.fillStyle=s()>.5?"rgba(56,40,22,0.16)":"rgba(120,140,96,0.1)",n.fill()}let c=[[474,366,40,72,1],[550,392,29,55,.95],[523,306,16,12,.9],[470,270,13,10,.85],[563,318,9,8,.8],[512,300,8,14,.7],[456,448,10,16,.7],[568,452,8,10,.62]];for(let[l,h,u,f,d]of c){ao(n,l,h,u*1.1,f*1.1,s),n.fillStyle=`rgba(82,64,46,${.42*d})`,n.fill(),ao(n,l,h,u,f,s);let p=n.createLinearGradient(l-u,h-f,l+u,h+f);p.addColorStop(0,`rgba(198,186,164,${d})`),p.addColorStop(.55,`rgba(172,159,138,${d})`),p.addColorStop(1,`rgba(150,136,116,${d})`),n.fillStyle=p,n.fill(),n.save(),ao(n,l,h,u*.94,f*.94,s),n.clip();for(let x=0;x<16;x++)n.fillStyle=s()>.55?"rgba(206,164,96,0.5)":"rgba(96,84,68,0.42)",n.beginPath(),n.ellipse(l+(s()-.5)*u*1.7,h+(s()-.5)*f*1.7,1.6+s()*5,1.2+s()*3,s()*3,0,6.283),n.fill();n.strokeStyle="rgba(80,66,50,0.4)",n.lineWidth=1.2;for(let x=0;x<3;x++)n.beginPath(),n.moveTo(l-u+s()*u,h-f*.6),n.lineTo(l-u*.2+s()*u*1.2,h+s()*f*.5),n.stroke();n.restore()}for(let l=0;l<9;l++){let h=430+s()*164,u=380+s()*90,f=30+s()*80,d=n.createLinearGradient(0,u,0,u+f);d.addColorStop(0,"rgba(58,40,24,0.16)"),d.addColorStop(1,"rgba(58,40,24,0)"),n.strokeStyle=d,n.lineWidth=2+s()*3,n.beginPath(),n.moveTo(h,u),n.lineTo(h+(s()-.5)*10,u+f),n.stroke()}for(let l=0;l<5200;l++){let h=s()*1024,u=s()*1024;n.fillStyle=s()>.5?"rgba(246,210,140,0.16)":"rgba(48,32,18,0.16)",n.fillRect(h,u,1+s()*2.4,1+s()*2.4)}return Re(e)}function pf(){let e=Te(256,512),n=e.getContext("2d"),s=Ze(9117),r=n.createLinearGradient(0,0,256,0);r.addColorStop(0,"#6e2019"),r.addColorStop(.5,"#8a2c21"),r.addColorStop(1,"#6e2019"),n.fillStyle=r,n.fillRect(0,0,256,512);for(let c=24;c<512;c+=86){let h=c;n.strokeStyle="rgba(214,168,94,0.85)",n.lineWidth=4,n.lineCap="round",n.beginPath();for(let u=0;u<=40;u++){let f=u/40,d=f*Math.PI*2.4+c*.02,p=6+f*34,x=128+Math.cos(d)*p*(u%2?1:.82),m=h+Math.sin(d)*p*.9;u===0?n.moveTo(x,m):n.lineTo(x,m)}n.stroke(),n.fillStyle="#e6c17c",n.beginPath(),n.arc(128,h,5,0,6.283),n.fill(),n.strokeStyle="rgba(122,46,32,0.9)",n.lineWidth=2,n.beginPath(),n.moveTo(84,h+28),n.quadraticCurveTo(128,h+44,172,h+28),n.stroke()}let a=(c,l)=>{let h=l-c,u=(c+l)/2;n.fillStyle="#1f4b46",n.fillRect(c,0,h,512),n.fillStyle="rgba(38,88,80,0.55)";for(let f=0;f<512;f+=16)n.fillRect(c,f,h,7);for(let f=0;f<4;f++){let d=64+f*128,p=h*.34;for(let x=0;x<6;x++){let m=x*1.047+f*.5;n.fillStyle=x%2?"#3d7a63":"#2c6156",n.beginPath(),n.ellipse(u+Math.cos(m)*p*1.35,d+Math.sin(m)*p*1.35,p*.5,p*.24,m,0,6.283),n.fill()}for(let x=0;x<8;x++){let m=x/8*6.283+f*.4;n.fillStyle=x%2?"#e3cda9":"#d59a8c",n.beginPath(),n.ellipse(u+Math.cos(m)*p*.62,d+Math.sin(m)*p*.62,p*.5,p*.27,m,0,6.283),n.fill(),n.strokeStyle="rgba(120,50,38,0.5)",n.lineWidth=1.2,n.stroke()}n.fillStyle="#c9553a",n.beginPath(),n.arc(u,d,p*.34,0,6.283),n.fill(),n.fillStyle="#f0d69a",n.beginPath(),n.arc(u,d,p*.15,0,6.283),n.fill(),n.strokeStyle="rgba(210,170,96,0.8)",n.lineWidth=2.4,n.beginPath(),n.moveTo(u,d+p*1.6),n.bezierCurveTo(u+p,d+p*1.3,u-p,d+p*2.4,u,d+128-p*1.6),n.stroke()}};a(22,92),a(164,234);let o=(c,l)=>{n.fillStyle="#d8c6a2",n.fillRect(c,0,l-c,512),n.fillStyle="#b98d4f",n.fillRect(c+2,0,3,512),n.fillRect(l-5,0,3,512),n.fillStyle="#8f2f22",n.fillRect(c+(l-c)*.42,0,4,512);for(let h=28;h<512;h+=56)n.fillStyle="#8f2f22",n.beginPath(),n.arc((c+l)/2,h,4.6,0,6.283),n.fill(),n.fillStyle="#2c6156",n.beginPath(),n.arc((c+l)/2,h+28,3.4,0,6.283),n.fill()};o(0,22),o(234,256);for(let c of[22,92,164,234])n.fillStyle="rgba(20,14,10,0.55)",n.fillRect(c-2,0,4,512);for(let c=0;c<900;c++)n.fillStyle=s()>.5?"rgba(30,20,14,0.16)":"rgba(240,206,150,0.1)",n.fillRect(s()*256,s()*512,1.6,1.6);return Re(e)}function mf(){let t=Te(512,512),e=t.getContext("2d"),n=Ze(7331),s=e.createLinearGradient(0,0,512,512);s.addColorStop(0,"#7c261d"),s.addColorStop(.5,"#8e3025"),s.addColorStop(1,"#6b2019"),e.fillStyle=s,e.fillRect(0,0,512,512);for(let a=0;a<512;a+=4)e.fillStyle="rgba(40,14,10,0.12)",e.fillRect(0,a,512,1);for(let a=0;a<512;a+=4)e.fillStyle="rgba(255,220,180,0.035)",e.fillRect(a,0,1,512);let r=(a,o,c,l)=>{e.strokeStyle=l,e.lineWidth=2.6*c,e.lineCap="round",e.beginPath();for(let h=0;h<=30;h++){let u=h/30,f=u*6+.4,d=(4+u*24)*c,p=a+Math.cos(f)*d,x=o+Math.sin(f)*d*.72;h===0?e.moveTo(p,x):e.lineTo(p,x)}e.stroke(),e.fillStyle=l,e.beginPath(),e.arc(a+2*c,o-2*c,2.4*c,0,6.283),e.fill()};for(let a=0;a<2;a++)for(let o=0;o<2;o++){let c=128+o*256,l=128+a*256;r(c-28,l-10,1.2,"rgba(208,162,92,0.62)"),r(c+30,l+24,.9,"rgba(208,162,92,0.5)"),r(c+8,l-46,.7,"rgba(228,190,124,0.45)"),e.strokeStyle="rgba(200,152,84,0.55)",e.lineWidth=4.2,e.beginPath(),e.moveTo(c-56,l+46),e.bezierCurveTo(c-18,l+60,c+10,l+26,c+46,l+44),e.bezierCurveTo(c+66,l+56,c+58,l+76,c+38,l+70),e.stroke();for(let h=0;h<9;h++)e.fillStyle="rgba(240,206,140,0.45)",e.beginPath(),e.arc(c-44+h*11,l+48+Math.sin(h*.9)*8,2.4,0,6.283),e.fill()}for(let a=0;a<60;a++){let o=n()*512,c=n()*512,l=8+n()*26,h=e.createRadialGradient(o,c,1,o,c,l);h.addColorStop(0,n()>.5?"rgba(34,14,10,0.24)":"rgba(190,96,70,0.14)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(o-l,c-l,l*2,l*2)}for(let a=0;a<1200;a++)e.fillStyle=n()>.5?"rgba(30,10,8,0.2)":"rgba(240,180,130,0.1)",e.fillRect(n()*512,n()*512,1.6,1.6);return Re(t)}function gf(){let e=Te(1024,512),n=e.getContext("2d"),s=Ze(6521),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#8a2f23"),r.addColorStop(.5,"#7a261d"),r.addColorStop(1,"#5c1b15"),n.fillStyle=r,n.fillRect(0,0,1024,512);for(let o=0;o<1024;o+=24){let c=o+Math.sin(o*.05)*5,l=n.createLinearGradient(c-12,0,c+12,0);l.addColorStop(0,"rgba(30,10,8,0)"),l.addColorStop(.5,"rgba(30,10,8,0.24)"),l.addColorStop(1,"rgba(30,10,8,0)"),n.fillStyle=l,n.fillRect(c-12,78,24,434)}n.fillStyle="#1f4a45",n.fillRect(0,0,1024,62),n.fillStyle="#d9c6a2",n.fillRect(0,0,1024,8),n.fillRect(0,56,1024,6),n.fillStyle="#b88a4c",n.fillRect(0,9,1024,4),n.fillRect(0,50,1024,4);for(let o=32;o<1024;o+=64)n.fillStyle="#c9553a",n.beginPath(),n.arc(o,32,13,0,6.283),n.fill(),n.fillStyle="#ecd39a",n.beginPath(),n.arc(o,32,5,0,6.283),n.fill(),n.strokeStyle="rgba(222,182,108,0.9)",n.lineWidth=2.4,n.beginPath(),n.arc(o+32,32,9,0,6.283),n.stroke(),n.beginPath(),n.arc(o+32,32,3,0,6.283),n.stroke();let a=(o,c,l,h)=>{let u=[["#e4d0ac","#d49888","#2e625b","#c9553a"],["#d8bd90","#bf7e70","#3a746a","#b34a34"]][h%2];n.fillStyle="rgba(28,52,48,0.9)",n.beginPath(),n.arc(o,c,l*1.12,0,6.283),n.fill(),n.strokeStyle="#d8b271",n.lineWidth=3.5,n.beginPath(),n.arc(o,c,l*1.12,0,6.283),n.stroke(),n.fillStyle=u[2],n.beginPath(),n.arc(o,c,l*.98,0,6.283),n.fill();for(let f=0;f<8;f++){let d=f/8*6.283+.2;n.fillStyle=f%2?u[0]:u[1],n.beginPath(),n.ellipse(o+Math.cos(d)*l*.6,c+Math.sin(d)*l*.6,l*.44,l*.25,d,0,6.283),n.fill(),n.strokeStyle="rgba(110,44,32,0.55)",n.lineWidth=1.4,n.stroke()}n.fillStyle=u[3],n.beginPath(),n.arc(o,c,l*.32,0,6.283),n.fill(),n.fillStyle="#f0d79c",n.beginPath(),n.arc(o,c,l*.13,0,6.283),n.fill();for(let f=0;f<16;f++){let d=f/16*6.283;n.fillStyle=f%2?"rgba(230,196,130,0.9)":"rgba(180,74,52,0.9)",n.beginPath(),n.arc(o+Math.cos(d)*l*1.26,c+Math.sin(d)*l*1.26,l*.075,0,6.283),n.fill()}};for(let o=0;o<8;o++)a(64+o*128,172,42,o);for(let o=0;o<6;o++)a(106+o*170,372,50,o+1);n.fillStyle="#d8b271",n.fillRect(0,496,1024,5),n.fillStyle="rgba(30,10,8,0.5)",n.fillRect(0,502,1024,10);for(let o=0;o<2600;o++)n.fillStyle=s()>.5?"rgba(26,12,8,0.2)":"rgba(236,190,130,0.12)",n.fillRect(s()*1024,s()*512,2,2);return Re(e)}function yf(){let e=Te(512,128),n=e.getContext("2d");n.fillStyle="#1f4b46",n.fillRect(0,0,512,128),n.fillStyle="#dbc9a6",n.fillRect(0,0,512,16),n.fillRect(0,112,512,16),n.fillStyle="#b88a4c",n.fillRect(0,16,512,5),n.fillRect(0,107,512,5),n.fillStyle="#8f2f22",n.fillRect(0,21,512,6),n.fillRect(0,101,512,6);for(let s=16;s<512;s+=32)n.fillStyle="#8f2f22",n.beginPath(),n.arc(s,8,3.2,0,6.283),n.fill(),n.beginPath(),n.arc(s+16,120,3.2,0,6.283),n.fill();for(let s=0;s<4;s++){let r=64+s*128,a=64;for(let o=0;o<8;o++){let c=o/8*6.283;n.fillStyle=o%2?"#e3cda9":"#d59a8c",n.beginPath(),n.ellipse(r+Math.cos(c)*19,a+Math.sin(c)*19,15,8,c,0,6.283),n.fill()}n.fillStyle="#c9553a",n.beginPath(),n.arc(r,a,11,0,6.283),n.fill(),n.fillStyle="#f0d69a",n.beginPath(),n.arc(r,a,4.5,0,6.283),n.fill(),n.strokeStyle="rgba(222,186,120,0.85)",n.lineWidth=3,n.lineCap="round",n.beginPath(),n.moveTo(r+26,a+4),n.bezierCurveTo(r+40,a-18,r+58,a-8,r+52,a+6),n.stroke(),n.beginPath(),n.moveTo(r-26,a-4),n.bezierCurveTo(r-40,a+18,r-58,a+8,r-52,a-6),n.stroke(),n.fillStyle="rgba(224,188,124,0.8)";for(let o=0;o<5;o++)n.beginPath(),n.arc(r+34+o*5,a+10-o%2*10,1.8,0,6.283),n.fill()}return Re(e)}function xf(){let e=Te(1024,256),n=e.getContext("2d"),s=Ze(4471);n.fillStyle="#2a1511",n.fillRect(0,0,1024,256);for(let h of[0,238])n.fillStyle="#c59a4c",n.fillRect(0,h,1024,5),n.fillStyle="#6e2219",n.fillRect(0,h+5,1024,6),n.fillStyle="#2c6156",n.fillRect(0,h+11,1024,4);let r=[["#e6c98e","#b64a34","#2e6a62"],["#dbbd83","#8f3a2a","#356f66"],["#ecd39d","#b58a45","#7c2b20"],["#e2c48a","#3d7a63","#a13c2c"],["#e8cd95","#a8482f","#27574f"]],a=8,o=2,c=1024/a,l=220/o;for(let h=0;h<o;h++)for(let u=0;u<a;u++){let f=(u+.5)*c,d=18+(h+.5)*l,p=r[Math.floor(s()*r.length)];n.fillStyle="rgba(16,26,24,0.75)",n.beginPath(),n.moveTo(f-30,d+46),n.lineTo(f-30,d-4),n.quadraticCurveTo(f-28,d-44,f,d-46),n.quadraticCurveTo(f+28,d-44,f+30,d-4),n.lineTo(f+30,d+46),n.closePath(),n.fill(),n.strokeStyle="#d0a659",n.lineWidth=3.2,n.stroke(),n.fillStyle="rgba(52,104,92,0.85)",n.beginPath(),n.arc(f,d-12,21,0,6.283),n.fill(),n.strokeStyle="#e8c98b",n.lineWidth=2.4,n.stroke(),n.fillStyle=p[2],n.beginPath(),n.arc(f,d-12,14,0,6.283),n.fill(),n.fillStyle=p[0],n.beginPath(),n.arc(f,d-14,8,0,6.283),n.fill(),n.fillStyle="#2a1c14",n.beginPath(),n.arc(f,d-20,5,Math.PI,0),n.fill(),n.fillStyle=p[1],n.beginPath(),n.moveTo(f-15,d+24),n.quadraticCurveTo(f-14,d-6,f,d-6),n.quadraticCurveTo(f+14,d-6,f+15,d+24),n.closePath(),n.fill(),n.fillStyle="#d8b474",n.beginPath(),n.ellipse(f,d+28,21,7,0,0,6.283),n.fill(),n.fillStyle="rgba(140,52,36,0.85)";for(let x=-2;x<=2;x++)n.beginPath(),n.ellipse(f+x*8,d+29,4.5,2.6,0,0,6.283),n.fill();n.fillStyle="#7c2b20",n.fillRect((u+1)*c-3,20,6,216),n.fillStyle="rgba(220,178,104,0.7)",n.fillRect((u+1)*c-1,20,2,216)}for(let h=0;h<1500;h++)n.fillStyle=s()>.5?"rgba(20,10,8,0.22)":"rgba(236,200,140,0.1)",n.fillRect(s()*1024,s()*256,1.8,1.8);return Re(e,{repeat:[1,1]})}function _f(){let t=Te(256,256),e=t.getContext("2d");e.clearRect(0,0,256,256);let n=128,s=128,r=112,a=e.createRadialGradient(n-26,s-30,8,n,s,r);a.addColorStop(0,"#d9d5c8"),a.addColorStop(.5,"#bdb9ab"),a.addColorStop(.86,"#989486"),a.addColorStop(1,"#7c786c"),e.fillStyle=a,e.beginPath(),e.arc(n,s,r,0,6.283),e.fill(),e.strokeStyle="#6f6b60",e.lineWidth=9,e.beginPath(),e.arc(n,s,r-5,0,6.283),e.stroke(),e.strokeStyle="rgba(232,228,214,0.7)",e.lineWidth=4,e.beginPath(),e.arc(n,s,r-15,0,6.283),e.stroke(),e.strokeStyle="rgba(86,82,72,0.7)",e.lineWidth=4,e.beginPath(),e.arc(n,s,r-34,0,6.283),e.stroke();for(let h=0;h<4;h++){let u=h*Math.PI/2+Math.PI/4;e.save(),e.translate(n+Math.cos(u)*44,s+Math.sin(u)*44),e.rotate(u);let f=e.createLinearGradient(-24,0,24,0);f.addColorStop(0,"#e6e1d2"),f.addColorStop(.5,"#b9b5a6"),f.addColorStop(1,"#77736a"),e.fillStyle=f,e.beginPath(),e.ellipse(0,0,27,15,0,0,6.283),e.fill(),e.strokeStyle="rgba(90,86,76,0.75)",e.lineWidth=3,e.stroke(),e.beginPath(),e.moveTo(-20,0),e.lineTo(20,0),e.strokeStyle="rgba(236,232,216,0.55)",e.lineWidth=2,e.stroke(),e.restore()}for(let h=0;h<16;h++){let u=h*Math.PI/8;e.fillStyle=h%2?"rgba(226,222,208,0.85)":"rgba(104,100,90,0.8)",e.beginPath(),e.arc(n+Math.cos(u)*76,s+Math.sin(u)*76,6,0,6.283),e.fill()}let o=e.createRadialGradient(n-6,s-6,2,n,s,22);o.addColorStop(0,"#efebdc"),o.addColorStop(.6,"#a9a598"),o.addColorStop(1,"#6b675e"),e.fillStyle=o,e.beginPath(),e.arc(n,s,20,0,6.283),e.fill();let c=Ze(5521);for(let h=0;h<40;h++){let u=c()*6.283,f=c()*100;e.fillStyle=c()>.5?"rgba(70,68,60,0.16)":"rgba(240,238,226,0.14)",e.beginPath(),e.arc(n+Math.cos(u)*f,s+Math.sin(u)*f,2+c()*7,0,6.283),e.fill()}return Re(t,{clamp:!0})}function vf(){let e=Te(256,224),n=e.getContext("2d");n.clearRect(0,0,256,224);let s=()=>{n.beginPath(),n.moveTo(22,16),n.lineTo(234,16),n.quadraticCurveTo(236,84,190,118),n.quadraticCurveTo(160,140,132,208),n.quadraticCurveTo(128,216,124,208),n.quadraticCurveTo(96,140,66,118),n.quadraticCurveTo(20,84,22,16),n.closePath()},r=n.createLinearGradient(0,0,0,224);r.addColorStop(0,"#a8a598"),r.addColorStop(.4,"#cbc7b8"),r.addColorStop(1,"#8f8b7e"),s(),n.fillStyle=r,n.fill(),n.save(),s(),n.clip(),n.strokeStyle="rgba(84,80,70,0.8)",n.lineWidth=14,s(),n.stroke(),n.strokeStyle="rgba(230,226,212,0.6)",n.lineWidth=4,n.beginPath(),n.moveTo(38,30),n.lineTo(218,30),n.stroke(),n.strokeStyle="rgba(92,88,78,0.75)",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.moveTo(128,36),n.lineTo(128,178),n.stroke();for(let o of[-1,1])n.beginPath(),n.moveTo(128+o*8,110),n.bezierCurveTo(128+o*34,86,128+o*62,96,128+o*58,70),n.bezierCurveTo(128+o*54,54,128+o*36,58,128+o*40,72),n.stroke(),n.beginPath(),n.arc(128+o*48,130,14,0,6.283),n.fillStyle="rgba(108,104,92,0.55)",n.fill();let a=Ze(6612);for(let o=0;o<24;o++)n.fillStyle=a()>.5?"rgba(70,68,60,0.14)":"rgba(236,232,220,0.14)",n.beginPath(),n.arc(a()*256,a()*224,3+a()*8,0,6.283),n.fill();return n.restore(),Re(e,{clamp:!0})}function bf(){let e=Te(320,160),n=e.getContext("2d"),s=Ze(7731),r=n.createLinearGradient(0,0,0,160);r.addColorStop(0,"#6c3828"),r.addColorStop(.5,"#7c4533"),r.addColorStop(1,"#5c2e21"),n.fillStyle=r,n.fillRect(0,0,320,160);for(let d=0;d<60;d++){let p=s()*160;n.strokeStyle=s()>.5?"rgba(30,14,8,0.16)":"rgba(196,124,86,0.09)",n.lineWidth=1+s()*2,n.beginPath(),n.moveTo(0,p),n.bezierCurveTo(320*.3,p+(s()-.5)*5,320*.6,p+(s()-.5)*5,320,p+(s()-.5)*4),n.stroke()}n.fillStyle="#4a2418",n.fillRect(0,0,320,13),n.fillRect(0,147,320,13),n.fillRect(0,0,14,160),n.fillRect(306,0,14,160),n.strokeStyle="rgba(186,120,82,0.4)",n.lineWidth=2,n.strokeRect(15,14,290,132),n.strokeStyle="rgba(28,12,8,0.55)",n.lineWidth=2,n.strokeRect(20,19,280,122);let a=58,o=42,c=204,l=76,h=n.createLinearGradient(0,o,0,o+l);h.addColorStop(0,"#1d110d"),h.addColorStop(.5,"#2a1812"),h.addColorStop(1,"#150c09"),n.fillStyle=h,n.fillRect(a,o,c,l),n.strokeStyle="#3c1e15",n.lineWidth=6,n.strokeRect(a-3,o-3,c+6,l+6),n.strokeStyle="rgba(200,132,92,0.35)",n.lineWidth=1.5,n.strokeRect(a-6,o-6,c+12,l+12);for(let d of[a+c*.34,a+c*.66])n.fillStyle="#6f3a2a",n.fillRect(d-3,o,6,l),n.fillStyle="rgba(204,140,100,0.4)",n.fillRect(d-3,o,1.6,l);let u=320/2,f=160/2;n.save(),n.globalAlpha=.42;for(let d=0;d<8;d++){let p=d*Math.PI/4+.2;n.fillStyle=d%2?"#b9a582":"#7f9a86",n.beginPath(),n.ellipse(u+Math.cos(p)*26,f+Math.sin(p)*20,18,9,p,0,6.283),n.fill()}n.fillStyle="#a9503a",n.beginPath(),n.arc(u,f,11,0,6.283),n.fill(),n.fillStyle="#d6c091",n.beginPath(),n.arc(u,f,4.5,0,6.283),n.fill(),n.restore();for(let d=0;d<90;d++){n.fillStyle=s()>.45?"rgba(26,14,10,0.14)":"rgba(196,174,140,0.13)";let p=s()*320,x=s()*160;n.fillRect(p,x,2+s()*6,1+s()*3)}for(let d=0;d<10;d++){let p=s()*320,x=14+s()*132,m=6+s()*16,g=n.createRadialGradient(p,x,1,p,x,m);g.addColorStop(0,"rgba(190,168,132,0.22)"),g.addColorStop(1,"rgba(190,168,132,0)"),n.fillStyle=g,n.fillRect(p-m,x-m,m*2,m*2)}return Re(e,{clamp:!0})}function Ef(){let t=Te(256,256),e=t.getContext("2d"),n=Ze(8823),s=e.createLinearGradient(0,0,0,256);s.addColorStop(0,"#8b7f66"),s.addColorStop(.35,"#9c8e70"),s.addColorStop(.75,"#7e7259"),s.addColorStop(1,"#5e5545"),e.fillStyle=s,e.fillRect(0,0,256,256);for(let a=0;a<44;a++){let o=n()*256,c=1+n()*4;e.fillStyle=n()>.5?"rgba(18,15,11,0.16)":"rgba(150,138,108,0.10)",e.fillRect(o,20+n()*40,c,120+n()*100)}for(let[a,o]of[[0,26],[230,256]]){let c=e.createLinearGradient(a,0,o,0);a===0?(c.addColorStop(0,"rgba(10,8,6,0.55)"),c.addColorStop(1,"rgba(10,8,6,0)")):(c.addColorStop(0,"rgba(10,8,6,0)"),c.addColorStop(1,"rgba(10,8,6,0.55)")),e.fillStyle=c,e.fillRect(a,0,o-a,256)}e.fillStyle="rgba(126,114,88,0.55)",e.fillRect(0,30,256,7),e.fillStyle="rgba(14,11,8,0.6)",e.fillRect(0,37,256,4),e.fillStyle="#0e0c09";let r=74;for(let[a,o,c]of[[0,-17,8.5],[0,17,8.5],[-17,0,8.5],[17,0,8.5],[0,0,6]])e.beginPath(),e.ellipse(128+a,r+o,c+3,c,0,0,6.283),e.fill();e.fillStyle="rgba(120,108,84,0.5)";for(let[a,o]of[[-17,-17],[17,-17],[-17,17],[17,17]])e.beginPath(),e.arc(128+a,r+o,4,0,6.283),e.fill();e.fillStyle="rgba(18,14,10,0.45)",e.fillRect(0,176,256,5),e.fillStyle="rgba(128,116,92,0.4)",e.fillRect(0,170,256,5);for(let a=0;a<26;a++){let o=n()*256,c=50+n()*190,l=8+n()*26,h=e.createRadialGradient(o,c,1,o,c,l);h.addColorStop(0,n()>.45?"rgba(84,112,92,0.34)":"rgba(30,24,17,0.34)"),h.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=h,e.fillRect(o-l,c-l,l*2,l*2)}return Re(t,{clamp:!0})}function Mf(){let e=Te(512,196),n=e.getContext("2d"),s=Ze(9127),r=n.createLinearGradient(0,0,0,196);r.addColorStop(0,"#ad9a76"),r.addColorStop(.28,"#cbbb96"),r.addColorStop(.6,"#c2b08a"),r.addColorStop(1,"#9d8b69"),n.fillStyle=r,n.fillRect(0,0,512,196),n.fillStyle="#57291d",n.fillRect(0,0,512,16),n.fillRect(0,180,512,16),n.fillStyle="#c7a35e",n.fillRect(0,15,512,3.5),n.fillRect(0,196-18.5,512,3.5),n.fillStyle="rgba(232,222,196,0.5)",n.fillRect(0,21,512,1.5),n.fillRect(0,196-22.5,512,1.5),n.strokeStyle="rgba(90,52,36,0.5)",n.lineWidth=2,n.beginPath(),n.moveTo(0,28),n.lineTo(512,28),n.moveTo(0,168),n.lineTo(512,168),n.stroke();for(let a=0;a<2;a++){let o=a*256;n.save(),n.translate(o,0),n.globalAlpha=.55;let c=n.createLinearGradient(0,40,256,160);c.addColorStop(0,"rgba(86,140,128,0)"),c.addColorStop(.3,"rgba(86,140,128,0.28)"),c.addColorStop(.7,"rgba(70,124,140,0.22)"),c.addColorStop(1,"rgba(86,140,128,0)"),n.fillStyle=c,n.beginPath(),n.ellipse(128,100,118,44,-.08,0,6.283),n.fill(),n.globalAlpha=1;let l=()=>{n.beginPath(),n.moveTo(14,122),n.bezierCurveTo(46,88,62,70,92,82),n.bezierCurveTo(122,94,128,128,152,122),n.bezierCurveTo(178,116,186,76,214,72),n.bezierCurveTo(232,69,242,82,244,96)};n.lineCap="round",n.lineJoin="round",l(),n.strokeStyle="#332a22",n.lineWidth=15,n.stroke(),l(),n.strokeStyle="#5d9280",n.lineWidth=10.5,n.stroke(),l(),n.strokeStyle="rgba(158,198,174,0.6)",n.lineWidth=4,n.stroke(),n.strokeStyle="rgba(40,52,44,0.5)",n.lineWidth=1.4;let h=[[40,86],[56,78],[70,76],[86,80],[102,90],[118,102],[134,114],[150,118],[166,108],[182,92],[198,80],[214,74],[230,76]];for(let[u,f]of h)n.beginPath(),n.moveTo(u-4,f-7),n.lineTo(u+5,f+8),n.stroke();n.save(),n.translate(244,96),n.rotate(-.5),n.fillStyle="#3f7186",n.beginPath(),n.ellipse(0,0,15,9.5,0,0,6.283),n.fill(),n.strokeStyle="#2b2620",n.lineWidth=2,n.stroke(),n.fillStyle="#2f5563",n.beginPath(),n.moveTo(10,3),n.lineTo(26,11),n.lineTo(10,10),n.closePath(),n.fill(),n.strokeStyle="#d8c08a",n.lineWidth=2.2,n.beginPath(),n.moveTo(-2,-7),n.quadraticCurveTo(-16,-22,-28,-28),n.stroke(),n.fillStyle="#ede0bc",n.beginPath(),n.arc(3,-3,2.4,0,6.283),n.fill(),n.restore(),n.strokeStyle="#3e6f7e",n.lineWidth=4;for(let[u,f,d]of[[78,110,1.1],[118,132,1.9],[176,104,-.5]])n.save(),n.translate(u,f),n.rotate(d),n.beginPath(),n.moveTo(0,0),n.lineTo(14,-8),n.moveTo(0,0),n.lineTo(16,-1),n.moveTo(0,0),n.lineTo(12,8),n.stroke(),n.restore();for(let[u,f,d,p,x]of[[56,56,11,1,"#457489"],[108,138,10,-1,"#3f8372"],[152,62,9,1,"#457489"],[206,140,10,-1,"#3f8372"],[232,52,8,1,"#457489"]])n.strokeStyle=x,n.lineWidth=3.2,n.lineCap="round",n.beginPath(),p>0?(n.arc(u,f,d,.25,4.35),n.arc(u-d*.35,f+d*.15,d*.55,4.1,1.4)):(n.arc(u,f,d,2.5,6.6),n.arc(u+d*.35,f-d*.1,d*.55,.4,3.9)),n.stroke(),n.strokeStyle="rgba(236,226,200,0.4)",n.lineWidth=1.2,n.beginPath(),n.arc(u,f,d-4.5,.4,3.6),n.stroke();n.restore()}for(let a=0;a<12;a++){let o=s()*512,c=30+s()*136,l=20+s()*50,h=n.createRadialGradient(o,c,1,o,c,l);h.addColorStop(0,"rgba(84,70,50,0.14)"),h.addColorStop(1,"rgba(84,70,50,0)"),n.fillStyle=h,n.fillRect(o-l,c-l,l*2,l*2)}for(let a=0;a<40;a++){let o=s()*512,c=28+s()*140,l=4+s()*16,h=n.createRadialGradient(o,c,1,o,c,l),u=s()>.45;h.addColorStop(0,u?"rgba(222,210,184,0.5)":"rgba(70,52,34,0.26)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(o-l,c-l,l*2,l*2)}for(let a=0;a<150;a++)n.fillStyle=s()>.5?"rgba(50,36,24,0.15)":"rgba(226,214,186,0.13)",n.fillRect(s()*512,22+s()*152,1+s()*4,1+s()*3);n.strokeStyle="rgba(60,44,30,0.22)",n.lineWidth=1;for(let a=0;a<6;a++){let o=s()*512,c=30+s()*136;n.beginPath(),n.moveTo(o,c);for(let l=0;l<5;l++)o+=(s()-.5)*26,c+=(s()-.3)*18,n.lineTo(o,c);n.stroke()}return Re(e)}function Sf(){let i={},t=J=>new wn(J),e=Bn({seed:3,base:"#4f2e20",dark:"#2a1811",light:"#86583c",repeat:[1,1]});i.column=t({map:e,bumpMap:e,bumpScale:.012,roughness:.84,color:"#f1e8e0"});let n=Bn({seed:8,base:"#45281c",dark:"#22140e",light:"#7c5038",vertical:!1,repeat:[2,1]});i.beam=t({map:n,bumpMap:n,bumpScale:.012,roughness:.84});let s=Bn({seed:14,base:"#76472e",dark:"#3e2418",light:"#aa7a54",repeat:[1,1]}),r=Bn({seed:18,base:"#573828",dark:"#2a1a12",light:"#876147",repeat:[1,1]}),a=Bn({seed:22,base:"#8a5a3e",dark:"#4a2c1c",light:"#bd906a",repeat:[1,1]});i.bracketWarm=t({map:s,bumpMap:s,bumpScale:.02,roughness:.78}),i.bracketAged=t({map:r,bumpMap:r,bumpScale:.02,roughness:.86}),i.bracketPale=t({map:a,bumpMap:a,bumpScale:.02,roughness:.74});let o=Bn({seed:27,base:"#74392a",dark:"#3c1e15",light:"#a86a4c",vertical:!1,repeat:[2,1]});i.railing=t({map:o,bumpMap:o,bumpScale:.015,roughness:.8});let c=Bn({seed:41,base:"#7a5a40",dark:"#3e2a1c",light:"#b08a64",vertical:!1,repeat:[1,1]});i.rafterWood=t({map:c,bumpMap:c,bumpScale:.012,roughness:.88});let l=Bn({seed:51,base:"#5e4534",dark:"#2c1d16",light:"#8a6648",vertical:!1,repeat:[2,2]});i.roofUnder=t({map:l,bumpMap:l,bumpScale:.01,roughness:.92,side:fe,color:"#d8cfc6"});let h=Bn({seed:33,base:"#74503a",dark:"#3a2417",light:"#a47a55",vertical:!1,repeat:[6,6]});i.woodFloor=t({map:h,bumpMap:h,bumpScale:.015,roughness:.86});let u=Bn({seed:36,base:"#4e2a1a",dark:"#20100a",light:"#8f5534",vertical:!1,repeat:[4,4]});i.ceilingWood=t({map:u,roughness:.9});let f=jd();i.roof=t({map:f,bumpMap:f,bumpScale:.055,roughness:.84,metalness:.02,color:"#e9ecef",side:fe}),i.ridge=t({color:"#46484a",roughness:.9,metalness:.02,side:fe}),i.tileEnd=t({color:"#e6e2d4",roughness:.86}),i.tileEndShadow=t({color:"#9c9788",roughness:.9}),i.tileCap=t({map:_f(),alphaTest:.45,side:fe,roughness:.92,metalness:0,color:"#89877f"}),i.tileDrip=t({map:vf(),alphaTest:.45,side:fe,roughness:.92,metalness:0,color:"#8b8980"}),i.railingPanel=t({map:bf(),roughness:.82,metalness:.02,side:fe});let d=Mf();i.gongyanRepeat=J=>t({map:Ts(d,J,1),roughness:.95,metalness:0,side:fe,color:"#b8b0a0"}),i.beast=t({vertexColors:!0,roughness:.93,metalness:.02});let p=Ef();i.bellBronze=t({map:p,emissiveMap:p,roughness:.66,metalness:.15,side:fe,color:"#ffffff",emissive:new Dt("#8f7f60"),emissiveIntensity:.3}),i.bellBronzeDark=t({color:"#5c5343",roughness:.66,metalness:.2,side:fe,emissive:new Dt("#1c1710"),emissiveIntensity:.35});let x=Ha({seed:11,base:"#b3a998",rows:3,cols:2});i.stoneBlocks=(J=6,ft=1)=>{let ot=i._baseStone||(i._baseStone=t({map:x,bumpMap:x,bumpScale:.05,roughness:.92}));if(J===1&&ft===1)return ot;let wt=ot.clone();return wt.map=Ts(x,J,ft),wt.bumpMap=wt.map,wt};let m=Ha({seed:12,base:"#beb4a2",rows:5,cols:3});i.stoneFine=t({map:m,bumpMap:m,bumpScale:.035,roughness:.9}),i.stoneFineRepeat=(J,ft)=>{let ot=i.stoneFine.clone();return ot.map=Ts(m,J,ft),ot.bumpMap=ot.map,ot};let g=Ha({seed:13,base:"#c6bcaa",rows:2,cols:4});i.stoneCap=t({map:g,bumpMap:g,bumpScale:.03,roughness:.86}),i.stonePlain=t({color:"#b9ae9b",roughness:.9}),i.stoneLight=t({color:"#cfc5b2",roughness:.88});let M=Qd(5);i.pavingBase=M,i.paving=(J,ft)=>{let ot=t({map:Ts(M,J,ft),bumpMap:Ts(M,J,ft),bumpScale:.05,roughness:.94});return ot.bumpMap.repeat.set(J,ft),ot};let b=Fa({seed:21,base:"#b9a78e",dark:"#7d6a54"});i.plasterOuter=t({map:b,bumpMap:b,bumpScale:.035,roughness:.96}),i.plasterOuterRepeat=(J,ft)=>{let ot=i.plasterOuter.clone();return ot.map=Ts(b,J,ft),ot.bumpMap=ot.map,ot};let _=Fa({seed:23,base:"#a18a6e",dark:"#6b5742"});_.repeat.set(2,3),i.plasterInner=t({map:_,bumpMap:_,bumpScale:.03,roughness:.97,side:fe}),i.plasterWall=t({map:b,bumpMap:b,bumpScale:.03,roughness:.96});let H=Fa({seed:29,base:"#9c3d2d",dark:"#6e261c"});i.redWall=t({map:H,bumpMap:H,bumpScale:.03,roughness:.95});let S=Bn({seed:61,base:"#7a3223",dark:"#441810",light:"#a8523a",vertical:!0,repeat:[1,1]});i.wallRed=t({map:S,bumpMap:S,bumpScale:.015,roughness:.86});let L=Bn({seed:63,base:"#6e2f22",dark:"#3c1710",light:"#9a4a36",vertical:!1,repeat:[1,1]});i.frameRed=t({map:L,bumpMap:L,bumpScale:.012,roughness:.8}),i.clayPale=t({color:"#a59c8d",roughness:.9,metalness:0}),i.clayGold=t({color:"#c29e63",roughness:.62,metalness:.22,emissive:new Dt("#2a1a0a"),emissiveIntensity:.12}),i.lotusClay=t({color:"#9c7e72",roughness:.84}),i.windowMats=[];let U=(J,ft)=>{let{map:ot,glow:wt}=tf(J),Tt=t({map:ot,emissiveMap:wt,emissive:new Dt("#ffc58f"),emissiveIntensity:0,roughness:.8,metalness:0,side:fe});return i[ft]=Tt,i.windowMats.push(Tt),Tt};U({door:!1,leaves:4,seed:41},"latticeWindow"),U({door:!0,leaves:4,seed:42},"latticeDoor4"),U({door:!0,leaves:2,seed:43},"latticeDoor2"),i.latticeWindow.emissiveIntensity=.08,i.latticeDoor4.emissiveIntensity=.08,i.latticeDoor2.emissiveIntensity=.08;let w=sf(31);i.door=t({map:w,bumpMap:w,bumpScale:.05,roughness:.62,metalness:.15,side:fe});let v=[["junjishengong","\u5CFB\u6781\u795E\u5DE5",{seal:"\u6C38\u4E50\u5FA1\u7B14",tone:"blue"}],["tianxiaqiguan","\u5929\u4E0B\u5947\u89C2",{seal:"\u6B63\u5FB7\u5FA1\u7B14",tone:"blue"}],["shijia","\u91CA\u8FE6\u5854",{seal:"\u91D1\u4EE3\u539F\u533E",tone:"wood",vertical:!0}],["tiangong","\u5929\u5BAB\u9AD8\u8038",{seal:"\u5149\u7EEA\u9898",tone:"blue"}],["wangu","\u4E07\u53E4\u89C2\u77BB",{seal:"\u7AE0\u5F18\u4E66",tone:"wood"}],["tianzhu","\u5929\u67F1\u5730\u8F74",{seal:"\u7530\u8559\u4E66",tone:"blue"}],["yongzhen","\u6C38\u9547\u91D1\u57CE",{seal:"\u9646\u53D9\u948A\u4E66",tone:"blue"}],["zhengzhi","\u6B63\u76F4",{seal:"\u6E05\u96CD\u6B63",tone:"aged"}],["xiangyun","\u9999\u96F2\u666E\u6CE8",{seal:"\u7F38\u574A\u884C",tone:"aged"}],["huagong","\u82B1\u5BAE\u4ED9\u68B5",{seal:"\u5E03\u92EA\u884C",tone:"aged"}],["chongxin","\u91CD\u65B0\u771F\u6703",{seal:"\u4E7E\u9686",tone:"aged"}],["shijiachuiji","\u91CB\u8FE6\u5782\u8DE1",{seal:"\u4E19\u620C",tone:"aged"}],["ciguang","\u6148\u5149\u9060\u7167",{seal:"\u6CB9\u574A\u884C",tone:"aged"}],["tianhua","\u5929\u83EF\u96F2\u9326",{seal:"\u7576\u92EA\u884C",tone:"aged"}],["wanxiang","\u842C\u8C61\u9022\u6625",{seal:"\u78BE\u623F\u884C",tone:"aged"}],["wanhai","\u73A9\u6D77",{seal:"\u859B\u656C\u4E4B",tone:"aged"}],["zhongli","\u4E2D\u7ACB\u4E0D\u501A",{seal:"\u856D\u7DB1",tone:"aged"}],["lingshan","\u9748\u5C71\u672A\u6563",{seal:"\u859B\u6069\u69AE",tone:"aged"}],["gongchen","\u62F1\u8FB0",{seal:"\u859B\u656C\u4E4B",tone:"aged"}],["junjit","\u5CFB\u6975\u4E8E\u5929",{seal:"\u4EFB\u7DD2\u701B",tone:"aged"}],["zhuangguan","\u58EF\u89C0",{seal:"\u5E38\u79AE",tone:"aged"}]];i.plaques={};for(let[J,ft,ot]of v){let wt=ef(ft,ot),Tt=t({map:wt,emissiveMap:wt,emissive:new Dt("#ffd9a0"),emissiveIntensity:.06,roughness:.52,metalness:.28,side:fe});i.plaques[J]=Tt,i.windowMats.push(Tt)}i.iron=t({color:"#3d3833",metalness:.72,roughness:.52}),i.ironLight=t({color:"#5a5147",metalness:.6,roughness:.56}),i.bronze=t({color:"#4e483a",metalness:.55,roughness:.56,side:fe}),i.bronzeDark=t({color:"#2e2a22",metalness:.55,roughness:.6,side:fe}),i.gold=t({color:"#b18545",metalness:.32,roughness:.6,emissive:new Dt("#2c1a09"),emissiveIntensity:.22}),i.goldBright=t({color:"#d6ab63",metalness:.3,roughness:.54,emissive:new Dt("#3a210c"),emissiveIntensity:.24}),i.goldDeep=t({color:"#7d5a2c",metalness:.3,roughness:.64}),i.skin=t({color:"#d0a166",metalness:.14,roughness:.64,emissive:new Dt("#281608"),emissiveIntensity:.22}),i.hair=t({color:"#1b2742",metalness:.15,roughness:.46}),i.lotus=t({color:"#a56650",roughness:.64,metalness:.08}),i.redLacquer=t({color:"#7e2a1d",roughness:.55,metalness:.05}),i.sash=t({color:"#78271c",roughness:.6,metalness:.06}),i.jamb=t({color:"#4a1c12",roughness:.84}),i.candle=t({color:"#f3e0bd",roughness:.6}),i.flame=new Mn({color:"#ffd27a",toneMapped:!1}),i.darkVoid=t({color:"#120c09",roughness:1}),i.murals=[];for(let J=0;J<6;J++){let ft=nf(J);i.murals.push(t({map:ft,roughness:.92,emissiveMap:ft,emissive:new Dt("#ffb060"),emissiveIntensity:.2}))}let F=xf();i.caisson=t({map:F,roughness:.8,side:fe,emissiveMap:F,emissive:new Dt("#ffb264"),emissiveIntensity:.16});let D=of();i.caissonCenter=t({map:D,roughness:.75,emissiveMap:D,emissive:new Dt("#ffb060"),emissiveIntensity:.2});let O=af();i.frieze=t({map:O,roughness:.85,emissiveMap:O,emissive:new Dt("#ffb060"),emissiveIntensity:.12,side:fe});let K=rf();i.mandorla=t({map:K,roughness:.72,emissiveMap:K,emissive:new Dt("#ffb05a"),emissiveIntensity:.34}),i.flameGlow=new Mn({color:"#ffcf8a",transparent:!0,opacity:.85,toneMapped:!1}),i.earth=t({map:lf(),roughness:1}),i.farmland=t({map:hf(),roughness:1,color:"#ffffff"});let Q=cf();i.bark=t({map:Q,bumpMap:Q,bumpScale:.05,roughness:.95,color:"#d8cabc"}),i.barkPine=t({map:Q,bumpMap:Q,bumpScale:.05,roughness:.92,color:"#b98462"});let k=(J,ft,ot=.86)=>{let wt=uf(J);return t({map:wt,alphaTest:.34,side:fe,roughness:ot,metalness:0,color:ft})};i.leafBroad=k("broadleaf","#ffffff",.88),i.leafCypress=k("cypress","#ffffff",.9),i.leafPine=k("pine","#ffffff",.86),i.blobShadow=new Mn({map:df(),transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!0,color:"#ffffff"}),i.buddhaBody=t({map:ff(),roughness:.62,metalness:.24,color:"#eadfce"}),i.buddhaGold=t({color:"#b48b54",metalness:.26,roughness:.6}),i.buddhaPale=t({color:"#c7a067",metalness:.24,roughness:.58}),i.buddhaGrey=t({color:"#8b7e6b",metalness:.12,roughness:.76}),i.buddhaDeep=t({color:"#7f5a2e",metalness:.34,roughness:.62}),i.hairBlue=t({color:"#243a72",metalness:.08,roughness:.5}),i.malachite=t({color:"#3f7f6a",metalness:.06,roughness:.56}),i.lipRed=t({color:"#8e3327",metalness:.08,roughness:.5}),i.eyeWhite=t({color:"#e6d8bd",roughness:.44,metalness:.05,emissive:new Dt("#3a3226"),emissiveIntensity:.08}),i.pupil=t({color:"#1a120e",roughness:.25}),i.gemRed=t({color:"#b3212c",roughness:.24,metalness:.1,emissive:new Dt("#4a0808"),emissiveIntensity:.5}),i.linen=t({color:"#c3b69c",roughness:.88});let dt=mf();i.robeCloth=t({map:dt,bumpMap:dt,bumpScale:.015,roughness:.86,side:fe,color:"#c9b2a6"}),i.robeLapel=t({map:pf(),roughness:.78,side:fe,color:"#dccbc0"});let j=gf();return i.robeSkirt=t({map:j,bumpMap:j,bumpScale:.012,roughness:.84,side:fe,color:"#cdb6ab"}),i.robeTrim=t({map:yf(),roughness:.8,side:fe,color:"#c8b9a8"}),i.pitRing=t({color:"#b9b0a0",roughness:.9}),i.soil=t({color:"#5a4a38",roughness:1}),i.trunk=i.bark,i.leaf=i.leafBroad,i}function Ii(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new se,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=wf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=wf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function wf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new fn(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Tf=null,Rf=null,Af=null,Cf=null;function Li(i="mid"){return i==="hi"?Tf||(Tf=new xe(1,36,28)):i==="lo"?Af||(Af=new xe(1,10,8)):Rf||(Rf=new xe(1,22,16))}function Pf(i){let t=new Se;t.name="buddhaSakyamuni";let e=(D,O,K)=>new A(D,O,K),n=new A(0,1,0),s=new ae,r=new Kt,a=new A;function o(D,O,K,Q=0,k=0,dt=0,{rx:j=0,ry:J=0,rz:ft=0,sx:ot=1,sy:wt=1,sz:Tt=1,cast:ct=!0,order:yt="YXZ"}={}){let Mt=new lt(O,K);return Mt.position.set(Q,k,dt),Mt.rotation.set(j,J,ft,yt),Mt.scale.set(ot,wt,Tt),Mt.castShadow=ct,Mt.receiveShadow=!0,D.add(Mt),Mt}let c=(D,O,K,Q,k,dt,j,J={})=>o(t,Li(J.hi?"hi":J.lo?"lo":"mid"),D,O,K,Q,{...J,sx:k,sy:dt,sz:j});function l(D,O,K,Q,k=12){let dt=K.clone().sub(O),j=dt.length(),J=new lt(new mi(Q,j,5,k),D);return J.position.copy(O).add(K).multiplyScalar(.5),J.quaternion.setFromUnitVectors(n,dt.normalize()),J.castShadow=!0,J.receiveShadow=!0,t.add(J),J}function h(D,O,K,Q=24,k=6,dt=t,j=!0,J=.5,ft=!1){let ot=O.map(Tt=>Array.isArray(Tt)?e(Tt[0],Tt[1],Tt[2]):Tt),wt=new ni(new qn(ot,ft,"catmullrom",J),Q,K,k,ft);return o(dt,wt,D,0,0,0,{cast:j})}function u(D,O,K=48,{x:Q=0,y:k=0,z:dt=0,sx:j=1,sy:J=1,sz:ft=1,rotY:ot=0,uRepeat:wt=1,phiStart:Tt=0,phiLength:ct=Math.PI*2}={}){let yt=new ys(O.map(([Mt,gt])=>new At(Mt,gt)),K,Tt,ct);if(ot&&yt.rotateY(ot),wt!==1){let Mt=yt.attributes.uv;for(let gt=0;gt<Mt.count;gt++)Mt.setX(gt,Mt.getX(gt)*wt)}return o(t,yt,D,Q,k,dt,{sx:j,sy:J,sz:ft})}let f=.7,d=.55,p=[[2.05,1.45],[2.24,2.15],[2.05,2.72],[1.92,3.2],[1.9,3.75],[2.05,4.4],[2.26,5.05],[2.46,5.65],[2.58,6.25],[2.52,6.62],[2.2,6.9],[1.55,7.12],[.86,7.28]],x=D=>{if(D<=p[0][1])return p[0][0];for(let O=0;O<p.length-1;O++){let[K,Q]=p[O],[k,dt]=p[O+1];if(D>=Q&&D<=dt)return K+(k-K)*((D-Q)/(dt-Q))}return p[p.length-1][0]},m=u(i.buddhaBody,p,56,{sx:f,sz:d,rotY:Math.PI});m.castShadow=!0;{let D=[];for(let O=3.7;O<=7.2;O+=.14)D.push([x(O)+.18,O]);u(i.robeCloth,D,34,{sx:f+.016,sz:d+.016,phiStart:Math.PI*.54,phiLength:Math.PI*.92})}for(let D of[-1,1])c(i.robeCloth,D*1.56,6.42,.02,.82,.74,.86);for(let D of[-1,1])h(i.robeCloth,[[D*1.95,6.72,.25],[D*1.35,6.92,.55],[D*.72,6.95,.72],[D*.4,6.82,.76]],.17,16,7,t,!0,.5);function g(D){let O=[[7.04,.34,.26],[6.72,.42,.28],[6.35,.52,.31],[5.9,.64,.34],[5.4,.78,.36],[4.9,.9,.37],[4.4,.98,.37],[3.9,.99,.36],[3.45,.93,.34],[3.1,.82,.32],[2.9,.7,.3]],K=34,Q=5,k=Tt=>{let ct=Tt*(O.length-1),yt=Math.min(O.length-2,Math.floor(ct)),Mt=ct-yt,gt=O[yt],Pt=O[yt+1];return[gt[0]+(Pt[0]-gt[0])*Mt,gt[1]+(Pt[1]-gt[1])*Mt,gt[2]+(Pt[2]-gt[2])*Mt]},dt=[],j=[],J=[],ft=0,ot=null;for(let Tt=0;Tt<=K;Tt++){let[ct,yt,Mt]=k(Tt/K),gt=x(ct)+.135;for(let Ft=0;Ft<=Q;Ft++){let kt=D*(yt+(Ft/Q-.5)*2*Mt);dt.push(Math.sin(kt)*gt*f,ct,Math.cos(kt)*gt*d+.025),j.push(Ft/Q,-ft/1.15)}let Pt=e(Math.sin(D*yt)*gt*f,ct,Math.cos(yt)*gt*d);ot&&(ft+=Pt.distanceTo(ot)),ot=Pt}for(let Tt=0;Tt<K;Tt++)for(let ct=0;ct<Q;ct++){let yt=Tt*(Q+1)+ct,Mt=yt+1,gt=yt+Q+1,Pt=gt+1;D>0?J.push(yt,gt,Mt,Mt,gt,Pt):J.push(yt,Mt,gt,Mt,Pt,gt)}let wt=new se;wt.setAttribute("position",new zt(dt,3)),wt.setAttribute("uv",new zt(j,2)),wt.setIndex(J),wt.computeVertexNormals(),o(t,wt,i.robeLapel,0,0,0,{cast:!0})}g(1),g(-1);{let D=[];for(let O=0;O<=10;O++){let K=(O/10-.5)*1.34,Q=7.02+Math.abs(K)*.05,k=x(Q)+.21;D.push(e(Math.sin(K)*k*f,Q,Math.cos(K)*k*d+.025))}h(i.robeTrim,D,.15,26,8,t,!0,.5)}{let D=[[x(2.66)+.08,2.66],[x(2.82)+.16,2.8],[x(2.98)+.17,2.96],[x(3.1)+.1,3.1]];u(i.robeTrim,D,46,{sx:f+.005,sz:d+.022,z:.01,uRepeat:6})}let M=[[3.08,.34],[3.16,.55],[3.12,.86],[2.98,1.26],[2.74,1.76],[2.42,2.3],[2.12,2.74],[2.06,2.88]];u(i.robeSkirt,M,52,{z:.18,sx:f+.02,sz:.62});for(let D of[-1,1])c(i.robeCloth,D*2,.84,.7,.84,.64,.96),h(i.robeCloth,[[D*1.35,1.52,1.5],[D*1.75,1.44,1.6],[D*2.15,1.28,1.56],[D*2.5,1.02,1.38]],.11,18,7,t,!0,.5),h(i.robeCloth,[[D*1.42,1.24,1.7],[D*1.85,1.16,1.78],[D*2.2,1,1.7],[D*2.48,.78,1.5]],.09,18,7,t,!0,.5);for(let D of[-1,1])h(i.robeSkirt,[[D*1.3,2.72,1.28],[D*1.66,2.1,1.52],[D*1.86,1.5,1.7],[D*1.78,1.08,1.86]],.085,18,7,t,!0,.5);{c(i.buddhaPale,.7,1.52,1.6,.64,.15,.44,{ry:-.5,rx:.02,rz:.08,hi:!0});for(let D=0;D<5;D++){let O=.42+D*.135,K=1.98-D*.058-Math.abs(D-1.5)*.015,Q=1.53-D*.008;c(i.buddhaPale,O,Q,K,.085,.1,.15,{ry:.5,rx:.08,lo:D>0})}h(i.malachite,[[.48,1.665,1.52],[.72,1.675,1.58],[.92,1.65,1.74]],.02,10,5,t,!1),c(i.buddhaPale,-.72,1.33,1.68,.54,.13,.42,{ry:.45,rx:.02,hi:!0});for(let D=0;D<4;D++)c(i.buddhaPale,-1+D*.12,1.32,2-D*.035,.08,.085,.12,{ry:-.45,lo:!0})}let b=e(-1.92,6.3,.06),_=e(-2.38,4.55,.56),H=e(-1.8,5.98,1.34);l(i.robeCloth,b,_,.55),c(i.robeCloth,_.x,_.y,_.z,.55,.53,.55),l(i.robeCloth,_,H,.44);{let D=H.clone().sub(_).normalize(),O=o(t,new jt(.52,.69,.46,24,1,!0),i.robeTrim,0,0,0,{});O.position.copy(H).addScaledVector(D,-.3),O.quaternion.setFromUnitVectors(n,D)}l(i.buddhaGold,H.clone().addScaledVector(H.clone().sub(_).normalize(),-.14),e(-1.72,6.34,1.46),.165);{let D=new Se;D.position.set(-1.64,6.52,1.49),D.rotation.set(-.08,.18,-.06,"YXZ"),t.add(D),o(D,Li("hi"),i.buddhaPale,0,0,0,{sx:.37,sy:.43,sz:.115}),o(D,Li("mid"),i.buddhaPale,-.02,.2,-.03,{sx:.33,sy:.26,sz:.14,rz:.04});let O=[.2,.07,-.06,-.19],K=[.46,.52,.48,.38],Q=[.06,.02,-.02,-.07],k=[];for(let j=0;j<4;j++){let J=e(O[j],.28,0),ft=e(O[j]+Q[j],.3+K[j],.07);k.push(J,ft),S(D,J,ft,.086,.05)}S(D,e(.29,-.1,.03),e(.54,.25,.09),.09,0);let dt=new ce(.2,.014,5,16,Math.PI*.62);dt.rotateZ(-.55),o(D,dt,i.malachite,-.02,0,.114,{rx:-.05,cast:!1})}function S(D,O,K,Q,k){let dt=K.clone().sub(O),j=dt.length(),J=new lt(new mi(Q,j,5,12),i.buddhaPale);if(J.position.copy(O).add(K).multiplyScalar(.5),J.quaternion.setFromUnitVectors(n,dt.normalize()),J.castShadow=!0,D.add(J),k){let ft=new lt(Li("lo"),i.buddhaPale);ft.position.copy(K),ft.scale.set(Q*.94,Q*1.05,Q*.94),D.add(ft)}return J}h(i.linen,[[-2.12,5.24,1.02],[-2.26,4.55,1.14],[-2.36,3.5,1.22],[-2.14,2.3,1.4],[-1.92,1.5,1.56]],.125,26,8,t,!0,.5),h(i.robeCloth,[[-2.36,4.7,.8],[-2.5,3.6,1.12],[-2.3,2.4,1.44],[-2.04,1.55,1.6]],.25,24,8,t,!0,.5);let L=e(1.92,6.3,.06),U=e(2.44,4.5,.5),w=e(2.04,2.88,1.36);l(i.robeCloth,L,U,.55),c(i.robeCloth,U.x,U.y,U.z,.55,.53,.55),l(i.robeCloth,U,w,.44);{let D=w.clone().sub(U).normalize(),O=o(t,new jt(.51,.66,.44,24,1,!0),i.robeTrim,0,0,0,{});O.position.copy(w).addScaledVector(D,-.28),O.quaternion.setFromUnitVectors(n,D)}l(i.buddhaGold,w.clone().addScaledVector(w.clone().sub(U).normalize(),-.12),e(1.92,2.44,1.54),.165);{let D=new Se;D.position.set(1.86,2,1.62),D.rotation.set(.42,-.14,.05,"YXZ"),t.add(D);let O=i.buddhaGrey;o(D,Li("hi"),O,0,0,0,{sx:.37,sy:.145,sz:.47});let K=[.2,.07,-.06,-.19];for(let Q=0;Q<4;Q++){let k=e(K[Q],-.01,.36),dt=e(K[Q]*1.12,-.13-(Q===1?.03:0),.82-Math.abs(Q-1.5)*.035),j=dt.clone().sub(k),J=j.length(),ft=new lt(new mi(.086,J,5,12),O);ft.position.copy(k).add(dt).multiplyScalar(.5),ft.quaternion.setFromUnitVectors(n,j.normalize()),ft.castShadow=!0,D.add(ft);let ot=new lt(Li("lo"),O);ot.position.copy(dt),ot.scale.setScalar(.086),D.add(ot)}{let Q=e(-.3,0,.1),k=e(-.56,-.05,.46),dt=k.clone().sub(Q),j=dt.length(),J=new lt(new mi(.095,j,5,12),O);J.position.copy(Q).add(k).multiplyScalar(.5),J.quaternion.setFromUnitVectors(n,dt.normalize()),J.castShadow=!0,D.add(J)}}h(i.robeCloth,[[2.5,4.3,.95],[2.62,3.2,1.15],[2.48,2.2,1.35],[2.25,1.58,1.5]],.23,22,8,t,!0,.5),h(i.linen,[[2.42,4.1,1.08],[2.54,3.1,1.27],[2.4,2.2,1.44],[2.2,1.62,1.57]],.095,20,7,t,!0,.5),o(t,new jt(.56,.8,1.08,24),i.buddhaGold,0,7.68,.07,{sx:1,sy:1,sz:.92});for(let D=0;D<3;D++){let O=new ce(.68-D*.02,.04,6,22,2.2);O.rotateZ(Math.PI/2-1.1),O.rotateX(Math.PI/2-.16),o(t,O,i.buddhaDeep,0,7.46+D*.17,.05+D*.01,{cast:!1})}let v=new Se;v.position.set(0,8.88,.2),v.scale.set(1.1,1.1,1.1),t.add(v);let F=(D,O,K,Q,k,dt,j,J={})=>o(v,Li(J.hi?"hi":J.lo?"lo":"mid"),D,O,K,Q,{...J,sx:k,sy:dt,sz:j});o(v,Li("hi"),i.buddhaGold,0,.02,0,{sx:.95,sy:1.06,sz:.92}),o(v,Li("mid"),i.buddhaGold,0,-.36,.05,{sx:.83,sy:.68,sz:.72}),F(i.buddhaGold,0,-.76,.34,.4,.2,.27);for(let D of[-1,1]){let O=Math.PI*.78,K=new ce(.3,.04,8,20,O);K.rotateZ(Math.PI/2-O/2),o(v,K,i.malachite,D*.37,.205,.834,{rx:-.2,rz:D*.1,ry:D*-.18})}{let D=new wn({color:"#f4ead2",roughness:.34,metalness:.1,emissive:new Dt("#fff0cc"),emissiveIntensity:.55});F(D,0,.268,.89,.062,.062,.034);let O=new ce(.084,.02,6,20);o(v,O,i.malachite,0,.268,.88,{cast:!1})}for(let D of[-1,1]){F(i.eyeWhite,D*.36,.034,.862,.156,.04,.044),F(i.pupil,D*.353,.03,.895,.044,.034,.022);let O=Math.PI*.86,K=new ce(.172,.04,8,20,O);K.rotateZ(Math.PI/2-O/2),o(v,K,i.buddhaGold,D*.36,.046,.86,{rx:-.22,ry:D*-.16})}{let D=new mi(.066,.2,4,12);o(v,D,i.buddhaGold,0,.1,.868,{rx:-.26}),F(i.buddhaGold,0,-.1,.91,.098,.088,.092);for(let O of[-1,1])F(i.buddhaGold,O*.095,-.128,.868,.064,.052,.062);F(i.buddhaGold,0,.27,.86,.06,.11,.06)}h(i.lipRed,[[-.205,-.44,.886],[-.11,-.418,.904],[0,-.408,.912],[.11,-.418,.904],[.205,-.44,.886]],.03,20,7,v,!0,.5),F(i.lipRed,0,-.474,.9,.15,.056,.06),h(i.buddhaDeep,[[-.18,-.455,.898],[-.08,-.45,.914],[0,-.448,.92],[.08,-.45,.914],[.18,-.455,.898]],.012,18,5,v,!1,.5);for(let D of[-1,1])h(i.malachite,[[D*.2,-.4,.898],[D*.29,-.386,.884],[D*.37,-.415,.855],[D*.42,-.466,.825],[D*.432,-.52,.806]],.021,20,6,v,!0,.5);h(i.malachite,[[0,-.54,.898],[.012,-.59,.892],[.03,-.632,.874],[.022,-.668,.856],[0,-.682,.85],[-.014,-.66,.854]],.021,18,6,v,!0,.5);for(let D of[-1,1])F(i.buddhaGold,D*.99,-.14,0,.155,.64,.23),F(i.buddhaGold,D*.95,.36,-.01,.13,.24,.18),F(i.buddhaDeep,D*1.045,-.12,.125,.045,.3,.05,{lo:!0}),F(i.buddhaGold,D*.975,-.68,.02,.15,.2,.17),o(v,new ce(.14,.04,8,18),i.buddhaPale,D*.975,-.91,.045,{ry:D*.3});o(v,new xe(1,36,18,0,Math.PI*2,0,.88),i.hairBlue,0,.07,-.01,{sx:.985,sy:1.09,sz:.955}),o(v,new xe(1,28,16,Math.PI,Math.PI,0,1.95),i.hairBlue,0,.07,-.01,{sx:.985,sy:1.09,sz:.955});{let D=[],O=(Mt,gt,Pt)=>D.push(e(Mt,gt,Pt)),dt=.09000000000000001,j=[[.18,5],[.42,10],[.65,15],[.87,20],[1.1,24],[1.34,24],[1.58,22],[1.8,18]];for(let[Mt,gt]of j)for(let Pt=0;Pt<gt;Pt++){let Ft=(Pt+(Mt>1.1?.5:0))/gt*Math.PI*2,kt=Math.cos(Ft);Mt>.95&&kt>.24||Mt>1.55&&kt>-.2||O(Math.sin(Mt)*Math.sin(Ft)*.99682,.07+Math.cos(Mt)*1.10308,Math.sin(Mt)*Math.cos(Ft)*.96646-.01)}let J=0,ft=1.5,ot=-.02,wt=.52;for(let[Mt,gt]of[[.22,4],[.6,8],[.95,11],[1.3,12]])for(let Pt=0;Pt<gt;Pt++){let Ft=Pt/gt*Math.PI*2+Mt;Mt>1.15&&Math.cos(Ft)>.35||O(J+Math.sin(Mt)*Math.sin(Ft)*wt*1.03,ft+Math.cos(Mt)*wt*1.04,ot+Math.sin(Mt)*Math.cos(Ft)*wt*1.03)}let Tt=Cf||(Cf=new xe(.1,8,6)),ct=new Je(Tt,i.hairBlue,D.length);D.forEach((Mt,gt)=>{r.compose(Mt,s.identity(),a.set(1,.86,.92)),ct.setMatrixAt(gt,r)}),ct.castShadow=!1,ct.receiveShadow=!0,v.add(ct),F(i.hairBlue,J,ft,ot,wt,wt*1.04,wt,{hi:!0}),o(v,new ce(.42,.036,8,26),i.buddhaPale,0,1.34,-.02,{rx:Math.PI/2-.1}),F(i.gemRed,0,1.3,.43,.118,.128,.086,{hi:!0});let yt=new ce(.126,.026,6,20);o(v,yt,i.buddhaPale,0,1.3,.45,{rx:-.36,cast:!1})}return t}var Oa=new Kt,ka=new ae,uv=new A,dv=new A,p_=new Dt;function If({M:i,solid:t,sectors:e,addBox:n,addPlane:s,addColumn:r,unitPlaneGeo:a,facePoint:o,kit:c}){let l=t,h=c.set,u=c.atomObject,f=nt=>(Math.round(Math.atan2(nt.elements[12],nt.elements[14])/(Math.PI/4))%8+8)%8,d=[],p={},x=(()=>{let nt=777;return()=>(nt=nt*1103515245+12345>>>0,nt/4294967296)})();function m(nt,q,Y=.1,E=!0){let et=[],z=[],ht=[];for(let Rt=0;Rt<8;Rt++){let Et=Rt*Math.PI/4,T=Math.sin(Et),y=Math.cos(Et),I=Math.cos(Et),N=-Math.sin(Et),R=nt*Qt,C=[T*nt-I*R,q,y*nt-N*R],V=[T*nt+I*R,q,y*nt+N*R],W=[0,q,0],B=E?[W,C,V]:[W,V,C],Z=et.length/3;for(let G of B)et.push(...G),z.push(G[0]*Y,G[2]*Y);ht.push(Z,Z+1,Z+2)}let vt=new se;return vt.setAttribute("position",new zt(et,3)),vt.setAttribute("uv",new zt(z,2)),vt.setIndex(ht),vt.computeVertexNormals(),vt}function g(nt,q,Y,E=.1,et=!0){let z=[],ht=[],vt=[];for(let Et=0;Et<8;Et++){let T=Et*Math.PI/4,y=Math.sin(T),I=Math.cos(T),N=Math.cos(T),R=-Math.sin(T),C=nt*Qt,V=q*Qt,W=[[y*q-N*V,Y,I*q-R*V],[y*q+N*V,Y,I*q+R*V],[y*nt+N*C,Y,I*nt+R*C],[y*nt-N*C,Y,I*nt-R*C]],B=z.length/3;for(let Z of W)z.push(...Z),ht.push(Z[0]*E,Z[2]*E);et?vt.push(B,B+3,B+2,B,B+2,B+1):vt.push(B,B+2,B+3,B,B+1,B+2)}let Rt=new se;return Rt.setAttribute("position",new zt(z,3)),Rt.setAttribute("uv",new zt(ht,2)),Rt.setIndex(vt),Rt.computeVertexNormals(),Rt}function M(nt,q,Y,E,et=.2,z=.5,ht=!1){let vt=[],Rt=[],Et=[];for(let y=0;y<8;y++){let I=y*Math.PI/4,N=Math.sin(I),R=Math.cos(I),C=Math.cos(I),V=-Math.sin(I),W=nt*Qt,B=q*Qt,Z=[[N*nt-C*W,Y,R*nt-V*W],[N*nt+C*W,Y,R*nt+V*W],[N*q+C*B,E,R*q+V*B],[N*q-C*B,E,R*q-V*B]],G=vt.length/3;for(let st of Z)vt.push(...st);Rt.push(0,0,2*W*et,0,2*B*et,(E-Y)*z,0,(E-Y)*z),ht?Et.push(G,G+2,G+1,G,G+3,G+2):Et.push(G,G+1,G+2,G,G+2,G+3)}let T=new se;return T.setAttribute("position",new zt(vt,3)),T.setAttribute("uv",new zt(Rt,2)),T.setIndex(Et),T.computeVertexNormals(),T}function b(nt,q,Y,E,et=.22,z=.26,ht=.22){for(let vt=0;vt<8;vt++)n(nt,q,Y*Qt*2+.05,z,ht,vt*Math.PI/4,Y,0,E);return nt}function _(nt,q,Y,E,et,z,ht=.24,vt=.28){let Rt=new lt(new pe(1,1,1),q);return Rt.scale.set(ht,vt,et-E),o(Y,(E+et)/2,0,z,Rt.position),Rt.rotation.y=Y,Rt.castShadow=!0,Rt.receiveShadow=!0,nt.add(Rt),Rt}function H(nt,q,Y,E,et){let z=E.clone().sub(Y),ht=z.length(),vt=new jt(et,et,ht,7,1),Rt=new lt(vt,q);return Rt.position.copy(Y).add(E).multiplyScalar(.5),Rt.quaternion.setFromUnitVectors(new A(0,1,0),z.normalize()),Rt.castShadow=!0,nt.add(Rt),Rt}let S=De,L=ue.corridorCeilY,U=ue.outerWallOuterA,w=ue.outerWallInnerA,v=ue.corridorInnerA,F=ue.innerShrineA;h("f1","interior","floor");let D=new lt(m(U-.05,S+.012,.06,!0),i.woodFloor);D.receiveShadow=!0,l.add(D);{let nt=new lt(new Ke(ue.southDoorW+.9,v*2+.2),i.stoneFineRepeat(2,5));nt.rotation.x=-Math.PI/2,nt.position.set(0,S+.02,0),nt.receiveShadow=!0,l.add(nt)}{h("f1","interior","ceiling");let nt=new lt(g(w+.12,v-.02,L,.11,!1),i.ceilingWood);nt.receiveShadow=!0,l.add(nt),b(l,i.beam,w-.02,L-.12,.24,.28,.22),b(l,i.beam,v+.1,L-.12,.22,.26,.2);for(let q=0;q<8;q++)_(l,i.beam,q*Math.PI/4,v,w,L-.1,.24,.24);for(let q=0;q<8;q++){let Y=q*Math.PI/4,E=v*Qt;for(let et of[-E,0,E]);}}h("f1","interior","corridorWall");for(let nt=0;nt<8;nt++){let q=nt*Math.PI/4,Y=w*Qt;n(l,i.beam,Y*2,.2,.16,q,w-.04,0,S+1.35,{cast:!1}),n(l,i.beam,Y*2,.24,.18,q,w-.04,0,L-.42,{cast:!1}),n(l,i.railing,Y*2-.5,1.15,.1,q,w-.04,0,S+.72,{cast:!1}),n(l,i.jamb,Y*2-.62,2.5,.08,q,w-.1,0,S+2.68,{cast:!1});for(let E of[-Y/3,0,Y/3])n(l,i.beam,.16,2.55,.12,q,w-.12,E,S+2.68,{cast:!1});n(l,i.beam,Y*2-.56,.16,.13,q,w-.12,0,S+3.98,{cast:!1}),n(l,i.railing,Y*2-.56,.14,.12,q,w-.12,0,S+2.3,{cast:!1})}{h("f1","interior","lantern");let nt=new wn({color:"#ffb159",emissive:new Dt("#ff8d2f"),emissiveIntensity:2.4,roughness:.6}),q=[];for(let Y of[Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75])q.push(new A(Math.sin(Y)*9.15,L-1.55,Math.cos(Y)*9.15));q.push(new A(0,L-1.45,9.2));for(let Y of q){let E=new lt(new jt(.025,.025,1,5),i.iron);E.position.set(Y.x,Y.y+.75,Y.z),l.add(E);let et=new lt(new jt(.2,.24,.5,8),nt);et.position.copy(Y),l.add(et);let z=new lt(new Sn(.3,.18,8),i.beam);z.position.set(Y.x,Y.y+.33,Y.z),l.add(z);let ht=new lt(new Sn(.26,.16,8),i.beam);ht.rotation.x=Math.PI,ht.position.set(Y.x,Y.y-.32,Y.z),l.add(ht)}}let O=(v+F)/2,K=v-F,Q=L+.02,k=ue.shrineWallTopY;for(let nt=0;nt<8;nt++){h("f1","interior","shrineWall");let q=nt*Math.PI/4,Y=O*Qt,E=K,et=nt===0||nt===4,z=ue.innerDoorW,ht=ue.innerDoorH,vt=k-S;if(et){for(let T of[-1,1]){let y=T*z/2,I=T*Y,N=Math.abs(I-y),R=n(l,i.plasterInner,N,vt,E,q,O,(y+I)/2,S+vt/2);R.castShadow=!0}let Rt=vt-ht-.2,Et=n(l,i.plasterInner,z+.1,Rt,E,q,O,0,S+ht+.2+Rt/2);Et.castShadow=!0;for(let T of[-1,1])n(l,i.beam,.26,ht+.12,E+.16,q,O,T*(z/2+.11),S+ht/2+.08);n(l,i.beam,z+.5,.3,E+.16,q,O,0,S+ht+.16),n(l,i.jamb,.09,ht,E+.04,q,O,-z/2-.01,S+ht/2,{cast:!1}),n(l,i.jamb,.09,ht,E+.04,q,O,z/2+.01,S+ht/2,{cast:!1}),n(l,i.railing,.28,ht,E+.05,q,O,-z/2-.24,S+ht/2,{cast:!1}),n(l,i.railing,.28,ht,E+.05,q,O,z/2+.24,S+ht/2,{cast:!1})}else{let Rt=n(l,i.plasterInner,Y*2,vt,E,q,O,0,S+vt/2);Rt.castShadow=!0;let Et=F*Qt;n(l,i.beam,Et*2-.1,1,.12,q,F-.04,0,S+.52,{cast:!1}),n(l,i.railing,Et*2-.5,.8,.08,q,F-.01,0,S+.52,{cast:!1}),n(l,i.beam,Et*2,.2,.2,q,F-.04,0,S+1.1,{cast:!1})}}{h("f1","interior","mural");let nt=[4,3,2,5,6,7],q=0;for(let Y of[1,2,3,5,6,7]){let E=Y*Math.PI/4,et=S+3.25,z=4.9,ht=4.05,vt=s(l,i.murals[q],z,ht,E,v+.025,0,et);vt.receiveShadow=!0,n(l,i.beam,z+.24,.15,.18,E,v+.05,0,et+ht/2+.08,{cast:!1}),n(l,i.beam,z+.24,.15,.2,E,v+.06,0,et-ht/2-.08,{cast:!1}),n(l,i.beam,.15,ht+.2,.18,E,v+.05,-z/2-.08,et,{cast:!1}),n(l,i.beam,.15,ht+.2,.18,E,v+.05,z/2+.08,et,{cast:!1}),q++}}{h("f1","interior","mural");for(let[nt,q]of[[0,0],[4,1]]){let Y=nt*Math.PI/4;for(let E of[-1,1]){let et=E*(ue.innerDoorW/2+.98),z=s(l,i.murals[(q*2+(E>0?1:0))%6],1.86,4.2,Y,v+.03,et,S+3.05,{ry:0});z.receiveShadow=!0,n(l,i.beam,2.06,.14,.14,Y,v+.05,et,S+5.18,{cast:!1}),n(l,i.beam,2.06,.16,.16,Y,v+.05,et,S+.88,{cast:!1}),n(l,i.beam,.14,4.42,.14,Y,v+.05,et-.98,S+3.05,{cast:!1}),n(l,i.beam,.14,4.42,.14,Y,v+.05,et+.98,S+3.05,{cast:!1})}}}h("f1","interior","mural"),[1,2,3,5,6,7].forEach((q,Y)=>{let E=q*Math.PI/4,et=s(l,i.murals[Y],3.72,4.35,E,F-.015,0,S+3.72,{ry:Math.PI});et.receiveShadow=!0,n(l,i.beam,3.94,.16,.16,E,F-.05,0,S+5.94,{cast:!1}),n(l,i.beam,3.94,.2,.2,E,F-.05,0,S+1.5,{cast:!1})});{h("f1","column","shrine");let nt=F*nn;for(let q=0;q<8;q++){let Y=(q+.5)*Math.PI/4;r(Math.sin(Y)*nt,Math.cos(Y)*nt,S+.02,k-S-.02,.42)}}{h("f1","interior","caisson");let nt=4.72,q=k,Y=ue.domeBaseY,E=new lt(M(nt,nt,q,Y,.24,.25,!0),i.frieze);E.receiveShadow=!0,l.add(E);let et=E.geometry.attributes.uv;for(let z=0;z<et.count;z++)et.setX(z,et.getX(z)*3.2);et.needsUpdate=!0,b(l,i.beam,5,q+.1,.26,.24,.62),b(l,i.beam,4.95,Y-.12,.26,.28,.62);for(let z=0;z<8;z++){let ht=(z+.5)*Math.PI/4,vt=4.72*nn;r(Math.sin(ht)*vt,Math.cos(ht)*vt,q,Y-q,.24)}}{let nt=ue.domeBaseY,q=ue.domeTopY,Y=4.74,E=.62,et=7;for(let Rt=0;Rt<et;Rt++){let Et=Rt/et,T=(Rt+1)/et,y=Math.pow(Et,1.05),I=Math.pow(T,1.05),N=Ce.lerp(Y,E,y),R=Ce.lerp(Y,E,I),C=Ce.lerp(nt,q,Et),V=Ce.lerp(nt,q,T);for(let W=0;W<8;W++){let B=W*Math.PI/4,Z=Math.sin(B),G=Math.cos(B),st=Math.cos(B),ut=-Math.sin(B),at=N*Qt,rt=R*Qt,Ct=[[Z*N-st*at,C,G*N-ut*at],[Z*N+st*at,C,G*N+ut*at],[Z*R+st*rt,V,G*R+ut*rt],[Z*R-st*rt,V,G*R-ut*rt]],Lt=[],Nt=[],X=[0,1,2,0,2,3];for(let bt of Ct)Lt.push(...bt);Nt.push(0,Rt*.3,1.4,Rt*.3,1.4,(Rt+1)*.3,0,(Rt+1)*.3);let St=new se;St.setAttribute("position",new zt(Lt,3)),St.setAttribute("uv",new zt(Nt,2)),St.setIndex(X),St.computeVertexNormals();let pt=new lt(St,i.caisson);pt.receiveShadow=!0,l.add(pt)}if(b(l,(Rt%2,i.beam),R,V,.12,.16,.14),Rt<et-1){let W=N*nn,B=R*nn}}let z=new lt(m(E+.12,q-.02,.9,!1),i.caissonCenter);l.add(z);let ht=new lt(new xe(.34,16,12),i.goldBright);ht.position.set(0,q-.85,0),l.add(ht);let vt=new lt(new Sn(.24,.5,8),i.goldDeep);vt.position.set(0,q-.4,0),l.add(vt)}let dt=new Se;u(dt,"f1","shrine","altar");{let nt=[{a:3.05,y0:S,y1:S+.34,mat:i.goldDeep},{a:2.62,y0:S+.34,y1:S+.86,mat:i.redLacquer},{a:2.96,y0:S+.86,y1:S+1.2,mat:i.goldDeep},{a:3.08,y0:S+1.2,y1:S+1.42,mat:i.lotus}];for(let et of nt){let z=new lt(M(et.a,et.a,et.y0,et.y1,.12,.7,!1),et.mat);z.castShadow=z.receiveShadow=!0,dt.add(z)}for(let et=0;et<8;et++){let z=et*Math.PI/4;n(dt,i.goldBright,2.62*Qt*2*.72,.3,.1,z,2.62+.02,0,S+.6),n(dt,i.gold,.22,.56,.22,z,2.6,2.62*Qt,S+.6)}let q=new xe(1,12,10);q.scale(.46,1.08,.24);let Y=[{n:24,r:2.56,y:S+1.72,tilt:.95,sc:1.04,mat:i.lotus},{n:20,r:2.08,y:S+1.98,tilt:.7,sc:.9,mat:i.gold},{n:16,r:1.55,y:S+2.14,tilt:.42,sc:.75,mat:i.lotus}];for(let et of Y){let z=new Je(q,et.mat,et.n);for(let ht=0;ht<et.n;ht++){let vt=ht/et.n*Math.PI*2;ka.setFromEuler(new Be(et.tilt,vt,0,"YXZ")),Oa.compose(new A(Math.sin(vt)*et.r,et.y,Math.cos(vt)*et.r),ka,new A(et.sc,et.sc,et.sc)),z.setMatrixAt(ht,Oa)}z.castShadow=!0,z.receiveShadow=!0,dt.add(z)}let E=new lt(m(2.75,S+1.82,.3,!0),i.goldDeep);E.receiveShadow=!0,dt.add(E)}let j=S+1.85,J=Pf(i);J.position.set(0,j,-.15),J.scale.set(.97,.88,.97),u(J,"f1","shrine","buddha");{let nt=new Yn(16767392,1.1,5,2);nt.position.set(0,j+8.2,2.4),l.add(nt),p.urna=nt}{h("f1","shrine","mandorla");let nt=new lt(new Ke(8.2,11.2),i.mandorla);nt.position.set(0,S+5.9,-2.32),nt.receiveShadow=!1,l.add(nt);let q=new lt(new ce(3.8,.12,6,40),i.goldDeep);q.position.set(0,S+5.9,-2.24),q.scale.set(.92,1.16,1),l.add(q)}{h("f1","shrine","table");let nt=2.85,q=new lt(new pe(2.7,.16,.82),i.redLacquer);q.position.set(0,S+.98,nt),q.castShadow=!0,l.add(q);let Y=new lt(new pe(2.4,.5,.12),i.goldDeep);Y.position.set(0,S+.68,nt+.34),l.add(Y);for(let et of[-1.05,1.05])for(let z of[-.28,.28]){let ht=new lt(new pe(.14,.94,.14),i.redLacquer);ht.position.set(et,S+.47,nt+z),l.add(ht)}let E=new lt(new jt(.32,.42,.36,12),i.bronze);E.position.set(0,S+1.26,nt),l.add(E);for(let et=0;et<3;et++){let z=et*Math.PI*2/3,ht=new lt(new jt(.045,.03,.2,6),i.bronzeDark);ht.position.set(Math.sin(z)*.26,S+1.04,nt+Math.cos(z)*.26),l.add(ht)}for(let et of[-1,1]){let z=new lt(new ce(.1,.03,5,10),i.bronzeDark);z.position.set(et*.34,S+1.46,nt),l.add(z)}for(let et of[-1.15,1.15]){let z=new lt(new jt(.045,.11,1.25,8),i.goldDeep);z.position.set(et,S+1.68,nt-.08),l.add(z);let ht=new lt(new jt(.2,.13,.07,12),i.goldBright);ht.position.set(et,S+2.32,nt-.08),l.add(ht);let vt=new lt(new jt(.06,.065,.42,10),i.candle);vt.position.set(et,S+2.56,nt-.08),l.add(vt);let Rt=new lt(new xe(.065,8,6),i.flame);Rt.scale.set(1,2.1,1),Rt.position.set(et,S+2.84,nt-.08),l.add(Rt);let Et=new lt(new xe(.17,8,6),new Mn({color:"#ffb14e",transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}));Et.position.copy(Rt.position),l.add(Et)}for(let et of[-2.1,2.1]){let z=new lt(new jt(.06,.14,2.4,8),i.goldDeep);z.position.set(et,S+1.2,2.4),l.add(z);let ht=new lt(new jt(.34,.2,.1,12),i.gold);ht.position.set(et,S+2.45,2.4),l.add(ht);for(let vt of[-.16,0,.16]){let Rt=new lt(new jt(.05,.055,.36,8),i.candle);Rt.position.set(et+vt,S+2.68,2.4+(vt===0?.12:-.04)),l.add(Rt);let Et=new lt(new xe(.055,8,6),i.flame);Et.scale.set(1,2,1),Et.position.set(et+vt,S+2.92,2.4+(vt===0?.12:-.04)),l.add(Et)}}}{let nt=new Yn(16773340,44,26,2);nt.position.set(0,S+6.9,4.1),l.add(nt),p.shrine=nt;let q=new Yn(16771276,32,15,2);q.position.set(0,L-1.4,8.4),l.add(q),p.corridor=q;let Y=new Yn(16769732,10,10,2);Y.position.set(0,S+3.1,4.3),l.add(Y),p.altar=Y;let E=new Yn(16771276,24,15,2);E.position.set(0,L-1.5,-7.6),l.add(E),p.corridorN=E;let et=new Yn(16770760,16,12,2);et.position.set(0,S+8.9,-.5),l.add(et),p.dome=et}let ft=new Map;function ot(nt,q,Y=.085){let E=q.clone().sub(nt),et=E.length();ka.setFromUnitVectors(new A(0,0,1),E.clone().normalize()),Oa.compose(nt.clone().add(q).multiplyScalar(.5),ka,new A(Y,Y,et));let z=c.cur;ft.has(z.key)||ft.set(z.key,{atom:z,mats:[],tints:[]});let ht=ft.get(z.key);ht.mats.push(Oa.clone()),ht.tints.push(.82+x()*.3)}let wt=new Kt,Tt=new ae,ct=new Be,yt=new A,Mt=new A;function gt(nt,q,Y={}){let E=nt,et=new Map,z=(Et,T,y,I,N,R=1,C=1,V=1,W=0,B=0,Z=0)=>{ct.set(W,B,Z),Tt.setFromEuler(ct),wt.compose(yt.set(y,I,N),Tt,Mt.set(R,C,V));let G=Et.clone();G.applyMatrix4(wt),et.has(T)||et.set(T,[]),et.get(T).push(G)},ht=new xe(1,14,10),vt=new mi(1,1,4,10);z(new jt(E*.3,E*.36,E*.08,16),i.lotusClay,0,E*.04,0);for(let Et=0;Et<2;Et++){let T=Et?10:12,y=E*(.33-Et*.055),I=E*(.065+Et*.07),N=E*(.088-Et*.012);for(let R=0;R<T;R++){let C=(R+Et*.5)/T*Math.PI*2;z(ht,Et?i.lotus:i.lotusClay,Math.cos(C)*y,I,Math.sin(C)*y,N,N*.5,N*.62,.55,-C,0)}}z(ht,q,0,E*.33,E*.02,E*.36,E*.12,E*.25);for(let Et of[-1,1])z(ht,q,Et*E*.27,E*.33,E*.06,E*.16,E*.1,E*.2);z(ht,q,0,E*.55,0,E*.235,E*.23,E*.17);for(let Et of[-1,1])z(ht,q,Et*E*.2,E*.66,0,E*.115,E*.1,E*.1);for(let Et of[-1,1])z(vt,q,Et*E*.265,E*.565,E*.02,E*.06,E*.1,E*.06,.15,0,-Et*.28),z(vt,q,Et*E*.2,E*.425,E*.155,E*.052,E*.09,E*.052,1.25,Et*.55,0);z(new ce(E*.21,E*.026,6,20),i.malachite,0,E*.455,0,1,.74,1,Math.PI/2,0,0),z(new ce(E*.212,E*.03,6,16,Math.PI*.9),i.lotus,-E*.005,E*.59,0,1,.72,1,Math.PI/2,0,.8),z(new jt(E*.045,E*.055,E*.08,10),q,0,E*.77,0),z(ht,Y.goldFace?i.clayGold:q,0,E*.855,E*.012,E*.105,E*.118,E*.1),z(ht,i.hair,0,E*.9,0,E*.108,E*.088,E*.102),Y.goldFace?z(ht,i.clayGold,0,E*.975,0,E*.045,E*.05,E*.045):z(new jt(E*.034,E*.068,E*.06,10),i.lotusClay,0,E*.972,0),ht.dispose(),vt.dispose();let Rt=new Se;for(let[Et,T]of et){let y=T.length===1?T[0]:Ii(T,!1);T.length>1&&T.forEach(N=>N.dispose());let I=new lt(y,Et);I.castShadow=!0,I.receiveShadow=!0,Rt.add(I)}return Rt}for(let nt=1;nt<=4;nt++){let q=Le[nt],Y="f"+(nt+1),E=q.floorY,et=q.apothem,z=q.bodyH,ht=E+z,vt=et*.58;h(Y,"interior","floor");let Rt=new lt(m(et-.22,E+.035,.07,!0),i.woodFloor);Rt.receiveShadow=!0,l.add(Rt);let Et=new lt(m(et-.2,ht+.02,.5,!1),i.ceilingWood);Et.receiveShadow=!1,l.add(Et);for(let B=0;B<8;B++){let Z=B*Math.PI/4;n(l,i.beam,(et-.3)*Qt*2,.2,.22,Z,et-.32,0,ht-.08,{cast:!1})}h(Y,"column","inner");for(let B=0;B<8;B++){let Z=(B+.5)*Math.PI/4,G=vt*nn;r(Math.sin(Z)*G,Math.cos(Z)*G,E+.04,z-.04,.3)}h(Y,"interior","beam");for(let B=0;B<8;B++){let Z=B*Math.PI/4;n(l,i.beam,vt*Qt*2,.24,.22,Z,vt,0,ht-.16),_(l,i.beam,Z,vt,et-.15,ht-.2,.22,.26)}h(Y,"interior","shrine");let T=new Se;T.position.set(0,E+.05,0),l.add(T);let y=nt===4?3.5:nt===3?2.9:nt===2?3:2.9,I=y*.74,N=nt===4?.6:.44,R=new lt(new jt(y*.48,y*.52,N,nt===2?8:16),i.frameRed);R.position.y=N/2,R.castShadow=!0,R.receiveShadow=!0,T.add(R);let C=new lt(new jt(y*.5,y*.5,.07,nt===2?8:16),i.clayPale);C.position.y=N+.035,T.add(C);let V=gt(I,i.clayPale,{goldFace:nt===4});V.position.y=N+.07,T.add(V);let W=nt===4?8:nt===3||nt===2?4:5;for(let B=0;B<W;B++){let Z=B/W*Math.PI*2+(nt===4?.2:0)+(nt===1?Math.PI/W:0),G=nt===4?2.25:1.72,st=gt(I*(nt===1?.5:.44),i.clayPale,{});st.position.set(Math.sin(Z)*G,.02,Math.cos(Z)*G),st.rotation.y=Z+Math.PI,T.add(st)}{let B=new Yn(16770760,8,Math.max(16,et*2.6),2);B.position.set(0,E+Math.min(2.3,z*.68),et*.12+.4),l.add(B),p["upper"+nt]=B}d.push({type:"ming",level:nt+1,label:`${["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94"][nt]}\u5C42\u660E\u5C42`,sub:["","\u4E00\u4F5B\u4E8C\u83E9\u8428 \xB7 \u65B9\u5F62\u575B\u5EA7","\u56DB\u65B9\u4F5B \xB7 \u516B\u89D2\u575B\u5EA7","\u91CA\u8FE6\u4E0E\u6587\u6B8A\u666E\u8D24 \xB7 \u8FBD\u5851","\u6BD7\u5362\u906E\u90A3\u4F5B\u4E0E\u516B\u5927\u83E9\u8428"][nt],anchor:new A(0,E+z*.52,et*.35)})}d.push({type:"ming",level:1,label:"\u4E00\u5C42\u660E\u5C42",sub:"\u91CA\u8FE6\u725F\u5C3C\u5750\u50CF \xB7 \u901A\u9AD8\u7EA6 11 \u7C73",anchor:new A(0,S+5.4,4.2)}),d.push({type:"base",label:"\u53F0\u57FA",sub:"\u4E0B\u5C42\u65B9\u53F0 40 m \xB7 \u4E0A\u5C42\u516B\u89D2\u5BF9\u8FB9 35.47 m",anchor:new A(-23.5,7.6,10.5)});for(let nt=1;nt<=4;nt++){let q="f"+(nt+1);h(q,"dark","brace");let Y=Le[nt].apothem+.18,E=Y*.6,et=Le[nt].floorY-.28,z=et-1.35,ht=Y*nn,vt=E*nn;for(let Et=0;Et<8;Et++){let T=Et*Math.PI/4,y=Y*Qt,I=E*Qt,N=y*.82,R=I*.82,C=o(T,Y,-N,z),V=o(T,Y,N,z),W=o(T,Y,-N,et),B=o(T,Y,N,et);ot(C,B,.09),ot(V,W,.09);let Z=o(T,E,-R,z),G=o(T,E,R,z),st=o(T,E,-R,et),ut=o(T,E,R,et);ot(Z,ut,.075),ot(G,st,.075),ot(o(T,E,-R,z),o(T,Y,0,et),.075),ot(o(T,E,R,z),o(T,Y,0,et),.075),ot(o(T,Y,-N*.8,z),o(T,E,0,et),.075),ot(o(T,Y,N*.8,z),o(T,E,0,et),.075)}h(q,"dark","column");for(let Et=0;Et<8;Et++){let T=(Et+.5)*Math.PI/4;r(Math.sin(T)*ht,Math.cos(T)*ht,z,et-z,.26),r(Math.sin(T)*vt,Math.cos(T)*vt,z,et-z,.24)}let Rt=["\u4E8C\u5C42\u5E73\u5EA7 \xB7 \u85FB\u4E95\u7A7F\u5C42","\u4E09\u5C42\u5E73\u5EA7 \xB7 \u659C\u6491\u6210\u7F51","\u56DB\u5C42\u5E73\u5EA7 \xB7 \u53C9\u67F1\u54AC\u5408","\u4E94\u5C42\u5E73\u5EA7 \xB7 \u4E24\u8DF3\u4E94\u94FA\u4F5C"];d.push({type:"an",level:nt,label:`\u6697\u5C42 \xB7 ${["\u4E00","\u4E8C","\u4E09","\u56DB"][nt-1]}`,sub:Rt[nt-1],anchor:new A(0,(z+et)/2,Y*.6)})}{let nt=new jt(1,1,1,6,1);nt.rotateX(Math.PI/2);for(let q of ft.values()){let Y=new Je(nt,i.bracketAged,q.mats.length),E=[];q.mats.forEach((et,z)=>{Y.setMatrixAt(z,et),Y.setColorAt(z,p_.setRGB(q.tints[z],q.tints[z]*.95,q.tints[z]*.9)),E.push(f(et))}),Y.castShadow=!1,Y.receiveShadow=!0,c.registerInst(Y,q.mats,E),q.atom.group.add(Y)}}let Pt=!1;function Ft(nt){Pt=nt}function kt(nt,q){let Y=1+Math.sin(nt*7.3)*.04+Math.sin(nt*13.7)*.025;p.altar&&(p.altar.intensity=(Pt?14:12)*Y),p.urna&&(p.urna.intensity=1.05+Math.sin(nt*3.1)*.14)}return{group:null,lights:p,cutLabels:d,setCutaway:Ft,update:kt}}function Lf(i){let t=new Map,e=new Se;e.name="fx",i.add(e);let n=[],s=[],r=[0,1,2],a=new Kt().makeScale(0,0,0),o=new Kt,c={atoms:t,fx:e,cur:null,cutaway:!1,HIDDEN:r,isHiddenSec(h){return c.cutaway&&r.includes(h)}},l=(h,u,f,d)=>`${h}|${u}|${f}|${d||"a"}`;return c.ensure=(h,u,f,d)=>{let p=l(h,u,f,d),x=t.get(p);return x||(x={key:p,layer:h,part:u,unit:f,sub:d||"a",kind:"group",group:new Se},x.group.name="atom:"+p,i.add(x.group),t.set(p,x)),x},c.set=(h,u,f,d)=>{let p=c.ensure(h,u,f,d);return c.cur=p,p.group},c.atomObject=(h,u,f,d,p)=>{let x=l(u,f,d,p),m={key:x,layer:u,part:f,unit:d,sub:p||"a",kind:"object",obj:h,group:null};return t.set(x,m),h.userData.__atomKey=x,h.parent||i.add(h),h},c.sink=h=>{let u={isSink:!0,add(f){if(!f)return u;if(f.isLight)return e.add(f),u;if(h!=null&&!f.isLight&&(f.userData.sec=h),f.userData&&f.userData.__atomKey)return f.parent||i.add(f),u;let d=c.cur;return d?((d.kind==="object"?d.obj:d.group).add(f),u):(i.add(f),u)}};return u},c.registerInst=(h,u,f)=>{let d=u.length;if(!h.userData.inst){let p=new Float32Array(d*16);u.forEach((x,m)=>p.set(x.elements,m*16)),h.userData.inst={base:p,sec:Uint8Array.from(f),n:d},s.push(h)}},c.collect=()=>{n.length=0;for(let h of t.values()){if(h.kind==="object"){h.obj.userData.sec!==void 0&&n.push(h.obj);continue}for(let u of h.group.children)u.isInstancedMesh||u.userData&&u.userData.sec!==void 0&&n.push(u)}},c.applyCut=h=>{c.cutaway=!!h;for(let u of n)u.visible=!(c.cutaway&&r.includes(u.userData.sec));for(let u of s){let f=u.userData.inst;for(let d=0;d<f.n;d++)c.cutaway&&r.includes(f.sec[d])?u.setMatrixAt(d,a):(o.fromArray(f.base,d*16),u.setMatrixAt(d,o));u.instanceMatrix.needsUpdate=!0}},c.finalize=()=>{for(let h of t.values())h.base=h.kind==="object"?h.obj.position.clone():new A;c.collect()},c}var Df=new Kt,Uf=new ae,m_=new Be,g_=new A,y_=new A;function Nf(i,t){let e=i.index?i.toNonIndexed():i,n=new Dt(t),s=e.attributes.position.count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=n.r,r[a*3+1]=n.g,r[a*3+2]=n.b;return e.setAttribute("color",new fn(r,3)),e.attributes.uv&&e.deleteAttribute("uv"),e}function Di(i,{pos:t=[0,0,0],rot:e=[0,0,0],scale:n=[1,1,1],color:s="#ffffff"}){let r=Nf(i.clone(),s);return Uf.setFromEuler(m_.set(e[0],e[1],e[2],"XYZ")),Df.compose(y_.set(t[0],t[1],t[2]),Uf,g_.set(n[0],n[1],n[2])),r.applyMatrix4(Df),r.attributes.uv&&r.deleteAttribute("uv"),r}function _r(i){let t=i.map(n=>{let s=n.index?n.toNonIndexed():n.clone();for(let r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&s.deleteAttribute(r);if(s.attributes.normal||s.computeVertexNormals(),!s.attributes.color){let r=s.attributes.position.count;s.setAttribute("color",new fn(new Float32Array(r*3).fill(1),3))}return s.morphAttributes={},s}),e=Ii(t,!1);return t.forEach(n=>n.dispose()),i.forEach(n=>n.dispose()),e.computeBoundingSphere(),e}function Hf(){let i="#9ea3a0",t="#b7bab3",e="#8b8f8b",n="#2e2820",s="#1e1914",r=[],a=(u,f)=>r.push(Di(u,f)),o=(u,f,d)=>new pe(u,f,d),c=(u,f=10,d=8)=>new xe(u,f,d),l=(u,f,d=6)=>new Sn(u,f,d);a(o(.33,.31,.34),{pos:[0,.01,-.14],rot:[-.05,0,0],color:i}),a(o(.37,.35,.045),{pos:[0,.005,-.3],rot:[-.05,0,0],color:e});for(let u of[-1,1])for(let f=0;f<3;f++)for(let d=0;d<4;d++){let p=-.265+d*.088+f%2*.044,x=-.075+f*.085;a(o(.032,.082,.082),{pos:[u*.168,x===0?0:x,p],rot:[Math.PI/4,0,0],color:(f+d)%2?t:e})}for(let u=0;u<3;u++)for(let f=0;f<4;f++){let d=-.255+f*.086+u%2*.043,p=-.105+u*.105;a(o(.084,.03,.084),{pos:[p,.172,d],rot:[0,Math.PI/4,0],color:(u+f)%2?t:e})}a(c(.175,12,10),{pos:[0,.06,.14],scale:[1.04,.94,1.06],color:i});for(let u of[-1,1])a(c(.072,9,7),{pos:[u*.105,-.018,.185],scale:[.78,.92,1.08],color:i}),a(c(.048,8,6),{pos:[u*.14,-.05,.23],scale:[.72,1,.9],color:t});for(let u of[-1,1])a(c(.04,8,6),{pos:[u*.092,.1,.27],scale:[1,1,.82],color:s}),a(o(.125,.052,.155),{pos:[u*.086,.156,.25],rot:[-.3,0,u*.42],color:t}),a(o(.05,.04,.09),{pos:[u*.05,.135,.285],rot:[-.3,0,u*.35],color:i});a(o(.205,.12,.3),{pos:[0,.035,.4],rot:[-.07,0,0],color:i}),a(o(.115,.05,.25),{pos:[0,.108,.395],rot:[-.11,0,0],color:t}),a(c(.072,10,8),{pos:[0,.1,.565],scale:[1.3,.95,.9],color:t}),a(c(.05,9,7),{pos:[0,.158,.552],scale:[1.5,.8,.8],color:t});for(let u of[-1,1])a(c(.032,7,5),{pos:[u*.052,.132,.582],color:i}),a(o(.05,.062,.24),{pos:[u*.083,-.012,.435],rot:[-.05,0,0],color:i}),a(l(.026,.095,5),{pos:[u*.072,-.052,.515],rot:[Math.PI,0,0],color:t});a(o(.165,.1,.25),{pos:[0,-.05,.385],color:n}),a(o(.175,.07,.27),{pos:[0,-.118,.35],rot:[.17,0,0],color:i}),a(o(.125,.05,.1),{pos:[0,-.148,.485],rot:[.34,0,0],color:i});for(let u of[-1,1])a(l(.022,.075,5),{pos:[u*.05,-.088,.492],rot:[.12,0,0],color:t});a(l(.05,.17,6),{pos:[0,-.225,.285],rot:[Math.PI-.35,0,0],color:t});for(let u of[-1,1])a(l(.038,.12,6),{pos:[u*.075,-.2,.3],rot:[Math.PI-.45,0,u*.35],color:e});for(let u of[-1,1]){let f=new qn([new A(u*.058,.195,.075),new A(u*.082,.272,.02),new A(u*.098,.312,-.07),new A(u*.09,.295,-.16),new A(u*.078,.248,-.235)]),d=new ni(f,9,.025,6,!1);a(d,{color:t}),a(l(.026,.085,6),{pos:[u*.076,.242,-.262],rot:[-1.95,0,u*.16],color:t}),a(c(.042,7,5),{pos:[u*.062,.2,.07],scale:[1,.7,1],color:e}),a(l(.044,.115,5),{pos:[u*.138,.135,.035],rot:[-1.05,0,u*.95],scale:[1,1,.55],color:i})}let h=[[0,.215,.03,.135],[0,.232,-.055,.15],[0,.235,-.145,.15],[0,.225,-.23,.14]];for(let[u,f,d,p]of h)a(l(.05,p,6),{pos:[u,f,d],rot:[-.72,0,0],color:t});for(let u of[-1,1]){let f=[[.095,.165,.02,.12],[.1,.175,-.06,.135],[.1,.175,-.145,.135],[.095,.165,-.225,.12],[.155,.075,0,.115],[.165,.08,-.08,.125],[.165,.075,-.16,.12],[.155,.07,-.235,.11],[.15,-.02,.045,.1],[.165,-.02,-.045,.11],[.165,-.025,-.135,.11]];for(let[d,p,x,m]of f)a(l(.04,m,6),{pos:[u*d,p,x],rot:[-.86,0,u*.6],color:t});for(let d=0;d<3;d++)a(l(.04,.12,6),{pos:[u*.175,-.14-d*.005,-.16+d*.085],rot:[Math.PI*.82,0,u*.55],color:e})}return _r(r)}function x_(){let n=[],s=[],r=[];for(let u=0;u<4;u++){let f=u*Math.PI/2,d=Math.sin(f),p=Math.cos(f),x=n.length/3;for(let m=0;m<=14;m++){let g=m/14;for(let M=0;M<=12;M++){let b=-1+2*M/12,_,H;if(g<.2){let D=g/.2,O=D*D*(3-2*D);_=.05+.024*O,H=-.004-.046*O}else{let D=(g-.2)/.8;_=.074+.031*D+.006*D*D*D,H=-.05-.185*D}let S=Math.pow(Math.abs(b),2.3);_+=.024*S*g*g;let L=H-.066*S*Math.pow(g,2.1),U=b*_,w=_,v=d*w+p*U,F=p*w-d*U;n.push(v,L,F),s.push((b+1)/2,1-g)}}for(let m=0;m<14;m++)for(let g=0;g<12;g++){let M=x+m*13+g,b=M+1,_=M+12+1,H=_+1;r.push(M,_,b,b,_,H)}}for(let u=0;u<4;u++){let f=u*Math.PI/2,d=(u+1)*Math.PI/2,p=n.length/3;n.push(0,.012,0),n.push(Math.sin(f)*.05,-.004,Math.cos(f)*.05),n.push(Math.sin(d)*.05,-.004,Math.cos(d)*.05),s.push(.5,0,0,.2,1,.2),r.push(p,p+2,p+1)}let o=new se;o.setAttribute("position",new zt(n,3)),o.setAttribute("uv",new zt(s,2)),o.setIndex(r),o.computeVertexNormals();let c=_r([o]),l=new ce(.026,.0072,6,12),h=Nf(l,"#4d4637");return h.applyMatrix4(new Kt().makeTranslation(0,.018,0)),_r([c,h])}function Ff(){let i=[];{let o="#2f2b25",c=new ce(.03,.009,6,12);i.push(Di(c,{pos:[0,-.018,0],color:o}));let l=new jt(.0105,.012,.094,6);i.push(Di(l,{pos:[0,-.078,0],color:o}));let h=new ce(.023,.0072,6,12);i.push(Di(h,{pos:[0,-.138,0],color:o}))}let t=_r(i),e=x_(),n=[];{let o="#4b4335",c=new jt(.0065,.0075,.2,5);n.push(Di(c,{pos:[0,-.115,0],color:o}));let l=new xe(.042,8,6);n.push(Di(l,{pos:[0,-.235,0],color:o}));let h=new ce(.018,.0052,5,10);n.push(Di(h,{pos:[0,-.292,0],color:o}))}let s=_r(n),r=[];{let o="#463f32",c=new Ki;c.moveTo(0,0),c.quadraticCurveTo(.034,-.045,.052,-.118),c.quadraticCurveTo(.042,-.17,0,-.235),c.quadraticCurveTo(-.042,-.17,-.052,-.118),c.quadraticCurveTo(-.034,-.045,0,0);let l=new xa(c,6),h=l.attributes.position;for(let f=0;f<h.count;f++){let d=h.getX(f);h.setZ(f,-d*d*2.2)}l.computeVertexNormals(),r.push(Di(l,{pos:[0,-.325,0],color:o}));let u=new ce(.016,.005,5,10);r.push(Di(u,{pos:[0,-.312,0],color:o}))}let a=_r(r);return{rod:t,body:e,clapper:s,plate:a}}function Of(i,t,e){let n=i.length,s=e.length,r=[],a=[],o=[],c=new A,l=new A,h=new A,u=new A,f=new A;for(let m=0;m<n;m++){let g=i[m].p;m===0?h.copy(i[1].p).sub(g):m===n-1?h.copy(g).sub(i[m-1].p):h.copy(i[m+1].p).sub(i[m-1].p),h.normalize(),c.copy(t).addScaledVector(h,-t.dot(h)).normalize(),l.crossVectors(c,h).normalize();let M=i[m].s,b=[];for(let _=0;_<s;_++){let H=g.clone().addScaledVector(c,e[_][0]*M).addScaledVector(l,e[_][1]*M);b.push(H)}o.push(b)}let d=m=>(r.push(m.x,m.y,m.z),r.length/3-1);for(let m=0;m<n-1;m++)for(let g=0;g<s;g++){let M=(g+1)%s,b=o[m][g],_=o[m][M],H=o[m+1][g],S=o[m+1][M],L=d(b),U=d(_),w=d(H),v=d(S);a.push(L,U,w,U,v,w)}for(let[m,g]of[[0,!0],[n-1,!1]]){let M=o[m],b=new A;M.forEach(H=>b.add(H)),b.multiplyScalar(1/s);let _=d(b);for(let H=0;H<s;H++){let S=d(M[H]),L=d(M[(H+1)%s]);g?a.push(_,L,S):a.push(_,S,L)}}let p=new se;p.setAttribute("position",new zt(r,3)),p.setIndex(a);let x=p.toNonIndexed();return x.computeVertexNormals(),p.dispose(),x}var vr=new A,kf=new A,__=new A,za=new A,Ba=new ae,br=new ae,Er=new ae,Va=new ae,sn=new Kt,ts=new A,lo=new Be,Ah=new Dt,Ch=new Kt().makeScale(0,0,0);function Xa(i,t=new A){return t.set(Math.sin(i),0,Math.cos(i))}function qa(i,t=new A){return t.set(Math.cos(i),0,-Math.sin(i))}function un(i,t,e,n,s=new A){return s.set(Math.sin(i)*t+Math.cos(i)*e,n,Math.cos(i)*t-Math.sin(i)*e)}var Ph=null;function si(){return Ph||(Ph=new pe(1,1,1)),Ph}function Ga(i,t){return(Math.round(Math.atan2(i,t)/(Math.PI/4))%8+8)%8}function Mr({a:i,aTop:t=i,y0:e,y1:n,uvS:s=1,uvT:r=1}){let a=[],o=[],c=[];for(let h=0;h<8;h++){let u=h*Math.PI/4,f=Xa(u),d=qa(u),p=i*Qt,x=t*Qt,m=[[f.x*i-d.x*p,e,f.z*i-d.z*p],[f.x*i+d.x*p,e,f.z*i+d.z*p],[f.x*t+d.x*x,n,f.z*t+d.z*x],[f.x*t-d.x*x,n,f.z*t-d.z*x]],g=a.length/3;for(let M of m)a.push(...M);o.push(0,0,2*p*s,0,2*x*s,(n-e)*r,0,(n-e)*r),c.push(g,g+1,g+2,g,g+2,g+3)}let l=new se;return l.setAttribute("position",new zt(a,3)),l.setAttribute("uv",new zt(o,2)),l.setIndex(c),l.computeVertexNormals(),l}function v_(i,t,e=.1,n=!0){let s=[],r=[],a=[];for(let c=0;c<8;c++){let l=c*Math.PI/4,h=Xa(l),u=qa(l),f=i*Qt,d=new A(h.x*i-u.x*f,t,h.z*i-u.z*f),p=new A(h.x*i+u.x*f,t,h.z*i+u.z*f),x=new A(0,t,0),m=s.length/3,g=n?[x,d,p]:[x,p,d];for(let M of g)s.push(M.x,M.y,M.z),r.push(M.x*e,M.z*e);a.push(m,m+1,m+2)}let o=new se;return o.setAttribute("position",new zt(s,3)),o.setAttribute("uv",new zt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function b_(i,t,e,n=.1,s=!0){let r=[],a=[],o=[];for(let l=0;l<8;l++){let h=l*Math.PI/4,u=Xa(h),f=qa(h),d=i*Qt,p=t*Qt,x=[new A(u.x*t-f.x*p,e,u.z*t-f.z*p),new A(u.x*t+f.x*p,e,u.z*t+f.z*p),new A(u.x*i+f.x*d,e,u.z*i+f.z*d),new A(u.x*i-f.x*d,e,u.z*i-f.z*d)],m=r.length/3;for(let g of x)r.push(g.x,g.y,g.z),a.push(g.x*n,g.z*n);s?o.push(m,m+3,m+2,m,m+2,m+1):o.push(m,m+2,m+3,m,m+1,m+2)}let c=new se;return c.setAttribute("position",new zt(r,3)),c.setAttribute("uv",new zt(a,2)),c.setIndex(o),c.computeVertexNormals(),c}function zf(i,t,e,n,s=.1,r=!0){let a=n*Math.PI/4,o=Xa(a),c=qa(a),l=i*Qt,h=t*Qt,u=[new A(o.x*t-c.x*h,e,o.z*t-c.z*h),new A(o.x*t+c.x*h,e,o.z*t+c.z*h),new A(o.x*i+c.x*l,e,o.z*i+c.z*l),new A(o.x*i-c.x*l,e,o.z*i-c.z*l)],f=[],d=[],p=[];for(let m of u)f.push(m.x,m.y,m.z),d.push(m.x*s,m.z*s);p.push(0,3,2,0,2,1);let x=new se;return x.setAttribute("position",new zt(f,3)),x.setAttribute("uv",new zt(d,2)),x.setIndex(p),x.computeVertexNormals(),x}var Bf=["platform","f1","f2","f3","f4","f5","finial"],Vf={"platform|base":[0,0,0],"platform|stairS":[0,0,5.4],"platform|stairN":[0,0,-5.4],"platform|stairE":[5.4,0,0],"platform|stairW":[-5.4,0,0],"platform|rail":[0,2.6,0],"platform|lion":[0,4.4,0],"finial|base":[0,0,0],"finial|pole":[0,0,0],"finial|bowl":[0,2.3,0],"finial|rings":[0,4.4,0],"finial|head":[0,6.4,0],"finial|chain":[0,8.6,0]};function E_(i,t){let e=i+"|"+t;if(Vf[e])return Vf[e];if(i==="platform"||i==="finial")return[0,0,0];switch(t){case"column":return[0,0,0];case"wall":return[0,1.7,0];case"balcony":return[0,.9,0];case"dougong":return[0,3.1,0];case"roof":return[0,5.6,0];case"plaque":return[0,4.3,6.6];case"dark":return[0,.8,-7.2];case"interior":return i==="f1"?[0,1.2,5]:[0,1,4.8];case"shrine":return[0,.5,11.4];default:return[0,0,0]}}var Wa={"platform|base|lower":[0,-1.5,0],"platform|base|upper":[0,1.5,0],"f1|column|fujie":[0,-.5,0],"f1|column|eave":[0,0,0],"f1|column|beam":[0,.9,0],"f1|column|shrine":[0,.5,0],"f1|wall|body":[0,0,0],"f1|wall|lattice":[0,1.3,0],"f1|wall|door|S0":[0,.6,2.8],"f1|wall|door|S1":[0,.6,2.8],"f1|wall|door|N0":[0,.6,-2.8],"f1|wall|door|N1":[0,.6,-2.8],"f1|shrine|altar":[0,0,0],"f1|shrine|buddha":[0,.4,2.3],"f1|shrine|mandorla":[0,.5,-2.6],"f1|shrine|table":[0,-.5,4.3],"f1|interior|floor":[0,-1.5,0],"f1|interior|ceiling":[0,4.3,0],"f1|interior|corridorWall":[0,.2,-1],"f1|interior|lantern":[0,2.6,1],"f1|interior|shrineWall":[0,-.3,0],"f1|interior|mural":[0,1.3,.2],"f1|interior|caisson":[0,6.2,0],"finial|base|brick":[0,-1.2,0],"finial|base|lotus":[0,.5,0],"finial|rings|r0":[0,0,0],"finial|rings|r1":[0,.85,0],"finial|rings|r2":[0,1.7,0],"finial|rings|r3":[0,2.55,0],"finial|rings|r4":[0,3.4,0],"finial|head|halo":[0,0,0],"finial|head|moon":[0,1.3,0],"finial|head|canopy":[0,2.6,0],"finial|head|pearl":[0,3.9,0],"finial|head|spire":[0,5.2,0]};function M_(i){if(i.layer==="finial"&&i.part==="chain"){let s=((parseInt(i.sub.slice(1),10)||0)+.5)*Math.PI/4;return[Math.sin(s)*2.4,0,Math.cos(s)*2.4]}let t=`${i.layer}|${i.part}|${i.unit}|${i.sub}`;if(Wa[t])return Wa[t];let e=`${i.layer}|${i.part}|${i.unit}`;if(Wa[e])return Wa[e];switch(i.part){case"wall":return i.unit==="lattice"?[0,1.3,0]:[0,0,0];case"balcony":return i.unit==="rail"?[0,1.6,0]:[0,0,0];case"dougong":return i.unit==="dou"?[0,-.85,0]:i.unit==="gong"?[0,.4,0]:i.unit==="ang"?[0,1.6,.9]:[0,0,0];case"roof":switch(i.unit){case"rafter":return[0,-1.15,0];case"skin":return[0,.55,0];case"tileend":return[0,-1.9,.75];case"ridge":return[0,2.1,0];case"bell":return[0,-2.5,1.5];default:return[0,0,0]}case"interior":switch(i.unit){case"floor":return[0,-.8,0];case"beam":return[0,1.4,0];case"shrine":return[0,.2,4.8];case"mural":return[0,1.2,.3];default:return[0,0,0]}case"dark":return i.unit==="brace"?[0,.8,0]:[0,0,0];default:return[0,0,0]}}var S_=[{layer:"platform",label:"\u53F0\u57FA",sub:"\u4E0B\u5C42\u65B9\u53F0 40 m \xB7 \u4E0A\u5C42\u516B\u89D2\u5BF9\u8FB9 35.47 m",anchor:[-33,9.6,10]},{layer:"f1",label:"\u4E00\u5C42 \xB7 \u526F\u9636\u4E0E\u4F5B\u6BBF",sub:"\u526F\u9636\u56DE\u5ECA \xB7 \u91CA\u8FE6\u725F\u5C3C\u5750\u50CF\u901A\u9AD8\u7EA6 11 m",anchor:[-22.5,12.4,0]},{layer:"f2",label:"\u4E8C\u5C42 \xB7 \u5E73\u5EA7\u4E0E\u6697\u5C42",sub:"\u4E00\u4F5B\u4E8C\u83E9\u8428 \xB7 \u65B9\u5F62\u575B\u5EA7",anchor:[-19.5,24.2,0]},{layer:"f3",label:"\u4E09\u5C42 \xB7 \u5E73\u5EA7\u4E0E\u6697\u5C42",sub:"\u56DB\u65B9\u4F5B \xB7 \u516B\u89D2\u575B\u5EA7",anchor:[-19,32.8,0]},{layer:"f4",label:"\u56DB\u5C42 \xB7 \u5E73\u5EA7\u4E0E\u6697\u5C42",sub:"\u4E00\u4F5B\u4E8C\u83E9\u8428\u4E8C\u5F1F\u5B50",anchor:[-18.5,41.2,0]},{layer:"f5",label:"\u4E94\u5C42 \xB7 \u6512\u5C16\u9876",sub:"\u6BD7\u5362\u906E\u90A3\u4F5B\u4E0E\u516B\u5927\u83E9\u8428 \xB7 \u516B\u89D2\u6512\u5C16",anchor:[-18.5,51,0]},{layer:"finial",label:"\u5854\u5239",sub:"\u4EF0\u83B2\u5239\u5EA7 \xB7 \u8986\u94B5 \xB7 \u4E94\u91CD\u76F8\u8F6E \xB7 \u5706\u5149\u4EF0\u6708 \xB7 \u5B9D\u73E0",anchor:[-5.4,61.8,0]}];function Gf(i,t,e){let n=new Se;n.name="YingxianPagoda";let s=Lf(n),r=[];for(let y=0;y<8;y++)r.push(s.sink(y));let a=(()=>{let y=20241215;return()=>(y=y*1664525+1013904223>>>0,y/4294967296)})();function o(y,I,N,R,C,V,W,B,Z,{rx:G=0,ry:st=0,rz:ut=0,cast:at=!0,receive:rt=!0}={}){let Ct=new lt(si(),I);return Ct.scale.set(N,R,C),un(V,W,B,Z,Ct.position),Ct.rotation.set(G,V+st,ut,"YXZ"),Ct.castShadow=at,Ct.receiveShadow=rt,y.add(Ct),Ct}function c(y,I,N,R,C,V,W,B,{rx:Z=0,ry:G=0,rz:st=0,cast:ut=!1,receive:at=!0}={}){let rt=new lt(l,I);return rt.scale.set(N,R,1),un(C,V,W,B,rt.position),rt.rotation.set(Z,C+G,st,"YXZ"),rt.castShadow=ut,rt.receiveShadow=at,y.add(rt),rt}let l=new Ke(1,1),h=null,u=[],f=[];function d(y,I,N,R,C){f.push({x:y,z:I,y0:N,h:R,r:C,a:s.cur})}let p=new Map,x=[],m=[],g=[],M=[],b=[],_=[],H=[];function S(y){return y>44.57?"f5":y>36.74?"f4":y>27.89?"f3":y>19.05?"f2":"f1"}{let y=Dn.side,I=s.set("platform","base","lower"),N=new lt(si(),i.stoneBlocks(10,1));N.scale.set(y+1.4,.34,y+1.4),N.position.y=.17,N.castShadow=N.receiveShadow=!0,I.add(N);let R=new lt(si(),i.stoneBlocks(11,1));R.scale.set(y,Dn.h-.3,y),R.position.y=.3+(Dn.h-.3)/2,R.castShadow=R.receiveShadow=!0,I.add(R);let C=new lt(si(),i.stoneCap);C.scale.set(y+.5,.2,y+.5),C.position.y=Dn.h-.1,C.castShadow=C.receiveShadow=!0,I.add(C);let V=new lt(new Ke(y-.1,y-.1),i.paving(11,11));V.rotation.x=-Math.PI/2,V.position.y=Dn.h+.006,V.receiveShadow=!0,I.add(V);let W=s.set("platform","base","upper"),B=qd.a,Z=Dn.h,G=De-Dn.h,st=new lt(Mr({a:B+.28,y0:Z,y1:Z+.29,uvS:.16,uvT:.5}),i.stoneBlocks(8,1));st.castShadow=st.receiveShadow=!0,W.add(st);let ut=new lt(Mr({a:B,y0:Z+.29,y1:Z+G-.3,uvS:.16,uvT:.5}),i.stoneBlocks(8,1));ut.castShadow=ut.receiveShadow=!0,W.add(ut);let at=new lt(Mr({a:B+.26,y0:Z+G-.3,y1:Z+G,uvS:.16,uvT:.8}),i.stoneCap);at.castShadow=at.receiveShadow=!0,W.add(at);let rt=new lt(v_(B+.24,De+.004,.085),i.paving(13,13));rt.receiveShadow=!0,W.add(rt);let Ct=new lt(b_(B+.26,B+.02,De+.012,.1),i.stoneCap);Ct.receiveShadow=!0,W.add(Ct);let Lt=[["S",0],["E",Math.PI/2],["N",Math.PI],["W",-Math.PI/2]],Nt=(20-B)/13;for(let[X,St]of Lt){let pt=s.set("platform","stair"+X,"stair");pt.rotation.y=St;let bt=X==="S";L({group:pt,width:X==="S"?9.6:X==="N"?7.6:6.4,startR:y/2+.25,steps:9,totalRise:Dn.h,run:.44,baseY:0,mat:i.stoneCap,side:i.stoneFine,big:bt}),L({group:pt,width:5.4,startR:B,steps:13,totalRise:G,run:Nt,baseY:Dn.h,mat:i.stoneCap,side:i.stoneFine,lion:!0})}s.set("platform","rail","rail"),U(s.sink(null),i,B-.12,De,5.4+.9),s.set("platform","lion","lion"),v(s.sink(null),i,B,Nt)}function L({group:y,width:I,startR:N,steps:R,totalRise:C,run:V,baseY:W,mat:B,side:Z,big:G=!1,lion:st=!1}){let ut=y,at=C/R,rt=V*R;for(let Nt=0;Nt<R;Nt++){let St=W+C-Nt*at-W;if(St<=.001)continue;let pt=new lt(si(),B);pt.scale.set(I-Nt*.015,St,V+.04),pt.position.set(0,W+St/2,N+.16+(Nt+.5)*V),pt.castShadow=pt.receiveShadow=!0,ut.add(pt)}let Ct=Math.atan2(C,rt),Lt=Math.hypot(C,rt);for(let Nt of[-1,1]){let X=new lt(si(),Z);X.scale.set(.42,.52,Lt+.5),X.position.set(Nt*(I/2+.05),W+C/2+.35,N+rt/2+.1),X.rotation.x=Ct,X.castShadow=X.receiveShadow=!0,ut.add(X);let St=new lt(si(),Z);St.scale.set(.48,.86,.5),St.position.set(Nt*(I/2+.05),W+.43,N+rt+.36),St.castShadow=St.receiveShadow=!0,ut.add(St)}if(G)for(let Nt of[-1,1])for(let X=0;X<3;X++){let St=X/3+.16,pt=new lt(si(),Z);pt.scale.set(.26,1.05,.26),pt.position.set(Nt*(I/2+.05),W+C*(1-St)+.8,N+rt*St+.1),pt.castShadow=!0,ut.add(pt)}return ut}function U(y,I,N,R,C){for(let V=0;V<8;V++){let W=V*Math.PI/4,B=N*Qt,Z=[];V%2===0?Z.push([-B+.1,-C/2],[C/2,B-.1]):Z.push([-B+.1,B-.1]);for(let[G,st]of Z){let ut=st-G;if(ut<.8)continue;let at=(G+st)/2;o(y,I.stoneLight,ut,.12,.16,W,N,at,R+.86),o(y,I.stoneLight,ut,.16,.2,W,N,at,R+.1),o(y,I.stoneCap,ut,.3,.08,W,N,at,R+.3);let rt=Math.max(2,Math.round(ut/1.7));for(let Ct=1;Ct<rt;Ct++){let Lt=G+ut*Ct/rt;o(y,I.stoneLight,.16,.62,.14,W,N,Lt,R+.5)}for(let Ct of[G+.08,st-.08])o(y,I.stoneLight,.26,1.02,.26,W,N,Ct,R+.51)}}}function w(){if(w._g)return w._g;let y=[],I=(W,B,Z,G,st=0,ut=0,at=0,rt=1,Ct=1,Lt=1)=>{let Nt=W.clone();Nt.applyMatrix4(new Kt().compose(new A(B,Z,G),new ae().setFromEuler(new Be(st,ut,at)),new A(rt,Ct,Lt))),y.push(Nt)},N=new pe(1,1,1),R=new xe(1,10,8);I(N,0,.1,0,0,0,0,.62,.2,.8),I(R,0,.44,-.12,0,0,0,.26,.32,.4),I(R,0,.56,.1,.25,0,0,.22,.34,.24),I(R,0,.84,.14,0,0,0,.3,.3,.3),I(R,0,.76,.27,0,0,0,.18,.13,.16),I(R,-.17,.7,.15,0,0,0,.12,.16,.14),I(R,.17,.7,.15,0,0,0,.12,.16,.14),I(N,-.16,.23,.28,0,0,0,.14,.28,.16),I(N,.16,.23,.28,0,0,0,.14,.28,.16),I(R,0,1.08,.13,0,0,0,.1,.1,.1);let C=y.map(W=>{let B=W.index?W.toNonIndexed():W;return B!==W&&W.dispose(),B}),V=Ii(C,!1);return C.forEach(W=>W.dispose()),w._g=V,V}function v(y,I,N,R){let C=w(),V=[],W=(G,st,ut,at=0,rt=1)=>{let Ct=new Kt().compose(new A(G,ut,st),new ae().setFromEuler(new Be(0,at,0)),new A(rt,rt,rt));V.push(Ct)},B=(N+.02)*nn;for(let G=0;G<8;G++){let st=(G+.5)*Math.PI/4;W(Math.sin(st)*B,Math.cos(st)*B,De+.02,st,.92)}for(let G=0;G<4;G++){let st=G*Math.PI/2;for(let ut of[-1,1]){let at=un(st,N+R+.25,ut*2.75,Dn.h+.01);W(at.x,at.z,Dn.h+.01,st,.82)}}{let G=un(0,Dn.side/2+4.25,0,0),st=new lt(si(),I.stoneCap);st.scale.set(.92,.7,.92),st.position.set(G.x,.35,G.z),st.castShadow=st.receiveShadow=!0,y.add(st),W(G.x,G.z,.7,0,.88)}let Z=new Je(C,I.stoneLight,V.length);V.forEach((G,st)=>Z.setMatrixAt(st,G)),Z.castShadow=!0,Z.receiveShadow=!0,y.add(Z)}let F=w_(),D=T_(),O={layer:"f1",ring:"a"};function K(y,I,N,R=1){let[C,V]=I.split("_"),W=y.key+"||"+I,B=p.get(W);B||(B={atom:y,type:C,matKey:V,mats:[],tints:[]},p.set(W,B)),B.mats.push(N.clone()),B.tints.push(R)}function Q(y,I,N,R,C,V,W,B,Z=1.02,G=.24,st=1,ut="gong"){let at=s.ensure(O.layer,"dougong",ut,O.ring);lo.set(V,W,0,"YXZ"),Ba.setFromEuler(lo),sn.compose(vr.set(N,R,C),Ba,ts.set(Z,G,B)),sn.premultiply(y),K(at,ut+"_"+I,sn,st)}function k(y,I,N,R,C,V,W,B,Z=1){let G=s.ensure(O.layer,"dougong","dou",O.ring);sn.compose(vr.set(N,R,C),Ba.identity(),ts.set(V,W,B)),sn.premultiply(y),K(G,"dou_"+I,sn,Z)}function dt(y,I,N,R,C){let{tiers:V,angs:W,slant:B,step:Z,corner:G,count:st}=C,ut=new Kt().compose(new A(y,N,I),new ae().setFromAxisAngle(new A(0,1,0),R),new A(1,1,1)),at=(B||0)*Math.PI/180,rt=()=>a()>.35?"warm":"pale",Ct=.9+a()*.16;k(ut,"aged",0,.13,.05,.48,.27,.48,Ct*.95);for(let Lt=0;Lt<V;Lt++){let Nt=.2+Lt*Z,X=.4+Lt*.2,St=Z*1.85+.18,pt=Nt+St/2-.12;Q(ut,rt(),0,X,pt,0,0,St,1.04,.25,Ct,"gong");let bt=Nt+Z*1.12+.06,Ht=(Lt===V-1?1.5:1.08)*(G?1.12:1);if(Q(ut,Lt%2?"warm":"aged",0,X+.15,bt,0,Math.PI/2,Ht,1,.22,Ct,"gong"),k(ut,"pale",0,X-.27,Nt+.02,.31,.2,.31,Ct),k(ut,"warm",0,X+.29,bt,.36,.23,.36,Ct),k(ut,"pale",-Ht*.42,X+.29,bt,.27,.19,.27,Ct),k(ut,"pale",Ht*.42,X+.29,bt,.27,.19,.27,Ct),B>0&&(Lt>=1||V<=2)||G&&Lt>=1){let Jt=G?[-Math.PI/4,Math.PI/4]:B>0?[-at,at]:[];for(let de of Jt){let me=Z*1.7+.28,ne=Math.sin(de),rn=Math.cos(de),yn=ne*(me/2+.08),xi=Nt+rn*(me/2+.08)+.04;Q(ut,"pale",yn,X+.03,xi,0,de,me,.96,.22,Ct,"gong"),k(ut,"warm",yn+ne*me*.42,X+.19,xi+rn*me*.42,.27,.19,.27,Ct)}}}for(let Lt=0;Lt<W;Lt++){let Nt=V-W+Lt,X=Z*(V*.55+.85+Lt*.45)+.45,St=.29+Lt*.02,pt=.42+Nt*.2+.04,bt=.18+Nt*Z*.86,Ht=bt+X/2*Math.cos(St)-.1,Ot=pt-X/2*Math.sin(St)+.03;Q(ut,"aged",0,Ot,Ht,St,0,X,.92,.21,Ct,"ang");let Jt=0,de=pt-X*Math.sin(St)+.26,me=bt-.1+X*Math.cos(St)-.36;Q(ut,"warm",Jt,de-.13,me,0,Math.PI/2,1.15,.96,.2,Ct,"gong"),k(ut,"pale",0,de,me,.3,.2,.3,Ct)}}function j({a:y,ceilingY:I,tiers:N,angs:R,count:C,slant:V,step:W,corner:B=!0,layer:Z,ringKey:G="a"}){let st=O;O={layer:Z,ring:G};let ut=.4+(N-1)*.2+.32,at=I-ut-(R?.14:.02),rt=C,Ct=y*nn;for(let Nt=0;Nt<8;Nt++){let X=(Nt+.5)*Math.PI/4;dt(Math.sin(X)*Ct,Math.cos(X)*Ct,at,X,{tiers:N,angs:R,slant:0,step:W*1.04,corner:!0,count:rt})}let Lt=y*Qt;for(let Nt=0;Nt<8;Nt++){let X=Nt*Math.PI/4;for(let pt of[-Lt/3,Lt/3]){let bt=un(X,y,pt,0);dt(bt.x,bt.z,at,X,{tiers:N,angs:R,slant:0,step:W,corner:!1,count:rt})}let St=rt===48?[-2*Lt/3,0,2*Lt/3]:rt===40?[-2*Lt/3,2*Lt/3]:[0];for(let pt of St){let bt=un(X,y,pt,0);dt(bt.x,bt.z,at,X,{tiers:N,angs:R,slant:V,step:W,corner:!1,count:rt})}}return O=st,at}let J={};function ft(y){let I=JSON.stringify(y);if(J[I])return J[I];let N=40,R=[],C=0,V=null;for(let Z=0;Z<=N;Z++){let G=Z/N,st=Ce.lerp(y.aOut,y.aTop,G),ut=y.yEave+(y.yTop-y.yEave)*Math.pow(G,y.curvePow),at=new A(st,ut,0);V&&(C+=at.distanceTo(V)),R.push({t:G,a:st,y:ut,len:C}),V=at}let B={pts:R,total:C,key:I};return J[I]=B,B}function ot(y,I,N,R,{tubeR:C=.13,rafters:V=!0,ornaments:W=!0,uScale:B=3.6,vScale:Z=4,layer:G="f1",ringKey:st="a",panel:ut=null}={}){let at=N*Math.PI/4;y._angle=at;let rt=Math.max(8,Math.round(y.aOut*Qt*2/.42)),Ct=12,Lt=rt*4,Nt=[],X=[],St=[],pt=Fe=>{let le=Math.min(.9999,Math.max(0,Fe))*(I.pts.length-1),_e=Math.floor(le),Ie=le-_e;return I.pts[_e].len+(I.pts[Math.min(_e+1,I.pts.length-1)].len-I.pts[_e].len)*Ie},bt=y.aOut*Qt,Ht=Math.cos(at),Ot=-Math.sin(at),Jt=Math.sin(at),de=Math.cos(at);for(let Fe=0;Fe<=Ct;Fe++){let le=Fe/Ct,_e=Ce.lerp(y.aOut,y.aTop,le),Ie=_e*Qt,Oe=y.yEave+(y.yTop-y.yEave)*Math.pow(le,y.curvePow),qe=pt(le)/Z;for(let $e=0;$e<=Lt;$e++){let we=-1+2*$e/Lt,We=we*Ie,je=(we+1)/2*rt%1,on=-.03;if(je>.24&&je<.76){let it=(je-.24)/.52;on=.086*Math.pow(Math.sin(Math.PI*it),.62)-.02}on*=.7+.3*Math.min(1,le*6);let xn=Oe+y.lift*Math.pow(Math.abs(we),6)*Math.pow(1-le,1.7)+on,Cn=y.lift*.14*Math.pow(Math.abs(we),6)*Math.pow(1-le,2),P=_e+Cn;Nt.push(Jt*P+Ht*We,xn,de*P+Ot*We),X.push((we+1)/2*rt/8,qe)}}for(let Fe=0;Fe<Ct;Fe++)for(let le=0;le<Lt;le++){let _e=Fe*(Lt+1)+le,Ie=_e+1,Oe=_e+Lt+1,qe=Oe+1;St.push(_e,Oe,Ie,Ie,Oe,qe)}let me=new se;me.setAttribute("position",new zt(Nt,3)),me.setAttribute("uv",new zt(X,2)),me.setIndex(St),me.computeVertexNormals(),s.set(G,"roof","skin",st);let ne=new lt(me,i.roof);ne.castShadow=!0,ne.receiveShadow=!0,R.add(ne);let rn;{let _e=[],Ie=[],Oe=[];for(let $e=0;$e<=6;$e++){let we=$e/6,We=Ce.lerp(y.aOut,y.aTop,we),je=We*Qt,on=y.yEave+(y.yTop-y.yEave)*Math.pow(we,y.curvePow),xn=pt(we)/Z;for(let Cn=0;Cn<=12;Cn++){let P=-1+2*Cn/12,it=P*je,mt=on+y.lift*Math.pow(Math.abs(P),6)*Math.pow(1-we,1.7)-.048,xt=y.lift*.14*Math.pow(Math.abs(P),6)*Math.pow(1-we,2),tt=We+xt;_e.push(Jt*tt+Ht*it,mt,de*tt+Ot*it),Ie.push((P+1)/2*rt/8,xn)}}for(let $e=0;$e<6;$e++)for(let we=0;we<12;we++){let We=$e*13+we,je=We+1,on=We+12+1,xn=on+1;Oe.push(We,on,je,je,on,xn)}let qe=new se;qe.setAttribute("position",new zt(_e,3)),qe.setAttribute("uv",new zt(Ie,2)),qe.setIndex(Oe),qe.computeVertexNormals(),rn=new lt(qe,i.roofUnder),rn.castShadow=!1,rn.receiveShadow=!0,R.add(rn)}let yn=bt,xi=yn*2;if(o(R,i.beam,xi+.2,.12,.14,at,y.aOut-.03,0,y.yEave-.055),o(R,i.bracketAged,xi*.94,.16,.16,at,y.aOut-.46,0,y.yEave-.42),o(R,i.bracketAged,xi*.9,.1,.38,at,y.aOut-.72,0,y.yEave-.28),ut){let Fe=2*ut.a*Qt-.02;c(R,ut.mat,Fe,ut.y1-ut.y0,at,ut.a,0,(ut.y0+ut.y1)/2,{cast:!1})}if(V){s.set(G,"roof","rafter",st);let Fe=rt,le=0,_e=.11;for(let Ie=0;Ie<Fe;Ie++){let Oe=-.965+1.93*(Ie+.5)/Fe,qe=Ce.lerp(y.aOut,y.aTop,le)*(1+.01),$e=Oe*qe*Qt,we=new A(Math.sin(at)*qe+Math.cos(at)*$e,y.yEave+(y.yTop-y.yEave)*Math.pow(le,y.curvePow)+y.lift*Math.pow(Math.abs(Oe),6)*Math.pow(1-le,1.7)-.19,Math.cos(at)*qe-Math.sin(at)*$e),We=Ce.lerp(y.aOut,y.aTop,_e),je=Oe*We*Qt,on=new A(Math.sin(at)*We+Math.cos(at)*je,y.yEave+(y.yTop-y.yEave)*Math.pow(_e,y.curvePow)+y.lift*Math.pow(Math.abs(Oe),6)*Math.pow(1-_e,1.7)-.275,Math.cos(at)*We-Math.sin(at)*je),xn=on.clone().sub(we),Cn=xn.length(),P=new ae().setFromUnitVectors(new A(0,0,1),xn.normalize()),it=new Kt().compose(we.clone().add(on).multiplyScalar(.5),P,new A(.055,.055,Cn+.2));x.push({m:it,tint:.82+a()*.32,a:s.cur});let mt=(te,ie)=>{let Xt=Ce.lerp(y.aOut-.035,y.aTop,te),ge=Oe*Xt*Qt;return new A(Math.sin(at)*Xt+Math.cos(at)*ge,y.yEave+(y.yTop-y.yEave)*Math.pow(te,y.curvePow)+y.lift*Math.pow(Math.abs(Oe),6)*Math.pow(1-te,1.7)+ie,Math.cos(at)*Xt-Math.sin(at)*ge)},xt=mt(0,-.1),tt=mt(.15,-.21),It=tt.clone().sub(xt),Vt=It.length(),Yt=new ae().setFromUnitVectors(new A(0,0,1),It.normalize()),Zt=new Kt().compose(xt.clone().add(tt).multiplyScalar(.5),Yt,new A(.062,.07,Vt+.05));m.push({m:Zt,tint:.88+a()*.24,a:s.cur})}}{s.set(G,"roof","tileend",st);let Fe=new ae,le=new ae,_e=new Be;for(let Ie=0;Ie<rt;Ie++){let Oe=-1+(Ie+.5)*2/rt,qe=Oe*yn,$e=y.yEave+.055+y.lift*Math.pow(Math.abs(Oe),6),we=y.aOut+.06+y.lift*.14*Math.pow(Math.abs(Oe),6),We=Math.sin(at)*we+Math.cos(at)*qe,je=Math.cos(at)*we-Math.sin(at)*qe;_e.set(.1,at,0,"YXZ"),Fe.setFromEuler(_e);let on=new Kt().compose(new A(We,$e,je),Fe,new A(.222,.222,1));if(g.push({m:on,tint:.84+a()*.18,a:s.cur}),Ie<rt-1){let xn=-1+(Ie+1)*2/rt,Cn=xn*yn,P=y.yEave-.072+y.lift*Math.pow(Math.abs(xn),6),it=y.aOut-.04+y.lift*.14*Math.pow(Math.abs(xn),6),mt=Math.sin(at)*it+Math.cos(at)*Cn,xt=Math.cos(at)*it-Math.sin(at)*Cn;_e.set(.25,at,0,"YXZ"),le.setFromEuler(_e);let tt=new Kt().compose(new A(mt,P,xt),le,new A(.19,.176,1));M.push({m:tt,tint:.8+a()*.18,a:s.cur})}}}{s.set(G,"roof","ridge",st);let Fe=at+Math.PI/8,le=C/.125,_e=Math.sin(Fe),Ie=Math.cos(Fe),Oe=mt=>y.yEave+(y.yTop-y.yEave)*Math.pow(mt,y.curvePow)+y.lift*Math.pow(1-mt,1.7),qe=mt=>Ce.lerp(y.aOut,y.aTop,mt)*nn,$e=y.aOut*nn,we=Oe(0),We=[],je=(mt,xt,tt)=>{let It=$e+mt*le,Vt=we+xt*le;We.push({p:new A(_e*It,Vt,Ie*It),s:tt})};je(.245,.265,.56),je(.205,.215,.76),je(.145,.155,.92),je(.065,.075,1);let on=20,xn=.985;for(let mt=0;mt<=on;mt++){let xt=mt/on*xn,tt=qe(xt),It=Oe(xt)+.015+.02*xt;We.push({p:new A(_e*tt,It,Ie*tt),s:1-.16*xt})}let Cn=[[-.225,-.045],[-.225,.045],[-.185,.062],[-.185,.118],[-.148,.132],[-.13,.238],[-.086,.298],[-.03,.332],[.03,.332],[.086,.298],[.13,.238],[.148,.132],[.185,.118],[.185,.062],[.225,.045],[.225,-.045]],P=new A(Ie,0,-_e),it=new lt(Of(We,P,Cn),i.ridge);if(it.castShadow=!0,it.receiveShadow=!0,R.add(it),W){let mt=le*.86,xt=$e+.25*le,tt=new ae().setFromEuler(new Be(.15,Fe,0,"YXZ")),It=new Kt().compose(new A(_e*xt,we+.29*le,Ie*xt),tt,new A(mt,mt,mt));H.push({m:It,a:s.cur})}{let mt=We[0].p,xt=We[1].p,tt=vr.copy(xt).sub(mt).normalize(),It=new lt(new Sn(.06*le,.24*le,6),i.ridge);It.position.copy(mt).addScaledVector(tt,.03),It.quaternion.setFromUnitVectors(kf.set(0,1,0),tt),It.castShadow=!0,R.add(It)}}y._angle=0}function wt(y,I,N){let R=s.ensure(N,"roof","bell",I);for(let C=0;C<8;C++){let V=(C+.5)*Math.PI/4,W=y.aOut*nn+.18,B=y.yEave+y.lift-.12;for(let Z=0;Z<2;Z++){let G=W+(Z===0?.22:-.12);_.push({pos:new A(Math.sin(V)*G,B-(Z===0?.02:.08),Math.cos(V)*G),ang:V,phase:a()*6.28,len:Z===0?.52:.38,b:Z,key:I,a:R})}}}let Tt={fujie:Qi.fujie,f1:Qi.f1,f2:Qi.f2,f3:Qi.f3,f4:Qi.f4,f5:Qi.f5},ct=[];function yt(y,I,N,R,C,V,W,{tilt:B=.06,sink:Z=.05}={}){let G=i.plaques[I],st=new lt(l,G);st.scale.set(N,R,1),un(C,V,0,W,st.position),st.rotation.set(B,C,0,"YXZ"),st.castShadow=!0;let ut=y===4?r[4]:r[y];return ut.add(st),ct.push({key:I,sectorIdx:y,angle:C,a:V,y:W}),o(ut,i.beam,N+.16,.09,.16,C,V-.08,0,W+R/2+.06),o(ut,i.beam,N*.4,.08,.14,C,V-.02,0,W-R/2-.06),st}function Mt(y){let I=Le[y],N="f"+(y+1),R=I.apothem,C=I.floorY,V=R+1.08,W=R-.22,B=V-.06,Z=C+.07,G=B*Qt,st=G*2;for(let ut=0;ut<8;ut++){let at=ut*Math.PI/4,rt=r[ut];s.set(N,"balcony","floor");let Ct=new lt(zf(V,W,C+.07,ut,.16,!0),i.woodFloor);Ct.receiveShadow=!0,Ct.castShadow=!0,rt.add(Ct);let Lt=new lt(zf(V,W,C-.09,ut,.16,!1),i.beam);Lt.castShadow=!0,rt.add(Lt),o(rt,i.frameRed,st+.1,.11,.15,at,V+.02,0,C+.1),o(rt,i.beam,st+.1,.26,.22,at,V-.02,0,C-.05),s.set(N,"balcony","rail");let Nt=st-.2;o(rt,i.railing,Nt,.125,.15,at,B,0,Z+.99),o(rt,i.railing,Nt,.035,.19,at,B,0,Z+1.06,{cast:!1}),o(rt,i.railing,Nt,.06,.11,at,B,0,Z+.66),o(rt,i.railing,Nt,.1,.13,at,B,0,Z+.15),o(rt,i.railing,.2,1.32,.2,at,B,G,Z+.66),o(rt,i.railing,.27,.08,.27,at,B,G,Z+1.34,{cast:!1}),o(rt,i.railing,.15,.09,.15,at,B,G,Z+1.42,{cast:!1});{let St=un(at,B,G,Z+1.54,new A),pt=new Kt().compose(St,new ae,new A(.34,.4,.34));b.push({m:pt,finial:!0,a:s.cur})}for(let St of[-1,1]){let pt=St*G/3;o(rt,i.railing,.11,1,.14,at,B,pt,Z+.5),o(rt,i.bracketPale,.2,.07,.18,at,B,pt,Z+1.035,{cast:!1}),o(rt,i.bracketPale,.12,.07,.12,at,B,pt,Z+1.1,{cast:!1})}let X=st/3;for(let St=0;St<3;St++){let pt=-G+X*(St+.5),bt=X-(St===1?.16:.2);c(rt,i.railingPanel,bt,.42,at,B-.035,pt,Z+.405,{cast:!1})}}}function gt(y){let I=Le[y],N="f"+(y+1),{floorY:R,apothem:C,bodyH:V}=I,W=R+V,B=C*Qt*2/3,Z=V-1.04,G=V-.52,st=B-.42;for(let ut=0;ut<8;ut++){let at=ut*Math.PI/4,rt=r[ut],Ct=C*Qt,Lt=ut%2===0;if(s.set(N,"wall","body"),o(rt,i.frameRed,Ct*2+.02,.26,.24,at,C+.02,0,W-.2),o(rt,i.frameRed,Ct*2+.02,.14,.3,at,C+.05,0,W-.02),Lt){let X=B-.1;for(let St of[-1,1])o(rt,i.frameRed,X,.16,.2,at,C+.02,St*B,R+.12)}else o(rt,i.frameRed,Ct*2,.16,.2,at,C+.02,0,R+.12);let Nt=[-B,0,B];for(let X=0;X<3;X++){let St=Nt[X];if(X===1)if(Lt){s.set(N,"wall","body");let bt=.11;o(rt,i.frameRed,bt,G+.08,.16,at,C+.075,-st/2-.035,R+.16+G/2),o(rt,i.frameRed,bt,G+.08,.16,at,C+.075,st/2+.035,R+.16+G/2),o(rt,i.frameRed,st+.32,.13,.18,at,C+.08,0,R+.16+G+.035),o(rt,i.frameRed,st+.18,.065,.2,at,C+.06,0,R+.095);for(let de of[-1,1])o(rt,i.redLacquer,.16,.16,.26,at,C+.17,de*.42,R+.16+G+.02);s.set(N,"wall","lattice");let Ht=st/2,Ot=Math.sin(at),Jt=Math.cos(at);for(let de of[-1,1]){let me=un(at,C-.07,de*(st/2-.015),R+.17+G/2,new A),ne=new lt(l,i.latticeDoor4);ne.scale.set(Ht,G-.04,1),ne.position.set(me.x-Ot*(Ht/2),me.y,me.z-Jt*(Ht/2)),ne.rotation.y=at+Math.PI/2,ne.castShadow=!0,ne.receiveShadow=!0,rt.add(ne)}}else s.set(N,"wall","lattice"),c(rt,i.latticeDoor2,st,G,at,C+.065,St,R+.16+G/2),s.set(N,"wall","body"),o(rt,i.frameRed,.1,G+.08,.12,at,C+.075,St-st/2-.035,R+.16+G/2,{cast:!1}),o(rt,i.frameRed,.1,G+.08,.12,at,C+.075,St+st/2+.035,R+.16+G/2,{cast:!1}),o(rt,i.frameRed,st+.2,.13,.16,at,C+.08,St,R+.16+G+.04,{cast:!1}),o(rt,i.frameRed,st,.12,.18,at,C+.06,St,R+.14,{cast:!1});else s.set(N,"wall","body"),o(rt,i.wallRed,st+.14,.66,.14,at,C-.015,St,R+.5,{cast:!1}),s.set(N,"wall","lattice"),c(rt,i.latticeWindow,st,Z,at,C+.065,St,R+.8+Z/2),s.set(N,"wall","body"),o(rt,i.frameRed,.1,Z+.08,.12,at,C+.075,St-st/2-.035,R+.8+Z/2,{cast:!1}),o(rt,i.frameRed,.1,Z+.08,.12,at,C+.075,St+st/2+.035,R+.8+Z/2,{cast:!1}),o(rt,i.frameRed,st+.2,.12,.16,at,C+.08,St,R+.78,{cast:!1}),o(rt,i.frameRed,st,.08,.12,at,C+.06,St,R+.3,{cast:!1})}}s.set(N,"column","eave");for(let ut=0;ut<8;ut++){let at=ut*Math.PI/4,rt=C*Qt,Ct=C*nn;for(let Nt of[-rt/3,rt/3]){let X=un(at,C,Nt,0);d(X.x,X.z,R+.02,V-.02,.26)}let Lt=at+Math.PI/8;d(Math.sin(Lt)*Ct,Math.cos(Lt)*Ct,R+.02,V-.02,.3)}}let Pt=If({M:i,solid:s.sink(null),sectors:r,addBox:o,addPlane:c,addColumn:d,unitPlaneGeo:l,facePoint:un,kit:s});{let y=he[0],I=y*Qt,N=y*nn;s.set("f1","column","fujie");for(let R of[-I/3,I/3])for(let C=0;C<8;C++){let V=C*Math.PI/4,W=un(V,y,R,0);d(W.x,W.z,De+.02,3.62,.28)}for(let R=0;R<8;R++){let C=(R+.5)*Math.PI/4;d(Math.sin(C)*N,Math.cos(C)*N,De+.02,3.62,.31)}s.set("f1","column","beam");for(let R=0;R<8;R++){let C=R*Math.PI/4,V=r[R];o(V,i.beam,I*2+.04,.28,.24,C,y,0,De+3.4),o(V,i.bracketAged,I*2+.04,.14,.28,C,y+.02,0,De+3.63)}}{let y=ue.outerWallOuterA,I=ue.corridorCeilY-De+.55;for(let N=0;N<8;N++){let R=N*Math.PI/4,C=r[N],V=y*Qt,W=y-ue.outerWallInnerA,B=N===0||N===4,Z=N===0?ue.southDoorW:ue.northDoorW,G=N===0?ue.southDoorH:ue.northDoorH;s.set("f1","wall","body");let st=B?[[-V,-Z/2],[Z/2,V]]:[[-V,V]];for(let[ut,at]of st){let rt=at-ut;o(C,i.plasterOuterRepeat(Math.max(1,rt*.52),Math.max(1,I*.55)),rt,I,W,R,y-W/2,(ut+at)/2,De+I/2)}if(B){let ut=I-G;o(C,i.plasterOuterRepeat(Math.max(1,Z*.5),Math.max(1,ut*.5)),Z,ut,W,R,y-W/2,0,De+G+ut/2),o(C,i.jamb,.1,G,W+.04,R,y-W/2,-Z/2-.02,De+G/2,{cast:!1}),o(C,i.jamb,.1,G,W+.04,R,y-W/2,Z/2+.02,De+G/2,{cast:!1});let at=.26;o(C,i.beam,at,G+.2,.36,R,y-.04,-Z/2-.05,De+G/2+.08),o(C,i.beam,at,G+.2,.36,R,y-.04,Z/2+.05,De+G/2+.08),o(C,i.beam,Z+.5,.3,.4,R,y-.02,0,De+G+.16);for(let Ct of[-Z*.3,-Z*.1,Z*.1,Z*.3])o(C,i.redLacquer,.18,.24,.3,R,y+.1,Ct,De+G+.18);let rt=(Z-.2)/2;for(let Ct of[-1,1]){let Lt=Ct*(Z/2-.12),Nt=new Se;un(R,y-.18,Lt,De+.05,Nt.position),Nt.rotation.y=R;let X=(N===0?"S":"N")+(Ct<0?"0":"1");s.atomObject(Nt,"f1","wall","door",X),Nt.userData.sec=N;let St=Ct*1.92,pt=new Se;pt.rotation.y=St,Nt.add(pt);let bt=new lt(si(),i.door);bt.scale.set(rt,G-.15,.1),bt.position.set(-Ct*rt/2,(G-.15)/2,0),bt.castShadow=!0,bt.receiveShadow=!0,pt.add(bt)}}if(o(C,i.beam,V*2+.04,.22,.3,R,y+.04,0,ue.corridorCeilY+.44),!B)for(let ut of[-V/3,0,V/3])o(C,i.beam,.34,I-.1,.16,R,y+.02,ut,De+I/2,{cast:!1})}s.set("f1","column","eave");{let N=y*Qt,R=y*nn;for(let C=0;C<8;C++){let V=C*Math.PI/4;for(let B of[-N/3,N/3]){let Z=un(V,y,B,0);d(Z.x,Z.z,De+.02,7.15,.29)}let W=V+Math.PI/8;d(Math.sin(W)*R,Math.cos(W)*R,De+.02,7.15,.33)}}}for(let y=1;y<=4;y++)gt(y);for(let y=1;y<=4;y++)Mt(y);for(let y of $d){let I="f"+y.key.slice(1);j({a:y.apothem,ceilingY:y.floorY-.12,tiers:y.tiers,angs:0,count:y.count,slant:45,step:y.step,layer:I,ringKey:"pz"}),s.set(I,"balcony","floor");for(let N=0;N<8;N++){let R=N*Math.PI/4,C=y.apothem+.92;o(r[N],i.beam,C*Qt*2+.1,.22,.2,R,C,0,y.floorY-.26)}}let Ft={fujie:"f1",f1:"f1",f2:"f2",f3:"f3",f4:"f4",f5:"f5"},kt={fujie:De+3.7,f1:11.1,f2:Le[1].floorY+Le[1].bodyH+.05,f3:Le[2].floorY+Le[2].bodyH+.05,f4:Le[3].floorY+Le[3].bodyH+.05,f5:Le[4].floorY+Le[4].bodyH+.05};for(let y of Zd){let I=Tt[y.key],N=Ft[y.key];I._angle=0;let R=ft(I),C=y.key==="f5",V=null;{let W=y.apothem+.12,B=kt[y.key],Z=Math.min(B+1.05,I.yEave-.28);if(Z-B>.3){let G=2*W*Qt,st=Math.max(1,Math.round(G/2.6));V={a:W,y0:B,y1:Z,mat:i.gongyanRepeat(st)}}}for(let W=0;W<8;W++)ot(I,R,W,r[W],{tubeR:C?.17:.125,ornaments:!0,uScale:C?3.2:3.6,vScale:C?4.2:4,layer:N,ringKey:y.key,panel:V});j({a:y.apothem,ceilingY:I.yEave-.12,tiers:y.tiers,angs:y.angs,count:y.count,slant:y.slant,step:y.step,layer:N,ringKey:y.key}),wt(I,y.key,N)}{let y=he[1],I=he[2],N=he[3],R=he[4],C=he[5];s.set(S(47.12),"plaque","plaque"),yt(0,"junjishengong",2.9,1.08,0,C+.5,47.12,{tilt:.07}),s.set(S(39.62),"plaque","plaque"),yt(0,"tianxiaqiguan",3,1.08,0,R+.5,39.62,{tilt:.07}),s.set(S(30.12),"plaque","plaque"),yt(0,"shijia",.94,2.42,0,N+.58,30.12,{tilt:.05}),s.set(S(22.02),"plaque","plaque"),yt(0,"tiangong",2.8,1.02,0,I+.5,22.02,{tilt:.07}),s.set(S(11.6),"plaque","plaque"),yt(0,"wangu",3,1.05,0,y+.52,11.6,{tilt:.06}),yt(0,"tianzhu",2.8,.98,0,he[0]+.46,7.62,{tilt:.06}),yt(4,"yongzhen",2.8,.98,Math.PI,he[0]+.46,7.62,{tilt:.06}),s.set("f2","plaque","plaque"),yt(0,"zhengzhi",1.16,.66,0,I+.98,18.36,{tilt:.08});let V=6*Math.PI/4;s.set(S(22.02),"plaque","plaque"),yt(6,"xiangyun",2.45,.92,V,I+.54,22.02,{tilt:.06}),s.set(S(30.12),"plaque","plaque"),yt(6,"huagong",2.45,.92,V,N+.54,30.12,{tilt:.06}),s.set(S(39.62),"plaque","plaque"),yt(6,"chongxin",2.35,.9,V,R+.54,39.62,{tilt:.06}),s.set(S(47.12),"plaque","plaque"),yt(6,"shijiachuiji",2.3,.88,V,C+.54,47.12,{tilt:.06});let W=2*Math.PI/4;s.set(S(22.02),"plaque","plaque"),yt(2,"ciguang",2.45,.92,W,I+.54,22.02,{tilt:.06}),s.set(S(30.12),"plaque","plaque"),yt(2,"tianhua",2.45,.92,W,N+.54,30.12,{tilt:.06}),s.set(S(39.62),"plaque","plaque"),yt(2,"wanxiang",2.45,.92,W,R+.54,39.62,{tilt:.06}),s.set(S(47.12),"plaque","plaque"),yt(2,"wanhai",1.62,.88,W,C+.54,47.12,{tilt:.06});let B=Math.PI;s.set(S(22.02),"plaque","plaque"),yt(4,"zhongli",2.45,.92,B,I+.54,22.02,{tilt:.06}),s.set(S(30.12),"plaque","plaque"),yt(4,"lingshan",2.45,.92,B,N+.54,30.12,{tilt:.06}),s.set(S(47.12),"plaque","plaque"),yt(4,"gongchen",1.62,.88,B,C+.54,47.12,{tilt:.06});let Z=Math.PI/4;s.set(S(30.12),"plaque","plaque"),yt(1,"junjit",2.3,.9,Z,N+.54,30.12,{tilt:.06}),s.set(S(39.62),"plaque","plaque"),yt(1,"zhuangguan",1.62,.88,Z,R+.54,39.62,{tilt:.06})}{let y=Yd.baseY;{let R=s.set("finial","base","brick"),C=new lt(Mr({a:2.15,y0:y-.55,y1:y+.25,uvS:.3,uvT:.6}),i.stoneCap);C.castShadow=!0,R.add(C);let V=new lt(Mr({a:1.78,y0:y+.25,y1:y+.75,uvS:.35,uvT:.7}),i.redWall);V.castShadow=!0,R.add(V);let W=new lt(Mr({a:1.98,y0:y+.75,y1:y+1.05,uvS:.3,uvT:.6}),i.stoneCap);W.castShadow=!0,R.add(W)}{let R=s.set("finial","base","lotus"),C=new xe(1,10,8);C.scale(.42,.95,.18);for(let V=0;V<2;V++){let B=V===0?1.78:1.55,Z=y+1.25+V*.62,G=V===0?.62:.42,st=V===0?1.15:.96,ut=new Je(C,i.lotus,16);for(let at=0;at<16;at++){let rt=(at+(V?.5:0))/16*Math.PI*2,Ct=new ae().setFromEuler(new Be(G,rt,0,"YXZ"));sn.compose(vr.set(Math.sin(rt)*B,Z,Math.cos(rt)*B),Ct,ts.set(st,st,st)),ut.setMatrixAt(at,sn)}ut.castShadow=!0,R.add(ut)}}{let R=s.set("finial","pole","pole"),C=new lt(new jt(.11,.2,10.2,10),i.iron);C.position.y=y+1.05+5.1,C.castShadow=!0,R.add(C);for(let V=0;V<5;V++){let W=new lt(new ce(.2-V*.012,.035,6,16),i.ironLight);W.rotation.x=Math.PI/2,W.position.y=y+1.7+V*2.05,R.add(W)}}{let R=s.set("finial","bowl","bowl"),C=[[.92,0],[1.12,.1],[1.36,.34],[1.5,.7],[1.52,1.05],[1.42,1.35],[1.26,1.56],[1.15,1.68]].map(([B,Z])=>new At(B,Z)),V=new lt(new ys(C,28),i.iron);V.position.y=y+1.25,V.castShadow=!0,R.add(V);let W=new lt(new ce(1.15,.09,8,28),i.ironLight);W.rotation.x=Math.PI/2,W.position.y=y+1.25+1.68,R.add(W);for(let[B,Z]of[[1.52,.9],[1.47,.45]]){let G=new lt(new ce(B,.055,6,30),i.ironLight);G.rotation.x=Math.PI/2,G.position.y=y+1.25+Z,R.add(G)}}let I=[1.28,1.16,1.02,.86,.7],N=[3.32,4,4.64,5.24,5.8];for(let R=0;R<5;R++){let C=s.set("finial","rings","r"+R),V=I[R],W=new lt(new jt(V,V*.94,.22,28),i.iron);W.position.y=y+N[R],W.castShadow=!0,C.add(W);let B=new lt(new ce(V,.085,8,30),i.ironLight);B.rotation.x=Math.PI/2,B.position.y=y+N[R]+.05,C.add(B);let Z=new lt(new ce(V*.94,.05,6,26),i.iron);Z.rotation.x=Math.PI/2,Z.position.y=y+N[R]-.1,C.add(Z)}{let R=s.set("finial","head","halo"),C=y+6.72,V=new lt(new ce(.84,.075,8,32),i.iron);V.position.set(0,C,0),V.castShadow=!0,R.add(V);let W=new lt(new ce(.56,.045,6,26),i.ironLight);W.position.set(0,C,0),R.add(W);for(let Z=0;Z<8;Z++){let G=Z*Math.PI/4,st=new lt(new jt(.028,.028,.9,5),i.ironLight);st.position.set(Math.sin(G)*.42,C+Math.cos(G)*.42,0),st.rotation.z=-G,R.add(st)}let B=new lt(new jt(.2,.2,.16,12),i.ironLight);B.rotation.x=Math.PI/2,B.position.set(0,C,0),R.add(B)}{let R=s.set("finial","head","moon"),C=Math.PI*1.4,V=new lt(new ce(.5,.075,8,24,C),i.ironLight);V.position.set(0,y+7.72,0),V.rotation.z=Math.PI/2-(C/2+Math.PI),V.castShadow=!0,R.add(V);let W=new lt(new xe(.12,10,8),i.iron);W.position.set(0,y+7.42,0),R.add(W)}{let R=s.set("finial","head","canopy"),C=new lt(new Sn(.74,.4,18,1,!0),i.iron);C.position.y=y+8.42,C.castShadow=!0,R.add(C);let V=new lt(new jt(.5,.5,.1,18),i.ironLight);V.position.y=y+8.6,R.add(V)}{let R=s.set("finial","head","pearl"),C=new lt(new xe(.44,18,14),i.ironLight);C.position.y=y+9.24,C.castShadow=!0,R.add(C);let V=new lt(new xe(.32,16,12),i.iron);V.position.y=y+10,V.castShadow=!0,R.add(V);let W=new lt(new ce(.33,.06,6,20),i.ironLight);W.rotation.x=Math.PI/2,W.position.y=y+9.68,R.add(W)}{let R=s.set("finial","head","spire"),C=new lt(new jt(.02,.2,1.7,10),i.iron);C.position.y=y+10.96,C.castShadow=!0,R.add(C);for(let W=0;W<3;W++){let B=new lt(new xe(.11-W*.02,10,8),i.ironLight);B.position.y=y+10.45+W*.34,R.add(B)}let V=new lt(new xe(.1,10,8),i.ironLight);V.position.y=y+11.7,R.add(V)}{let R=Qi.f5,C=.035,W=Ce.lerp(R.aOut,R.aTop,C)*nn+.08,B=R.yEave+(R.yTop-R.yEave)*Math.pow(C,R.curvePow)+R.lift*Math.pow(1-C,1.7)+.2,Z=new ce(.085,.026,6,12),G=new ce(.1,.03,6,12);for(let st=0;st<8;st++){let ut=(st+.5)*Math.PI/4,at=s.set("finial","chain","chain","c"+st),rt=new A(Math.sin(ut)*.36,y+7.36,Math.cos(ut)*.36),Ct=new A(Math.sin(ut)*W,B,Math.cos(ut)*W),Lt=.62,Nt=rt.clone().lerp(Ct,.25);Nt.y-=Lt*.75;let X=rt.clone().lerp(Ct,.5);X.y-=Lt;let St=rt.clone().lerp(Ct,.75);St.y-=Lt*.75;let pt=new qn([rt,Nt,X,St,Ct],!1,"catmullrom",.2),bt=new ni(pt,28,.032,5,!1),Ht=new lt(bt,i.iron);Ht.castShadow=!0,at.add(Ht);let Ot=new lt(Z,i.ironLight);Ot.position.copy(rt),Ot.rotation.y=ut,at.add(Ot);let Jt=new lt(G,i.ironLight);Jt.position.copy(Ct),Jt.rotation.y=ut+Math.PI/2,at.add(Jt)}}}q(),e&&e(.86);function nt(y,I,N,{cast:R=!0,receive:C=!0,colorOf:V=null,filter:W=null}={}){let B=new Map;for(let Z of y)W&&!W(Z)||(B.has(Z.a.key)||B.set(Z.a.key,[]),B.get(Z.a.key).push(Z));for(let[Z,G]of B){let st=s.atoms.get(Z);if(!st||st.kind!=="group")continue;let ut=new Je(I,N,G.length),at=[],rt=[];G.forEach((Ct,Lt)=>{if(ut.setMatrixAt(Lt,Ct.m),at.push(Ct.m),rt.push(Ga(Ct.m.elements[12],Ct.m.elements[14])),V){let Nt=V(Ct);ut.setColorAt(Lt,Ah.setRGB(Nt[0],Nt[1],Nt[2]))}}),ut.castShadow=R,ut.receiveShadow=C,s.registerInst(ut,at,rt),st.group.add(ut)}}function q(){{let y=new jt(1,.97,1,14,1),I=new Map;for(let N of f)I.has(N.a.key)||I.set(N.a.key,[]),I.get(N.a.key).push(N);for(let[N,R]of I){let C=s.atoms.get(N),V=new Je(y,i.column,R.length),W=[],B=[];R.forEach((Z,G)=>{sn.compose(vr.set(Z.x,Z.y0+Z.h/2,Z.z),Ba.identity(),ts.set(Z.r,Z.h,Z.r)),V.setMatrixAt(G,sn),W.push(sn.clone()),B.push(Ga(Z.x,Z.z));let st=.82+a()*.3;V.setColorAt(G,Ah.setRGB(st,st*.96,st*.92))}),V.castShadow=!0,V.receiveShadow=!0,s.registerInst(V,W,B),C.group.add(V)}}{let y={warm:i.bracketWarm,aged:i.bracketAged,pale:i.bracketPale},I=0;for(let N of p.values()){let R=N.type==="gong"?F:D,C=new Je(R,y[N.matKey],N.mats.length),V=[];N.mats.forEach((W,B)=>{C.setMatrixAt(B,W);let Z=N.tints[B];C.setColorAt(B,Ah.setRGB(Z,Z,Z)),V.push(Ga(W.elements[12],W.elements[14]))}),C.castShadow=!0,C.receiveShadow=!0,s.registerInst(C,N.mats,V),N.atom.group.add(C),I+=N.mats.length}n.userData.bracketInstances=I}{let y=new jt(1,1,1,6,1);y.rotateX(Math.PI/2),nt(x,y,i.rafterWood,{cast:!1,receive:!0,colorOf:I=>[I.tint,I.tint*.96,I.tint*.92]})}nt(m,si(),i.rafterWood,{cast:!1,receive:!0,colorOf:y=>[y.tint,y.tint*.96,y.tint*.92]}),nt(g,l,i.tileCap,{cast:!1,receive:!0,colorOf:y=>[y.tint,y.tint*.99,y.tint*.96]}),nt(M,l,i.tileDrip,{cast:!1,receive:!0,colorOf:y=>[y.tint,y.tint*.99,y.tint*.96]}),nt(b,new xe(.5,10,8),i.railing,{cast:!0,receive:!0,filter:y=>!!y.finial});{let y=Ff(),I=new Map;for(let R of _)I.has(R.a.key)||I.set(R.a.key,[]),I.get(R.a.key).push(R);let N=new ae;for(let[R,C]of I){let V=s.atoms.get(R),W=C.length,B=new Je(y.rod,i.iron,W),Z=new Je(y.body,i.bellBronze,W),G=new Je(y.clapper,i.bellBronzeDark,W),st=new Je(y.plate,i.bellBronzeDark,W),ut=[],at=[];C.forEach((rt,Ct)=>{rt.scale=rt.b===0?1.04:.86,rt.yaw=rt.ang-Math.PI/4,N.setFromAxisAngle(vr.set(0,1,0),rt.yaw),sn.compose(kf.copy(rt.pos),N,ts.set(rt.scale,rt.scale,rt.scale)),B.setMatrixAt(Ct,sn),ut.push(sn.clone()),at.push(Ga(rt.pos.x,rt.pos.z))}),B.castShadow=!1,s.registerInst(B,ut,at),Z.castShadow=!1,Z.receiveShadow=!0,V.group.add(B,Z,G,st),u.push({list:C,bodies:Z,claps:G,plates:st,secs:at})}Y(0)}H.length&&nt(H,Hf(),i.beast,{cast:!0,receive:!0})}function Y(y){if(u.length)for(let I of u){let{list:N,bodies:R,claps:C,plates:V,secs:W}=I;for(let B=0;B<N.length;B++){let Z=N[B];if(s.isHiddenSec(W[B])){R.setMatrixAt(B,Ch),C.setMatrixAt(B,Ch),V.setMatrixAt(B,Ch);continue}let G=Z.scale,st=Math.sin(y*1.15+Z.phase)*.1+Math.sin(y*2.3+Z.phase*1.7)*.042;za.set(Z.pos.x,Z.pos.y-.15*G,Z.pos.z),Va.setFromAxisAngle(__.set(0,1,0),Z.yaw),Er.setFromEuler(lo.set(st*.72,0,st,"XYZ")),br.copy(Er).multiply(Va),sn.compose(za,br,ts.set(G,G,G)),R.setMatrixAt(B,sn);let ut=st*1.22+Math.sin(y*2.9+Z.phase*1.3)*.05;Er.setFromEuler(lo.set(ut*.72,0,ut,"XYZ")),br.copy(Er).multiply(Va),sn.compose(za,br,ts.set(G,G,G)),C.setMatrixAt(B,sn);let at=st*1.55+Math.sin(y*1.8+Z.phase*.6)*.07;Er.setFromEuler(lo.set(at*.72,Math.sin(y*2.1+Z.phase)*.22,at,"XYZ")),br.copy(Er).multiply(Va),sn.compose(za,br,ts.set(G,G,G)),V.setMatrixAt(B,sn)}R.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0}}s.finalize();let E=!1;function et(y){E=!!y,s.applyCut(E)}let z={stage:0,p:0,tP:0,w:[0,0,0],tW:[0,0,0],dirty:!0};function ht(){let y=7+z.w[1]*1,I=z.p,N=z.w[0],R=z.w[1],C=z.w[2];for(let V of s.atoms.values()){let W=0,B=0,Z=0;if(I>1e-4){let st=Bf.indexOf(V.layer)*y*N;if(R>1e-4){let ut=E_(V.layer,V.part);W+=ut[0]*R,st+=ut[1]*R,Z+=ut[2]*R}if(C>1e-4){let ut=M_(V);W+=ut[0]*C,st+=ut[1]*C,Z+=ut[2]*C}W*=I,B=st*I,Z*=I}V.kind==="object"?V.obj.position.set(V.base.x+W,V.base.y+B,V.base.z+Z):V.group.position.set(W,B,Z)}}function vt(y,I,N=!1){y=Math.max(0,Math.min(3,y|0)),I=Math.max(0,Math.min(1,I)),z.stage=y,z.tW[0]=y>=1?1:0,z.tW[1]=y>=2?1:0,z.tW[2]=y>=3?1:0,z.tP=I,z.dirty=!0,N&&(z.w=z.tW.slice(),z.p=z.tP,z.dirty=!1,ht())}function Rt(y){let I=1-Math.exp(-y*3.4),N=!1;for(let C=0;C<3;C++){let V=z.tW[C]-z.w[C];Math.abs(V)>4e-4?(z.w[C]+=V*I,N=!0):z.w[C]=z.tW[C]}let R=z.tP-z.p;Math.abs(R)>4e-4?(z.p+=R*I,N=!0):z.p=z.tP,(N||z.dirty)&&(z.dirty=!1,ht())}let Et={configure:vt,get state(){return{stage:z.stage,p:z.p,targetP:z.tP,w:z.w.slice()}},get active(){return z.p>.002||z.tP>0},layerShift(y){let I=Bf.indexOf(y),N=7+z.w[1]*1;return I*N*z.w[0]*z.p},labels:S_,atoms:s.atoms};function T(y,I){Y(y),Pt.update(y,I),Rt(I)}return{root:n,interior:Pt,plaquePlacements:ct,cutLabels:Pt.cutLabels,setCutaway:et,update:T,explode:Et,get cutaway(){return E},stats:{bracketInstances:n.userData.bracketInstances,columns:f.length,bells:_.length,tileEnds:g.length,tileDrips:M.length,rafters:x.length,feiRafters:m.length,atoms:s.atoms.size}}}function w_(){let i=new Ki,t=.5,e=.5;i.moveTo(-t+.045,e),i.lineTo(t-.045,e),i.lineTo(t,e-.2),i.quadraticCurveTo(t+.01,-e+.3,t-.2,-e),i.lineTo(-t+.2,-e),i.quadraticCurveTo(-t-.01,-e+.3,-t,e-.2),i.closePath();let n=new ga(i,{depth:.14,bevelEnabled:!1,curveSegments:3});return n.translate(0,0,-.07),n.rotateY(Math.PI/2),n.computeVertexNormals(),n}function T_(){let i=new jt(.7,.47,1,4,1);return i.rotateY(Math.PI/4),i}var R_=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,A_=`
precision highp float;
varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uSunColor;
uniform vec3 uCloudColor;
uniform vec3 uCloudShadow;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCloudiness;
uniform float uStars;
uniform float uNight;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return s;
}
float starLayer(vec3 d, float scale, float seed, float thresh) {
  vec3 ad = abs(d);
  vec2 uv;
  float face;
  if (ad.x >= ad.y && ad.x >= ad.z) { uv = d.yz / ad.x; face = d.x > 0.0 ? 0.0 : 1.0; }
  else if (ad.y >= ad.x && ad.y >= ad.z) { uv = d.xz / ad.y; face = d.y > 0.0 ? 2.0 : 3.0; }
  else { uv = d.xy / ad.z; face = d.z > 0.0 ? 4.0 : 5.0; }
  uv = uv * scale + face * 41.0 + seed;
  vec2 ip = floor(uv);
  vec2 fp = fract(uv) - 0.5;
  float rnd = hash21(ip);
  if (rnd > thresh) {
    vec2 off = (vec2(hash21(ip + 1.3), hash21(ip + 7.1)) - 0.5) * 0.72;
    float r = 0.032 + 0.055 * hash21(ip + 4.2);
    float dist = length(fp - off) / r;
    float tw = 0.68 + 0.32 * sin(uTime * (0.9 + rnd * 2.6) + rnd * 53.0);
    return smoothstep(1.0, 0.0, dist) * tw * (0.4 + 0.6 * hash21(ip + 9.7));
  }
  return 0.0;
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.34, up));
  // \u5730\u5E73\u7EBF\u4EE5\u4E0B
  col = mix(col, uBottom, smoothstep(0.0, -0.12, d.y));

  // \u661F\u7A7A
  if (uStars > 0.005 && d.y > -0.02) {
    float st = starLayer(d, 25.0, 2.0, 0.952) + starLayer(d, 47.0, 7.0, 0.965) * 0.55;
    float band = smoothstep(0.1, 0.9, sin(d.y * 5.0 + d.x * 2.0) * 0.5 + 0.5) * 0.35 + 0.65;
    col += vec3(0.82, 0.9, 1.0) * st * uStars * band * smoothstep(-0.02, 0.14, d.y) * 1.6;
  }

  // \u592A\u9633 / \u6708\u4EAE
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(sd, 2400.0) * 14.0 + pow(sd, 160.0) * 0.65 + pow(sd, 12.0) * 0.18 + pow(sd, 3.0) * 0.06);

  // \u4E91\u5C42
  vec2 cuv = d.xz / (d.y + 0.2) * 0.62 + vec2(uTime * 0.0045, uTime * 0.0022);
  float f = fbm(cuv * 1.55);
  float f2 = fbm(cuv * 3.4 + vec2(11.0, 3.0));
  float f3 = fbm(cuv * 7.0 + 21.0);
  float dens = f + f2 * 0.26 + f3 * 0.08;
  float cov = smoothstep(0.99 - uCloudiness * 0.48, 1.19 - uCloudiness * 0.28, dens);
  float horizFade = smoothstep(0.015, 0.18, d.y) * (1.0 - smoothstep(0.8, 1.0, d.y) * 0.45);
  cov *= horizFade;
  if (cov > 0.002) {
    float lit = smoothstep(0.34, 0.74, f2 * 0.7 + f * 0.4 + 0.06);
    vec3 ccol = mix(uCloudShadow, uCloudColor, lit);
    ccol += uSunColor * (pow(sd, 4.0) * 0.42 + pow(sd, 1.5) * 0.08) * (0.4 + 0.6 * f2);
    // \u4E91\u7684\u4F53\u79EF\u611F\uFF1A\u4E0A\u65B9\u53D7\u5149\uFF0C\u4E0B\u65B9\u6697
    ccol += vec3(0.06, 0.06, 0.07) * smoothstep(0.55, 0.95, dens) * (1.0 - lit);
    col = mix(col, ccol, cov * 0.9);
  }

  // \u8FDC\u5C71\u96FE\u6C14\u5E26
  float haze = exp(-abs(d.y) * 9.0);
  col = mix(col, uHorizon, haze * 0.16);

  // \u6296\u52A8\uFF0C\u51CF\u5C11\u8272\u5E26
  col += (hash21(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.012;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;function C_(i){return{sunDir:new A(...i.sunDir).normalize(),sunColor:new Dt(i.sunColor),sunIntensity:i.sunIntensity,hemiSky:new Dt(i.hemiSky),hemiGround:new Dt(i.hemiGround),hemiIntensity:i.hemiIntensity,fillColor:new Dt(i.fillColor),fillIntensity:i.fillIntensity,topColor:new Dt(i.topColor),horizonColor:new Dt(i.horizonColor),bottomColor:new Dt(i.bottomColor),skySun:new Dt(i.skySun),cloudColor:new Dt(i.cloudColor),cloudShadow:new Dt(i.cloudShadow),cloudiness:i.cloudiness,fogColor:new Dt(i.fogColor),fogDensity:i.fogDensity,exposure:i.exposure,windowGlow:i.windowGlow,uplight:i.uplight,stars:i.stars,bloom:i.bloom,nightF:i.label==="\u591C\u9611"?1:i.label==="\u5915\u7167"?.3:0}}function Wf(i){let t={};for(let e of Object.keys(i))t[e]=i[e]&&i[e].clone?i[e].clone():i[e];return t}function P_(i,t,e){for(let n of Object.keys(t)){let s=i[n],r=t[n];s&&s.isColor?s.lerp(r,e):s&&s.isVector3?s.lerp(r,e).normalize():i[n]=s+(r-s)*e}}function qf(i,t){let e={},n={uTop:{value:new Dt},uHorizon:{value:new Dt},uBottom:{value:new Dt},uSunColor:{value:new Dt},uCloudColor:{value:new Dt},uCloudShadow:{value:new Dt},uSunDir:{value:new A(0,1,0)},uTime:{value:0},uCloudiness:{value:.5},uStars:{value:0},uNight:{value:0}},s=new Qe({uniforms:n,vertexShader:R_,fragmentShader:A_,side:En,depthWrite:!1,fog:!1}),r=new lt(new xe(900,48,24),s);r.frustumCulled=!1,r.renderOrder=-10,t.add(r),e.sky=r;let a=new no("#fff",3);a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.camera.left=-72,a.shadow.camera.right=72,a.shadow.camera.top=72,a.shadow.camera.bottom=-72,a.shadow.camera.near=20,a.shadow.camera.far=360,a.shadow.bias=-6e-4,a.shadow.normalBias=.045,a.target.position.set(0,28,0),t.add(a,a.target);let o=new ba("#9fb9de","#5a4638",.6);t.add(o);let c=new no("#ffb178",.3);c.position.set(-40,32,-50),c.target.position.set(0,30,0),t.add(c,c.target),e.sun=a,e.hemi=o,e.fill=c;let l=[],h=[{pos:[22,1,24],tgt:[0,27,0]},{pos:[-23,1,15],tgt:[0,28,0]},{pos:[4,1,-26],tgt:[0,30,0]}];for(let ot of h){let wt=new Ea("#ffb066",0,120,.46,.92,1.35);wt.position.set(...ot.pos),wt.target.position.set(...ot.tgt),t.add(wt,wt.target),l.push(wt)}e.spots=l;let u=new lt(new hr(760,64),i.earth);u.rotation.x=-Math.PI/2,u.position.y=-.12,u.receiveShadow=!1,t.add(u);let f=new lt(new Ke(820,820),i.farmland);f.rotation.x=-Math.PI/2,f.position.set(0,-.06,-3),f.receiveShadow=!1,t.add(f);let d=[],p=[];e._mountainMeshes=p,e._scene=t;function x(ot,wt,Tt,ct,yt){let gt=[],Pt=[],Ft=[],kt=wt,nt=()=>(kt=kt*16807%2147483647,kt/2147483647),q=Array.from({length:11},(z,ht)=>[nt()*6.28,2+ht,.8/(1+ht*.05)]);for(let z=0;z<=96;z++){let ht=z/96*Math.PI*2,vt=0,Rt=0;q.forEach(([T,y,I],N)=>{vt+=Math.sin(ht*y+T)*I,Rt+=I}),vt=vt/Rt,vt=Math.pow(Math.max(.02,vt*.5+.42),1.5)*.92+Math.pow(Math.max(.02,vt*.5+.42),2.2)*.2;let Et=ot*(1+(nt()-.5)*.02);Ft.push(new A(Math.sin(ht)*Et,Tt+vt*ct,Math.cos(ht)*Et))}for(let z=0;z<=96;z++){let ht=Ft[z];gt.push(ht.x,ht.y,ht.z,ht.x,-4,ht.z)}for(let z=0;z<96;z++){let ht=z*2;Pt.push(ht,ht+1,ht+2,ht+2,ht+1,ht+3)}let Y=new se;Y.setAttribute("position",new zt(gt,3)),Y.setIndex(Pt),Y.computeVertexNormals();let E=new Mn({color:yt,side:fe,fog:!1}),et=new lt(Y,E);return t.add(et),d.push(E),p.push(et),et}x(470,1234,2,58,"#8b98ad"),x(650,4321,4,108,"#9aa7ba");let m=i.paving(22,22),g=new lt(new Ke(92,92),m);g.rotation.x=-Math.PI/2,g.position.set(0,.02,-3),g.receiveShadow=!0,t.add(g);let M=(()=>{let ot=i.paving(2,14);return ot.color=new Dt("#d6c9b2"),ot})(),b=new lt(new Ke(6.8,46),M);b.rotation.x=-Math.PI/2,b.position.set(0,.03,25),b.receiveShadow=!0,t.add(b);let _=new lt(new Ke(7.2,46),M);_.rotation.x=-Math.PI/2,_.position.set(0,.035,66),_.receiveShadow=!0,t.add(_),F_(t,i);let H=new Se;t.add(H);let S=3.6,L=.72,U=(ot,wt,Tt,ct)=>{let yt=Tt-ot,Mt=ct-wt,gt=Math.hypot(yt,Mt),Pt=(ot+Tt)/2,Ft=(wt+ct)/2,kt=Math.atan2(yt,Mt),nt=new lt(new pe(L,S,gt),i.redWall);nt.position.set(Pt,S/2,Ft),nt.rotation.y=kt,nt.castShadow=!0,nt.receiveShadow=!0,H.add(nt);let q=new lt(new pe(L+.25,.6,gt+.05),i.stoneCap);q.position.set(Pt,.3,Ft),q.rotation.y=kt,q.receiveShadow=!0,H.add(q);let Y=new lt(new pe(L+.95,.16,gt+.2),i.ridge);Y.position.set(Pt,S+.34,Ft),Y.rotation.y=kt,Y.castShadow=!0,H.add(Y);let E=new lt(new pe(L+.6,.2,gt+.2),i.ridge);E.position.set(Pt,S+.16,Ft),E.rotation.y=kt,E.castShadow=!0,H.add(E);let et=new lt(new pe(.22,.2,gt+.24),i.ridge);et.position.set(Pt,S+.5,Ft),et.rotation.y=kt,H.add(et)};U(-46,43,-5.6,43),U(5.6,43,46,43),U(-46,-49,-46,43),U(46,43,46,-49),U(-46,-49,46,-49);{let ot=new Se;t.add(ot);for(let Mt of[-4.9,4.9]){let gt=new lt(new jt(.34,.38,4.6,12),i.column);gt.position.set(Mt,2.3,43),gt.castShadow=!0,ot.add(gt);let Pt=new lt(new jt(.55,.62,.5,12),i.stoneCap);Pt.position.set(Mt,.25,43),ot.add(Pt)}let wt=new lt(new pe(11.2,.42,.5),i.beam);wt.position.set(0,4.5,43),wt.castShadow=!0,ot.add(wt);let Tt=new lt(new pe(3.2,.86,.22),i.beam);Tt.position.set(0,3.95,43.1),ot.add(Tt);let ct=new lt(Uh(6.6,.55,5,6.5,.5),i.roof);ct.position.set(0,0,43),ct.castShadow=!0,ot.add(ct);let yt=new lt(new pe(1.3,.26,1.3),i.ridge);yt.position.set(0,6.52,43),ot.add(yt)}I_(t,i),Xf(t,i,-27,18.5,1),Xf(t,i,27,18.5,.94),D_(t,i);let w=[],v=[];[[-36.5,-40,1.16,0,0],[36.5,-40,1.12,0,.6],[-40.5,-17,1.05,2,1.1],[40.5,-14,1.1,0,.2],[-41.5,9,1.02,0,.8],[41.5,8,1.06,2,1.4],[-36,35.5,.96,0,.4],[37,36,.98,0,1],[-22.5,9.5,1.16,2,.3],[25.5,-12,1.08,2,.9],[-31.5,30,.72,1,0],[32,30.5,.76,1,.2],[-32,-27,.9,2,.6],[32,-28,.92,0,.1],[-11.5,-46.5,.86,1,.1],[11.5,-46.5,.82,1,.15],[-26.5,-1.5,.95,0,.5],[27.5,-3.5,.9,2,.2],[-17.5,34.5,.98,0,.7],[17.5,34,.96,0,.3],[-19.5,-33.5,.92,1,.1],[19.5,-34,.95,0,.4],[34.5,12.5,.9,0,.6],[-35,17.5,.92,2,.8],[-52,-22,1.25,0,.5],[52,-16,1.28,0,.9],[-53,12,1.14,0,.2],[54,18,1.18,0,.7],[-28,-55,1.22,0,.3],[25,-56,1.3,0,.8],[-49,40,1.1,0,.1],[50,39,1.12,0,.6],[-14,-55,1,1,0],[9,-57,1.12,0,.4],[-57,26,1.15,0,.2],[57,30,1.05,0,.7],[-38,50,1.1,0,.3],[40,51,1.05,0,.8],[-21,51,.95,0,.5],[22,52,1,1,.1],[-60,-4,1.3,0,.9],[60,2,1.2,2,.2],[-35,-64,1.3,0,.6],[33,-65,1.25,0,.1]].forEach(([ot,wt,Tt,ct,yt],Mt)=>{let gt=N_(i,ct,Tt,yt,Mt);gt.group.position.set(ot,0,wt),gt.group.rotation.y=Mt*1.37,gt.phase=Mt*1.19,t.add(gt.group),w.push(gt),Math.abs(ot)<44&&wt>-48&&wt<42&&v.push({x:ot,z:wt,r:.62*Tt})}),e.trees=w,e.treeColliders=v;let D=[],O=new Mn({color:"#1f1c1a",side:fe});{let ot=new se;ot.setAttribute("position",new zt([0,0,.25,0,0,-.22,.85,.05,-.1],3)),ot.computeVertexNormals();for(let wt=0;wt<11;wt++){let Tt=new Se,ct=new lt(new Sn(.09,.62,5),O);ct.rotation.x=Math.PI/2,Tt.add(ct);let yt=new lt(ot,O),Mt=new lt(ot,O);Mt.scale.x=-1,Tt.add(yt,Mt),Tt.userData={wl:yt,wr:Mt,radius:23+wt%5*4.2,height:33+wt*5.3%26,speed:.24+wt%4*.05,phase:wt*1.7,wob:wt%3*.6},t.add(Tt),D.push(Tt)}}e.birds=D;let K={};for(let ot of Object.keys(xr))K[ot]=C_(xr[ot]);let Q="golden",k=Wf(K.golden);e.cur=k,e.targetName=Q;function dt(){n.uTop.value.copy(k.topColor),n.uHorizon.value.copy(k.horizonColor),n.uBottom.value.copy(k.bottomColor),n.uSunColor.value.copy(k.skySun),n.uCloudColor.value.copy(k.cloudColor),n.uCloudShadow.value.copy(k.cloudShadow),n.uSunDir.value.copy(k.sunDir),n.uCloudiness.value=k.cloudiness,n.uStars.value=k.stars,n.uNight.value=k.nightF,a.position.copy(k.sunDir).multiplyScalar(180).add(a.target.position),a.color.copy(k.sunColor),a.intensity=k.sunIntensity,o.color.copy(k.hemiSky),o.groundColor.copy(k.hemiGround),o.intensity=k.hemiIntensity,c.color.copy(k.fillColor),c.intensity=k.fillIntensity,c.position.set(-k.sunDir.x*50+10,26,-k.sunDir.z*50+18),l.forEach(Tt=>{Tt.intensity=k.uplight*1500}),t.fog&&(t.fog.color.copy(k.fogColor),t.fog.density=k.fogDensity);let ot=k.horizonColor.clone().lerp(k.topColor,.68).multiplyScalar(.74),wt=k.horizonColor.clone().lerp(k.topColor,.5).multiplyScalar(.84);d[0].color.copy(ot),d[1].color.copy(wt)}let j=!1;e.transitionActive=!1;function J(ot){K[ot]&&(Q=ot,e.targetName=ot,j=!0)}e.setTarget=J,e.applyImmediate=ot=>{K[ot]&&(Q=ot,e.targetName=ot,Object.assign(k,Wf(K[ot]))),j=!1,e.transitionActive=!1,dt()},dt();let ft=0;return e.update=ot=>{ft+=ot;let wt=1-Math.exp(-ot*2.3);if(P_(k,K[Q],Math.min(1,wt)),j){let Tt=K[Q];Math.max(Math.abs(k.sunIntensity-Tt.sunIntensity)/4,Math.abs(k.hemiIntensity-Tt.hemiIntensity),Math.abs(k.exposure-Tt.exposure),Math.abs(k.windowGlow-Tt.windowGlow)/2.5,Math.abs(k.uplight-Tt.uplight),Math.abs(k.stars-Tt.stars),Math.abs(k.fogDensity-Tt.fogDensity)*200)<.002&&(j=!1),e.transitionActive=j}n.uTime.value=ft,dt();for(let Tt of w)Tt.group.rotation.z=Math.sin(ft*.62+Tt.phase)*.008*Tt.sway,Tt.group.rotation.x=Math.cos(ft*.5+Tt.phase*1.3)*.006*Tt.sway,Tt.foliage&&(Tt.foliage.rotation.z=Math.sin(ft*.86+Tt.phase*1.7)*.016*Tt.sway,Tt.foliage.rotation.x=Math.cos(ft*.74+Tt.phase)*.012*Tt.sway);for(let Tt of D){let ct=Tt.userData,yt=ct.phase+ft*ct.speed,Mt=ct.radius+Math.sin(yt*1.7+ct.wob)*2.4,gt=ct.height+Math.sin(yt*2.3+ct.wob)*2.2;Tt.position.set(Math.cos(yt)*Mt,gt,Math.sin(yt)*Mt);let Pt=-Math.sin(yt),Ft=Math.cos(yt);Tt.rotation.y=Math.atan2(Pt,Ft);let kt=Math.sin(ft*10.5+ct.phase*3)*.55+.15;ct.wl.rotation.z=kt,ct.wr.rotation.z=-kt,Tt.rotation.z=-.25}},e}function I_(i,t){let e=new Se;e.name="mainHall",i.add(e);let n=-39.2,s=1.3,r=new lt(new pe(29,1.3,13.4),t.stoneBlocks(7,1));r.position.set(0,.65,n),r.castShadow=r.receiveShadow=!0,e.add(r);let a=new lt(new pe(29.5,.18,13.9),t.stoneCap);a.position.set(0,1.34,n),a.receiveShadow=!0,e.add(a);for(let p=0;p<5;p++){let x=new lt(new pe(7,.26*(p+1),.5),t.stoneCap);x.position.set(0,.13*(p+1),n+6.7+(4-p)*.32-.1),x.receiveShadow=!0,e.add(x)}let o=n-4.6,c=n+2.4,l=new lt(new pe(21.5,5.9,6.8),t.redWall);l.position.set(0,s+2.95,(c+o)/2-.2),l.castShadow=l.receiveShadow=!0,e.add(l);for(let p=0;p<=6;p++){let x=-10.2+p*3.4,m=new lt(new jt(.32,.35,5.9,12),t.column);m.position.set(x,s+2.95,n+5.8),m.castShadow=!0,e.add(m);let g=new lt(new jt(.5,.56,.34,12),t.stoneCap);g.position.set(x,s+.17,n+5.8),e.add(g)}let h=new lt(new pe(21.6,.46,.5),t.beam);h.position.set(0,s+5.72,n+5.8),h.castShadow=!0,e.add(h);for(let p of[-6.8,-3.4,0,3.4,6.8]){let x=new lt(new Ke(2.7,4.4),t.latticeDoor4);x.position.set(p,s+2.45,c+.02),e.add(x)}let u=new lt(L_(14.4,7.6,7.2,s+6.35,s+9.75,n+.15),t.roof);u.castShadow=!0,u.receiveShadow=!0,e.add(u);let f=s+6.3;for(let[p,x,m,g]of[[29.2,.26,0,n+.15+7.6],[29.2,.26,0,n+.15-7.6],[.26,15.6,-14.4,n+.15],[.26,15.6,14.4,n+.15]]){let M=new lt(new pe(p,.28,x),t.beam);M.position.set(m,f-.1,g),M.castShadow=!0,e.add(M)}let d=new lt(new pe(14.6,.42,.42),t.ridge);d.position.set(0,s+9.86,n+.15),e.add(d);for(let p of[-1,1]){let x=new lt(new Sn(.34,1.2,6),t.ridge);x.position.set(p*7.25,s+10.45,n+.15),x.rotation.z=p*-.2,e.add(x)}for(let p of[-1,1]){let x=p*14.4,m=n+.15+7.6,g=n+.15-7.6,M=[new A(x,f+.16,m),new A(p*9.6,f+.9,n+.15+4.7),new A(p*7.2,s+9.95,n+.15)],b=new lt(new ni(new qn(M),10,.17,5,!1),t.ridge);e.add(b);let _=[new A(x,f+.16,g),new A(p*9.6,f+.9,n+.15-4.7),new A(p*7.2,s+9.95,n+.15)],H=new lt(new ni(new qn(_),10,.17,5,!1),t.ridge);e.add(H)}}function L_(i,t,e,n,s,r){let a=[],o=[],c=[],l=(x,m,g,M,b,_)=>{let H=a.length/3;for(let S of[x,m,g,M])a.push(...S);o.push(0,0,b,0,b,_,0,_),c.push(H,H+1,H+2,H,H+2,H+3)},h=(x,m,g,M,b)=>{let _=a.length/3;for(let H of[x,m,g])a.push(...H);o.push(0,0,M,0,M*.5,b),c.push(_,_+1,_+2)},u=r+t,f=r-t,d=Math.hypot(t,s-n)/4;l([-i,n,u],[i,n,u],[e,s,r],[-e,s,r],i*2/3.7,d),l([i,n,f],[-i,n,f],[-e,s,r],[e,s,r],i*2/3.7,d),h([-i,n,f],[-i,n,u],[-e,s,r],t*2/3.7,d*1.2),h([i,n,u],[i,n,f],[e,s,r],t*2/3.7,d*1.2);let p=new se;return p.setAttribute("position",new zt(a,3)),p.setAttribute("uv",new zt(o,2)),p.setIndex(c),p.computeVertexNormals(),p}function Uh(i,t,e,n,s){let r=[],a=[],o=[];for(let u=0;u<4;u++){let f=u*Math.PI/2,d=Math.sin(f),p=Math.cos(f),x=Math.cos(f),m=-Math.sin(f),g=r.length/3;for(let M=0;M<=12;M++){let b=M/12,_=Ce.lerp(i,t,b),H=Ce.lerp(e,n,Math.pow(b,1.45));for(let S=0;S<=10;S++){let L=-1+2*S/10,U=L*_,w=H+s*Math.pow(Math.abs(L),6)*Math.pow(1-b,1.7);r.push(d*(_+s*.2*Math.pow(Math.abs(L),6)*Math.pow(1-b,2))+x*U,w,p*(_+s*.2*Math.pow(Math.abs(L),6)*Math.pow(1-b,2))+m*U),a.push(L*(i*2/3.6),b*1.1)}}for(let M=0;M<12;M++)for(let b=0;b<10;b++){let _=g+M*11+b,H=_+1,S=_+10+1,L=S+1;o.push(_,S,H,H,S,L)}}let h=new se;return h.setAttribute("position",new zt(r,3)),h.setAttribute("uv",new zt(a,2)),h.setIndex(o),h.computeVertexNormals(),h}function Xf(i,t,e,n,s=1){let r=new Se;r.position.set(e,0,n),r.scale.setScalar(s),i.add(r);let a=new lt(new pe(6.8,.9,6.8),t.stoneBlocks(3,1));a.position.y=.45,a.castShadow=a.receiveShadow=!0,r.add(a);let o=new lt(new pe(7.1,.16,7.1),t.stoneCap);o.position.y=.94,r.add(o);for(let m of[-1,1])for(let g of[-1,1]){let M=new lt(new jt(.28,.3,3.5,10),t.column);M.position.set(m*2.35,1+1.75,g*2.35),M.castShadow=!0,r.add(M)}let c=new lt(Uh(4.1,2.3,4.35,6.2,.55),t.roof);c.castShadow=!0,r.add(c);let l=new lt(new pe(3.2,2.1,3.2),t.redWall);l.position.y=6.2+.9,l.castShadow=!0,r.add(l);let h=[];for(let m of[-1,1])for(let g of[-1,1]){let M=new lt(new jt(.17,.18,2.1,8),t.column);M.position.set(m*1.55,7.1,g*1.55),r.add(M)}let u=new wn({color:"#2a1810",emissive:new Dt("#ffb057"),emissiveIntensity:.3,roughness:.7});u.userData.isWindowGlow=!0;for(let[m,g,M]of[[0,1.62,0],[0,-1.62,Math.PI],[1.62,0,Math.PI/2],[-1.62,0,-Math.PI/2]]){let b=new lt(new Ke(1.4,1.15),u);b.position.set(m,7.15,g),b.rotation.y=M,r.add(b)}let f=new lt(Uh(3.25,.24,8.2,10.5,.75),t.roof);f.castShadow=!0,r.add(f);let d=new lt(new xe(.26,12,10),t.iron);d.position.y=10.85,r.add(d);let p=new lt(new Sn(.12,1,8),t.iron);p.position.y=11.45,r.add(p);let x=new Yn(16756832,0,11,2);return x.position.set(0,4.2,0),x.userData.pavilionLight=!0,r.add(x),r}function D_(i,t){let e=new Se;e.position.set(-8.8,0,27.2),e.scale.setScalar(.92),i.add(e);let n=new lt(new jt(1.5,1.7,.36,8),t.stoneCap);n.position.y=.18,n.castShadow=!0,e.add(n);let s=new lt(new jt(1.15,1.3,.36,8),t.stoneBlocks(2,1));s.position.y=.54,e.add(s);for(let h=0;h<3;h++){let u=h*Math.PI*2/3+.5,f=new lt(new jt(.2,.14,1.2,10),t.bronzeDark);f.position.set(Math.sin(u)*.78,1.25,Math.cos(u)*.78),f.castShadow=!0,e.add(f)}let r=new lt(new xe(1.15,24,16),t.bronze);r.scale.set(1,.86,1),r.position.y=2.25,r.castShadow=!0,e.add(r);let a=new lt(new ce(.9,.14,8,28),t.bronzeDark);a.rotation.x=Math.PI/2,a.position.y=3,e.add(a);for(let h of[-1,1]){let u=new lt(new ce(.36,.1,8,16,Math.PI),t.bronzeDark);u.position.set(h*1.02,3,0),u.rotation.z=h*-.5,e.add(u)}let o=new lt(new Sn(1.28,1.1,8),t.bronzeDark);o.position.y=4.05,o.castShadow=!0,e.add(o);let c=new lt(new xe(.2,12,8),t.bronze);c.position.y=4.7,e.add(c);let l=new lt(new jt(.5,.62,.5,8,1,!0),new Mn({color:"#ffb35e",transparent:!0,opacity:.35,side:fe,depthWrite:!1,toneMapped:!1}));l.position.y=3.38,e.add(l)}var Ya=null;function U_(){if(Ya)return Ya;let i=new Ke(1,1).toNonIndexed(),t=new Ke(1,1).toNonIndexed();return t.rotateY(Math.PI/2),Ya=Ii([i,t],!1),Ya}function Ih(i){let t=[];for(let n of i){let s=new A(n.p0[0],n.p0[1],n.p0[2]),a=new A(n.p1[0],n.p1[1],n.p1[2]).clone().sub(s),o=a.length();if(o<.02)continue;let c=new jt(n.r1,n.r0,o,n.seg||7,1,!1);c.translate(0,o/2,0);let l=new ae().setFromUnitVectors(new A(0,1,0),a.normalize());c.applyQuaternion(l),c.translate(s.x,s.y,s.z);let h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*Math.max(1,Math.round(n.r0*6/.35)),h.getY(u)*Math.max(1,o*.45));t.push(c.toNonIndexed()),c.dispose()}let e=Ii(t,!1);return t.forEach(n=>n.dispose()),e}function Lh(i,t,e){let n=i[t],s=new Je(U_(),n,e.length),r=new Kt,a=new ae,o=new Be,c=new A,l=new A,h=new Dt;return e.forEach((u,f)=>{o.set(u.rx,u.ry,u.rz,"YXZ"),a.setFromEuler(o),r.compose(l.set(u.x,u.y,u.z),a,c.set(u.w,u.h,1)),s.setMatrixAt(f,r),h.setRGB(u.tr,u.tg,u.tb),s.setColorAt(f,h)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=!1,s.receiveShadow=!0,s}function N_(i,t,e,n,s){let r=new Se,a=(()=>{let L=s*9173+7919>>>0;return()=>(L=L*1664525+1013904223>>>0,L/4294967296)})(),o=(L,U,w)=>new A(L,U,w),c=[],l=[],h=(L,U,w,v,F=7)=>c.push({p0:[L.x,L.y,L.z],p1:[U.x,U.y,U.z],r0:w,r1:v,seg:F});if(t===1){let L=(8.8+a()*2)*e,U=L*.88,w=o(0,0,0),v=.36*e,F=5;for(let J=1;J<=F;J++){let ft=J/F,ot=o(Math.sin(ft*2.3+s)*.16*ft*e,U*ft,Math.cos(ft*1.9+s*1.3)*.12*ft*e);h(w,ot,v,v*.8,8),w=ot,v*=.8}let D=8+Math.floor(a()*4);for(let J=0;J<D;J++){let ft=U*(.2+.74*((J+a()*.6)/D)),ot=J*2.399+a()*.7,wt=(1+a()*.9)*e*(1.18-.55*(ft/L)),Tt=o(0,ft,0),ct=o(Math.sin(ot)*wt,ft+wt*(.5+a()*.35),Math.cos(ot)*wt);h(Tt,ct,.085*e,.03*e,5)}let O=L*.12,K=L*1.03,Q=(1.5+a()*.34)*e,k=Math.round(175+a()*45);for(let J=0;J<k;J++){let ft=Math.pow((J+a())/k,.94),ot=O+(K-O)*ft,wt=Math.pow(Math.sin(Math.PI*Math.min(1,ft*.9+.065)),.6)*(1-ft*.3),Tt=Q*Math.max(.1,wt)*Math.sqrt(a()),ct=a()*6.283,yt=Math.sin(ct)*Tt+Math.sin(ot*.33+s)*.12*e,Mt=Math.cos(ct)*Tt,gt=(.82+a()*.5)*e,Pt=(1.15+a()*.8)*e,Ft=.74+a()*.32;l.push({x:yt,y:ot,z:Mt,w:gt,h:Pt,rx:(a()-.5)*.42,ry:ct+(a()-.5)*1.9,rz:(a()-.5)*.42,tr:Ft*(.94+.05*n),tg:Ft*(.98+.02*n),tb:Ft*.9})}for(let J=0;J<5;J++){let ft=(.5+a()*.25)*e,ot=(.95+a()*.35)*e;l.push({x:(a()-.5)*.3*e,y:L*(.98+a()*.05),z:(a()-.5)*.3*e,w:ft,h:ot,rx:(a()-.5)*.3,ry:a()*6.28,rz:(a()-.5)*.3,tr:.9,tg:.94,tb:.84})}let dt=new lt(Ih(c),i.bark);dt.castShadow=!0,dt.receiveShadow=!0;let j=Lh(i,"leafCypress",l);return r.add(dt,j),Dh(r,i,e),{group:r,sway:.55,foliage:j}}if(t===2){let U=(7.4+a()*1.8)*e*.93,w=(a()-.5)*.7,v=(a()-.5)*.55,F=J=>w*J*J*e+Math.sin(J*3.1+s)*.16*e*Math.sin(J*Math.PI),D=J=>v*J*J*e+Math.cos(J*2.6+s*.7)*.12*e*Math.sin(J*Math.PI),O=o(0,0,0),K=.38*e,Q=4;for(let J=1;J<=Q;J++){let ft=J/Q,ot=o(F(ft),U*ft,D(ft));h(O,ot,K,K*.74,9),O=ot,K*=.74}let k=5+Math.floor(a()*2);for(let J=0;J<k;J++){let ft=J/(k-1),ot=.36+.6*ft,wt=U*ot,Tt=Math.max(3,Math.round(6.2-ft*2.4+a()*.8)),ct=(3.5-1.75*ft+a()*.5)*e,yt=J*1.17+a()*.9+s;for(let Mt=0;Mt<Tt;Mt++){let gt=yt+Mt*(6.283/Tt)+(a()-.5)*.55,Pt=ct*(.7+a()*.45),Ft=F(ot),kt=D(ot),nt=o(Ft,wt+(a()-.5)*.22*e,kt),q=Pt*(.08+a()*.14),Y=o(Ft+Math.sin(gt)*Pt,wt+q,kt+Math.cos(gt)*Pt);h(nt,Y,.095*e*(1-ft*.4),.022*e,5);let E=2+Math.floor(a()*2);for(let vt=0;vt<E;vt++){let Rt=.52+.5*((vt+a())/E),Et=Ft+(Y.x-Ft)*Rt,T=kt+(Y.z-kt)*Rt,y=wt+q*Rt,I=gt+(a()>.5?1:-1)*(.32+a()*.55),N=Pt*(.24+a()*.2),R=Et+Math.sin(I)*N,C=T+Math.cos(I)*N,V=y+N*(.04+a()*.14);h(o(Et,y,T),o(R,V,C),.032*e,.012*e,4);let W=(1.25+a()*.65)*e,B=(.9+a()*.45)*e,Z=.72+a()*.34;l.push({x:R,y:V+.08*e,z:C,w:W,h:B,rx:-Math.PI/2+(a()-.5)*.5,ry:I+Math.PI+(a()-.5)*1,rz:(a()-.5)*.5,tr:Z*(.9+.04*n),tg:Z*.98,tb:Z*.86})}let et=(1.4+a()*.7)*e,z=(1+a()*.5)*e,ht=.78+a()*.3;l.push({x:Y.x,y:Y.y+.2*e,z:Y.z,w:et,h:z,rx:-Math.PI/2+(a()-.5)*.5,ry:gt+Math.PI+(a()-.5)*.9,rz:(a()-.5)*.5,tr:ht*(.9+.04*n),tg:ht*.98,tb:ht*.86})}}for(let J=0;J<4;J++){let ft=(1.3+a()*.5)*e,ot=(.95+a()*.35)*e,wt=.84+a()*.2;l.push({x:F(1)+(a()-.5)*.5*e,y:U+.35*e+a()*.25*e,z:D(1)+(a()-.5)*.5*e,w:ft,h:ot,rx:-Math.PI/2+(a()-.5)*.55,ry:a()*6.28,rz:(a()-.5)*.55,tr:wt*(.9+.04*n),tg:wt*.98,tb:wt*.86})}let dt=new lt(Ih(c),i.barkPine);dt.castShadow=!0,dt.receiveShadow=!0;let j=Lh(i,"leafPine",l);return r.add(dt,j),Dh(r,i,e),{group:r,sway:.7,foliage:j}}let u=(9.2+a()*2.2)*e,f=(3+a()*.8)*e,d=(a()-.5)*.55,p=(a()-.5)*.45,x=o(0,0,0),m=.46*e,g=3;for(let L=1;L<=g;L++){let U=L/g,w=o(d*U*U*e,f*U,p*U*U*e);h(x,w,m,m*.8,10),x=w,m*=.8}let M=[],b=(L,U,w,v,F)=>{let D=L.clone().addScaledVector(U,w);if(h(L,D,v,v*.66,F>=1?7:5),F<=0){M.push({p:D,s:1});return}let O=F>=2?3:2;for(let K=0;K<O;K++){let Q=K/O*6.283+a()*1.9+s,k=.4+a()*.42,dt=Math.abs(U.y)>.92?o(1,0,0):o(0,1,0),j=new A().crossVectors(U,dt).normalize(),J=new A().crossVectors(U,j).normalize(),ft=U.clone().multiplyScalar(Math.cos(k)).addScaledVector(j,Math.sin(k)*Math.cos(Q)).addScaledVector(J,Math.sin(k)*Math.sin(Q));ft.y+=.16,ft.normalize();let ot=w*(.66+a()*.16);b(D,ft,ot,v*.62,F-1),F===1&&M.push({p:D.clone().addScaledVector(U,w*.32),s:.92})}},_=3+(a()>.4?1:0);for(let L=0;L<_;L++){let U=L/_*6.283+a()*.9+s,w=.46+a()*.34,v=o(Math.sin(U)*Math.sin(w),Math.cos(w),Math.cos(U)*Math.sin(w)).normalize();b(x.clone(),v,(2.55+a()*.85)*e,m*.84,2)}for(let L of M){let U=4+Math.floor(a()*2);for(let w=0;w<U;w++){let v=o((a()-.5)*1.6*e,(a()-.4)*1.05*e,(a()-.5)*1.6*e),F=(1.12+a()*.62)*e*L.s,D=F*(.86+a()*.26),O=.72+a()*.34;l.push({x:L.p.x+v.x,y:L.p.y+v.y,z:L.p.z+v.z,w:F,h:D,rx:(a()-.5)*1.05,ry:a()*6.283,rz:(a()-.5)*.8,tr:O*(.97+.05*n),tg:O*.98,tb:O*(.82-.03*n)})}}let H=new lt(Ih(c),i.bark);H.castShadow=!0,H.receiveShadow=!0;let S=Lh(i,"leafBroad",l);return r.add(H,S),Dh(r,i,e),{group:r,sway:1,foliage:S}}var Za=null,$a=null;function Dh(i,t,e,n=3.6){$a||($a=new Ke(1,1),$a.rotateX(-Math.PI/2));let s=new lt($a,t.blobShadow);s.scale.set(2*n*e,1,1.65*n*e),s.position.set(1.55*e,.062,-1.05*e),s.renderOrder=2,i.add(s),Za||(Za=new ya(.72,1,22,1),Za.rotateX(-Math.PI/2));let r=new lt(Za,t.pitRing);r.scale.setScalar(.98*e),r.position.y=.052,r.receiveShadow=!0,i.add(r);let a=new lt(H_(),t.soil);a.scale.setScalar(.72*.98*e),a.position.y=.043,a.receiveShadow=!0,i.add(a)}var Ka=null;function H_(){return Ka||(Ka=new hr(1,20),Ka.rotateX(-Math.PI/2)),Ka}function F_(i,t){let e=(()=>{let k=20261216;return()=>(k=k*1664525+1013904223>>>0,k/4294967296)})(),n=new wn({color:"#7f7c75",roughness:1,metalness:0}),s=new lt(new hr(285,56),n);s.rotation.x=-Math.PI/2,s.position.set(0,-.045,-4),s.receiveShadow=!1,i.add(s);let r=new pe(1,1,1);r.translate(0,.5,0);let a=(()=>{let k=[],dt=[],j=[],J=[-.5,0,-.5],ft=[.5,0,-.5],ot=[.5,0,.5],wt=[-.5,0,.5],Tt=[-.5,.5,0],ct=[.5,.5,0],yt=(Ft,kt,nt,q)=>{let Y=k.length/3;for(let E of[Ft,kt,nt,q])k.push(E[0],E[1],E[2]),j.push(E[0]+.5,E[2]+.5);dt.push(Y,Y+1,Y+2,Y,Y+2,Y+3)},Mt=(Ft,kt,nt)=>{let q=k.length/3;for(let Y of[Ft,kt,nt])k.push(Y[0],Y[1],Y[2]),j.push(Y[0]+.5,Y[1]);dt.push(q,q+1,q+2)};yt(wt,ot,ct,Tt),yt(ft,J,Tt,ct),Mt(ot,ft,ct),Mt(J,wt,Tt);let gt=k.length/3;k.push(-.53,.5,0,.53,.5,0,.53,.56,0,-.53,.56,0),j.push(0,0,1,0,1,1,0,1),dt.push(gt,gt+1,gt+2,gt,gt+2,gt+3,gt+2,gt+1,gt,gt+3,gt+2,gt);let Pt=new se;return Pt.setAttribute("position",new zt(k,3)),Pt.setAttribute("uv",new zt(j,2)),Pt.setIndex(dt),Pt.computeVertexNormals(),Pt})(),o=[],c=new Set,l=0;for(;o.length<1020&&l<4e4;){l++;let k=e()*Math.PI*2,dt=Math.sqrt(3600+e()*59904),j=Math.cos(k)*dt,J=Math.sin(k)*dt-4;if(Math.abs(j)<57&&J>-61&&J<57||Math.abs(j)<11&&J>40)continue;let ft=Math.round(j/10.6),ot=Math.round(J/10.6),wt=ft+","+ot;if(c.has(wt))continue;c.add(wt);let Tt=e()>.5,ct=8.2+e()*3.6,yt=5.6+e()*2.2,Mt=2.6+e()*1.3;o.push({x:j+(e()-.5)*1.8,z:J+(e()-.5)*1.8,w:Tt?yt:ct,d:Tt?ct:yt,h:Mt,ry:(e()-.5)*.08+(e()>.9?.3:0),roofH:1.65+e()*.7,tone:e(),kind:e()})}let h=o.length,u=new wn({color:"#ffffff",roughness:.95,metalness:0}),f=new wn({color:"#ffffff",roughness:.92,metalness:.02}),d=new Je(r,u,h),p=new Je(a,f,h),x=new Kt,m=new ae,g=new Be,M=new A,b=new A,_=new Dt,H=["#b3a794","#a69a88","#bdb3a1","#9c958b","#c4b8a2","#a99884","#b0a08c"],S=["#63666a","#6e7175","#585c63","#767570","#50545c","#6f6e69","#5d6168","#7a7872","#686a6d","#8f6450"];o.forEach((k,dt)=>{g.set(0,k.ry,0,"YXZ"),m.setFromEuler(g),x.compose(M.set(k.x,0,k.z),m,b.set(k.w,k.h,k.d)),d.setMatrixAt(dt,x),_.set(H[Math.floor(k.tone*H.length)%H.length]).multiplyScalar(.9+k.kind*.2),d.setColorAt(dt,_),x.compose(M.set(k.x,k.h-.02,k.z),m,b.set(k.w+.7,k.roofH,k.d+.75)),p.setMatrixAt(dt,x),_.set(S[Math.floor(k.kind*997%S.length)]).multiplyScalar(.86+k.tone*.26),p.setColorAt(dt,_)}),d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),p.instanceColor&&(p.instanceColor.needsUpdate=!0),d.castShadow=!1,d.receiveShadow=!1,p.castShadow=!1,p.receiveShadow=!1,i.add(d,p);let L=[];for(let k=0;k<20;k++){let dt=e()*Math.PI*2,j=300+e()*110,J=Math.cos(dt)*j,ft=Math.sin(dt)*j-4;Math.abs(J)<16&&ft>0||L.push({x:J,z:ft,w:15+e()*14,d:10+e()*9,h:5.5+e()*6.5,tone:e()})}let U=new pe(1,1,1);U.translate(0,.5,0);let w=new wn({color:"#ffffff",roughness:.9}),v=new Je(U,w,L.length),F=["#bdb8ad","#b1aea8","#c6beb0","#a8acb2","#bcae9f"];L.forEach((k,dt)=>{x.compose(M.set(k.x,0,k.z),m.identity(),b.set(k.w,k.h,k.d)),v.setMatrixAt(dt,x),v.setColorAt(dt,_.set(F[Math.floor(k.tone*F.length)%F.length]).multiplyScalar(.86+e()*.2))}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.castShadow=!1,v.receiveShadow=!1,i.add(v);let D=new wn({color:"#958e80",roughness:1}),O=new lt(new Ke(8.4,150),D);O.rotation.x=-Math.PI/2,O.position.set(0,-.035,160),O.receiveShadow=!1,i.add(O);let K=new wn({color:"#8e8a80",roughness:1}),Q=new lt(new Ke(420,6.2),K);Q.rotation.x=-Math.PI/2,Q.position.set(0,-.038,128),Q.receiveShadow=!1,i.add(Q)}var Ja=class{constructor(){this.ctx=null,this.enabled=!1,this.timer=null,this.nodes=[]}async enable(){if(this.enabled)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;if(this.ctx||(this.ctx=new t),this.ctx.state==="suspended"&&await this.ctx.resume(),this.master){this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),this.ctx.currentTime),this.master.gain.exponentialRampToValueAtTime(.55,this.ctx.currentTime+1.2),this.enabled=!0,this.scheduleBell();return}let e=this.ctx,n=e.createGain();n.gain.value=1e-4,n.connect(e.destination),this.master=n;let s=e.sampleRate*5,r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0),o=0;for(let d=0;d<s;d++){let p=Math.random()*2-1;o=(o+.02*p)/1.02,a[d]=o*3.2}let c=e.createBufferSource();c.buffer=r,c.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=420,l.Q.value=.65;let h=e.createGain();h.gain.value=.28,this.windGain=h,c.connect(l).connect(h).connect(n),c.start();let u=e.createOscillator();u.frequency.value=.11;let f=e.createGain();f.gain.value=.14,u.connect(f).connect(h.gain),u.start(),this.nodes.push(c,u),n.gain.exponentialRampToValueAtTime(.55,e.currentTime+2.2),this.enabled=!0,this.scheduleBell()}bell(t=760,e=.14,n=0){let s=this.ctx;if(!s)return;let r=s.currentTime+n,a=[[1,1,2.6],[2.02,.42,1.7],[2.76,.34,1.25],[4.07,.16,.8],[5.42,.12,.55]],o=s.createGain();o.gain.value=e;let c=s.createStereoPanner?s.createStereoPanner():null;c?(c.pan.value=Math.random()*1.4-.7,o.connect(c).connect(this.master)):o.connect(this.master);for(let[l,h,u]of a){let f=s.createOscillator();f.type="sine",f.frequency.value=t*l*(.996+Math.random()*.008);let d=s.createGain();d.gain.setValueAtTime(1e-4,r),d.gain.exponentialRampToValueAtTime(h,r+.012),d.gain.exponentialRampToValueAtTime(1e-4,r+u),f.connect(d).connect(o),f.start(r),f.stop(r+u+.05)}}scheduleBell(){if(!this.enabled)return;let t=1100+Math.random()*2600;this.timer=setTimeout(()=>{if(!this.enabled)return;let e=[587.33,659.25,783.99,880,1046.5,1174.66],n=e[Math.floor(Math.random()*e.length)]*(Math.random()>.5?.5:1);this.bell(n,.05+Math.random()*.06),Math.random()>.6&&this.bell(n*1.5,.035,.35+Math.random()*.4),this.scheduleBell()},t)}disable(){if(this.enabled=!1,this.timer&&(clearTimeout(this.timer),this.timer=null),this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.ctx.currentTime),this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.25)),this.ctx){let t=this.ctx;setTimeout(()=>{!this.enabled&&t.state==="running"&&t.suspend()},700)}}async toggle(){return this.enabled?(this.disable(),!1):(await this.enable(),!0)}};var O_={finial:{kind:"\u5854\u5239",name:"\u5854\u5239 \xB7 \u51A0\u8868\u5168\u5854",meta:"\u603B\u9AD8 11.77 m\uFF08\u590D\u539F\u53E3\u5F84\uFF09",desc:"\u7816\u780C\u4EF0\u83B2\u5239\u5EA7\u4E4B\u4E0A\uFF0C\u94C1\u8D28\u5239\u8EAB\u7531\u8986\u94B5\u3001\u4E94\u91CD\u76F8\u8F6E\u3001\u5706\u5149\u3001\u4EF0\u6708\u3001\u5B9D\u76D6\u4E0E\u5B9D\u73E0\u5C42\u5C42\u6536\u675F\uFF1B\u516B\u6761\u94C1\u94FE\u659C\u62C9\u81F3\u6512\u5C16\u9876\u5782\u810A\u3002\u53E6\u4E00\u7EC4\u5B9E\u6D4B\u6570\u636E\u4E3A\u5239\u5EA7 2.17 m + \u94C1\u5239 9.95 m\u3002",tags:["\u8986\u94B5","\u4E94\u91CD\u76F8\u8F6E","\u516B\u6761\u94C1\u94FE","11.77 m"]},f5:{kind:"\u660E\u5C42 \xB7 \u4E94\u5C42",name:"\u4E94\u5C42\u660E\u5C42 \xB7 \u6BD7\u5362\u906E\u90A3\u4F5B",meta:"\u5C42\u9AD8 10.01 m\uFF08\u542B\u9876\u76D6\u6821\u6B63 10.97 m\uFF09\uFF5C\u6BCF\u9762\u9762\u9614 8.02 m",desc:"\u4E94\u5C42\u662F\u5854\u8EAB\u6700\u9AD8\u7684\u793C\u4F5B\u5C42\uFF0C\u5E73\u9762\u6536\u81F3\u6700\u5C0F\uFF1A\u6BCF\u9762\u9762\u9614 8.02 m\u3002\u5185\u69FD\u4E2D\u592E\u5851\u6BD7\u5362\u906E\u90A3\u4F5B\uFF0C\u516B\u5927\u83E9\u8428\u5206\u5750\u516B\u65B9\uFF1B\u4E0A\u8986\u516B\u89D2\u6512\u5C16\u9876\uFF0C\u6A90\u4E0B\u6597\u62F1\u4ECD\u51FA\u4E09\u8DF3\u3002",tags:["\u516B\u89D2\u6512\u5C16\u9876","\u9762\u9614 8.02 m","\u516B\u89D2\u575B\u5EA7","\u516B\u5927\u83E9\u8428"]},a4:{kind:"\u6697\u5C42 \xB7 \u56DB",name:"\u6697\u5C42\u56DB \xB7 \u4E94\u5C42\u5E73\u5EA7",meta:"\u4F4D\u4E8E\u56DB\u5C42\u6A90\u4E0E\u4E94\u5C42\u697C\u9762\u4E4B\u95F4",desc:"\u5E73\u5EA7\u6697\u5C42\u4E0D\u5BF9\u5916\u5F00\u653E\uFF0C\u5185\u90E8\u4EE5\u659C\u6491\u4E0E\u6881\u678B\u7EC4\u6210\u521A\u6027\u201C\u7B8D\u201D\u3002\u4E94\u5C42\u5E73\u5EA7\u94FA\u4F5C\u51CF\u4E3A\u4E24\u8DF3\u4E94\u94FA\u4F5C\uFF0C\u662F\u516D\u91CD\u6A90\u4E0B\u51FA\u8DF3\u6700\u5C11\u7684\u4E00\u5904\u3002",tags:["\u5E73\u5EA7\u94FA\u4F5C","\u4E24\u8DF3\u4E94\u94FA\u4F5C","\u521A\u6027\u5C42","\u659C\u6491"]},f4:{kind:"\u660E\u5C42 \xB7 \u56DB\u5C42",name:"\u56DB\u5C42\u660E\u5C42 \xB7 \u91CA\u8FE6\u4E0E\u6587\u6B8A\u666E\u8D24",meta:"\u5C42\u9AD8 7.83 m\uFF5C\u6BCF\u9762\u9762\u9614 8.47 m",desc:"\u56DB\u5C42\u575B\u5EA7\u4E0A\u5851\u91CA\u8FE6\u725F\u5C3C\u50CF\uFF0C\u963F\u96BE\u3001\u8FE6\u53F6\u3001\u6587\u6B8A\u3001\u666E\u8D24\u5206\u5217\u4E24\u4FA7\uFF0C\u5176\u4E2D\u6587\u6B8A\u3001\u666E\u8D24\u88AB\u786E\u8BA4\u4E3A\u8FBD\u4EE3\u539F\u5851\u3002\u5357\u6A90\u4E0B\u60AC\u660E\u6B66\u5B97\u6731\u539A\u7167\u201C\u5929\u4E0B\u5947\u89C2\u201D\u533E\u3002",tags:["\u8FBD\u4EE3\u539F\u5851","\u9762\u9614 8.47 m","\u201C\u5929\u4E0B\u5947\u89C2\u201D\u533E"]},a3:{kind:"\u6697\u5C42 \xB7 \u4E09",name:"\u6697\u5C42\u4E09 \xB7 \u56DB\u5C42\u5E73\u5EA7",meta:"\u4F4D\u4E8E\u4E09\u5C42\u6A90\u4E0E\u56DB\u5C42\u697C\u9762\u4E4B\u95F4",desc:"\u6697\u5C42\u5C06\u4E0A\u4E0B\u4E24\u5C42\u7684\u67F1\u7F51\u201C\u53C9\u67F1\u9020\u201D\u54AC\u5408\u5728\u4E00\u8D77\uFF1A\u4E0A\u5C42\u67F1\u811A\u5F00\u53C9\uFF0C\u53C9\u5165\u4E0B\u5C42\u6597\u62F1\uFF0C\u67F1\u5217\u9010\u5C42\u5185\u6536\u534A\u67F1\u5F84\uFF0C\u5F62\u6210\u67D4\u548C\u6536\u5206\u3002",tags:["\u53C9\u67F1\u9020","\u6EE1\u5E03\u659C\u6491","\u9010\u5C42\u6536\u5206"]},f3:{kind:"\u660E\u5C42 \xB7 \u4E09\u5C42",name:"\u4E09\u5C42\u660E\u5C42 \xB7 \u56DB\u65B9\u4F5B",meta:"\u5C42\u9AD8 8.85 m\uFF5C\u6BCF\u9762\u9762\u9614 8.94 m",desc:"\u4E09\u5C42\u5185\u69FD\u4E3A\u516B\u89D2\u5F62\u575B\u5EA7\uFF0C\u4E0A\u5851\u56DB\u65B9\u4F5B\uFF0C\u9762\u5411\u56DB\u65B9\uFF1B\u5357\u9762\u6A90\u4E0B\u60AC\u91D1\u660E\u660C\u4E94\u5E74\uFF081194 \u5E74\uFF09\u738B\u74DB\u6240\u9898\u201C\u91CA\u8FE6\u5854\u201D\u533E\uFF0C\u662F\u6728\u5854\u6700\u53E4\u8001\u7684\u201C\u8EAB\u4EFD\u8BC1\u201D\u3002",tags:["\u56DB\u65B9\u4F5B","\u9762\u9614 8.94 m","\u201C\u91CA\u8FE6\u5854\u201D\u91D1\u4EE3\u539F\u533E","\u516D\u94FA\u4F5C"]},a2:{kind:"\u6697\u5C42 \xB7 \u4E8C",name:"\u6697\u5C42\u4E8C \xB7 \u4E09\u5C42\u5E73\u5EA7",meta:"\u4F4D\u4E8E\u4E8C\u5C42\u6A90\u4E0E\u4E09\u5C42\u697C\u9762\u4E4B\u95F4",desc:"\u6697\u5C42\u5185\u659C\u6491\u4EA4\u9519\u6210\u7F51\uFF0C\u4E0E\u5185\u5916\u4E24\u5708\u67F1\u5217\u5171\u540C\u628A\u5854\u8EAB\u7B8D\u6210\u6574\u4F53\uFF1B\u5916\u69FD\u539F\u672C\u8FD8\u780C\u6709\u5939\u6CE5\u5899\uFF0C\u5F62\u6210\u7B2C\u4E8C\u9053\u6297\u4FA7\u529B\u9632\u7EBF\u3002",tags:["\u659C\u6491\u6210\u7F51","\u7B2C\u4E8C\u9053\u9632\u7EBF","\u5E73\u5EA7\u5C42"]},f2:{kind:"\u660E\u5C42 \xB7 \u4E8C\u5C42",name:"\u4E8C\u5C42\u660E\u5C42 \xB7 \u7ED3\u6784\u6700\u8584\u5F31\u5904",meta:"\u5C42\u9AD8 8.84 m\uFF5C\u6BCF\u9762\u9762\u9614 9.31 m",desc:"\u4E8C\u5C42\u5185\u69FD\u65B9\u5F62\u575B\u5EA7\u4E0A\u5851\u4E00\u4F5B\u4E8C\u83E9\u8428\u4E0E\u4E24\u5C0A\u80C1\u4F8D\u83E9\u8428\u3002\u5B83\u4E5F\u662F\u5168\u5854\u503E\u659C\u6700\u4E25\u91CD\u7684\u90E8\u4F4D\uFF1A2020 \u5E74 8 \u6708\uFF0C\u897F\u5357\u4FA7 23 \u53F7\u67F1\u67F1\u5934\u76F8\u5BF9\u67F1\u811A\u5411\u4E1C\u5317\u504F\u79FB 576.4 mm\uFF0C\u4ECD\u4EE5\u6BCF\u5E74 2\u20133 mm \u6301\u7EED\u53D1\u5C55\u3002",tags:["\u9762\u9614 9.31 m","23 \u53F7\u67F1 576.4 mm","\u6BCF\u5E74 2\u20133 mm","\u4E03\u94FA\u4F5C\u53CC\u676A\u53CC\u4E0B\u6602"]},a1:{kind:"\u6697\u5C42 \xB7 \u4E00",name:"\u6697\u5C42\u4E00 \xB7 \u4E8C\u5C42\u5E73\u5EA7",meta:"\u4F4D\u4E8E\u4E00\u5C42\u4E0A\u6A90\u4E0E\u4E8C\u5C42\u697C\u9762\u4E4B\u95F4",desc:"\u4E00\u5C42\u5927\u4F5B\u5934\u9876\u7684\u6597\u516B\u85FB\u4E95\u5411\u4E0A\u7A7F\u5165\u6697\u5C42\u7A7A\u95F4\uFF0C\u65E2\u5229\u7528\u4E86\u5854\u5FC3\u7684\u9AD8\u5927\u51C0\u7A7A\uFF0C\u4E5F\u8BA9\u6697\u5C42\u6881\u67B6\u907F\u5F00\u4F5B\u50CF\uFF0C\u517C\u987E\u7ED3\u6784\u4E0E\u793C\u4F5B\u529F\u80FD\u3002",tags:["\u6597\u516B\u85FB\u4E95","\u4E00\u5C42\u5E73\u5EA7","\u6881\u67B6\u907F\u8BA9"]},f1:{kind:"\u660E\u5C42 \xB7 \u4E00\u5C42",name:"\u4E00\u5C42\u660E\u5C42 \xB7 \u91CA\u8FE6\u725F\u5C3C\u4F5B",meta:"\u5C42\u9AD8 14.65 m\uFF5C\u6BCF\u9762\u9762\u9614 9.83 m\uFF5C\u526F\u9636\u9762\u9614 12.53 m",desc:"\u5E95\u5C42\u8BBE\u5916\u5ECA\u67F1\u3001\u6A90\u67F1\u3001\u5185\u69FD\u67F1\u4E09\u5708\u67F1\u7F51\uFF0C\u526F\u9636\u5468\u531D\u5F62\u6210\u91CD\u6A90\u3002\u5185\u69FD\u4F9B\u5949\u901A\u9AD8\u7EA6 11 \u7C73\u7684\u91CA\u8FE6\u725F\u5C3C\u5750\u50CF\uFF0C\u83B2\u5EA7\u5E95\u5F84 5.80 m\uFF0C\u50CF\u9876\u4E3A\u6597\u516B\u85FB\u4E95\uFF1B\u5916\u6A90\u6597\u62F1\u4E3A\u5168\u5854\u6700\u9AD8\u7684\u53CC\u676A\u53CC\u4E0B\u6602\u4E03\u94FA\u4F5C\u3002",tags:["\u526F\u9636\u5468\u531D","\u91CA\u8FE6\u725F\u5C3C\u4F5B","\u4E03\u94FA\u4F5C","\u516D\u5E45\u58C1\u753B","\u85FB\u4E95\u76F4\u5F84 9.48 m"]},base:{kind:"\u53F0\u57FA",name:"\u53F0\u57FA \xB7 \u5343\u5E74\u7A33\u5367",meta:"\u8BBE\u8BA1\u603B\u9AD8 4.40 m\uFF08\u5B9E\u6D4B 3.76 m\uFF09",desc:"\u4E0B\u5C42\u65B9\u5F62\u53F0\u57FA\u8FB9\u957F\u7EA6 40 m\u3001\u9AD8 1.66 m\uFF1B\u4E0A\u5C42\u516B\u89D2\u5F62\u53F0\u57FA\u5BF9\u8FB9\u76F4\u5F84\u7EA6 35.47 m\u3001\u9AD8 2.10 m\u3002\u9AD8\u5927\u77F3\u53F0\u8BA9\u6728\u6784\u5E95\u90E8\u8FDC\u79BB\u5730\u4E0B\u6C34\u6C14\uFF0C\u8F6C\u89D2\u4E0E\u6708\u53F0\u671B\u67F1\u4E0A\u5B89\u653E 17 \u5904\u8FBD\u4EE3\u77F3\u72EE\u89D2\u517D\u3002",tags:["\u4E0B\u5C42\u65B9\u53F0 40 m","\u4E0A\u5C42\u516B\u89D2 35.47 m","\u89D2\u517D 17 \u5757","\u6392\u6C34\u9632\u6F6E"]}};function Yf(){let i=new IntersectionObserver(d=>{d.forEach(p=>{p.isIntersecting&&(p.target.classList.add("in"),i.unobserve(p.target))})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});document.querySelectorAll(".reveal").forEach(d=>i.observe(d));let t=(d,p,x=!1)=>x?d.toFixed(p):d.toLocaleString("zh-CN",{minimumFractionDigits:p,maximumFractionDigits:p}),e=d=>{let p=parseFloat(d.dataset.count),x=parseInt(d.dataset.decimals||"0",10),m=d.dataset.plain==="1",g=d.dataset.prefix||"",M=d.dataset.suffix||"",b=performance.now(),_=1500,H=S=>{let L=Math.min(1,(S-b)/_),U=1-Math.pow(1-L,3);d.textContent=g+t(p*U,x,m)+M,L<1&&requestAnimationFrame(H)};requestAnimationFrame(H)},n=new IntersectionObserver(d=>{d.forEach(p=>{p.isIntersecting&&(e(p.target),n.unobserve(p.target))})},{threshold:.4});document.querySelectorAll("[data-count]").forEach(d=>n.observe(d));let s=document.querySelector("#layer-detail"),r=Array.from(document.querySelectorAll(".lv[data-layer], .layer-chip[data-layer]"));function a(d){let p=O_[d];if(!p||!s)return;r.forEach(m=>m.classList.toggle("active",m.dataset.layer===d)),s.classList.remove("swap"),s.offsetWidth,s.classList.add("swap"),s.querySelector(".ld-kind").textContent=p.kind,s.querySelector(".ld-name").textContent=p.name,s.querySelector(".ld-meta").textContent=p.meta,s.querySelector(".ld-desc").textContent=p.desc;let x=s.querySelector(".ld-tags");x.innerHTML=p.tags.map(m=>`<span>${m}</span>`).join("")}r.forEach(d=>d.addEventListener("click",()=>a(d.dataset.layer))),a("f2");let o=Array.from(document.querySelectorAll(".gallery-item")),c=document.querySelector("#lightbox"),l=Array.from(document.querySelectorAll("#gal-filters button")),h=o.slice();if(l.forEach(d=>d.addEventListener("click",()=>{let p=d.dataset.cat||"all";l.forEach(x=>x.classList.toggle("active",x===d)),o.forEach(x=>x.classList.toggle("gal-hide",p!=="all"&&x.dataset.cat!==p)),h=o.filter(x=>p==="all"||x.dataset.cat===p)})),c&&o.length){let d=c.querySelector(".lb-img"),p=c.querySelector(".lb-video"),x=c.querySelector(".lb-cap"),m=c.querySelector(".lb-credit"),g=c.querySelector(".lb-count"),M=c.querySelector("#lb-src"),b=0,_=()=>{if(p){try{p.pause()}catch{}if(!p.hidden){p.hidden=!0,p.removeAttribute("src");try{p.load()}catch{}}}},H=U=>{let w=h.length?h:o;b=(U+w.length)%w.length;let v=w[b];if(!!v.dataset.video&&p){d.hidden=!0,d.removeAttribute("src"),p.hidden=!1,p.getAttribute("src")!==v.dataset.video&&(p.src=v.dataset.video,p.poster=v.dataset.poster||v.dataset.full||"");try{p.currentTime=0}catch{}let D=p.play();D&&D.catch&&D.catch(()=>{})}else _(),d.hidden=!1,d.src=v.dataset.full||v.querySelector("img")?.src||"",d.alt=v.dataset.title||"";M&&(v.dataset.src?(M.href=v.dataset.src,M.hidden=!1):(M.removeAttribute("href"),M.hidden=!0)),x.textContent=v.dataset.title||"",m.textContent=v.dataset.credit||"",g.textContent=`${String(b+1).padStart(2,"0")} / ${String(w.length).padStart(2,"0")}`},S=U=>{H(U),c.classList.add("open"),document.body.classList.add("lb-open")},L=()=>{_(),c.classList.remove("open"),document.body.classList.remove("lb-open")};o.forEach(U=>U.addEventListener("click",()=>S(h.indexOf(U)))),c.querySelector(".lb-close")?.addEventListener("click",L),c.querySelector(".lb-prev")?.addEventListener("click",U=>{U.stopPropagation(),H(b-1)}),c.querySelector(".lb-next")?.addEventListener("click",U=>{U.stopPropagation(),H(b+1)}),c.addEventListener("click",U=>{U.target===c&&L()}),window.addEventListener("keydown",U=>{c.classList.contains("open")&&U.target!==p&&(U.key==="Escape"?L():U.key==="ArrowLeft"?H(b-1):U.key==="ArrowRight"&&H(b+1))})}document.querySelectorAll("[data-goto-view]").forEach(d=>d.addEventListener("click",()=>{let p=d.dataset.gotoView;window.scrollTo({top:0,behavior:"smooth"}),setTimeout(()=>document.querySelector(`#dock [data-view="${p}"]`)?.click(),560)})),document.querySelectorAll("[data-goto-fp]").forEach(d=>d.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"}),setTimeout(()=>document.querySelector("#cta-fp")?.click(),560)})),document.querySelectorAll("[data-top]").forEach(d=>d.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"})));let u=Array.from(document.querySelectorAll(".nav-links a[data-scroll]")),f=u.map(d=>document.querySelector(d.getAttribute("href"))).filter(Boolean);if(f.length){let d=new IntersectionObserver(p=>{p.forEach(x=>{x.isIntersecting&&u.forEach(m=>m.classList.toggle("active",m.getAttribute("href")==="#"+x.target.id))})},{rootMargin:"-35% 0px -55% 0px"});f.forEach(p=>d.observe(p))}}var Gt=(i,t=document)=>t.querySelector(i),Vn=(i,t=document)=>Array.from(t.querySelectorAll(i)),Ne=new URLSearchParams(location.search),tn=Gt("#scene"),Sr=Gt("#loader"),ns={bar:Gt("#loader-bar"),pct:Gt("#loader-pct"),text:Gt("#loader-text")},Ui=(i,t)=>{ns.bar&&(ns.bar.style.width=`${i}%`),ns.pct&&(ns.pct.textContent=`${String(Math.round(i)).padStart(2,"0")}`),ns.text&&t&&(ns.text.textContent=t)},es=()=>new Promise(i=>requestAnimationFrame(()=>i())),_t={mode:"orbit",time:"golden",view:"overview",cutaway:!1,prevView:"overview",ready:!1,soundOn:!1,heroVisible:!0,explode:!1,estage:1,ep:0,focus:null},Ge,ri,Wt,qt,Tn,Cs,oi,ee,ja,kh,zh,Zf=0,He=null,Ps=!0,k_,z_,B_,Bh=[],ep=[],ve={maxPR:1.6,pr:1.6,minPR:.7,acc:0,n:0,t:0,cool:0,sampled:!1},Qa=8,$f=!1,Vh=0;async function V_(){Yf();let t=window.matchMedia("(pointer: coarse)").matches||/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);Ps=!t;try{Ge=new oa({canvas:tn,antialias:!Ps,powerPreference:"high-performance",alpha:!1})}catch{Gh("\u65E0\u6CD5\u521B\u5EFA WebGL \u4E0A\u4E0B\u6587\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u73B0\u4EE3\u6D4F\u89C8\u5668\uFF08Chrome / Edge / Safari / Firefox\uFF09\u3002");return}if(!Ge.capabilities.isWebGL2){Gh("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2\uFF0C\u65E0\u6CD5\u5448\u73B0\u6728\u5854\u4E09\u7EF4\u573A\u666F\u3002");return}let e=t?1.3:1.6,n=Math.min(window.devicePixelRatio||1,e);ve.maxPR=n,ve.pr=n,Ge.setPixelRatio(n),Ge.setSize(window.innerWidth,window.innerHeight,!1),Ge.shadowMap.enabled=!0,Ge.shadowMap.type=ah,Ge.shadowMap.autoUpdate=!1,Ge.shadowMap.needsUpdate=!0,Ge.toneMapping=ro,Ge.toneMappingExposure=1,Ge.outputColorSpace=bn,ri=new la,ri.fog=new aa(14857357,.00145),Wt=new pn(40,window.innerWidth/window.innerHeight,.1,2200),Wt.position.set(84,58,140),qt=new Ca(Wt,tn),qt.target.set(0,30,0),qt.enableDamping=!0,qt.dampingFactor=.065,qt.rotateSpeed=.52,qt.zoomSpeed=.8,qt.panSpeed=.7,qt.minDistance=.6,qt.maxDistance=420,qt.minPolarAngle=.01,qt.maxPolarAngle=Math.PI*.985,qt.enabled=!1,qt.addEventListener("change",Y_),tn.addEventListener("contextmenu",o=>o.preventDefault()),Ui(12,"\u7814\u58A8 \xB7 \u9898\u5199\u533E\u989D");try{await Promise.race([Promise.all([document.fonts.load('700 20px "Noto Serif SC"',"\u5E94\u53BF\u6728\u5854\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854"),document.fonts.load('400 20px "Noto Serif SC"',"\u5E94\u53BF\u6728\u5854\u4F5B\u5BAB\u5BFA\u91CA\u8FE6\u5854"),document.fonts.ready]),new Promise(o=>setTimeout(o,1400))])}catch{}await es(),Ui(22,"\u5792\u77F3 \xB7 \u780C\u7B51\u53F0\u57FA"),ja=Sf(),await es(),Ui(36,"\u67B6\u6728 \xB7 \u94FA\u4F5C 416 \u7EC4\u6597\u62F1"),oi=qf(ja,ri),k_=oi.sun,z_=oi.hemi,B_=oi.fill,await es(),Ui(56,"\u4E3E\u6298 \xB7 \u516D\u91CD\u6A90\u4E0E\u4E94\u5C42\u660E\u697C"),ee=Gf(ja,Ge,o=>Ui(56+o*26,"\u4E3E\u6298 \xB7 \u516D\u91CD\u6A90\u4E0E\u4E94\u5C42\u660E\u697C")),ri.add(ee.root),await es(),Ui(86,"\u4E39\u9752 \xB7 \u5851\u50CF\u3001\u58C1\u753B\u4E0E\u85FB\u4E95"),ri.traverse(o=>{o.isMesh&&o.material&&o.material.userData&&o.material.userData.isWindowGlow&&(Bh.includes(o.material)||Bh.push(o.material)),o.isPointLight&&o.userData.pavilionLight&&ep.push(o)}),await es(),Ui(94,"\u5E03\u7F6E\u5929\u5149 \xB7 \u4E91\u6C14\u4E0E\u677E\u67CF"),e2(),i2(),t2(),p2(),h2(),kh=new Ja,Ps&&W_();let s=Ne.get("time");s&&xr[s]&&(_t.time=s,oi.applyImmediate(s)),Xh(),window.addEventListener("resize",X_),document.addEventListener("visibilitychange",()=>{document.hidden||zh.getDelta()}),window.addEventListener("scroll",Wh,{passive:!0}),Wh();try{Ge.compile(ri,Wt)}catch{}zh=new fr,Ui(99,"\u5F00\u5854 \xB7 \u5373\u5C06\u5448\u73B0"),await es();let r=Ne.get("fp")==="1",a=Ne.get("view");if(a&&Ss[a])np(a);else{let o=Ar("overview");Wt.position.set(...o.pos),qt.target.set(...o.target),Wt.fov=o.fov,Wt.updateProjectionMatrix(),qt.update()}(Ne.get("explode")==="1"||Ne.get("estage"))&&(mo(parseInt(Ne.get("estage")||"1",10),{instant:!0}),Ne.get("ep")!==null&&tl(parseFloat(Ne.get("ep")))),Ps?Tn.render():Ge.render(ri,Wt),_t.ready=!0,Ge.setAnimationLoop(m2),Ne.get("tour")==="1"?(Kf(),ho({idx:parseInt(Ne.get("stop")||"0",10)||0,t:parseFloat(Ne.get("tp")||"0")||0})):r?(Kf(),Rr({debug:!0,x:parseFloat(Ne.get("x")||"0"),z:parseFloat(Ne.get("z")||"34.5"),yaw:parseFloat(Ne.get("yaw")||"0")*Math.PI/180,pitch:parseFloat(Ne.get("pitch")||"7")*Math.PI/180,h:Ne.get("h")!==null?parseFloat(Ne.get("h")):null,noHud:Ne.get("hud")==="0"})):(await es(),await es(),G_())}function Gh(i){let t=Gt("#fatal");t&&(t.querySelector(".fatal-msg").textContent=i,t.classList.add("show")),Sr&&Sr.classList.add("done")}function Kf(){Sr.classList.add("instant-done"),document.body.classList.add("ready","no-intro"),ns.bar&&(ns.bar.style.width="100%")}function G_(){Ui(100,"\u5F00\u5854"),setTimeout(()=>{if(Sr.classList.add("done"),document.body.classList.add("ready"),!Ne.get("fp")&&!Ne.get("view")&&!Ne.get("explode")&&!Ne.get("estage")&&Ne.get("anim")!=="0"){let i=Ar("overview"),t=new A(84,58,140),e=new A(0,30,0),n=42;Wt.position.copy(t),qt.target.copy(e),Wt.fov=n,Wt.updateProjectionMatrix(),nl(i.pos,i.target,i.fov,3e3,()=>{qt.enabled=!0})}else qt.enabled=!0},420),setTimeout(()=>{Sr&&(Sr.style.display="none")},1700)}function W_(){let i=window.innerWidth,t=window.innerHeight,e=new mn(i,t,{type:kn,samples:2});Tn=new Da(Ge,e),Tn.setPixelRatio(Ge.getPixelRatio()),Tn.setSize(i,t),Tn.addPass(new Ua(ri,Wt)),Cs=new gr(new At(i,t),.26,.58,1.02),Tn.addPass(Cs),Tn.addPass(new Na)}function Jf(){let i=window.innerWidth,t=window.innerHeight;Ge.setPixelRatio(ve.pr),Ge.setSize(i,t,!1),Tn&&(Tn.setPixelRatio(ve.pr),Tn.setSize(i,t))}function X_(){let i=window.innerWidth,t=window.innerHeight;Wt.aspect=i/t,Wt.updateProjectionMatrix(),Vh=0,Ge.setPixelRatio(ve.pr),Ge.setSize(i,t,!1),Tn&&(Tn.setPixelRatio(ve.pr),Tn.setSize(i,t)),Qa=Math.max(Qa,2),Wh()}function Wh(){_t.heroVisible=window.scrollY<window.innerHeight*1.25;let i=window.scrollY||document.documentElement.scrollTop,t=Gt("#scroll-progress");if(t){let n=document.documentElement.scrollHeight-window.innerHeight;t.style.transform=`scaleX(${n>0?Math.min(1,i/n):0})`}let e=Gt("#topbar");e&&e.classList.toggle("scrolled",i>40)}var q_=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Y_(){let i=qt.target,t=_t.explode;i.x=Ce.clamp(i.x,t?-110:-70,t?110:70),i.y=Ce.clamp(i.y,t?-20:.15,t?140:96),i.z=Ce.clamp(i.z,t?-110:-70,t?110:70);let e=.42;_t.mode!=="fp"&&Wt.position.y<e&&(Wt.position.y=e,Wt.lookAt(i))}function nl(i,t,e,n=1500,s){let r=new A(...i),a=new A(...t);He={t:0,dur:n/1e3,fromPos:Wt.position.clone(),fromTgt:qt.target.clone(),fromFov:Wt.fov,toPos:r,toTgt:a,toFov:e,onDone:s},qt.enabled=!1}var Z_={pos:[76,34,152],target:[-8.5,28.2,0],fov:39.5};function Ar(i){return window.innerWidth<760&&(i==="hero"||i==="overview")?Z_:Ss[i]||Ss.hero}function np(i){_t.explode&&Q_(),il();let t=Ar(i);He=null,i==="cutaway"?(_t.cutaway=!0,ee.setCutaway(!0)):(_t.cutaway=!1,ee.setCutaway(!1)),Wt.position.set(...t.pos),qt.target.set(...t.target),Wt.fov=t.fov,Wt.updateProjectionMatrix(),qt.update(),qt.enabled=!0,_t.view=i==="cutaway"?_t.view:i,li()}function ai(i){if(_t.mode==="fp"&&yi({silent:!0,restore:!1}),_t.explode&&gi({silent:!0,restore:!1}),il(),!Ss[i])return;let t=Ar(i);i==="cutaway"?(_t.cutaway=!0,ee.setCutaway(!0),Hi()):(_t.cutaway&&(_t.cutaway=!1,ee.setCutaway(!1)),_t.view=i),nl(t.pos,t.target,t.fov,1650,()=>{qt.enabled=!0}),li(),$_()}function li(){Vn("#dock [data-view]").forEach(t=>t.classList.toggle("active",!_t.explode&&!_t.cutaway&&_t.mode==="orbit"&&t.dataset.view===_t.view));let i=_t.mode==="orbit"&&(_t.explode||_t.cutaway||_t.view!=="overview"||!!_t.focus);document.body.classList.toggle("focus-mode",i),_t.ready&&(Jh(),jh(),po()),Vn("#dock [data-mode]").forEach(t=>{let e=t.dataset.mode;t.classList.toggle("active",e==="fp"&&_t.mode==="fp"||e==="explode"&&_t.explode||e==="cutaway"&&_t.mode==="orbit"&&!_t.explode&&_t.cutaway||e==="orbit"&&_t.mode==="orbit"&&!_t.cutaway&&!_t.explode)})}function $_(){li()}function Xh(){Vn("#dock [data-time]").forEach(i=>i.classList.toggle("active",i.dataset.time===_t.time))}var jf={platform:"\u53F0\u57FA",f1:"\u4E00\u5C42 \xB7 \u4F5B\u6BBF",f2:"\u4E8C\u5C42 \xB7 \u660E\u5C42",f3:"\u4E09\u5C42 \xB7 \u660E\u5C42",f4:"\u56DB\u5C42 \xB7 \u660E\u5C42",f5:"\u4E94\u5C42 \xB7 \u6512\u5C16\u9876",finial:"\u5854\u5239"},K_={platform:"\u4E0B\u5C42\u65B9\u53F0 40 m \xB7 \u4E0A\u5C42\u516B\u89D2\u5BF9\u8FB9 35.47 m \xB7 17 \u5904\u89D2\u517D",f1:"\u526F\u9636\u56DE\u5ECA \xB7 \u91CA\u8FE6\u725F\u5C3C\u5750\u50CF \xB7 \u6597\u516B\u85FB\u4E95 \xB7 \u516D\u5E45\u58C1\u753B",f2:"\u4E00\u4F5B\u4E8C\u83E9\u8428 \xB7 \u5E73\u5EA7\u56DE\u5ECA \xB7 \u8F6C\u89D2\u94FA\u4F5C",f3:"\u56DB\u65B9\u4F5B \xB7 \u201C\u91CA\u8FE6\u5854\u201D\u91D1\u4EE3\u539F\u533E \xB7 \u5E73\u5EA7\u56DE\u5ECA",f4:"\u91CA\u8FE6\u4E0E\u6587\u6B8A\u666E\u8D24 \xB7 \u201C\u5929\u4E0B\u5947\u89C2\u201D\u533E \xB7 \u5E73\u5EA7\u56DE\u5ECA",f5:"\u6BD7\u5362\u906E\u90A3\u4F5B\u4E0E\u516B\u5927\u83E9\u8428 \xB7 \u516B\u89D2\u6512\u5C16\u9876 \xB7 \u5782\u810A\u94C1\u94FE",finial:"\u4EF0\u83B2\u5239\u5EA7 \xB7 \u8986\u94B5 \xB7 \u4E94\u91CD\u76F8\u8F6E \xB7 \u5706\u5149\u4EF0\u6708 \xB7 \u5B9D\u76D6\u5B9D\u73E0"},J_={base:"\u53F0\u57FA",stairS:"\u5357\u8E0F\u9053",stairN:"\u5317\u8E0F\u9053",stairE:"\u4E1C\u8E0F\u9053",stairW:"\u897F\u8E0F\u9053",rail:"\u52FE\u680F",lion:"\u89D2\u517D\u77F3\u72EE",column:"\u67F1\u7F51",wall:"\u5899\u4F53\u4E0E\u683C\u6247",balcony:"\u5E73\u5EA7\u4E0E\u52FE\u680F",dougong:"\u6597\u62F1",roof:"\u5C4B\u9762",plaque:"\u533E\u989D",dark:"\u6697\u5C42\u659C\u6491",interior:"\u5BA4\u5185",shrine:"\u4F5B\u50CF\u4E0E\u4F5B\u575B",pole:"\u5239\u6746",bowl:"\u8986\u94B5",rings:"\u76F8\u8F6E",head:"\u5706\u5149\u4EF0\u6708\u5B9D\u76D6",chain:"\u94C1\u94FE"},j_={fujie:"\u526F\u9636\u67F1",eave:"\u6A90\u67F1",beam:"\u989D\u678B",inner:"\u5185\u69FD\u67F1",shrine:"\u4F5B\u6BBF\u67F1",body:"\u5899\u8EAB",lattice:"\u683C\u6247\u95E8\u7A97",floor:"\u697C\u677F",rail:"\u52FE\u680F",ceiling:"\u56DE\u5ECA\u9876",corridorWall:"\u56DE\u5ECA\u5899",lantern:"\u5BAB\u706F",mural:"\u58C1\u753B",caisson:"\u6597\u516B\u85FB\u4E95",altar:"\u4F5B\u575B",buddha:"\u91CA\u8FE6\u725F\u5C3C\u5750\u50CF",mandorla:"\u80CC\u5149",table:"\u4F9B\u684C",skin:"\u74E6\u9762",rafter:"\u693D\u98DE",tileend:"\u74E6\u5F53\u6EF4\u6C34",ridge:"\u5782\u810A",bell:"\u98CE\u94C3",dou:"\u680C\u6597\u4E0E\u6563\u6597",gong:"\u62F1",ang:"\u4E0B\u6602",brick:"\u7816\u780C\u5239\u5EA7",lotus:"\u4EF0\u83B2",halo:"\u5706\u5149",moon:"\u4EF0\u6708",canopy:"\u5B9D\u76D6",pearl:"\u5B9D\u73E0",spire:"\u5239\u5C16",chain:"\u94C1\u94FE"},Zn=new Kt,Rs=new A,co=new On;function Kh(i,t=!1){let e=new On;e.makeEmpty(),t||ee.root.updateMatrixWorld(!0);let n=s=>{if(s.visible!==!1){if(s.isInstancedMesh){let r=s.geometry;r.boundingSphere||r.computeBoundingSphere();let a=r.boundingSphere.center,o=r.boundingSphere.radius,c=s.instanceMatrix.array;for(let l=0;l<s.count;l++){Zn.fromArray(c,l*16);let h=Math.max(Math.hypot(Zn.elements[0],Zn.elements[1],Zn.elements[2]),Math.hypot(Zn.elements[4],Zn.elements[5],Zn.elements[6]),Math.hypot(Zn.elements[8],Zn.elements[9],Zn.elements[10]));h<1e-4||(Zn.premultiply(s.matrixWorld),Rs.copy(a).applyMatrix4(Zn),co.min.set(Rs.x-o*h,Rs.y-o*h,Rs.z-o*h),co.max.set(Rs.x+o*h,Rs.y+o*h,Rs.z+o*h),e.union(co))}return}if(s.isMesh&&s.geometry){s.geometry.boundingBox||s.geometry.computeBoundingBox(),co.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(co);return}for(let r of s.children)n(r)}};if(i.kind==="object")n(i.obj);else for(let s of i.group.children)n(s);return e}function ip(i,t={}){if(i.isEmpty())return;let e=i.getCenter(new A),n=Math.max(.5,i.getSize(new A).length()*.5),s=t.dir?new A(t.dir[0],t.dir[1],t.dir[2]):Wt.position.clone().sub(qt.target);s.lengthSq()<1e-4&&s.set(.52,.28,.81),s.normalize(),s.y>.84&&(s.y=.5,s.normalize());let r=t.fov||38,a=r*Math.PI/180/2,o=Math.atan(Math.tan(a)*Math.min(1,Wt.aspect)),c=n/Math.sin(Math.min(a,o))*(t.pad||1.16)+n*.1,l=e.clone().addScaledVector(s,c);t.minY!==void 0&&l.y<t.minY&&(l.y=t.minY),sp(l,e,r,t.snap?.02:1.2)}function sp(i,t,e,n){He={t:0,dur:n,fromPos:Wt.position.clone(),fromTgt:qt.target.clone(),fromFov:Wt.fov,toPos:i.clone(),toTgt:t.clone(),toFov:e,onDone:()=>{qt.enabled=!0,qt.update()}},qt.enabled=!1}function il(){_t.focus&&(_t.focus=null,po())}function rp(i,t){let e=new io;e.setFromCamera(new At(i/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),Wt);let n=e.intersectObjects(ee.root.children,!0);for(let s of n){let r=s.object;if(!r.isMesh&&!r.isInstancedMesh)continue;let a=r;for(;a;){if(a.userData&&a.userData.__atomKey)return{key:a.userData.__atomKey,hit:s};if(a.name&&a.name.indexOf("atom:")===0)return{key:a.name.slice(5),hit:s};a=a.parent}}return null}function op(i,t={}){let e=ee&&ee.explode.atoms.get(i);if(!e)return!1;_t.explode&&gi({silent:!0,restore:!1}),_t.mode==="fp"&&yi({silent:!0,restore:!1}),Hi();let n=Kh(e);if(n.isEmpty())return!1;_t.focus=i;let s=["f1","f2","f3","f4","f5"].indexOf(e.layer);if(s>=0&&["shrine","interior","dark"].indexOf(e.part)>=0){let a=Le[s],o=n.getCenter(new A),c=Math.min(o.z+.64*a.apothem,a.apothem-1.25),l=new A(o.x*.4,a.floorY+1.65,c),h=new A(o.x,Math.min(o.y,a.floorY+(s===0?7.2:3.4)),o.z);sp(l,h,58,t.snap?.02:1.25)}else ip(n,{pad:t.pad||1.16,fov:t.fov||38,minY:.9,snap:t.snap});return po(),li(),!0}function ap(i,t={}){if(i==="all"){Tr();return}if(_t.focus==="layer:"+i&&!t.force){Tr();return}_t.explode&&gi({silent:!0,restore:!1}),_t.mode==="fp"&&yi({silent:!0,restore:!1}),Hi(),ee.root.updateMatrixWorld(!0);let e=new On;e.makeEmpty();for(let s of ee.explode.atoms.values()){if(s.layer!==i)continue;let r=Kh(s,!0);r.isEmpty()||e.union(r)}if(e.isEmpty())return;_t.focus="layer:"+i;let n=Wt.position.clone().sub(qt.target);n.lengthSq()<.001&&n.set(.52,.28,.81),n.normalize(),n.y<.08&&(n.y=.16),n.normalize(),ip(e,{dir:n.toArray(),pad:1.14,fov:36,snap:t.snap}),po(),li()}function Tr(i={}){let t=!!_t.focus;_t.focus=null,po(),!(i.keep||!t)&&ai("overview")}function po(){let i=Gt("#focus-chip");if(i)if(_t.focus&&_t.mode==="orbit"){let t="",e="";if(_t.focus.indexOf("layer:")===0){let r=_t.focus.slice(6);t="\u5C42\u7EA7\u805A\u7126 \xB7 "+(jf[r]||r),e=K_[r]||""}else{let[r,a,o]=_t.focus.split("|");t=(jf[r]||r)+" \u203A "+(J_[a]||a)+" \u203A "+(j_[o]||o),e="\u5DF2\u6846\u9009\u8BE5\u6784\u4EF6\uFF1A\u62D6\u52A8\u53EF\u7ED5\u5176\u81EA\u7531\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u8D34\u8FD1\u6216\u62C9\u8FDC \xB7 \u53F3\u952E\u5E73\u79FB"}let n=Gt("#fc-title"),s=Gt("#fc-sub");n&&(n.textContent=t),s&&(s.textContent=e),i.classList.add("show")}else i.classList.remove("show");Vn("#layer-focus button").forEach(t=>{let e=t.dataset.flayer;t.classList.toggle("active",e==="all"?!_t.focus:_t.focus==="layer:"+e)})}var Qf={1:{pos:[108,76,198],target:[-5,49.5,0],fov:38},2:{pos:[120,90,215],target:[-4,55.5,0],fov:38},3:{pos:[132,100,239],target:[-4,58.5,0],fov:38}};function lp(i){let t=Qf[i]||Qf[1];return window.innerWidth<760?{pos:[t.pos[0]*1.2,t.pos[1]*1.16,t.pos[2]*1.2],target:[t.target[0],t.target[1]+6,t.target[2]],fov:40}:t}function Q_(){_t.explode=!1,_t.ep=0,ee&&ee.explode.configure(0,0,!0),qt&&(qt.maxDistance=420),He=null,document.body.classList.remove("explode-mode"),Cr()}function mo(i=_t.estage||1,t={}){if(!ee)return;il(),_t.mode==="fp"&&yi({silent:!0,restore:!1}),_t.cutaway&&(_t.cutaway=!1,ee.setCutaway(!1)),_t.explode||(_t.prevView=_t.view&&_t.view!=="cutaway"?_t.view:"overview"),_t.explode=!0,_t.estage=i,_t.ep=1,He=null,Hi(),ee.explode.configure(i,1,!!t.instant),qt.maxDistance=480,document.body.classList.add("explode-mode");let e=lp(i);t.instant?(Wt.position.set(...e.pos),qt.target.set(...e.target),Wt.fov=e.fov,Wt.updateProjectionMatrix(),qt.update(),qt.enabled=!0):nl(e.pos,e.target,e.fov,1900,()=>{qt.enabled=!0}),li(),Cr()}function gi(i={}){if(!_t.explode)return;if(_t.explode=!1,_t.ep=0,ee.explode.configure(0,0),qt.maxDistance=420,document.body.classList.remove("explode-mode"),Cr(),i.restore===!1){li();return}let t=_t.view&&_t.view!=="cutaway"?_t.view:"overview",e=Ar(t);He={t:0,dur:i.silent?1.3:1.7,fromPos:Wt.position.clone(),fromTgt:qt.target.clone(),fromFov:Wt.fov,toPos:new A(...e.pos),toTgt:new A(...e.target),toFov:e.fov,onDone:()=>{qt.enabled=!0}},qt.enabled=!1,li()}function cp(i){if(!_t.explode){mo(i);return}_t.estage=i,_t.ep=1,ee.explode.configure(i,1);let t=lp(i);nl(t.pos,t.target,t.fov,1300,()=>{qt.enabled=!0}),Cr()}function tl(i){i=Math.max(0,Math.min(1,i)),_t.ep=i,ee.explode.configure(_t.estage||1,i),Cr()}function Cr(){Vn("#exp-stages button").forEach(e=>e.classList.toggle("active",_t.explode&&parseInt(e.dataset.estage,10)===_t.estage));let i=Gt("#exp-range");i&&(i.value=String(Math.round(_t.ep*100)));let t=Gt("#exp-toggle");if(t){let e=!!(ee&&ee.explode.state.targetP>.5);t.textContent=e?"\u7EC4\u5408\u8FD8\u539F":"\u5206\u89E3\u5C55\u5F00",t.classList.toggle("is-out",e)}}var hp=[];function t2(){let i=Gt("#exp-label-layer");i&&(i.innerHTML="",hp=ee.explode.labels.map((t,e)=>{let n=document.createElement("div");return n.className="exp-label",n.innerHTML=`<span class="el-dot"></span><span class="el-line"></span><span class="el-card"><em>${String(e+1).padStart(2,"0")}</em><b>${t.label}</b><small>${t.sub}</small></span>`,i.appendChild(n),{def:t,el:n}}))}var As=new A;function up(){let i=Gt("#exp-label-layer");if(!i)return;let t=_t.ready&&_t.explode&&ee.explode.state.p>.05;if(i.classList.toggle("show",t),!t)return;let e=window.innerWidth,n=window.innerHeight,s=[];for(let{def:o,el:c}of hp){if(As.set(o.anchor[0],o.anchor[1]+ee.explode.layerShift(o.layer),o.anchor[2]).project(Wt),!(As.z<1&&As.z>-1&&Math.abs(As.x)<.97&&Math.abs(As.y)<.92)){c.style.display="none";continue}c.style.display="";let h=c.offsetWidth||190,u=c.offsetHeight||40,f=(As.x*.5+.5)*e,d=(-As.y*.5+.5)*n;f=Math.max(h+2,Math.min(f,e-6)),s.push({el:c,px:f,py:d,ew:h,eh:u})}s.sort((o,c)=>o.py-c.py);for(let o=1;o<s.length;o++){let c=s[o-1].py+(s[o-1].eh+s[o].eh)/2+6;s[o].py<c&&(s[o].py=c)}let r=Gt("#exp-panel")?.getBoundingClientRect(),a=r&&r.height?r.top-8:n-130;if(s.length){let o=s[s.length-1],c=o.py+o.eh/2-a;if(c>0)for(let u of s)u.py-=c;let l=s[0],h=70-(l.py-l.eh/2);if(h>0)for(let u of s)u.py+=h}for(let o of s)o.el.style.left=`${o.px.toFixed(1)}px`,o.el.style.top=`${o.py.toFixed(1)}px`}var tp=[{id:"dougong",label:"\u6597\u62F1",pos:un(Math.PI/4,he[2]+3.7,2.2,23.2),title:"\u6597\u62F1 \xB7 \u4E2D\u56FD\u6597\u62F1\u535A\u7269\u9986",body:"\u5168\u5854\u6597\u62F1\u73B0\u5B58 <b>54 \u79CD</b>\u3001<b>416 \u6735</b>\u94FA\u4F5C\uFF08\u9648\u660E\u8FBE\u300A\u5E94\u53BF\u6728\u5854\u300B\u7EDF\u8BA1\u53E3\u5F84\uFF09\uFF1A\u67F1\u5934\u94FA\u4F5C 10 \u79CD 160 \u6735\uFF0C\u8865\u95F4\u94FA\u4F5C 29 \u79CD 136 \u6735\uFF0C\u8F6C\u89D2\u94FA\u4F5C 15 \u79CD 120 \u6735\u3002\u51FA\u8DF3\u6570\u7531\u4E0B\u800C\u4E0A\u9012\u51CF\u2014\u2014\u4E00\u5C42\u5916\u6A90\u4E3A\u7B49\u7EA7\u6700\u9AD8\u7684\u53CC\u676A\u53CC\u4E0B\u6602\u4E03\u94FA\u4F5C\uFF0C\u4E94\u5C42\u5E73\u5EA7\u4EC5\u4E24\u8DF3\u4E94\u94FA\u4F5C\u3002\u6A21\u578B\u4EE5 416 \u7EC4\u7A0B\u5E8F\u5316\u94FA\u4F5C\u5B9E\u4F8B\u547C\u5E94\u8FD9\u4E00\u603B\u6570\u3002",action:{label:"\u62C9\u8FD1\u770B\u6597\u62F1",view:"brackets"}},{id:"shijia",label:"\u201C\u91CA\u8FE6\u5854\u201D\u533E",pos:new A(.85,30.2,11.55),title:"\u201C\u91CA\u8FE6\u5854\u201D\u533E \xB7 \u91D1\u4EE3\u539F\u533E",body:"\u60AC\u4E8E\u7B2C\u4E09\u5C42\u5916\u6A90\u5357\u4FA7\uFF0C\u4E09\u5B57\u4E30\u6DA6\u9971\u6EE1\uFF0C\u4E3A\u91D1\u660E\u660C\u4E94\u5E74\uFF081194 \u5E74\uFF09\u738B\u74DB\u6240\u9898\uFF0C\u662F\u6728\u5854\u73B0\u5B58\u6700\u53E4\u8001\u7684\u201C\u8EAB\u4EFD\u724C\u201D\uFF1B\u533E\u4FA7 236 \u5B57\u9898\u8BB0\u8BB0\u8FF0\u5386\u6B21\u4FEE\u847A\u3002\u5176\u4E0A\u65B9\u56DB\u5C42\u4E3A\u660E\u6B66\u5B97\u6731\u539A\u7167\u201C\u5929\u4E0B\u5947\u89C2\u201D\uFF0C\u4E94\u5C42\u4E3A\u660E\u6210\u7956\u6731\u68E3\u201C\u5CFB\u6781\u795E\u5DE5\u201D\u3002",action:{label:"\u98DE\u8FD1\u5357\u7ACB\u9762",view:"front"}},{id:"hidden",label:"\u660E\u4E94\u6697\u56DB",pos:un(3*Math.PI/4,he[3]+4.3,.6,38.6),title:"\u660E\u4E94\u6697\u56DB \xB7 \u521A\u67D4\u5206\u5C42",body:"\u5916\u89C2\u4E94\u5C42\u516D\u6A90\uFF0C\u5185\u90E8\u5B9E\u4E3A\u4E5D\u5C42\uFF1A\u4E94\u4E2A\u4F9B\u793C\u4F5B\u7684<b>\u660E\u5C42</b>\uFF08\u67D4\u6027\u5C42\uFF09\u4E0E\u56DB\u4E2A\u6EE1\u5E03\u659C\u6491\u7684<b>\u5E73\u5EA7\u6697\u5C42</b>\uFF08\u521A\u6027\u5C42\uFF09\u76F8\u95F4\u53E0\u7F6E\u3002\u6697\u5C42\u5982\u540C\u201C\u94C1\u7B8D\u201D\uFF0C\u628A\u5854\u8EAB\u7B8D\u6210\u6574\u4F53\uFF1B\u660E\u5C42\u77ED\u7C97\u7684\u6728\u67F1\u5219\u5728\u5730\u9707\u4E0E\u98CE\u8F7D\u4E2D\u4F9D\u9760\u81EA\u91CD\u590D\u4F4D\u3002",action:{label:"\u5207\u5F00\u6765\u770B\u770B",view:"cutaway"}},{id:"finial",label:"\u5854\u5239",pos:new A(1.6,62.4,1),title:"\u5854\u5239 \xB7 \u51A0\u8868\u5168\u5854",body:"\u7816\u780C\u4EF0\u83B2\u5239\u5EA7\u4E4B\u4E0A\u4E3A\u94C1\u8D28\u5239\u8EAB\uFF0C\u7531\u8986\u94B5\u3001\u4E94\u91CD\u76F8\u8F6E\u3001\u5706\u5149\u3001\u4EF0\u6708\u3001\u5B9D\u76D6\u3001\u5B9D\u73E0\u7EC4\u6210\uFF1B\u5706\u5149\u4E4B\u4E0A\u4E3A\u4EF0\u6708\uFF0C\u4EF0\u6708\u4E4B\u4E0B\u6709\u516B\u6761\u94C1\u94FE\uFF0C\u5411\u4E0B\u5206\u522B\u56FA\u5B9A\u5728\u6512\u5C16\u9876\u516B\u6761\u5782\u810A\u672B\u7AEF\u7FD8\u89D2\u3002\u5854\u5239\u603B\u9AD8 <b>11.77 m</b>\uFF08\u738B\u5357\u6574\u7406\uFF09\uFF0C\u53E6\u6709\u5239\u5EA7 2.17 m + \u94C1\u5239 9.95 m \u7684\u6D4B\u7ED8\u53E3\u5F84\u3002",action:{label:"\u8FD1\u89C2\u5854\u5239",view:"finial"}},{id:"base",label:"\u53F0\u57FA",pos:un(Math.PI/4,19.6,2.8,3),title:"\u53F0\u57FA \xB7 \u5343\u5E74\u7A33\u5367",body:"\u53F0\u57FA\u5206\u4E24\u5C42\uFF1A\u4E0B\u5C42\u65B9\u5F62\uFF0C\u8FB9\u957F\u7EA6 <b>40 m</b>\u3001\u9AD8 1.66 m\uFF1B\u4E0A\u5C42\u516B\u89D2\u5F62\uFF0C\u5BF9\u8FB9\u76F4\u5F84\u7EA6 <b>35.47 m</b>\u3001\u9AD8 2.10 m\uFF08\u5B9E\u6D4B\u603B\u9AD8 3.76 m\uFF09\u3002\u53F0\u9762\u9AD8\u51FA\u5730\u4E0B\u6C34\u4F4D\uFF0C\u4F7F\u6728\u5854\u5E95\u90E8\u957F\u671F\u4FDD\u6301\u5E72\u71E5\uFF1B\u4E0A\u5C42\u53F0\u8F6C\u89D2\u4E0E\u6708\u53F0\u671B\u67F1\u4E0A\u5B89\u653E\u8FBD\u4EE3\u77F3\u72EE\u89D2\u517D\u3002",action:{label:"\u8D70\u8FD1\u5854\u57FA",view:"base"}}],dp=[];function e2(){let i=Gt("#hotspot-layer");i.innerHTML="",dp=tp.map(t=>{let e=document.createElement("button");return e.className="hotspot",e.type="button",e.innerHTML=`<span class="hs-dot"><i></i></span><span class="hs-label">${t.label}</span>`,e.addEventListener("click",n=>{n.stopPropagation(),n2(t)}),i.appendChild(e),{def:t,el:e}}),Gt("#hs-close")?.addEventListener("click",Hi),Gt("#hs-action")?.addEventListener("click",()=>{let t=Gt("#hs-panel").dataset.view;Hi();let e=tp.find(n=>n.id===t);e&&(e.action.view==="cutaway"?(_t.prevView=_t.view,ai("cutaway")):ai(e.action.view),window.scrollY>10&&window.scrollTo({top:0,behavior:"smooth"}))})}function n2(i){let t=Gt("#hs-panel");t.dataset.view=i.id,Gt("#hs-title").textContent=i.title,Gt("#hs-body").innerHTML=i.body,Gt("#hs-action").textContent=i.action.label,t.classList.add("open")}function Hi(){Gt("#hs-panel")?.classList.remove("open")}var $n=new A;function Jh(){let i=Gt("#hotspot-layer"),t=_t.ready&&_t.mode==="orbit"&&!_t.cutaway&&!_t.explode&&!_t.focus&&_t.view==="overview";if(i&&i.classList.toggle("hidden-layer",!t),!t)return;let e=window.innerWidth,n=window.innerHeight;for(let{def:s,el:r}of dp){if($n.copy(s.pos).project(Wt),!($n.z<1&&$n.z>-1&&Math.abs($n.x)<.93&&Math.abs($n.y)<.86)){r.style.display="none";continue}r.style.display="";let o=($n.x*.5+.5)*e,c=(-$n.y*.5+.5)*n;r.style.transform=`translate3d(${o.toFixed(1)}px, ${c.toFixed(1)}px, 0)`,r.classList.toggle("active",Gt("#hs-panel")?.dataset.view===s.id&&Gt("#hs-panel")?.classList.contains("open"))}}var fp=[];function i2(){let i=Gt("#cut-label-layer");i.innerHTML="",fp=ee.cutLabels.map(t=>{let e=document.createElement("div");return e.className=`cut-label ${t.type}`,e.innerHTML=`<span class="cl-dot"></span><span class="cl-line"></span><span class="cl-card"><b>${t.label}</b><small>${t.sub}</small></span>`,i.appendChild(e),{def:t,el:e}})}function jh(){let i=Gt("#cut-label-layer"),t=_t.ready&&_t.mode==="orbit"&&_t.cutaway&&!_t.explode;if(i&&i.classList.toggle("show",t),!t)return;let e=window.innerWidth,n=window.innerHeight;for(let{def:s,el:r}of fp){if($n.copy(s.anchor).project(Wt),$n.z>1||$n.z<-1){r.style.display="none";continue}r.style.display="",r.style.left=`${(($n.x*.5+.5)*e).toFixed(1)}px`,r.style.top=`${((-$n.y*.5+.5)*n).toFixed(1)}px`}}var $={pos:new A(0,0,34.5),floorH:0,smoothY:0,eye:1.66,yaw:0,pitch:.08,vx:0,vz:0,bob:0,keys:new Set,locked:!1,paused:!1,everLocked:!1,dragging:!1,touch:{active:!1,x:0,y:0,id:null},touchMode:!1,lastLoc:"",floor:0,zone:"in"},Nh={};function go(i){if(Nh[i])return Nh[i];let t=Le[i-1],e=t.apothem,s=2*e*Qt/3-.42,r={li:i-2,lv:t,a:e,fy:t.floorY,aOut:e+1.08,aRail:e+1.03,doorHalf:s/2-.14,innerR:e*.58*nn,altarR:i===5?2.9:2.3};return Nh[i]=r,r}function s2(i,t,e){return Qh(i,t,go(e).a+.975)}function pp(i,t,e){let n=go(e),s=n.a,r=-1e9,a=0,o=0;for(let l=0;l<8;l++){let h=l*Math.PI/4,u=Math.sin(h),f=Math.cos(h),d=i*u+t*f;d>r&&(r=d,a=l,o=i*f-t*u)}if(r>s+.94||r>s-.3&&r<s+.075&&!(a%2===0&&Math.abs(o)<n.doorHalf))return!0;let c=.62;for(let l=0;l<8;l++){let h=(l+.5)*Math.PI/4,u=i-Math.sin(h)*n.innerR,f=t-Math.cos(h)*n.innerR;if(u*u+f*f<c*c)return!0}return i*i+t*t<n.altarR*n.altarR}var r2=["\u524D\u5EAD","\u4E00\u5C42","\u4E8C\u5C42","\u4E09\u5C42","\u56DB\u5C42","\u4E94\u5C42"];function mp(i,t){if(i===0)return{x:0,z:34.6,h:0,yaw:0,pitch:.085};if(i===1)return t==="balcony"?{x:0,z:13.6,h:4.4,yaw:Math.PI,pitch:-.05}:{x:0,z:ue.corridorInnerA-1.25,h:4.4,yaw:0,pitch:.12};let e=go(i);return t==="balcony"?{x:0,z:e.a+.46,h:e.fy,yaw:Math.PI,pitch:-.15}:{x:0,z:Math.max(3.2,e.a*.72),h:e.fy,yaw:0,pitch:.12}}function uo(i,t={}){if(_t.mode!=="fp")return;i=Math.max(0,Math.min(5,i|0));let e=t.zone||"in";$.floor=i,$.zone=e;let n=mp(i,e);$.pos.set(n.x,0,n.z),$.floorH=n.h,$.smoothY=n.h,$.yaw=n.yaw,$.pitch=n.pitch,$.vx=$.vz=0,$.bob=0,$.keys.clear(),$.lastLoc="",Wt.position.set($.pos.x,$.smoothY+$.eye,$.pos.z),Wt.rotation.set($.pitch,$.yaw,0,"YXZ"),Is(!0),fo()}function qh(){if(_t.mode!=="fp")return;if($.floor===0){uo(1,{zone:"balcony"});return}let i=$.zone==="balcony"?"in":"balcony";uo($.floor,{zone:i})}function fo(){Vn("#fp-floors [data-floor]").forEach(t=>t.classList.toggle("active",parseInt(t.dataset.floor,10)===$.floor));let i=Gt("#fp-balcony");i&&($.floor===0?i.style.display="none":(i.style.display="",i.classList.toggle("active",$.zone==="balcony"),i.textContent=$.floor===1?$.zone==="balcony"?"\u56DE\u5230\u6BBF\u5185":"\u51FA\u526F\u9636 \xB7 \u56DE\u5ECA":$.zone==="balcony"?"\u8FD4\u56DE\u6BBF\u5185":"\u51FA\u5E73\u5EA7 \xB7 \u4FEF\u77B0"))}var Hh={x:44.6,zMin:-47.7,zMax:42.2};function Qh(i,t,e){for(let n=0;n<8;n++){let s=n*Math.PI/4;if(i*Math.sin(s)+t*Math.cos(s)>e)return!1}return!0}function gp(i,t,e){if(Math.abs(i)>Hh.x||t>Hh.zMax||t<Hh.zMin)return null;let n=[0];Math.abs(i)<=20.32&&Math.abs(t)<=20.32&&n.push(1.66);let s=20.08,r=24.42,a=r-s,o=1.66;t>=s&&t<=r&&Math.abs(i)<=4.65&&n.push(o*(1-(t-s)/a)),t<=-s&&t>=-r&&Math.abs(i)<=3.65&&n.push(o*(1-(-t-s)/a)),i>=s&&i<=r&&Math.abs(t)<=3.05&&n.push(o*(1-(i-s)/a)),i<=-s&&i>=-r&&Math.abs(t)<=3.05&&n.push(o*(1-(-i-s)/a)),Qh(i,t,17.96)&&n.push(4.4);let c=17.74,l=20.08,h=l-c,u=2.74,f=2.62;t>=c&&t<=l&&Math.abs(i)<=f&&n.push(4.4-u*((t-c)/h)),t<=-c&&t>=-l&&Math.abs(i)<=f&&n.push(4.4-u*((-t-c)/h)),i>=c&&i<=l&&Math.abs(t)<=f&&n.push(4.4-u*((i-c)/h)),i<=-c&&i>=-l&&Math.abs(t)<=f&&n.push(4.4-u*((-i-c)/h));let d=null,p=1e9,x=e+.05;for(let m of n){if(Math.abs(m-e)>.64)continue;let g=Math.abs(m-x);g<p&&(p=g,d=m)}return d}var o2=(()=>{let i=[],t=he[0],e=t*Math.tan(Math.PI/8),n=t/Math.cos(Math.PI/8);for(let s=0;s<8;s++){let r=(s+.5)*Math.PI/4;i.push({x:Math.sin(r)*n,z:Math.cos(r)*n,r:.62})}for(let s=0;s<8;s++){let r=s*Math.PI/4;for(let a of[-e/3,e/3]){let o=un(r,t,a,0);i.push({x:o.x,z:o.z,r:.58})}}return i})(),a2=(()=>{let i=[],t=ue.innerShrineA/Math.cos(Math.PI/8);for(let e=0;e<8;e++){let n=(e+.5)*Math.PI/4;i.push({x:Math.sin(n)*t,z:Math.cos(n)*t,r:.78})}return i})();function yp(i,t,e){for(let n of oi.treeColliders){let s=i-n.x,r=t-n.z,a=n.r+.34;if(s*s+r*r<a*a)return!0}if((i+8.8)*(i+8.8)+(t-27.2)*(t-27.2)<1.95*1.95||Math.abs(Math.abs(i)-27)<3.95&&Math.abs(t-18.5)<3.95||Math.abs(i)<15.1&&t<-31.1&&t>-46.6)return!0;if(e>3.9){let n=-1e9,s=0,r=0;for(let c=0;c<8;c++){let l=c*Math.PI/4,h=i*Math.sin(l)+t*Math.cos(l);h>n&&(n=h,s=c,r=i*Math.cos(l)-t*Math.sin(l))}let a=ue.outerWallOuterA*Math.tan(Math.PI/8)+.2;if(n>ue.outerWallInnerA-.12&&n<ue.outerWallOuterA+.25&&Math.abs(r)<a){let c=s===0&&Math.abs(r)<.98,l=s===4&&Math.abs(r)<.86;if(!c&&!l)return!0}let o=ue.corridorInnerA*Math.tan(Math.PI/8)+.2;if(n>ue.innerShrineA-.15&&n<ue.corridorInnerA+.18&&Math.abs(r)<o){let c=s===0&&Math.abs(r)<.68,l=s===4&&Math.abs(r)<.68;if(!c&&!l)return!0}if(i*i+t*t<3.38*3.38)return!0;for(let c of o2){let l=i-c.x,h=t-c.z;if(l*l+h*h<c.r*c.r)return!0}if(e>4.2&&Qh(i,t,7.8))for(let c of a2){let l=i-c.x,h=t-c.z;if(l*l+h*h<c.r*c.r)return!0}}return!1}function xp(i,t,e){if($.floor>=2){let s=go($.floor),r=-99;for(let o=0;o<8;o++){let c=o*Math.PI/4;r=Math.max(r,i*Math.sin(c)+t*Math.cos(c))}let a=r2[$.floor];return r>s.a-.02?`${a} \xB7 \u5E73\u5EA7\u56DE\u5ECA`:`${a} \xB7 \u660E\u5C42\u4F5B\u6BBF`}if(e<.45)return"\u4F5B\u5BAB\u5BFA\u9662 \xB7 \u524D\u5EAD";if(e<1.52)return"\u6708\u53F0 \xB7 \u77F3\u9636";if(e<3.9)return Math.abs(i)<2.8||Math.abs(t)<2.8?"\u4E0A\u5C42\u6708\u53F0 \xB7 \u8E0F\u9053":"\u4E0B\u5C42\u6708\u53F0";let n=-99;for(let s=0;s<8;s++){let r=s*Math.PI/4;n=Math.max(n,i*Math.sin(r)+t*Math.cos(r))}return n<ue.innerShrineA-.1?"\u4E00\u5C42\u5185\u69FD \xB7 \u91CA\u8FE6\u725F\u5C3C\u4F5B":n<ue.corridorInnerA+.12?"\u4E00\u5C42\u5185\u6BBF \xB7 \u4F5B\u575B\u524D":n<ue.outerWallInnerA-.05?"\u4E00\u5C42\u5916\u69FD \xB7 \u58C1\u753B\u56DE\u5ECA":n<ue.outerWallOuterA+.35?"\u4E00\u5C42\u4F5B\u6BBF \xB7 \u5165\u53E3":n<ue.fujieA+.6?"\u526F\u9636\u56DE\u5ECA":"\u4E0A\u5C42\u6708\u53F0"}var l2={"\u4F5B\u5BAB\u5BFA\u9662 \xB7 \u524D\u5EAD":"\u6CBF\u4E2D\u8F74\u752C\u8DEF\u5411\u5317\uFF0C\u767B\u6708\u53F0\u5165\u5854\u3002\u53F0\u57FA\u4E0B\u5C42\u65B9\u53F0\u8FB9\u957F\u7EA6 40 m\u3002","\u6708\u53F0 \xB7 \u77F3\u9636":"\u4E0B\u5C42\u65B9\u53F0\u9AD8 1.66 m\uFF0C\u4E0A\u5C42\u516B\u89D2\u53F0\u5BF9\u8FB9\u76F4\u5F84\u7EA6 35.47 m\u3002",\u4E0B\u5C42\u6708\u53F0:"\u6708\u53F0\u89D2\u67F1\u4E0E\u671B\u67F1\u4E0A\u5171\u6709 17 \u5904\u8FBD\u4EE3\u77F3\u72EE\u89D2\u517D\u3002",\u4E0A\u5C42\u6708\u53F0:"\u4E00\u5C42\u526F\u9636\u73AF\u5ECA\u4E00\u5468\uFF0C\u5357\u5317\u8BBE\u95E8\uFF0C\u533E\u989D\u201C\u4E07\u53E4\u89C2\u77BB\u201D\u60AC\u4E8E\u5357\u95E8\u4E0A\u3002","\u4E0A\u5C42\u6708\u53F0 \xB7 \u8E0F\u9053":"\u7EE7\u7EED\u5411\u4E0A\uFF0C\u53EF\u89C1\u526F\u9636\u67F1\u5217\u4E0E\u201C\u5929\u67F1\u5730\u8F74\u201D\u533E\u3002","\u4E00\u5C42\u4F5B\u6BBF \xB7 \u5165\u53E3":"\u7531\u6B64\u5165\u6BBF\u3002\u95E8\u5185\u662F\u539A\u8FBE 2.86 m \u7684\u5185\u69FD\u5899\u4E0E\u56DE\u5ECA\u3002",\u526F\u9636\u56DE\u5ECA:"\u73AF\u5ECA\u4E00\u5468\u5171 24 \u6839\u526F\u9636\u67F1\uFF0C\u6A90\u4E0B\u4E3A\u53CC\u676A\u6597\u62F1\u3002","\u4E00\u5C42\u5916\u69FD \xB7 \u58C1\u753B\u56DE\u5ECA":"\u56DE\u5ECA\u51C0\u5BBD 2.38 m\uFF0C\u5185\u69FD\u5916\u58C1\u7ED8\u6709\u516D\u5E45\u5982\u6765\u58C1\u753B\u3002","\u4E00\u5C42\u5185\u6BBF \xB7 \u4F5B\u575B\u524D":"\u575B\u4E0A\u4E3A\u91CA\u8FE6\u725F\u5C3C\u4F5B\u5750\u50CF\uFF0C\u83B2\u5EA7\u5E95\u5F84 5.80 m\u3002","\u4E00\u5C42\u5185\u69FD \xB7 \u91CA\u8FE6\u725F\u5C3C\u4F5B":"\u91CA\u8FE6\u725F\u5C3C\u4F5B\u901A\u9AD8\u7EA6 11 \u7C73\uFF0C\u5934\u9876\u4E3A\u6597\u516B\u85FB\u4E95\uFF08\u76F4\u5F84 9.48 m\u3001\u9AD8 3.14 m\uFF09\u3002","\u4E00\u5C42 \xB7 \u526F\u9636\u56DE\u5ECA":"\u526F\u9636\u73AF\u5ECA\u4E00\u5468\uFF0C\u6A90\u4E0B\u4E3A\u53CC\u676A\u6597\u62F1\uFF1B\u5357\u671B\u524D\u5EAD\u3001\u949F\u9F13\u697C\u4E0E\u5C71\u95E8\u3002","\u4E8C\u5C42 \xB7 \u660E\u5C42\u4F5B\u6BBF":"\u65B9\u5F62\u575B\u5EA7\u4E0A\u4E00\u4F5B\u4E8C\u83E9\u8428\u3002\u4E8C\u5C42\u662F\u5168\u5854\u503E\u659C\u6700\u663E\u8457\u5904\uFF1A\u897F\u5357 23 \u53F7\u67F1\u67F1\u5934\u504F\u79FB 576.4 mm\u3002","\u4E8C\u5C42 \xB7 \u5E73\u5EA7\u56DE\u5ECA":"\u51FA\u5357\u95E8\u5373\u4E8C\u5C42\u5E73\u5EA7\uFF0C\u53EF\u7ED5\u884C\u4E00\u5468\u4FEF\u77B0\u524D\u5EAD\uFF1B\u6A90\u4E0B\u4E3A\u4E03\u94FA\u4F5C\u53CC\u676A\u53CC\u4E0B\u6602\u3002","\u4E09\u5C42 \xB7 \u660E\u5C42\u4F5B\u6BBF":"\u516B\u89D2\u575B\u5EA7\u4E0A\u5851\u56DB\u65B9\u4F5B\uFF1B\u5357\u6A90\u4E0B\u201C\u91CA\u8FE6\u5854\u201D\u533E\u4E3A\u91D1\u660E\u660C\u4E94\u5E74\uFF081194\uFF09\u539F\u533E\u3002","\u4E09\u5C42 \xB7 \u5E73\u5EA7\u56DE\u5ECA":"\u6B64\u5904\u5916\u6A90\u6597\u62F1\u4E3A\u516D\u94FA\u4F5C\uFF1B\u53EF\u7ED5\u5E73\u5EA7\u4E00\u5468\uFF0C\u8FD1\u770B\u8F6C\u89D2\u94FA\u4F5C\u4E0E\u98CE\u94C3\u3002","\u56DB\u5C42 \xB7 \u660E\u5C42\u4F5B\u6BBF":"\u575B\u4E0A\u4E3A\u91CA\u8FE6\u3001\u6587\u6B8A\u3001\u666E\u8D24\u4E0E\u4E8C\u5F1F\u5B50\uFF1B\u5357\u6A90\u60AC\u660E\u6B66\u5B97\u201C\u5929\u4E0B\u5947\u89C2\u201D\u533E\u3002","\u56DB\u5C42 \xB7 \u5E73\u5EA7\u56DE\u5ECA":"\u5E73\u5EA7\u94FA\u4F5C\u51CF\u4E3A\u4E94\u94FA\u4F5C\uFF0C\u51FA\u8DF3\u9010\u5C42\u9012\u51CF\uFF1B\u51ED\u680F\u53EF\u89C1\u4E94\u5C42\u6512\u5C16\u9876\u4E0E\u5854\u5239\u94C1\u94FE\u3002","\u4E94\u5C42 \xB7 \u660E\u5C42\u4F5B\u6BBF":"\u6700\u9AD8\u660E\u5C42\uFF1A\u6BD7\u5362\u906E\u90A3\u4F5B\u4E0E\u516B\u5927\u83E9\u8428\uFF0C\u4E0A\u8986\u516B\u89D2\u6512\u5C16\u9876\u4E0E\u6597\u516B\u85FB\u4E95\u3002","\u4E94\u5C42 \xB7 \u5E73\u5EA7\u56DE\u5ECA":"\u5168\u5854\u6700\u9AD8\u89C2\u666F\u5904\uFF0C\u697C\u9762\u8DDD\u5730\u7EA6 44.6 m\uFF1A\u5357\u671B\u5E94\u53BF\u76C6\u5730\u3001\u57CE\u90ED\u4E0E\u8FDC\u5904\u6052\u5C71\u4F59\u8109\u3002"};function c2(){let i=Gt("#compass-track");if(!i)return;let t=6.4,e=360*t,n=["\u5317 N","\u4E1C\u5317","\u4E1C E","\u4E1C\u5357","\u5357 S","\u897F\u5357","\u897F W","\u897F\u5317"],s="";for(let r=0;r<3;r++)for(let a=0;a<24;a++){let o=a*15,c=a%3===0,l=c?n[a/3%8]:"";s+=`<span class="tick${c?" major":""}" style="left:${(r*e+o*t).toFixed(1)}px">${l?`<span>${l}</span>`:""}</span>`}i.innerHTML=s}function h2(){$.touchMode=window.matchMedia("(pointer: coarse)").matches,$.touchMode&&document.body.classList.add("touch"),c2(),window.addEventListener("keydown",s=>{if(!(s.target&&/INPUT|TEXTAREA|SELECT/.test(s.target.tagName))){if(Ut.active){if(s.code==="Space"||s.code==="KeyP"){s.preventDefault(),$h();return}if(s.code==="ArrowRight"||s.code==="PageDown"){s.preventDefault(),Yh();return}if(s.code==="ArrowLeft"||s.code==="PageUp"){s.preventDefault(),Zh();return}if(s.code==="Escape"||s.code==="KeyT"){s.preventDefault(),el();return}return}if(_t.mode==="fp"){if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","Space"].includes(s.code)&&($.keys.add(s.code),s.code!=="ShiftLeft"&&s.code!=="ShiftRight"&&s.preventDefault()),s.code==="Escape"&&$.paused){yi();return}if(/^Digit[1-5]$/.test(s.code)&&!$.paused){s.preventDefault(),uo(parseInt(s.code.slice(5),10));return}if(s.code==="KeyB"&&!$.paused){s.preventDefault(),qh();return}if(s.code==="KeyT"&&!$.paused){s.preventDefault(),ho({idx:0});return}}else if(_t.ready&&document.body.classList.contains("ready")&&window.scrollY<window.innerHeight){if(s.code==="Escape"&&_t.focus){Tr();return}s.code==="KeyF"?Rr():s.code==="KeyT"?ho({idx:0}):s.code==="KeyC"?ai(_t.cutaway?"overview":"cutaway"):s.code==="KeyE"?_t.explode?gi():mo(_t.estage||1):/^Digit[1-6]$/.test(s.code)&&ai(["overview","front","top","base","brackets","finial"][parseInt(s.code.slice(5),10)-1])}}}),window.addEventListener("keyup",s=>{$.keys.delete(s.code)}),window.addEventListener("blur",()=>$.keys.clear()),tn.addEventListener("click",()=>{_t.mode==="fp"&&!Ut.active&&!$.paused&&!$.locked&&!$.touchMode&&_p()}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===tn?($.locked=!0,$.paused=!1,$.everLocked=!0,Ni(!1)):_t.mode==="fp"&&$.everLocked&&($.locked=!1,$.paused=!0,Ni(!0))}),document.addEventListener("mousemove",s=>{_t.mode==="fp"&&$.locked&&($.yaw-=(s.movementX||0)*.00215,$.pitch-=(s.movementY||0)*.00195,$.pitch=Ce.clamp($.pitch,-1.2,1.32))});let i=null;tn.addEventListener("pointerdown",s=>{if(!(_t.mode!=="fp"||Ut.active||$.locked||$.paused)){i={id:s.pointerId,x:s.clientX,y:s.clientY};try{tn.setPointerCapture(s.pointerId)}catch{}}}),tn.addEventListener("pointermove",s=>{if(!i||i.id!==s.pointerId)return;let r=s.clientX-i.x,a=s.clientY-i.y;i.x=s.clientX,i.y=s.clientY,$.yaw-=r*.0042,$.pitch-=a*.0036,$.pitch=Ce.clamp($.pitch,-1.2,1.32)});let t=s=>{i&&i.id===s.pointerId&&(i=null)};tn.addEventListener("pointerup",t),tn.addEventListener("pointercancel",t);let e=Gt("#fp-joystick"),n=Gt("#fp-joystick-knob");if(e&&window.matchMedia("(pointer: coarse)").matches){$.touchMode=!0;let s=()=>{let o=e.getBoundingClientRect();return{x:o.left+o.width/2,y:o.top+o.height/2,R:o.width*.36}},r=o=>{let c=s(),l=o.clientX-c.x,h=o.clientY-c.y,u=Math.hypot(l,h);u>c.R&&(l=l/u*c.R,h=h/u*c.R),n.style.transform=`translate(${l}px, ${h}px)`,$.touch.active=!0,$.touch.x=l/c.R,$.touch.y=-h/c.R},a=()=>{$.touch.active=!1,$.touch.x=0,$.touch.y=0,n.style.transform="translate(0,0)"};e.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),e.setPointerCapture(o.pointerId),r(o)}),e.addEventListener("pointermove",o=>{(o.pressure>0||o.buttons>0||e.hasPointerCapture(o.pointerId))&&r(o)}),e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}Vn("#fp-floors [data-floor]").forEach(s=>s.addEventListener("click",r=>{r.stopPropagation();let a=parseInt(s.dataset.floor,10);_t.mode==="fp"&&uo(a,{zone:$.floor===a?$.zone:"in"}),document.pointerLockElement!==tn&&!$.touchMode&&!$.paused&&wr()})),Gt("#fp-balcony")?.addEventListener("click",s=>{s.stopPropagation(),qh(),document.pointerLockElement!==tn&&!$.touchMode&&!$.paused&&wr()}),Gt("#fp-tour")?.addEventListener("click",s=>{s.stopPropagation(),ho({idx:0})}),Gt("#tour-prev")?.addEventListener("click",s=>{s.stopPropagation(),Zh()}),Gt("#tour-next")?.addEventListener("click",s=>{s.stopPropagation(),Yh()}),Gt("#tour-pause")?.addEventListener("click",s=>{s.stopPropagation(),$h()}),Gt("#tour-exit")?.addEventListener("click",s=>{s.stopPropagation(),el()}),Gt("#fp-exit")?.addEventListener("click",s=>{s.stopPropagation(),yi()}),Gt("#fp-resume")?.addEventListener("click",s=>{s.stopPropagation(),wr()}),Gt("#fp-back")?.addEventListener("click",s=>{s.stopPropagation(),yi()})}function _p(){if(!tn.requestPointerLock){wr();return}try{let i=tn.requestPointerLock();i&&i.catch&&i.catch(()=>{wr()})}catch{wr()}}function wr(){if(tn.requestPointerLock&&!$.touchMode){$.everLocked=!0;try{let i=tn.requestPointerLock();i&&i.catch&&i.catch(()=>{$.paused=!1,Ni(!1)})}catch{$.paused=!1,Ni(!1)}tn.requestPointerLock||($.paused=!1,Ni(!1))}else $.paused=!1,Ni(!1)}function Ni(i){Gt("#fp-pause")?.classList.toggle("show",!!i)}function Rr(i={}){if(_t.mode==="fp")return;il(),_t.explode&&gi({silent:!0,restore:!1}),i.debug||(_t.prevView=_t.cutaway?"overview":_t.view),_t.mode="fp",_t.cutaway&&(_t.cutaway=!1,ee.setCutaway(!1)),He=null,qt.enabled=!1,Hi(),document.body.classList.add("fp-mode","ready");let t=Math.max(0,Math.min(5,i.floor!==void 0?i.floor|0:Ne.get("floor")?parseInt(Ne.get("floor"),10):0)),e=i.zone||Ne.get("zone")||"in";if($.floor=t,$.zone=e,i.x!==void 0&&t<=1&&e!=="balcony"&&i.x!==null){$.pos.set(i.x,0,i.z!==void 0?i.z:34.6),$.yaw=i.yaw!==void 0?i.yaw:0,$.pitch=i.pitch!==void 0?i.pitch:.085;let n=i.h!==null&&i.h!==void 0?i.h:Math.abs($.pos.x)<20&&Math.abs($.pos.z)<20?4.4:0;$.floorH=n,$.smoothY=n}else{let n=mp(t,e);$.pos.set(n.x,0,n.z),$.floorH=n.h,$.smoothY=n.h,$.yaw=n.yaw,$.pitch=n.pitch}$.vx=$.vz=0,$.bob=0,$.keys.clear(),$.locked=!1,$.paused=!1,$.everLocked=(i.debug,!1),$.lastLoc="",i.noHud?document.body.classList.add("fp-nohud"):document.body.classList.remove("fp-nohud"),Wt.fov=70,Wt.near=.06,Wt.updateProjectionMatrix(),Wt.position.set($.pos.x,$.smoothY+$.eye,$.pos.z),Wt.rotation.set($.pitch,$.yaw,0,"YXZ"),Ni(!1),i.debug&&($.debugFree=!0),li(),Is(!0),fo(),i.debug||setTimeout(()=>{_t.mode==="fp"&&!$.locked&&!$.paused&&!$.touchMode&&($.everLocked=!1,_p())},80)}function yi(i={}){if(_t.mode!=="fp")return;if(Ut.active&&(Ut.active=!1,Ut.paused=!1,document.body.classList.remove("tour-mode"),rl(0)),_t.mode="orbit",document.body.classList.remove("fp-mode","fp-nohud","fp-inside"),Ni(!1),document.pointerLockElement===tn)try{document.exitPointerLock()}catch{}if($.locked=!1,$.paused=!1,$.debugFree=!1,$.keys.clear(),Wt.near=.1,Wt.fov=Ss[_t.prevView]?.fov||38,Wt.updateProjectionMatrix(),i.restore===!1)return;let t=_t.prevView||"overview";_t.view=t;let e=Ar(t);He={t:0,dur:i.silent?1.2:1.5,fromPos:Wt.position.clone(),fromTgt:qt.target.clone(),fromFov:68,toPos:new A(...e.pos),toTgt:new A(...e.target),toFov:e.fov,onDone:()=>{qt.enabled=!0}},qt.enabled=!1,li()}function Is(i=!1){let t=(-$.yaw*180/Math.PI%360+360)%360,e=Gt("#compass-track");if(e){let o=(Vh||(e.parentElement?Vh=e.parentElement.clientWidth||280:280))/2-t*6.4-2304;e.style.transform=`translate3d(${o.toFixed(1)}px, 0, 0)`}let n=xp($.pos.x,$.pos.z,$.floorH);if(n!==$.lastLoc||i){$.lastLoc=n;let s=Gt("#fp-location");s&&(s.textContent=n);let r=Gt("#fp-sub");if(r&&(r.textContent=l2[n]||"",r.classList.remove("flash"),r.offsetWidth,r.classList.add("flash")),document.body.classList.toggle("fp-inside",/佛殿|内殿|内槽|回廊|入口/.test(n)&&!/平座|副阶回廊/.test(n)&&!/^佛宫寺/.test(n)),$.floor>=2){let a=/平座/.test(n)?"balcony":"in";a!==$.zone&&($.zone=a,fo())}else if($.floor===1){let a=n==="\u526F\u9636\u56DE\u5ECA"?"balcony":"in";a!==$.zone&&($.zone=a,fo())}}}var Fh=new A,Oh=new A;function u2(i){if($.paused){Wt.position.set($.pos.x,$.smoothY+$.eye,$.pos.z),Wt.rotation.set($.pitch,$.yaw,0,"YXZ");return}let t=$.keys,e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0);$.touch.active&&(e+=$.touch.x,n+=$.touch.y);let s=Math.hypot(e,n);s>1&&(e/=s,n/=s);let a=t.has("ShiftLeft")||t.has("ShiftRight")?5.4:2.85,o=Math.sin($.yaw),c=Math.cos($.yaw);Fh.set(-o,0,-c),Oh.set(c,0,-o);let l=(Fh.x*n+Oh.x*e)*a,h=(Fh.z*n+Oh.z*e)*a,u=1-Math.exp(-i*(s>.05?9:12));$.vx+=(l-$.vx)*u,$.vz+=(h-$.vz)*u;let f=$.vx*i,d=$.vz*i;if($.floor>=2){$.floorH=go($.floor).fy;let m=(g,M)=>!s2(g,M,$.floor)||pp(g,M,$.floor)?!1:($.pos.x=g,$.pos.z=M,!0);(Math.abs(f)>1e-6||Math.abs(d)>1e-6)&&(m($.pos.x+f,$.pos.z+d)||m($.pos.x+f,$.pos.z)||m($.pos.x,$.pos.z+d))}else{let m=(g,M)=>{let b=gp(g,M,$.floorH);return b===null||yp(g,M,b)?!1:($.pos.x=g,$.pos.z=M,$.floorH=b,!0)};(Math.abs(f)>1e-6||Math.abs(d)>1e-6)&&(m($.pos.x+f,$.pos.z+d)||m($.pos.x+f,$.pos.z)||m($.pos.x,$.pos.z+d))}$.smoothY+=($.floorH-$.smoothY)*(1-Math.exp(-i*12));let p=Math.hypot($.vx,$.vz);$.bob+=p*i*2.1;let x=Math.sin($.bob*2.15)*.028*Math.min(1,p/2.4);Wt.position.set($.pos.x,$.smoothY+$.eye+x,$.pos.z),Wt.rotation.set($.pitch,$.yaw,0,"YXZ"),Is(),$.floorH===0&&$.pos.z<30}var Ut={active:!1,paused:!1,idx:0,t:0,stops:null,flash:0,phase:0,px:0,pz:0,pw:0};function Ve(i,t){let e=t*Math.PI/180,n=0;for(let r=0;r<8;r++)n=Math.max(n,Math.cos(e-r*Math.PI/4));let s=i/n;return[Math.sin(e)*s,Math.cos(e)*s]}function d2(){let i=Math.PI/180,t=(x,m,g,M,b,_)=>({t:x,x:m,y:g,z:M,yaw:b*i,pitch:_*i}),e=x=>Le[x-1].floorY,n=x=>he[x],s=e(2),r=e(3),a=e(4),o=e(5),c=n(2),l=n(3),h=n(4),u=n(5),f=(x,m,g,M,b,_,H,S)=>{let L=[],U=Math.max(3,Math.round((m-x)/2.4)+1);for(let w=0;w<U;w++){let v=w/(U-1),F=b+(_-b)*v,[D,O]=Ve(M,F);L.push(t(x+(m-x)*v,D,g,O,270+F,H+(S-H)*v))}return L},d=[],p=x=>(d.push(x),x);p({floor:1,zone:"in",cut:!1,dur:15.8,title:"\u524D\u5EAD \xB7 \u5165\u5854",text:"\u81EA\u4F5B\u5BAB\u5BFA\u9662\u524D\u5EAD\u6CBF\u4E2D\u8F74\u752C\u8DEF\u5411\u5317\uFF0C\u4EF0\u671B\u901A\u9AD8 67.31 \u7C73\u7684\u660E\u4E94\u6697\u56DB\u5168\u5854\u4E0E\u94C1\u5239\uFF1B\u7EE7\u800C\u767B\u4E0B\u5C42\u65B9\u53F0\u4E0E\u516B\u89D2\u6708\u53F0\uFF0C\u7ECF\u526F\u9636\u67F1\u5ECA\u3001\u201C\u4E07\u53E4\u89C2\u77BB\u201D\u5357\u95E8\u6B65\u5165\u6728\u5854\u4E00\u5C42\u3002",keys:[t(0,0,0,37.8,0,30),t(2.4,0,0,35,0,32),t(5.2,0,0,30.4,0,20),t(7.2,0,0,26.4,0,15),t(8.6,0,.4,23.6,0,12),t(9.6,0,1.7,20.9,0,10),t(11,0,3.6,18.55,0,7),t(12,0,4.4,17.3,0,5),t(13.4,0,4.4,14.6,0,3),t(14.6,0,4.4,12.7,0,2),t(15.8,0,4.4,10.9,0,2)]}),p({floor:1,zone:"in",cut:!1,dur:9.2,title:"\u4E00\u5C42 \xB7 \u91CA\u8FE6\u725F\u5C3C\u4F5B\u6BBF",text:"\u7A7F\u5916\u69FD\u58C1\u753B\u56DE\u5ECA\u3001\u8FC7\u5185\u69FD\u95E8\uFF0C\u5185\u69FD\u4F5B\u575B\u4E0A\u4F9B\u5949\u8FBD\u4EE3\u91CA\u8FE6\u725F\u5C3C\u5750\u50CF\uFF0C\u901A\u9AD8\u7EA6 11 \u7C73\uFF0C\u83B2\u53F0\u5E95\u5F84\u7EA6 5.8 \u7C73\uFF1B\u4E1C\u897F\u4E24\u58C1\u753B\u8FC7\u53BB\u4E03\u4F5B\u3002",keys:[t(0,0,4.4,10.9,0,2),t(2.4,0,4.4,8.6,0,10),t(4.6,0,4.4,6.6,0,26),t(6.8,0,4.4,4.75,0,48),t(8.8,0,4.4,4.15,0,56)]}),p({floor:1,zone:"in",cut:!1,dur:7.5,title:"\u4EF0\u671B \xB7 \u91CA\u8FE6\u4E0E\u6597\u516B\u85FB\u4E95",text:"\u4E3B\u5C0A\u7ED3\u8DCF\u8DBA\u5750\u3001\u65BD\u65E0\u754F\u5370\uFF0C\u5934\u9876\u4E3A\u6597\u516B\u85FB\u4E95\uFF0C\u9AD8 3.14 \u7C73\u3001\u76F4\u5F84\u7EA6 9.5 \u7C73\uFF0C\u4EE5\u5343\u4F5B\u7EB9\u6837\u5C42\u5C42\u6536\u8FDB\u3002",keys:[t(0,0,4.4,4.15,0,56),t(2.2,-.25,4.4,4.1,-4,64),t(4.4,.4,4.4,4.08,6,62),t(6.4,.1,4.4,4.1,2,50)]}),p({floor:1,zone:"balcony",cut:!1,dur:21.5,title:"\u526F\u9636\u56DE\u5ECA \xB7 \u7ED5\u5854\u4E1C\u884C",text:"\u9000\u56DE\u5357\u95E8\uFF0C\u6CBF\u526F\u9636\u56DE\u5ECA\u4E1C\u884C\u3002\u526F\u9636\u4E00\u5468 24 \u6839\u6A90\u67F1\uFF0C\u6A90\u4E0B\u53CC\u676A\u6597\u62F1\uFF1B\u5ECA\u5185\u662F\u539A 2.86 \u7C73\u7684\u5185\u69FD\u5899\u4E0E 1.5 \u7C73\u539A\u7684\u4E00\u5C42\u5916\u5899\u3002",keys:[t(0,.1,4.4,4.1,2,50),t(1.4,0,4.4,4.5,88,18),t(2.8,0,4.4,5.9,180,3),t(4.8,0,4.4,8.4,180,1),t(6.4,0,4.4,10.6,180,1),t(7.8,0,4.4,12.9,180,2),t(9,0,4.4,13.3,232,2),...f(9.9,21.3,4.4,13.3,8,100,1,-2)]}),p({floor:2,zone:"in",cut:!0,dur:9.2,title:"\u4E8C\u5C42 \xB7 \u4E00\u4F5B\u4E8C\u83E9\u8428",text:"\u4E8C\u5C42\u4E3A\u660E\u5C42\uFF0C\u65B9\u5F62\u575B\u5EA7\u4E0A\u5851\u4E00\u4F5B\u4E8C\u83E9\u8428\u3002\u6B64\u5C42\u897F\u5357 23 \u53F7\u67F1\u503E\u659C\u6700\u8457\uFF0C2020 \u5E74\u5B9E\u6D4B\u67F1\u5934\u76F8\u5BF9\u67F1\u811A\u504F\u79FB\u8FBE 576.4 \u6BEB\u7C73\u3002",keys:[t(0,0,s,c-1.9,0,5),t(2.4,0,s,c-3.9,0,12),t(4.6,0,s,5.4,0,24),t(6.6,0,s,4.25,0,38),t(8.6,0,s,4.15,28,44)]}),p({floor:2,zone:"balcony",cut:!1,dur:19.2,title:"\u4E8C\u5C42\u5E73\u5EA7 \xB7 \u51FA\u5357\u95E8\u4FEF\u77B0",text:"\u63A8\u5F00\u6731\u6F06\u683C\u6247\u95E8\u5373\u662F\u4E8C\u5C42\u5E73\u5EA7\u56DE\u5ECA\u3002\u51ED\u680F\u4FEF\u77B0\u524D\u5EAD\u4E0E\u5BFA\u9662\u9662\u843D\uFF0C\u6A90\u4E0B\u4E3A\u4E03\u94FA\u4F5C\u53CC\u676A\u53CC\u4E0B\u6602\uFF0C\u8F6C\u89D2\u51FA 45\xB0 \u659C\u62F1\u3002",keys:[t(0,0,s,4.15,28,44),t(1.4,0,s,4.5,100,20),t(2.6,0,s,5.4,170,6),t(3.4,0,s,5.9,180,3),t(5.4,0,s,8,180,1),t(6.6,0,s,9.9,180,0),t(7.4,0,s,10.9,180,0),t(8.2,0,s,c+.54,180,-1),t(9.2,.85,s,c+.52,274,-2),...f(10,18.8,s,c+.52,8,84,-3,-2)]}),p({floor:3,zone:"in",cut:!0,dur:8.8,title:"\u4E09\u5C42 \xB7 \u56DB\u65B9\u4F5B",text:"\u4E09\u5C42\u516B\u89D2\u575B\u5EA7\u4E0A\u5851\u56DB\u65B9\u4F5B\uFF0C\u6597\u62F1\u51CF\u4E3A\u516D\u94FA\u4F5C\u3002\u5357\u6A90\u4E0B\u201C\u91CA\u8FE6\u5854\u201D\u533E\u4E3A\u91D1\u660E\u660C\u4E94\u5E74\uFF081194\uFF09\u539F\u533E\u3002",keys:[t(0,0,r,l-1.85,0,5),t(2.4,0,r,6.9,0,14),t(4.5,0,r,5,0,26),t(6.4,0,r,4.1,0,38),t(8.2,0,r,4.05,26,44)]}),p({floor:3,zone:"balcony",cut:!1,dur:18.2,title:"\u4E09\u5C42\u5E73\u5EA7 \xB7 \u7FFC\u89D2\u98CE\u94C3\u4E0E\u4FEF\u77B0",text:"\u51FA\u5357\u95E8\u6CBF\u5E73\u5EA7\u4E1C\u884C\uFF1A\u8F6C\u89D2\u5904\u56DE\u671B\u6A90\u4E0B\uFF0C\u53EF\u89C1\u7FFC\u89D2\u8D77\u7FD8\u3001\u693D\u98DE\u6247\u5217\u3001\u5782\u6302\u7684\u56DB\u68F1\u98CE\u94C3\u4E0E\u516D\u94FA\u4F5C\u659C\u62F1\uFF1B\u51ED\u680F\u53EF\u4FEF\u77B0\u524D\u5EAD\u4E0E\u57CE\u90ED\u3002",keys:[t(0,0,r,4.05,26,44),t(1.4,0,r,4.4,100,20),t(2.6,0,r,5.5,172,5),t(3.4,0,r,6,180,3),t(5.2,0,r,7.9,180,2),t(6.4,0,r,9.8,180,3),t(7.4,0,r,11.05,180,8),t(8.2,.8,r,l+.52,276,6),t(9.4,Ve(l+.52,16)[0],r,Ve(l+.52,16)[1],288,10),t(10.6,Ve(l+.52,24)[0],r,Ve(l+.52,24)[1],262,25),t(12.2,Ve(l+.52,33)[0],r,Ve(l+.52,33)[1],302,20),t(13.8,Ve(l+.52,50)[0],r,Ve(l+.52,50)[1],322,2),t(15.8,Ve(l+.52,70)[0],r,Ve(l+.52,70)[1],340,-12),t(17.6,Ve(l+.52,86)[0],r,Ve(l+.52,86)[1],356,-6)]}),p({floor:4,zone:"in",cut:!0,dur:8.2,title:"\u56DB\u5C42 \xB7 \u91CA\u8FE6\u6587\u6B8A\u666E\u8D24",text:"\u56DB\u5C42\u575B\u4E0A\u4E3A\u91CA\u8FE6\u3001\u6587\u6B8A\u3001\u666E\u8D24\u4E0E\u4E8C\u5F1F\u5B50\uFF1B\u5357\u6A90\u60AC\u660E\u6B66\u5B97\u5FA1\u7B14\u201C\u5929\u4E0B\u5947\u89C2\u201D\u533E\uFF0C\u5E73\u5EA7\u94FA\u4F5C\u518D\u51CF\u4E3A\u4E94\u94FA\u4F5C\u3002",keys:[t(0,0,a,h-1.85,0,5),t(2.2,0,a,6.4,0,14),t(4.2,0,a,4.8,0,26),t(6,0,a,4.02,0,38),t(7.6,0,a,4,24,44)]}),p({floor:4,zone:"balcony",cut:!1,dur:18.6,title:"\u56DB\u5C42\u5E73\u5EA7 \xB7 \u8F6C\u89D2\u4E94\u94FA\u4F5C\u4E0E\u4FEF\u77B0",text:"\u51FA\u5357\u95E8\u7ED5\u81F3\u4E1C\u5357\u89D2\uFF1A\u56DB\u5C42\u5E73\u5EA7\u94FA\u4F5C\u51CF\u4E3A\u4E94\u94FA\u4F5C\uFF0C\u8F6C\u89D2\u659C\u62F1\u3001\u7FFC\u89D2\u98CE\u94C3\u4E0E\u5782\u810A\u538B\u9876\u5C3D\u5728\u6A90\u4E0B\uFF1B\u51ED\u680F\u4E1C\u671B\u4E0E\u5357\u671B\uFF0C\u57CE\u90ED\u3001\u8857\u5DF7\u4E0E\u6052\u5C71\u4F59\u8109\u5C3D\u6536\u773C\u5E95\u3002",keys:[t(0,0,a,4,24,44),t(1.4,0,a,4.4,100,20),t(2.6,0,a,5.5,172,5),t(3.4,0,a,6,180,3),t(5.2,0,a,7.9,180,2),t(6.4,0,a,9.7,180,1),t(7.4,0,a,10.3,180,0),t(8.2,.86,a,h+.52,274,-2),t(9.6,Ve(h+.52,16)[0],a,Ve(h+.52,16)[1],288,10),t(11,Ve(h+.52,24)[0],a,Ve(h+.52,24)[1],262,25),t(12.6,Ve(h+.52,34)[0],a,Ve(h+.52,34)[1],304,8),t(14.4,Ve(h+.52,52)[0],a,Ve(h+.52,52)[1],322,-10),t(16.4,Ve(h+.52,74)[0],a,Ve(h+.52,74)[1],344,-16),t(18,Ve(h+.52,88)[0],a,Ve(h+.52,88)[1],358,-10)]}),p({floor:5,zone:"in",cut:!0,dur:8,title:"\u4E94\u5C42 \xB7 \u6BD7\u5362\u906E\u90A3\u4F5B",text:"\u6700\u9AD8\u660E\u5C42\u4F9B\u5949\u6BD7\u5362\u906E\u90A3\u4F5B\u4E0E\u516B\u5927\u83E9\u8428\uFF0C\u4E0A\u8986\u516B\u89D2\u6512\u5C16\u9876\u4E0E\u6597\u516B\u85FB\u4E95\uFF1B\u6B64\u5C42\u4E4B\u4E0A\u5373\u7816\u780C\u5239\u5EA7\u4E0E\u94C1\u94F8\u5854\u5239\u3002",keys:[t(0,0,o,u-1.8,0,5),t(2.2,0,o,6.2,0,14),t(4,0,o,4.9,0,26),t(5.8,0,o,4.2,0,38),t(7.4,0,o,4.18,24,44)]}),p({floor:5,zone:"balcony",cut:!1,dur:18,title:"\u4E94\u5C42\u5E73\u5EA7 \xB7 \u57CE\u90ED\u8FDC\u773A",text:"\u5168\u5854\u6700\u9AD8\u89C2\u666F\u5904\uFF0C\u697C\u9762\u8DDD\u5730\u7EA6 44.6 \u7C73\u3002\u51ED\u680F\u5357\u671B\u5E94\u53BF\u76C6\u5730\u3001\u57CE\u90ED\u4E0E\u8FDC\u5904\u6052\u5C71\u4F59\u8109\uFF1B\u6A90\u4E0A\u5373\u516B\u89D2\u6512\u5C16\u9876\u4E0E\u94C1\u94FE\u5854\u5239\u3002\u81EA\u52A8\u6E38\u89C8\u5230\u6B64\u7ED3\u675F\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u6F2B\u6E38\u3002",keys:[t(0,0,o,4.18,24,44),t(1.4,0,o,4.5,100,20),t(2.6,0,o,5.5,172,5),t(3.4,0,o,6,180,3),t(5.2,0,o,7.8,180,2),t(6.4,0,o,9.4,180,4),t(7.4,0,o,10.3,180,8),t(8.6,0,o,10.54,180,-4),t(10.4,0,o,10.54,212,-13),t(12.6,0,o,10.54,148,-11),t(14.6,0,o,10.54,186,-8),t(16.6,0,o,10.54,176,-17)]});for(let x of d){x.keys.sort((m,g)=>m.t-g.t);for(let m=1;m<x.keys.length;m++){let g=x.keys[m].yaw-x.keys[m-1].yaw;for(;g>Math.PI;)x.keys[m].yaw-=Math.PI*2,g-=Math.PI*2;for(;g<-Math.PI;)x.keys[m].yaw+=Math.PI*2,g+=Math.PI*2}}return d}function tu(i,t){let e=i.keys,n=e.length,s=0;for(;s<n-2&&t>e[s+1].t;)s++;let r=e[s],a=e[s+1],o=e[s-1]||r,c=e[s+2]||a,l=Math.max(1e-4,a.t-r.t),h=Math.max(0,Math.min(1,(t-r.t)/l)),u=h*h,f=u*h,d=2*f-3*u+1,p=f-2*u+h,x=-2*f+3*u,m=f-u,g=Math.max(1e-4,a.t-o.t),M=Math.max(1e-4,c.t-r.t),b=_=>{let H=r[_],S=a[_],L=(s>0?(S-o[_])/g:(S-H)/l)*l,U=(s+2<n?(c[_]-H)/M:(S-H)/l)*l;return d*H+p*L+x*S+m*U};return{x:b("x"),y:b("y"),z:b("z"),yaw:b("yaw"),pitch:Ce.clamp(b("pitch"),-1.28,1.3)}}function eu(){return Ut.dom===void 0&&(Ut.dom={panel:Gt("#tour-panel"),count:Gt("#tour-count"),title:Gt("#tour-title"),text:Gt("#tour-text"),bar:Gt("#tour-bar"),prev:Gt("#tour-prev"),pause:Gt("#tour-pause"),next:Gt("#tour-next"),exit:Gt("#tour-exit"),fade:Gt("#tour-fade")}),Ut.dom}function sl(){let i=eu(),t=Ut.stops;if(!t||!i.title)return;let e=t[Ut.idx];i.count&&(i.count.textContent=`${Ut.idx+1} / ${t.length}`),i.title&&(i.title.textContent=e.title),i.text&&(i.text.textContent=e.text),i.prev&&(i.prev.disabled=Ut.idx<=0),i.next&&(i.next.disabled=Ut.idx>=t.length-1),i.pause&&(i.pause.textContent=Ut.paused?"\u7EE7\u7EED\u64AD\u653E":"\u6682\u505C",i.pause.classList.toggle("primary",!Ut.paused))}function ho(i={}){if(Ut.stops||(Ut.stops=d2()),_t.mode!=="fp"&&Rr({debug:!0}),Ut.active=!0,Ut.paused=!1,Ut.flash=0,document.pointerLockElement===tn)try{document.exitPointerLock()}catch{}$.keys.clear(),$.paused=!1,$.vx=$.vz=0,$.locked=!1,Ni(!1),document.body.classList.add("tour-mode"),Ut.idx=Math.max(0,Math.min(Ut.stops.length-1,i.idx|0)),Ut.t=Math.max(0,i.t||0);let t=Ut.stops[Ut.idx],e=tu(t,Ut.t);Ut.px=e.x,Ut.pz=e.z,Ut.phase=0,(Ut.idx>0||Ut.t>.01)&&(Ut.flash=1),$.floor=t.floor,$.zone=t.zone,$.pos.set(e.x,0,e.z),$.floorH=e.y,$.smoothY=e.y,$.yaw=e.yaw,$.pitch=e.pitch,$.lastLoc="",Wt.position.set(e.x,e.y+$.eye,e.z),Wt.rotation.set(e.pitch,e.yaw,0,"YXZ"),sl(),Is(!0),rl(Ut.idx>0&&t.cut?1:0)}function rl(i){let t=eu();t.fade&&(t.fade.style.opacity=i.toFixed(3))}function el(){Ut.active&&(Ut.active=!1,Ut.paused=!1,Ut.flash=0,document.body.classList.remove("tour-mode"),rl(0),$.vx=$.vz=0,$.locked=!1,$.paused=!1,$.smoothY=$.floorH,Wt.position.set($.pos.x,$.smoothY+$.eye,$.pos.z),Wt.rotation.set($.pitch,$.yaw,0,"YXZ"),$.lastLoc="",Is(!0),fo())}function vp(i,t={}){if(!Ut.active||!Ut.stops)return;Ut.idx=Math.max(0,Math.min(Ut.stops.length-1,i|0)),Ut.t=0,Ut.flash=1,Ut.paused=t.keepPaused?Ut.paused:!1,Ut.phase=0;let e=Ut.stops[Ut.idx],n=tu(e,0);Ut.px=n.x,Ut.pz=n.z,$.floor=e.floor,$.zone=e.zone,$.pos.set(n.x,0,n.z),$.floorH=n.y,$.smoothY=n.y,$.yaw=n.yaw,$.pitch=n.pitch,Wt.position.set(n.x,n.y+$.eye,n.z),Wt.rotation.set(n.pitch,n.yaw,0,"YXZ"),sl(),$.lastLoc="",Is(!0)}function Yh(){Ut.active&&vp(Ut.idx+1)}function Zh(){Ut.active&&vp(Ut.idx-1)}function $h(){Ut.active&&(Ut.paused=!Ut.paused,sl())}function f2(i){let t=Ut.stops,e=t[Ut.idx];if(Ut.paused||(Ut.t+=i),Ut.t>=e.dur)if(Ut.idx<t.length-1)Ut.idx++,Ut.t=Math.min(Ut.t-e.dur,.001),Ut.phase=0,sl();else{el();return}let n=t[Ut.idx],s=Math.min(Ut.t,n.dur),r=tu(n,s),a=Math.hypot(r.x-Ut.px,r.z-Ut.pz),o=i>1e-4?a/i:0;Ut.px=r.x,Ut.pz=r.z,Ut.phase+=Math.min(o,4)*i*2.15;let c=.022*Math.min(1,o/1.3),l=Math.sin(Ut.phase*2.1)*c*(Ut.paused?0:1);$.floor=n.floor,$.zone=n.zone,$.pos.set(r.x,0,r.z),$.floorH=r.y,$.smoothY=r.y,$.yaw=r.yaw,$.pitch=r.pitch,Wt.position.set(r.x,r.y+$.eye+l,r.z),Wt.rotation.set(r.pitch,r.yaw,0,"YXZ");let h=0;n.cut&&(h=Math.max(h,1-Math.min(1,s/.62))),Ut.idx<t.length-1&&t[Ut.idx+1].cut&&(h=Math.max(h,Math.max(0,Math.min(1,(s-(n.dur-.45))/.45)))),Ut.idx===t.length-1&&(h=Math.max(h,Math.max(0,Math.min(1,(s-(n.dur-.55))/.55)))),Ut.flash>0&&(h=Math.max(h,Ut.flash),Ut.paused||(Ut.flash=Math.max(0,Ut.flash-i/.4))),h=Math.max(0,Math.min(1,h)),rl(h*h*(3-2*h));let f=eu();if(f.bar){let d=0,p=0;for(let x=0;x<t.length;x++)d+=t[x].dur,x<Ut.idx&&(p+=t[x].dur);f.bar.style.width=`${Math.min(100,(p+s)/d*100).toFixed(2)}%`}Is()}function p2(){Vn("#dock [data-view]").forEach(n=>n.addEventListener("click",()=>ai(n.dataset.view))),Vn("#dock [data-mode]").forEach(n=>n.addEventListener("click",()=>{let s=n.dataset.mode;if(s==="fp")Rr();else if(s==="orbit"){if(_t.mode==="fp"){yi();return}if(_t.explode){gi();return}_t.cutaway&&(_t.cutaway=!1,ee.setCutaway(!1),ai(_t.view||"overview"))}else s==="cutaway"?(_t.explode&&gi({silent:!0,restore:!1}),_t.mode==="fp"&&yi({silent:!0,restore:!1}),_t.cutaway?(_t.cutaway=!1,ee.setCutaway(!1),ai(_t.view||"overview")):(_t.prevView=_t.view&&_t.view!=="cutaway"?_t.view:"overview",ai("cutaway"))):s==="explode"&&(_t.explode?gi():mo(_t.estage||1))})),Vn("#layer-focus button").forEach(n=>n.addEventListener("click",()=>{let s=n.dataset.flayer;s==="all"?Tr():ap(s)})),Gt("#fc-clear")?.addEventListener("click",()=>Tr());let i=null,t={t:0,x:0,y:0};tn.addEventListener("pointerdown",n=>{i={x:n.clientX,y:n.clientY}}),tn.addEventListener("pointerup",n=>{if(!i)return;let s=Math.hypot(n.clientX-i.x,n.clientY-i.y);if(i=null,s>7||_t.mode!=="orbit"||_t.explode||!_t.ready)return;let r=performance.now();if(r-t.t<360&&Math.hypot(n.clientX-t.x,n.clientY-t.y)<16){t.t=0;let a=rp(n.clientX,n.clientY);a&&a.key&&op(a.key)}else t.t=r,t.x=n.clientX,t.y=n.clientY}),Vn("#exp-stages button").forEach(n=>n.addEventListener("click",()=>cp(parseInt(n.dataset.estage,10))));let e=Gt("#exp-range");e?.addEventListener("input",()=>{tl(parseInt(e.value,10)/100)}),Gt("#exp-toggle")?.addEventListener("click",()=>{if(!_t.explode)return;ee.explode.state.targetP>.5?tl(0):(_t.ep=1,ee.explode.configure(_t.estage||1,1),Cr())}),Gt("#exp-close")?.addEventListener("click",()=>gi()),Vn("#dock [data-time]").forEach(n=>n.addEventListener("click",()=>{let s=n.dataset.time;xr[s]&&(_t.time=s,oi.setTarget(s),Xh())})),Gt("#cta-fp")?.addEventListener("click",()=>Rr()),Gt("#cta-orbit")?.addEventListener("click",()=>{ai("overview")}),Gt("#cta-explore")?.addEventListener("click",()=>{Gt("#section-structure")?.scrollIntoView({behavior:"smooth"})}),Gt("#btn-rotate")?.addEventListener("click",()=>{_t.mode!=="fp"&&(qt.autoRotate=!qt.autoRotate,qt.autoRotateSpeed=.55,Gt("#btn-rotate").classList.toggle("active",qt.autoRotate))}),Gt("#btn-sound")?.addEventListener("click",async()=>{if(!kh)return;let n=await kh.toggle();_t.soundOn=n,Gt("#btn-sound").classList.toggle("active",n),Gt("#btn-sound .sound-label").textContent=n?"\u98CE\u94C3 \xB7 \u9E23":"\u98CE\u94C3 \xB7 \u9759"}),Gt("#btn-fullscreen")?.addEventListener("click",()=>{let n=document.documentElement;document.fullscreenElement?(document.exitFullscreen||document.webkitExitFullscreen||(()=>{})).call(document):(n.requestFullscreen||n.webkitRequestFullscreen||(()=>{})).call(n)}),Vn("a[data-scroll]").forEach(n=>n.addEventListener("click",s=>{let r=n.getAttribute("href");r&&r.startsWith("#")&&(s.preventDefault(),Gt(r)?.scrollIntoView({behavior:"smooth"}),Hi())})),li(),Xh()}function m2(){let i=zh.getDelta(),t=Math.min(i,.05),e=Math.min(i,.5);if(Zf+=t,!_t.heroVisible)return;if(He){He.t+=t;let c=Math.min(1,He.t/He.dur),l=q_(c);if(Wt.position.lerpVectors(He.fromPos,He.toPos,l),qt.target.lerpVectors(He.fromTgt,He.toTgt,l),Wt.fov=Ce.lerp(He.fromFov,He.toFov,l),Wt.updateProjectionMatrix(),Wt.lookAt(qt.target),c>=1){let h=He.onDone;He=null,_t.mode!=="fp"&&(qt.enabled=!0),qt.update(),h&&h()}}else _t.mode==="fp"?Ut.active?f2(e):u2(t):qt.update();oi.update(t);let n=oi.cur;Ge.toneMappingExposure=n.exposure,Cs&&(Cs.strength=n.bloom);for(let c of ja.windowMats)c.emissiveIntensity=n.windowGlow;for(let c of Bh)c.emissiveIntensity=.15+n.windowGlow*1.9;for(let c of ep)c.intensity=n.uplight*40+n.windowGlow*5;let s=n.nightF,a=1-.28*Ce.clamp(n.uplight/.14,0,1);ee.interior.lights.shrine&&(ee.interior.lights.shrine.intensity=60*a+s*26),ee.interior.lights.corridor&&(ee.interior.lights.corridor.intensity=50*a+s*20),ee.interior.lights.corridorN&&(ee.interior.lights.corridorN.intensity=36*a+s*14),ee.interior.lights.dome&&(ee.interior.lights.dome.intensity=28*a+s*10);for(let c=1;c<=4;c++){let l=ee.interior.lights["upper"+c];l&&(l.intensity=46*a+s*26)}ee.update(Zf,t),Jh(),jh(),up();let o=!1;if(Qa>0&&(Qa--,o=!0),oi.transitionActive&&(o=!0),_t.explode&&(o=!0),_t.cutaway!==$f&&($f=_t.cutaway,o=!0),o&&(Ge.shadowMap.needsUpdate=!0),Ps&&Tn?Tn.render():Ge.render(ri,Wt),i<.75&&(ve.acc+=i,ve.n++,ve.t+=i),ve.t>=1.5&&ve.n>=8){let c=ve.n/Math.max(.001,ve.acc);ve.acc=0,ve.n=0,ve.t=0,ve.cool>0?ve.cool--:_t.heroVisible&&(c<40&&ve.pr>ve.minPR+.01?(ve.pr=Math.max(ve.minPR,ve.pr-(c<24?.28:.17)),Jf(),ve.cool=3):c<34&&Cs&&Cs.enabled?(Cs.enabled=!1,ve.cool=3):c<22&&Ps&&Tn?(Ps=!1,ve.cool=3):c>57&&ve.pr<ve.maxPR-.01&&(ve.pr=Math.min(ve.maxPR,ve.pr+.1),Jf(),ve.cool=5))}}window.addEventListener("error",i=>{console.error("[Yingxian] runtime error",i.error||i.message),_t.ready||Gh("\u4E09\u7EF4\u573A\u666F\u52A0\u8F7D\u65F6\u51FA\u73B0\u9519\u8BEF\uFF1A"+(i.message||"\u672A\u77E5\u9519\u8BEF"))});V_();function g2(i,t){let e=new io;return e.setFromCamera(new At(i,t),Wt),e.intersectObjects(ri.children,!0).slice(0,8).map(s=>({d:+s.distance.toFixed(2),type:s.object.type,inst:s.instanceId,geo:s.object.geometry&&s.object.geometry.type,mat:s.object.material&&s.object.material.type,col:s.object.material&&s.object.material.color&&s.object.material.color.getHexString(),em:s.object.material&&s.object.material.emissive&&s.object.material.emissive.getHexString(),parent:s.object.parent&&s.object.parent.name,pos:s.object.getWorldPosition(new A).toArray().map(r=>+r.toFixed(2))}))}function y2(){if(He){Wt.position.copy(He.toPos),qt.target.copy(He.toTgt),Wt.fov=He.toFov,Wt.updateProjectionMatrix();let t=He.onDone;He=null,qt.enabled=!0,qt.update(),t&&t()}let i=ee.explode.state;return ee.explode.configure(i.stage,i.targetP,!0),Jh(),jh(),up(),{exp:ee.explode.state,cam:Wt.position.toArray().map(t=>+t.toFixed(1)),tgt:qt.target.toArray().map(t=>+t.toFixed(1))}}window.__YX={snapTransitions:y2,startTour:ho,exitTour:el,tourNext:Yh,tourPrev:Zh,toggleTourPause:$h,get tour(){return Ut},focusKey:op,focusLayer:ap,clearFocus:Tr,pickAtom:rp,computeAtomBox:Kh,fpGotoFloor:uo,fpToggleBalcony:qh,upperCollidesAt:pp,get state(){return _t},get fp(){return $},get camera(){return Wt},get controls(){return qt},get pagoda(){return ee},get env(){return oi},setPreset:ai,applyPresetNow:np,enterFP:Rr,exitFP:yi,closeHotspot:Hi,debugPick:g2,floorCandidate:gp,collidesAt:yp,detectLocation:xp,enterExplode:mo,exitExplode:gi,setExplodeStage:cp,setExplodeProgress:tl,get renderer(){return Ge},get scene(){return ri}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
