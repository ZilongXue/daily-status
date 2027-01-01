(()=>{var bm=0,Qf=1,Mm=2;var _d=1,xh=2,$i=3,zi=0,dn=1,kt=2,Ts=0,Bi=1,Hn=2,eu=3,tu=4,Em=5,Ks=100,_m=101,wm=102,Tm=103,Sm=104,Rm=200,Am=201,Cm=202,Pm=203,jl=204,Ql=205,Im=206,Lm=207,Dm=208,Hm=209,Nm=210,Um=211,Fm=212,Bm=213,zm=214,e0=0,t0=1,n0=2,Xr=3,i0=4,s0=5,r0=6,o0=7,yh=0,Om=1,Gm=2,Ss=0,Vm=1,km=2,Wm=3,Xm=4,vh=5,qm=6,Rc=7,nu="attached",Ym="detached",wd=300,qr=301,Yr=302,a0=303,c0=304,Ac=306,Nn=1e3,ji=1001,Vo=1002,Dn=1003,bh=1004;var Fr=1005;var yn=1006,Uo=1007;var Ci=1008;var ts=1009,Td=1010,Sd=1011,ko=1012,Mh=1013,Js=1014,ci=1015,ta=1016,Eh=1017,_h=1018,Zr=1020,Rd=35902,Ad=1021,Cd=1022,li=1023,Pd=1024,Id=1025,Vr=1026,Kr=1027,co=1028,wh=1029,Ld=1030,Th=1031;var Sh=1033,Ka=33776,$a=33777,Ja=33778,ja=33779,l0=35840,h0=35841,f0=35842,u0=35843,d0=36196,p0=37492,m0=37496,g0=37808,x0=37809,y0=37810,v0=37811,b0=37812,M0=37813,E0=37814,_0=37815,w0=37816,T0=37817,S0=37818,R0=37819,A0=37820,C0=37821,Qa=36492,P0=36494,I0=36495,Dd=36283,L0=36284,D0=36285,H0=36286,Zm=2200,Km=2201,$m=2202,$r=2300,Jr=2301,gl=2302,Br=2400,zr=2401,ec=2402,Rh=2500,Jm=2501,Hd=0,Cc=1,na=2,jm=3200,Qm=3201;var Pc=0,e1=1,Es="",Gt="srgb",Fn="srgb-linear",Ic="linear",zt="srgb";var yr=7680;var iu=519,t1=512,n1=513,i1=514,Nd=515,s1=516,r1=517,o1=518,a1=519,N0=35044,Ah=35048;var su="300 es",Qi=2e3,tc=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Fo=Math.PI/180,jr=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function fn(i,e,t){return Math.max(e,Math.min(t,i))}function Ch(i,e){return(i%e+e)%e}function c1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l1(i,e,t){return i!==e?(t-i)/(e-i):0}function Bo(i,e,t){return(1-t)*i+t*e}function h1(i,e,t,n){return Bo(i,e,1-Math.exp(-t*n))}function f1(i,e=1){return e-Math.abs(Ch(i,e*2)-e)}function u1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function d1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function p1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function m1(i,e){return i+Math.random()*(e-i)}function g1(i){return i*(.5-Math.random())}function x1(i){i!==void 0&&(ru=i);let e=ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(i){return i*Fo}function v1(i){return i*jr}function b1(i){return(i&i-1)===0&&i!==0}function M1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gi={DEG2RAD:Fo,RAD2DEG:jr,generateUUID:hi,clamp:fn,euclideanModulo:Ch,mapLinear:c1,inverseLerp:l1,lerp:Bo,damp:h1,pingpong:f1,smoothstep:u1,smootherstep:d1,randInt:p1,randFloat:m1,randFloatSpread:g1,seededRandom:x1,degToRad:y1,radToDeg:v1,isPowerOfTwo:b1,ceilPowerOfTwo:M1,floorPowerOfTwo:E1,setQuaternionFromProperEuler:_1,normalize:Bt,denormalize:Ai},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],b=s[4],y=s[7],C=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*g+a*b+c*w,r[6]=o*m+a*y+c*S,r[1]=l*x+h*v+f*C,r[4]=l*g+h*b+f*w,r[7]=l*m+h*y+f*S,r[2]=d*x+u*v+p*C,r[5]=d*g+u*b+p*w,r[8]=d*m+u*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new yt;function Ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function w1(){let i=Wo("canvas");return i.style.display="block",i}var ou={};function Ho(i){i in ou||(ou[i]=!0,console.warn(i))}function T1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function S1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function R1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Rt={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(i.r=kr(i.r),i.g=kr(i.g),i.b=kr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Es?Ic:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var au=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],lu=[.3127,.329],hu=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Rt.define({[Fn]:{primaries:au,whitePoint:lu,transfer:Ic,toXYZ:hu,fromXYZ:fu,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:au,whitePoint:lu,transfer:zt,toXYZ:hu,fromXYZ:fu,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});var vr,U0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vr===void 0&&(vr=Wo("canvas")),vr.width=e.width,vr.height=e.height;let n=vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A1=0,nc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?U0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C1=0,bn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ji,s=ji,r=yn,o=Ci,a=li,c=ts,l=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=hi(),this.name="",this.source=new nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=wd;bn.DEFAULT_ANISOTROPY=1;var Ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(u+1)/2,C=(m+1)/2,w=(h+d)/4,S=(f+x)/4,A=(p+g)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=S/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},F0=class extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new nc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends F0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var B0=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==p){let g=1-a,m=c*d+l*u+h*p+f*x,v=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let C=Math.sqrt(b),w=Math.atan2(C,m*v);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}let y=a*v;if(c=c*g+d*y,l=l*g+u*y,h=h*g+p*y,f=f*g+x*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-a*u,e[t+2]=l*p+h*u+a*d-c*f,e[t+3]=h*p-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new P,uu=new vn,ui=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),xa.subVectors(this.max,_o),br.subVectors(e.a,_o),Mr.subVectors(e.b,_o),Er.subVectors(e.c,_o),gs.subVectors(Mr,br),xs.subVectors(Er,Mr),Vs.subVectors(br,Er);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Vs.z,Vs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Vs.z,0,-Vs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Vs.y,Vs.x,0];return!bl(t,br,Mr,Er,xa)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,br,Mr,Er,xa))?!1:(ya.crossVectors(gs,xs),t=[ya.x,ya.y,ya.z],bl(t,br,Mr,Er,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wi=[new P,new P,new P,new P,new P,new P,new P,new P],Ti=new P,ga=new ui,br=new P,Mr=new P,Er=new P,gs=new P,xs=new P,Vs=new P,_o=new P,xa=new P,ya=new P,ks=new P;function bl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=e.dot(ks),l=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var P1=new ui,wo=new P,Ml=new P,Rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Ml)),this.expandByPoint(wo.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new P,El=new P,va=new P,ys=new P,_l=new P,ba=new P,wl=new P,js=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){El.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=ys.dot(this.direction),c=-ys.dot(va),l=ys.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*c-a,d=o*a-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(El).addScaledVector(va,d),u}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){_l.subVectors(t,e),ba.subVectors(n,e),wl.crossVectors(_l,ba);let o=this.direction.dot(wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let c=a*this.direction.dot(ba.crossVectors(ys,ba));if(c<0)return null;let l=a*this.direction.dot(_l.cross(ys));if(l<0||c+l>o)return null;let h=-a*ys.dot(wl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,d,u,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,d,u,p,x,g)}set(e,t,n,s,r,o,a,c,l,h,f,d,u,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=p+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;t[0]=d+x*a,t[4]=p*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,u=o*f,p=a*h,x=a*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=p*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,u=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,L1)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),vs.crossVectors(n,Qn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),vs.crossVectors(n,Qn)),vs.normalize(),Ma.crossVectors(Qn,vs),s[0]=vs.x,s[4]=Ma.x,s[8]=Qn.x,s[1]=vs.y,s[5]=Ma.y,s[9]=Qn.y,s[2]=vs.z,s[6]=Ma.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],b=n[7],y=n[11],C=n[15],w=s[0],S=s[4],A=s[8],E=s[12],M=s[1],L=s[5],X=s[9],D=s[13],G=s[2],Y=s[6],V=s[10],ce=s[14],Z=s[3],ae=s[7],xe=s[11],Ne=s[15];return r[0]=o*w+a*M+c*G+l*Z,r[4]=o*S+a*L+c*Y+l*ae,r[8]=o*A+a*X+c*V+l*xe,r[12]=o*E+a*D+c*ce+l*Ne,r[1]=h*w+f*M+d*G+u*Z,r[5]=h*S+f*L+d*Y+u*ae,r[9]=h*A+f*X+d*V+u*xe,r[13]=h*E+f*D+d*ce+u*Ne,r[2]=p*w+x*M+g*G+m*Z,r[6]=p*S+x*L+g*Y+m*ae,r[10]=p*A+x*X+g*V+m*xe,r[14]=p*E+x*D+g*ce+m*Ne,r[3]=v*w+b*M+y*G+C*Z,r[7]=v*S+b*L+y*Y+C*ae,r[11]=v*A+b*X+y*V+C*xe,r[15]=v*E+b*D+y*ce+C*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*u-n*c*u)+x*(+t*c*u-t*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+g*(+t*l*f-t*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+m*(-s*a*h-t*c*f+t*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=f*g*l-x*d*l+x*c*u-a*g*u-f*c*m+a*d*m,b=p*d*l-h*g*l-p*c*u+o*g*u+h*c*m-o*d*m,y=h*x*l-p*f*l+p*a*u-o*x*u-h*a*m+o*f*m,C=p*f*c-h*x*c-p*a*d+o*x*d+h*a*g-o*f*g,w=t*v+n*b+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=v*S,e[1]=(x*d*r-f*g*r-x*s*u+n*g*u+f*s*m-n*d*m)*S,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*S,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*u-n*c*u)*S,e[4]=b*S,e[5]=(h*g*r-p*d*r+p*s*u-t*g*u-h*s*m+t*d*m)*S,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*S,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*u+t*c*u)*S,e[8]=y*S,e[9]=(p*f*r-h*x*r-p*n*u+t*x*u+h*n*m-t*f*m)*S,e[10]=(o*x*r-p*a*r+p*n*l-t*x*l-o*n*m+t*a*m)*S,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*u-t*a*u)*S,e[12]=C*S,e[13]=(h*x*s-p*f*s+p*n*d-t*x*d-h*n*g+t*f*g)*S,e[14]=(p*a*s-o*x*s-p*n*c+t*x*c+o*n*g-t*a*g)*S,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,p=r*f,x=o*h,g=o*f,m=a*f,v=c*l,b=c*h,y=c*f,C=n.x,w=n.y,S=n.z;return s[0]=(1-(x+m))*C,s[1]=(u+y)*C,s[2]=(p-b)*C,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+m))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(p+b)*S,s[9]=(g-v)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let l=1/r,h=1/o,f=1/a;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Qi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,p;if(a===Qi)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===tc)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Qi){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(o-r),d=(t+e)*l,u=(n+s)*h,p,x;if(a===Qi)p=(o+r)*f,x=-2*f;else if(a===tc)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new P,Si=new ot,I1=new P(0,0,0),L1=new P(1,1,1),vs=new P,Ma=new P,Qn=new P,du=new ot,pu=new vn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D1=0,mu=new P,wr=new vn,qi=new ot,Ea=new P,To=new P,H1=new P,N1=new vn,gu=new P(1,0,0),xu=new P(0,1,0),yu=new P(0,0,1),vu={type:"added"},U1={type:"removed"},Tr={type:"childadded",child:null},Tl={type:"childremoved",child:null},qt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Zn,n=new vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new yt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(To,Ea,this.up):qi.lookAt(Ea,To,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(qi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U1),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,H1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,N1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new P(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new P,Yi=new P,Sl=new P,Zi=new P,Sr=new P,Rr=new P,bu=new P,Rl=new P,Al=new P,Cl=new P,Pl=new Ut,Il=new Ut,Ll=new Ut,_s=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),Yi.subVectors(n,t),Sl.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(Yi),c=Ri.dot(Sl),l=Yi.dot(Yi),h=Yi.dot(Sl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zi.x),c.addScaledVector(o,Zi.y),c.addScaledVector(a,Zi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pl.setScalar(0),Il.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),Yi.subVectors(e,t),Ri.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ri.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),Rr.subVectors(r,n),Rl.subVectors(e,n);let c=Sr.dot(Rl),l=Rr.dot(Rl);if(c<=0&&l<=0)return t.copy(n);Al.subVectors(e,s);let h=Sr.dot(Al),f=Rr.dot(Al);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Sr,o);Cl.subVectors(e,r);let u=Sr.dot(Cl),p=Rr.dot(Cl);if(p>=0&&u<=p)return t.copy(r);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Rr,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return bu.subVectors(r,s),a=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(bu,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(Sr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=Ch(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return Rt.toWorkingColorSpace(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Rt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(fn(Ln.r*255,0,255))*65536+Math.round(fn(Ln.g*255,0,255))*256+Math.round(fn(Ln.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.fromWorkingColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Gt){Rt.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(_a);let n=Bo(bs.h,_a.h,t),s=Bo(bs.s,_a.s,t),r=Bo(bs.l,_a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new _e;_e.NAMES=Fd;var F1=0,Mn=class extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=hi(),this.name="",this.blending=Bi,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mt=class extends Mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new P,wa=new he,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=N0,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==N0&&(e.usage=this.usage),e}};var Qr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ic=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},B1=0,ai=new ot,Hl=new qt,Ar=new P,ei=new ui,So=new ui,xn=new P,Et=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?ic:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ei.min,So.min),ei.expandByPoint(xn),xn.addVectors(ei.max,So.max),ei.expandByPoint(xn)):(ei.expandByPoint(So.min),ei.expandByPoint(So.max))}ei.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xn.fromBufferAttribute(a,l),c&&(Ar.fromBufferAttribute(e,l),xn.add(Ar)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new P,c[A]=new P;let l=new P,h=new P,f=new P,d=new he,u=new he,p=new he,x=new P,g=new P;function m(A,E,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,M),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let L=1/(u.x*p.y-p.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(L),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(L),a[A].add(x),a[E].add(x),a[M].add(x),c[A].add(g),c[E].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,E=v.length;A<E;++A){let M=v[A],L=M.start,X=M.count;for(let D=L,G=L+X;D<G;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new P,y=new P,C=new P,w=new P;function S(A){C.fromBufferAttribute(s,A),w.copy(C);let E=a[A];b.copy(E),b.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(w,E);let L=y.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,L)}for(let A=0,E=v.length;A<E;++A){let M=v[A],L=M.start,X=M.count;for(let D=L,G=L+X;D<G;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,f=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new vt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mu=new ot,Ws=new js,Ta=new Rn,Eu=new P,Sa=new P,Ra=new P,Aa=new P,Nl=new P,Ca=new P,_u=new P,Pa=new P,ee=class extends qt{constructor(e=new Et,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Nl.fromBufferAttribute(f,e),o?Ca.addScaledVector(Nl,h):Ca.addScaledVector(Nl.sub(t),h))}t.add(Ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Ta.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Ta,Eu)===null||Ws.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Mu.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,C=b;y<C;y+=3){let w=a.getX(y),S=a.getX(y+1),A=a.getX(y+2);s=Ia(this,m,e,n,l,h,f,w,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Ia(this,o,e,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,C=b;y<C;y+=3){let w=y,S=y+1,A=y+2;s=Ia(this,m,e,n,l,h,f,w,S,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,b=g+1,y=g+2;s=Ia(this,o,e,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function z1(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zi,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sa),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Aa);let h=z1(i,e,t,n,Sa,Ra,Aa,_u);if(h){let f=new P;_s.getBarycoord(_u,Sa,Ra,Aa,f),s&&(h.uv=_s.getInterpolatedAttribute(s,a,c,l,f,new he)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,c,l,f,new he)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};_s.getNormal(Sa,Ra,Aa,d.normal),h.face=d,h.barycoord=f}return h}var an=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(f,2));function p(x,g,m,v,b,y,C,w,S,A,E){let M=y/S,L=C/A,X=y/2,D=C/2,G=w/2,Y=S+1,V=A+1,ce=0,Z=0,ae=new P;for(let xe=0;xe<V;xe++){let Ne=xe*L-D;for(let tt=0;tt<Y;tt++){let ut=tt*M-X;ae[x]=ut*v,ae[g]=Ne*b,ae[m]=G,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[g]=0,ae[m]=w>0?1:-1,h.push(ae.x,ae.y,ae.z),f.push(tt/S),f.push(1-xe/A),ce+=1}}for(let xe=0;xe<A;xe++)for(let Ne=0;Ne<S;Ne++){let tt=d+Ne+Y*xe,ut=d+Ne+Y*(xe+1),se=d+(Ne+1)+Y*(xe+1),pe=d+(Ne+1)+Y*xe;c.push(tt,ut,pe),c.push(ut,se,pe),Z+=6}a.addGroup(u,Z,E),u+=Z,d+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=eo(i[t]);for(let s in n)e[s]=n[s]}return e}function O1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var G1={clone:eo,merge:kn},V1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sc=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new P,wu=new he,Tu=new he,un=class extends sc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Tu),t.subVectors(Tu,wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Pr=1,z0=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new un(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new un(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new un(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let c=new un(Cr,Pr,e,t);c.layers=this.layers,this.add(c);let l=new un(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===tc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rc=class extends bn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:qr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},O0=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ts});r.uniforms.tEquirect.value=t;let o=new ee(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=yn),new z0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ul=new P,W1=new P,X1=new yt,Ji=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ul.subVectors(n,t).cross(W1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X1.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Rn,La=new P,to=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,g-u,y-m).normalize(),n[1].setComponents(c+r,d+l,g+u,y+m).normalize(),n[2].setComponents(c+o,d+h,g+p,y+v).normalize(),n[3].setComponents(c-o,d-h,g-p,y-v).normalize(),n[4].setComponents(c-a,d-f,g-x,y-b).normalize(),t===Qi)n[5].setComponents(c+a,d+f,g+x,y+b).normalize();else if(t===tc)n[5].setComponents(a,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var di=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let b=0;b<l;b++){let y=b*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let b=v+l*m,y=v+l*(m+1),C=v+1+l*(m+1),w=v+1+l*m;u.push(b,y,w),u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,vy=`#define TOON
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
}`,by=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,_y=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Y1,alphahash_pars_fragment:Z1,alphamap_fragment:K1,alphamap_pars_fragment:$1,alphatest_fragment:J1,alphatest_pars_fragment:j1,aomap_fragment:Q1,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:cg,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:ug,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:bg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Eg,colorspace_fragment:_g,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Sg,envmap_pars_fragment:Rg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:zg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Bg,lights_toon_fragment:Og,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:kg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:Zg,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:jg,map_fragment:Qg,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:ux,normal_pars_vertex:dx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:bx,packing:Mx,premultiplied_alpha_fragment:Ex,project_vertex:_x,dithering_fragment:wx,dithering_pars_fragment:Tx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Hx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Bx,tonemapping_pars_fragment:zx,transmission_fragment:Ox,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:kx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Kx,cube_vert:$x,cube_frag:Jx,depth_vert:jx,depth_frag:Qx,distanceRGBA_vert:ey,distanceRGBA_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:hy,meshmatcap_frag:fy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:yy,meshtoon_frag:vy,points_vert:by,points_frag:My,shadow_vert:Ey,shadow_frag:_y,sprite_vert:wy,sprite_frag:Ty},Oe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Fi={basic:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new _e(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:kn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:kn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new _e(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:kn([Oe.points,Oe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:kn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:kn([Oe.common,Oe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:kn([Oe.sprite,Oe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:kn([Oe.common,Oe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:kn([Oe.lights,Oe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Fi.physical={uniforms:kn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Da={r:0,b:0,g:0},qs=new Zn,Sy=new ot;function Ry(i,e,t,n,s,r,o){let a=new _e(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function x(v){let b=!1,y=p(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===Ac)?(h===void 0&&(h=new ee(new an(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:eo(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(b.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(qs)),h.material.toneMapped=Rt.getTransfer(y.colorSpace)!==zt,(f!==y||d!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ee(new di(2,2),new Vt({name:"BackgroundMaterial",uniforms:eo(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Da,Bd(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Ay(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,L,X,D,G){let Y=!1,V=f(D,X,L);r!==V&&(r=V,l(r.object)),Y=u(M,D,X,G),Y&&p(M,D,X,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,L,X,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,L,X){let D=X.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[L.id];Y===void 0&&(Y={},G[L.id]=Y);let V=Y[D];return V===void 0&&(V=d(c()),Y[D]=V),V}function d(M){let L=[],X=[],D=[];for(let G=0;G<t;G++)L[G]=0,X[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:D,object:M,attributes:{},index:null}}function u(M,L,X,D){let G=r.attributes,Y=L.attributes,V=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let xe=G[Z],Ne=Y[Z];if(Ne===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(Ne=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(Ne=M.instanceColor)),xe===void 0||xe.attribute!==Ne||Ne&&xe.data!==Ne.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(M,L,X,D){let G={},Y=L.attributes,V=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let xe=Y[Z];xe===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));let Ne={};Ne.attribute=xe,xe&&xe.data&&(Ne.data=xe.data),G[Z]=Ne,V++}r.attributes=G,r.attributesNum=V,r.index=D}function x(){let M=r.newAttributes;for(let L=0,X=M.length;L<X;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let X=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;X[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),G[M]!==L&&(i.vertexAttribDivisor(M,L),G[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let X=0,D=L.length;X<D;X++)L[X]!==M[X]&&(i.disableVertexAttribArray(X),L[X]=0)}function b(M,L,X,D,G,Y,V){V===!0?i.vertexAttribIPointer(M,L,X,G,Y):i.vertexAttribPointer(M,L,X,D,G,Y)}function y(M,L,X,D){x();let G=D.attributes,Y=X.getAttributes(),V=L.defaultAttributeValues;for(let ce in Y){let Z=Y[ce];if(Z.location>=0){let ae=G[ce];if(ae===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let xe=ae.normalized,Ne=ae.itemSize,tt=e.get(ae);if(tt===void 0)continue;let ut=tt.buffer,se=tt.type,pe=tt.bytesPerElement,qe=se===i.INT||se===i.UNSIGNED_INT||ae.gpuType===Mh;if(ae.isInterleavedBufferAttribute){let ve=ae.data,Ke=ve.stride,Je=ae.offset;if(ve.isInstancedInterleavedBuffer){for(let je=0;je<Z.locationSize;je++)m(Z.location+je,ve.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let je=0;je<Z.locationSize;je++)g(Z.location+je);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let je=0;je<Z.locationSize;je++)b(Z.location+je,Ne/Z.locationSize,se,xe,Ke*pe,(Je+Ne/Z.locationSize*je)*pe,qe)}else{if(ae.isInstancedBufferAttribute){for(let ve=0;ve<Z.locationSize;ve++)m(Z.location+ve,ae.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ve=0;ve<Z.locationSize;ve++)g(Z.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ve=0;ve<Z.locationSize;ve++)b(Z.location+ve,Ne/Z.locationSize,se,xe,Ne*pe,Ne/Z.locationSize*ve*pe,qe)}}else if(V!==void 0){let xe=V[ce];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(Z.location,xe);break;case 3:i.vertexAttrib3fv(Z.location,xe);break;case 4:i.vertexAttrib4fv(Z.location,xe);break;default:i.vertexAttrib1fv(Z.location,xe)}}}}v()}function C(){A();for(let M in n){let L=n[M];for(let X in L){let D=L[X];for(let G in D)h(D[G].object),delete D[G];delete L[X]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let X in L){let D=L[X];for(let G in D)h(D[G].object),delete D[G];delete L[X]}delete n[M.id]}function S(M){for(let L in n){let X=n[L];if(X[M.id]===void 0)continue;let D=X[M.id];for(let G in D)h(D[G].object),delete D[G];delete X[M.id]}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Cy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Py(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==li&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===ta&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ts&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ci&&!A)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function Iy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ji,a=new yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,b=v*4,y=m.clippingState||null;c.value=y,y=h(p,d,b,u);for(let C=0;C!==b;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=u;b!==x;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Ly(i){let e=new WeakMap;function t(o,a){return a===a0?o.mapping=qr:a===c0&&(o.mapping=Yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===a0||a===c0)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new O0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=class extends sc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Or=4,Su=[.125,.215,.35,.446,.526,.582],$s=20,Fl=new As,Ru=new _e,Bl=null,zl=0,Ol=0,Gl=!1,Zs=(1+Math.sqrt(5))/2,Ir=1/Zs,Au=[new P(-Zs,Ir,0),new P(Zs,Ir,0),new P(-Ir,0,Zs),new P(Ir,0,Zs),new P(0,Zs,-Ir),new P(0,Zs,Ir),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,zl,Ol),this._renderer.xr.enabled=Gl,e.scissorTest=!1,Ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:ta,format:li,colorSpace:Fn,depthBuffer:!1},s=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dy(r)),this._blurMaterial=Hy(r,e,t)}return s}_compileMaterial(e){let t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,n,s){let a=new un(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ru),h.toneMapping=Ss,h.autoClear=!1;let u=new mt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),p=new ee(new an,u),x=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,x=!0):(u.color.copy(Ru),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let b=this._cubeSize;Ha(s,v*b,m>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qr||e.mapping===Yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ha(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Fl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Au[(s-r-1)%Au.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ee(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*$s-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):$s;g>$s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$s}`);let m=[],v=0;for(let S=0;S<$s;++S){let A=S/x,E=Math.exp(-A*A/2);m.push(E),S===0?v+=E:S<g&&(v+=2*E)}for(let S=0;S<m.length;S++)m[S]=m[S]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-Or?s-b+Or:0),w=4*(this._cubeSize-y);Ha(t,C,w,3*y,2*y),c.setRenderTarget(t),c.render(f,Fl)}};function Dy(i){let e=[],t=[],n=[],s=i,r=i-Or+1+Su.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Or?c=Su[o-i+Or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*u),b=new Float32Array(g*p*u),y=new Float32Array(m*p*u);for(let w=0;w<u;w++){let S=w%3*2/3-1,A=w>2?0:-1,E=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];v.set(E,x*p*w),b.set(d,g*p*w);let M=[w,w,w,w,w,w];y.set(M,m*p*w)}let C=new Et;C.setAttribute("position",new vt(v,x)),C.setAttribute("uv",new vt(b,g)),C.setAttribute("faceIndex",new vt(y,m)),e.push(C),s>Or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hy(i,e,t){let n=new Float32Array($s),s=new P(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Pu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Iu(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Ny(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===a0||c===c0,h=c===qr||c===Yr;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new oc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new oc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fy(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let x=u[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let b=0,y=v.length;b<y;b+=3){let C=v[b+0],w=v[b+1],S=v[b+2];d.push(C,w,w,S,S,C)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let C=b+0,w=b+1,S=b+2;d.push(C,w,w,S,S,C)}}else return;let g=new(Ud(d)?ic:Qr)(d,1);g.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function By(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];t.update(g,n,1)}function f(d,u,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*x[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Oy(i,e,t){let n=new WeakMap,s=new Ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let E=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*C*4*f),S=new Xo(w,y,C,f);S.type=ci,S.needsUpdate=!0;let A=b*4;for(let M=0;M<f;M++){let L=g[M],X=m[M],D=v[M],G=y*C*4*M;for(let Y=0;Y<L.count;Y++){let V=Y*A;u===!0&&(s.fromBufferAttribute(L,Y),w[G+V+0]=s.x,w[G+V+1]=s.y,w[G+V+2]=s.z,w[G+V+3]=0),p===!0&&(s.fromBufferAttribute(X,Y),w[G+V+4]=s.x,w[G+V+5]=s.y,w[G+V+6]=s.z,w[G+V+7]=0),x===!0&&(s.fromBufferAttribute(D,Y),w[G+V+8]=s.x,w[G+V+9]=s.y,w[G+V+10]=s.z,w[G+V+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new he(y,C)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ac=class extends bn{constructor(e,t,n,s,r,o,a,c,l,h=Vr){if(h!==Vr&&h!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vr&&(n=Js),n===void 0&&h===Kr&&(n=Zr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Dn,this.minFilter=c!==void 0?c:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Od=new bn,Lu=new ac(1,1),Gd=new Xo,Vd=new B0,kd=new rc,Du=[],Hu=[],Nu=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=Hu[e];t===void 0&&(t=new Int32Array(e),Hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),mn(t,n)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Uu.set(n),i.uniformMatrix3fv(this.addr,!1,Uu),mn(t,n)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),mn(t,n)}}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function i2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=Nd,r=Lu):r=Od,t.setTexture2D(e||r,s)}function s2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vd,s)}function r2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kd,s)}function o2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gd,s)}function a2(i){switch(i){case 5126:return Vy;case 35664:return ky;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return Zy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Jy;case 35669:case 35673:return jy;case 5125:return Qy;case 36294:return e2;case 36295:return t2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return s2;case 35680:case 36300:case 36308:case 36293:return r2;case 36289:case 36303:case 36311:case 36292:return o2}}function c2(i,e){i.uniform1fv(this.addr,e)}function l2(i,e){let t=lo(e,this.size,2);i.uniform2fv(this.addr,t)}function h2(i,e){let t=lo(e,this.size,3);i.uniform3fv(this.addr,t)}function f2(i,e){let t=lo(e,this.size,4);i.uniform4fv(this.addr,t)}function u2(i,e){let t=lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d2(i,e){let t=lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p2(i,e){let t=lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m2(i,e){i.uniform1iv(this.addr,e)}function g2(i,e){i.uniform2iv(this.addr,e)}function x2(i,e){i.uniform3iv(this.addr,e)}function y2(i,e){i.uniform4iv(this.addr,e)}function v2(i,e){i.uniform1uiv(this.addr,e)}function b2(i,e){i.uniform2uiv(this.addr,e)}function M2(i,e){i.uniform3uiv(this.addr,e)}function E2(i,e){i.uniform4uiv(this.addr,e)}function _2(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Od,r[o])}function w2(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vd,r[o])}function T2(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||kd,r[o])}function S2(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gd,r[o])}function R2(i){switch(i){case 5126:return c2;case 35664:return l2;case 35665:return h2;case 35666:return f2;case 35674:return u2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return x2;case 35669:case 35673:return y2;case 5125:return v2;case 36294:return b2;case 36295:return M2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return S2}}var G0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a2(t.type)}},V0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},k0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Bu(i,e){i.seq.push(e),i.map[e.id]=e}function A2(i,e,t){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),o=Vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bu(t,l===void 0?new G0(a,i,e):new V0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new k0(a),Bu(t,f)),t=f}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);A2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var C2=37297,P2=0;function I2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ou=new yt;function L2(i){Rt._getMatrix(Ou,Rt.workingColorSpace,i);let e=`mat3( ${Ou.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Ic:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+I2(i.getShaderSource(e),o)}else return s}function D2(i,e){let t=L2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H2(i,e){let t;switch(e){case Vm:t="Linear";break;case km:t="Reinhard";break;case Wm:t="Cineon";break;case Xm:t="ACESFilmic";break;case qm:t="AgX";break;case Rc:t="Neutral";break;case vh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new P;function N2(){Rt.getLuminanceCoefficients(Na);let i=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function F2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function No(i){return i!==""}function Vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function W0(i){return i.replace(z2,G2)}var O2=new Map;function G2(i,e){let t=xt[e];if(t===void 0){let n=O2.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return W0(t)}var V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(V2,k2)}function k2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function W2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function X2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Yr&&(e="ENVMAP_MODE_REFRACTION"),e}function Y2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case Om:e="ENVMAP_BLENDING_MIX";break;case Gm:e="ENVMAP_BLENDING_ADD";break}return e}function Z2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=W2(t),l=X2(t),h=q2(t),f=Y2(t),d=Z2(t),u=U2(t),p=F2(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(No).join(`
`),m.length>0&&(m+=`
`)):(g=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ss?H2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,D2("linearToOutputTexel",t.outputColorSpace),N2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),o=W0(o),o=Vu(o,t),o=ku(o,t),a=W0(a),a=Vu(a,t),a=ku(a,t),o=Wu(o),a=Wu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+g+o,y=v+m+a,C=zu(s,s.VERTEX_SHADER,b),w=zu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(L){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(w).trim(),Y=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,w);else{let ce=Gu(s,C,"vertex"),Z=Gu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+ce+`
`+Z)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(D===""||G==="")&&(V=!1);V&&(L.diagnostics={runnable:Y,programLog:X,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(C),s.deleteShader(w),A=new Wr(s,x),E=B2(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,C2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var $2=0,X0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new q0(e),t.set(e,n)),n}},q0=class{constructor(e){this.id=$2++,this.code=e,this.usedTimes=0}};function J2(i,e,t,n,s,r,o){let a=new qo,c=new X0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,M,L,X,D){let G=X.fog,Y=D.geometry,V=E.isMeshStandardMaterial?X.environment:null,ce=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),Z=ce&&ce.mapping===Ac?ce.image.height:null,ae=p[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));let xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ne=xe!==void 0?xe.length:0,tt=0;Y.morphAttributes.position!==void 0&&(tt=1),Y.morphAttributes.normal!==void 0&&(tt=2),Y.morphAttributes.color!==void 0&&(tt=3);let ut,se,pe,qe;if(ae){let dt=Fi[ae];ut=dt.vertexShader,se=dt.fragmentShader}else ut=E.vertexShader,se=E.fragmentShader,c.update(E),pe=c.getVertexShaderID(E),qe=c.getFragmentShaderID(E);let ve=i.getRenderTarget(),Ke=i.state.buffers.depth.getReversed(),Je=D.isInstancedMesh===!0,je=D.isBatchedMesh===!0,gt=!!E.map,le=!!E.matcap,ge=!!ce,I=!!E.aoMap,ke=!!E.lightMap,me=!!E.bumpMap,Fe=!!E.normalMap,Se=!!E.displacementMap,rt=!!E.emissiveMap,Be=!!E.metalnessMap,R=!!E.roughnessMap,_=E.anisotropy>0,k=E.clearcoat>0,te=E.dispersion>0,ue=E.iridescence>0,re=E.sheen>0,z=E.transmission>0,q=_&&!!E.anisotropyMap,ne=k&&!!E.clearcoatMap,be=k&&!!E.clearcoatNormalMap,ie=k&&!!E.clearcoatRoughnessMap,Ae=ue&&!!E.iridescenceMap,Re=ue&&!!E.iridescenceThicknessMap,$e=re&&!!E.sheenColorMap,we=re&&!!E.sheenRoughnessMap,at=!!E.specularMap,st=!!E.specularColorMap,pt=!!E.specularIntensityMap,F=z&&!!E.transmissionMap,He=z&&!!E.thicknessMap,J=!!E.gradientMap,oe=!!E.alphaMap,Ge=E.alphaTest>0,ze=!!E.alphaHash,ct=!!E.extensions,Dt=Ss;E.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Mt={shaderID:ae,shaderType:E.type,shaderName:E.name,vertexShader:ut,fragmentShader:se,defines:E.defines,customVertexShaderID:pe,customFragmentShaderID:qe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:je,batchingColor:je&&D._colorsTexture!==null,instancing:Je,instancingColor:Je&&D.instanceColor!==null,instancingMorph:Je&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Fn,alphaToCoverage:!!E.alphaToCoverage,map:gt,matcap:le,envMap:ge,envMapMode:ge&&ce.mapping,envMapCubeUVHeight:Z,aoMap:I,lightMap:ke,bumpMap:me,normalMap:Fe,displacementMap:d&&Se,emissiveMap:rt,normalMapObjectSpace:Fe&&E.normalMapType===e1,normalMapTangentSpace:Fe&&E.normalMapType===Pc,metalnessMap:Be,roughnessMap:R,anisotropy:_,anisotropyMap:q,clearcoat:k,clearcoatMap:ne,clearcoatNormalMap:be,clearcoatRoughnessMap:ie,dispersion:te,iridescence:ue,iridescenceMap:Ae,iridescenceThicknessMap:Re,sheen:re,sheenColorMap:$e,sheenRoughnessMap:we,specularMap:at,specularColorMap:st,specularIntensityMap:pt,transmission:z,transmissionMap:F,thicknessMap:He,gradientMap:J,opaque:E.transparent===!1&&E.blending===Bi&&E.alphaToCoverage===!1,alphaMap:oe,alphaTest:Ge,alphaHash:ze,combine:E.combine,mapUv:gt&&x(E.map.channel),aoMapUv:I&&x(E.aoMap.channel),lightMapUv:ke&&x(E.lightMap.channel),bumpMapUv:me&&x(E.bumpMap.channel),normalMapUv:Fe&&x(E.normalMap.channel),displacementMapUv:Se&&x(E.displacementMap.channel),emissiveMapUv:rt&&x(E.emissiveMap.channel),metalnessMapUv:Be&&x(E.metalnessMap.channel),roughnessMapUv:R&&x(E.roughnessMap.channel),anisotropyMapUv:q&&x(E.anisotropyMap.channel),clearcoatMapUv:ne&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(E.sheenRoughnessMap.channel),specularMapUv:at&&x(E.specularMap.channel),specularColorMapUv:st&&x(E.specularColorMap.channel),specularIntensityMapUv:pt&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:He&&x(E.thicknessMap.channel),alphaMapUv:oe&&x(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Fe||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(gt||oe),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ke,skinning:D.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:tt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:gt&&E.map.isVideoTexture===!0&&Rt.getTransfer(E.map.colorSpace)===zt,decodeVideoTextureEmissive:rt&&E.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(E.emissiveMap.colorSpace)===zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===kt,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ct&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&E.extensions.multiDraw===!0||je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function m(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(M,E),b(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function b(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let M=p[E.type],L;if(M){let X=Fi[M];L=G1.clone(X.uniforms)}else L=E.uniforms;return L}function C(E,M){let L;for(let X=0,D=h.length;X<D;X++){let G=h[X];if(G.cacheKey===M){L=G,++L.usedTimes;break}}return L===void 0&&(L=new K2(i,M,E,r),h.push(L)),L}function w(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function S(E){c.remove(E)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:A}}function j2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,u,p,x,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),e++,m}function a(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?n.push(m):u.transparent===!0?s.push(m):t.push(m)}function c(f,d,u,p,x,g){let m=o(f,d,u,p,x,g);u.transmission>0?n.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,d){t.length>1&&t.sort(f||Q2),n.length>1&&n.sort(d||qu),s.length>1&&s.sort(d||qu)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new _e};break;case"SpotLight":t={position:new P,direction:new P,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ot,o=new ot;function a(l){let h=0,f=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,b=0,y=0,C=0,w=0,S=0;l.sort(sv);for(let E=0,M=l.length;E<M;E++){let L=l[E],X=L.color,D=L.intensity,G=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=X.r*D,f+=X.g*D,d+=X.b*D;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],D);S++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ce=L.shadow,Z=t.get(L);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=L.shadow.matrix,v++}n.directional[u]=V,u++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(X).multiplyScalar(D),V.distance=G,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;let ce=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,ce.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[x]=ce.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=Y,y++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(X).multiplyScalar(D),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let ce=L.shadow,Z=t.get(L);Z.shadowIntensity=ce.intensity,Z.shadowBias=ce.bias,Z.shadowNormalBias=ce.normalBias,Z.shadowRadius=ce.radius,Z.shadowMapSize=ce.mapSize,Z.shadowCameraNear=ce.camera.near,Z.shadowCameraFar=ce.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=L.shadow.matrix,b++}n.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(D),V.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[m]=V,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==u||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==v||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==C||A.numLightProbes!==S)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,A.directionalLength=u,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=v,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=C,A.numLightProbes=S,n.version=iv++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let b=l[m];if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Zu(i){let e=new rv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ov(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zu(i),e.set(s,[a])):r>=o.length?(a=new Zu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y0=class extends Mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Z0=class extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`;function lv(i,e,t){let n=new to,s=new he,r=new he,o=new Ut,a=new Y0({depthPacking:Qm}),c=new Z0,l={},h=t.maxTextureSize,f={[zi]:dn,[dn]:zi,[kt]:kt},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:av,fragmentShader:cv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let m=this.type;this.render=function(w,S,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ts),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let D=m!==$i&&this.type===$i,G=m===$i&&this.type!==$i;for(let Y=0,V=w.length;Y<V;Y++){let ce=w[Y],Z=ce.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ae=Z.getFrameExtents();if(s.multiply(ae),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,Z.mapSize.y=r.y)),Z.map===null||D===!0||G===!0){let Ne=this.type!==$i?{minFilter:Dn,magFilter:Dn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new fi(s.x,s.y,Ne),Z.map.texture.name=ce.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let xe=Z.getViewportCount();for(let Ne=0;Ne<xe;Ne++){let tt=Z.getViewport(Ne);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),X.viewport(o),Z.updateMatrices(ce,Ne),n=Z.getFrustum(),y(S,A,Z.camera,ce,this.type)}Z.isPointLightShadow!==!0&&this.type===$i&&v(Z,A),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,L)};function v(w,S){let A=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,A,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,A,u,x,null)}function b(w,S,A,E){let M=null,L=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=A.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let X=M.uuid,D=S.uuid,G=l[X];G===void 0&&(G={},l[X]=G);let Y=G[D];Y===void 0&&(Y=M.clone(),G[D]=Y,S.addEventListener("dispose",C)),M=Y}if(M.visible=S.visible,M.wireframe=S.wireframe,E===$i?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let X=i.properties.get(M);X.light=A}return M}function y(w,S,A,E,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===$i)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let D=e.update(w),G=w.material;if(Array.isArray(G)){let Y=D.groups;for(let V=0,ce=Y.length;V<ce;V++){let Z=Y[V],ae=G[Z.materialIndex];if(ae&&ae.visible){let xe=b(w,ae,E,M);w.onBeforeShadow(i,w,S,A,D,xe,Z),i.renderBufferDirect(A,null,D,xe,w,Z),w.onAfterShadow(i,w,S,A,D,xe,Z)}}}else if(G.visible){let Y=b(w,G,E,M);w.onBeforeShadow(i,w,S,A,D,Y,null),i.renderBufferDirect(A,null,D,Y,w,null),w.onAfterShadow(i,w,S,A,D,Y,null)}}let X=w.children;for(let D=0,G=X.length;D<G;D++)y(X[D],S,A,E,M)}function C(w){w.target.removeEventListener("dispose",C);for(let A in l){let E=l[A],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var hv={[e0]:t0,[n0]:r0,[i0]:o0,[Xr]:s0,[t0]:e0,[r0]:n0,[o0]:i0,[s0]:Xr};function fv(i,e){function t(){let F=!1,He=new Ut,J=null,oe=new Ut(0,0,0,0);return{setMask:function(Ge){J!==Ge&&!F&&(i.colorMask(Ge,Ge,Ge,Ge),J=Ge)},setLocked:function(Ge){F=Ge},setClear:function(Ge,ze,ct,Dt,Mt){Mt===!0&&(Ge*=Dt,ze*=Dt,ct*=Dt),He.set(Ge,ze,ct,Dt),oe.equals(He)===!1&&(i.clearColor(Ge,ze,ct,Dt),oe.copy(He))},reset:function(){F=!1,J=null,oe.set(-1,0,0,0)}}}function n(){let F=!1,He=!1,J=null,oe=null,Ge=null;return{setReversed:function(ze){if(He!==ze){let ct=e.get("EXT_clip_control");He?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Ge;Ge=null,this.setClear(Dt)}He=ze},getReversed:function(){return He},setTest:function(ze){ze?ve(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(ze){J!==ze&&!F&&(i.depthMask(ze),J=ze)},setFunc:function(ze){if(He&&(ze=hv[ze]),oe!==ze){switch(ze){case e0:i.depthFunc(i.NEVER);break;case t0:i.depthFunc(i.ALWAYS);break;case n0:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case i0:i.depthFunc(i.EQUAL);break;case s0:i.depthFunc(i.GEQUAL);break;case r0:i.depthFunc(i.GREATER);break;case o0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ze}},setLocked:function(ze){F=ze},setClear:function(ze){Ge!==ze&&(He&&(ze=1-ze),i.clearDepth(ze),Ge=ze)},reset:function(){F=!1,J=null,oe=null,Ge=null,He=!1}}}function s(){let F=!1,He=null,J=null,oe=null,Ge=null,ze=null,ct=null,Dt=null,Mt=null;return{setTest:function(dt){F||(dt?ve(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(dt){He!==dt&&!F&&(i.stencilMask(dt),He=dt)},setFunc:function(dt,sn,hn){(J!==dt||oe!==sn||Ge!==hn)&&(i.stencilFunc(dt,sn,hn),J=dt,oe=sn,Ge=hn)},setOp:function(dt,sn,hn){(ze!==dt||ct!==sn||Dt!==hn)&&(i.stencilOp(dt,sn,hn),ze=dt,ct=sn,Dt=hn)},setLocked:function(dt){F=dt},setClear:function(dt){Mt!==dt&&(i.clearStencil(dt),Mt=dt)},reset:function(){F=!1,He=null,J=null,oe=null,Ge=null,ze=null,ct=null,Dt=null,Mt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,b=null,y=null,C=null,w=null,S=new _e(0,0,0),A=0,E=!1,M=null,L=null,X=null,D=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ce=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ce>=1):Z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ce>=2);let ae=null,xe={},Ne=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ut=new Ut().fromArray(Ne),se=new Ut().fromArray(tt);function pe(F,He,J,oe){let Ge=new Uint8Array(4),ze=i.createTexture();i.bindTexture(F,ze),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<J;ct++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(He,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(He+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return ze}let qe={};qe[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Xr),me(!1),Fe(Qf),ve(i.CULL_FACE),I(Ts);function ve(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ke(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Je(F,He){return f[F]!==He?(i.bindFramebuffer(F,He),f[F]=He,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=He),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=He),!0):!1}function je(F,He){let J=u,oe=!1;if(F){J=d.get(He),J===void 0&&(J=[],d.set(He,J));let Ge=F.textures;if(J.length!==Ge.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,ct=Ge.length;ze<ct;ze++)J[ze]=i.COLOR_ATTACHMENT0+ze;J.length=Ge.length,oe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,oe=!0);oe&&i.drawBuffers(J)}function gt(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let le={[Ks]:i.FUNC_ADD,[_m]:i.FUNC_SUBTRACT,[wm]:i.FUNC_REVERSE_SUBTRACT};le[Tm]=i.MIN,le[Sm]=i.MAX;let ge={[Rm]:i.ZERO,[Am]:i.ONE,[Cm]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Nm]:i.SRC_ALPHA_SATURATE,[Dm]:i.DST_COLOR,[Im]:i.DST_ALPHA,[Pm]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Hm]:i.ONE_MINUS_DST_COLOR,[Lm]:i.ONE_MINUS_DST_ALPHA,[Um]:i.CONSTANT_COLOR,[Fm]:i.ONE_MINUS_CONSTANT_COLOR,[Bm]:i.CONSTANT_ALPHA,[zm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,He,J,oe,Ge,ze,ct,Dt,Mt,dt){if(F===Ts){x===!0&&(Ke(i.BLEND),x=!1);return}if(x===!1&&(ve(i.BLEND),x=!0),F!==Em){if(F!==g||dt!==E){if((m!==Ks||y!==Ks)&&(i.blendEquation(i.FUNC_ADD),m=Ks,y=Ks),dt)switch(F){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,b=null,C=null,w=null,S.set(0,0,0),A=0,g=F,E=dt}return}Ge=Ge||He,ze=ze||J,ct=ct||oe,(He!==m||Ge!==y)&&(i.blendEquationSeparate(le[He],le[Ge]),m=He,y=Ge),(J!==v||oe!==b||ze!==C||ct!==w)&&(i.blendFuncSeparate(ge[J],ge[oe],ge[ze],ge[ct]),v=J,b=oe,C=ze,w=ct),(Dt.equals(S)===!1||Mt!==A)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Mt),S.copy(Dt),A=Mt),g=F,E=!1}function ke(F,He){F.side===kt?Ke(i.CULL_FACE):ve(i.CULL_FACE);let J=F.side===dn;He&&(J=!J),me(J),F.blending===Bi&&F.transparent===!1?I(Ts):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let oe=F.stencilWrite;a.setTest(oe),oe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Fe(F){F!==bm?(ve(i.CULL_FACE),F!==L&&(F===Qf?i.cullFace(i.BACK):F===Mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),L=F}function Se(F){F!==X&&(V&&i.lineWidth(F),X=F)}function rt(F,He,J){F?(ve(i.POLYGON_OFFSET_FILL),(D!==He||G!==J)&&(i.polygonOffset(He,J),D=He,G=J)):Ke(i.POLYGON_OFFSET_FILL)}function Be(F){F?ve(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+Y-1),ae!==F&&(i.activeTexture(F),ae=F)}function _(F,He,J){J===void 0&&(ae===null?J=i.TEXTURE0+Y-1:J=ae);let oe=xe[J];oe===void 0&&(oe={type:void 0,texture:void 0},xe[J]=oe),(oe.type!==F||oe.texture!==He)&&(ae!==J&&(i.activeTexture(J),ae=J),i.bindTexture(F,He||qe[F]),oe.type=F,oe.texture=He)}function k(){let F=xe[ae];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(F){ut.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function we(F){se.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),se.copy(F))}function at(F,He){let J=l.get(He);J===void 0&&(J=new WeakMap,l.set(He,J));let oe=J.get(F);oe===void 0&&(oe=i.getUniformBlockIndex(He,F.name),J.set(F,oe))}function st(F,He){let oe=l.get(He).get(F);c.get(He)!==oe&&(i.uniformBlockBinding(He,oe,F.__bindingPointIndex),c.set(He,oe))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,xe={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,b=null,y=null,C=null,w=null,S=new _e(0,0,0),A=0,E=!1,M=null,L=null,X=null,D=null,G=null,ut.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ke,bindFramebuffer:Je,drawBuffers:je,useProgram:gt,setBlending:I,setMaterial:ke,setFlipSided:me,setCullFace:Fe,setLineWidth:Se,setPolygonOffset:rt,setScissorTest:Be,activeTexture:R,bindTexture:_,unbindTexture:k,compressedTexImage2D:te,compressedTexImage3D:ue,texImage2D:Ae,texImage3D:Re,updateUBOMapping:at,uniformBlockBinding:st,texStorage2D:be,texStorage3D:ie,texSubImage2D:re,texSubImage3D:z,compressedTexSubImage2D:q,compressedTexSubImage3D:ne,scissor:$e,viewport:we,reset:pt}}function Ku(i,e,t,n){let s=uv(n);switch(t){case Ad:return i*e;case Pd:return i*e;case Id:return i*e*2;case co:return i*e/s.components*s.byteLength;case wh:return i*e/s.components*s.byteLength;case Ld:return i*e*2/s.components*s.byteLength;case Th:return i*e*2/s.components*s.byteLength;case Cd:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case Sh:return i*e*4/s.components*s.byteLength;case Ka:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case h0:case u0:return Math.max(i,16)*Math.max(e,8)/4;case l0:case f0:return Math.max(i,8)*Math.max(e,8)/2;case d0:case p0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case m0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case g0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case x0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case y0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case v0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case b0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case M0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case E0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case w0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case T0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case S0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case R0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case A0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case C0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qa:case P0:case I0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dd:case L0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case D0:case H0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uv(i){switch(i){case ts:case Td:return{byteLength:1,components:1};case ko:case Sd:case ta:return{byteLength:2,components:1};case Eh:case _h:return{byteLength:2,components:4};case Js:case Mh:case ci:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,_){return u?new OffscreenCanvas(R,_):Wo("canvas")}function x(R,_,k){let te=1,ue=Be(R);if((ue.width>k||ue.height>k)&&(te=k/Math.max(ue.width,ue.height)),te<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let re=Math.floor(te*ue.width),z=Math.floor(te*ue.height);f===void 0&&(f=p(re,z));let q=_?p(re,z):f;return q.width=re,q.height=z,q.getContext("2d").drawImage(R,0,0,re,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+re+"x"+z+")."),q}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,_,k,te,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let re=_;if(_===i.RED&&(k===i.FLOAT&&(re=i.R32F),k===i.HALF_FLOAT&&(re=i.R16F),k===i.UNSIGNED_BYTE&&(re=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(re=i.R8UI),k===i.UNSIGNED_SHORT&&(re=i.R16UI),k===i.UNSIGNED_INT&&(re=i.R32UI),k===i.BYTE&&(re=i.R8I),k===i.SHORT&&(re=i.R16I),k===i.INT&&(re=i.R32I)),_===i.RG&&(k===i.FLOAT&&(re=i.RG32F),k===i.HALF_FLOAT&&(re=i.RG16F),k===i.UNSIGNED_BYTE&&(re=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(re=i.RG8UI),k===i.UNSIGNED_SHORT&&(re=i.RG16UI),k===i.UNSIGNED_INT&&(re=i.RG32UI),k===i.BYTE&&(re=i.RG8I),k===i.SHORT&&(re=i.RG16I),k===i.INT&&(re=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(re=i.RGB8UI),k===i.UNSIGNED_SHORT&&(re=i.RGB16UI),k===i.UNSIGNED_INT&&(re=i.RGB32UI),k===i.BYTE&&(re=i.RGB8I),k===i.SHORT&&(re=i.RGB16I),k===i.INT&&(re=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),k===i.UNSIGNED_INT&&(re=i.RGBA32UI),k===i.BYTE&&(re=i.RGBA8I),k===i.SHORT&&(re=i.RGBA16I),k===i.INT&&(re=i.RGBA32I)),_===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),_===i.RGBA){let z=ue?Ic:Rt.getTransfer(te);k===i.FLOAT&&(re=i.RGBA32F),k===i.HALF_FLOAT&&(re=i.RGBA16F),k===i.UNSIGNED_BYTE&&(re=z===zt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(R,_){let k;return R?_===null||_===Js||_===Zr?k=i.DEPTH24_STENCIL8:_===ci?k=i.DEPTH32F_STENCIL8:_===ko&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Js||_===Zr?k=i.DEPTH_COMPONENT24:_===ci?k=i.DEPTH_COMPONENT32F:_===ko&&(k=i.DEPTH_COMPONENT16),k}function C(R,_){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dn&&R.minFilter!==yn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function w(R){let _=R.target;_.removeEventListener("dispose",w),A(_),_.isVideoTexture&&h.delete(_)}function S(R){let _=R.target;_.removeEventListener("dispose",S),M(_)}function A(R){let _=n.get(R);if(_.__webglInit===void 0)return;let k=R.source,te=d.get(k);if(te){let ue=te[_.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&E(R),Object.keys(te).length===0&&d.delete(k)}n.remove(R)}function E(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let k=R.source,te=d.get(k);delete te[_.__cacheKey],o.memory.textures--}function M(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let ue=0;ue<_.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(_.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)i.deleteFramebuffer(_.__webglFramebuffer[te]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=R.textures;for(let te=0,ue=k.length;te<ue;te++){let re=n.get(k[te]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(k[te])}n.remove(R)}let L=0;function X(){L=0}function D(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function G(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function Y(R,_){let k=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,R,_);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function V(R,_){let k=n.get(R);if(R.version>0&&k.__version!==R.version){se(k,R,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function ce(R,_){let k=n.get(R);if(R.version>0&&k.__version!==R.version){se(k,R,_);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function Z(R,_){let k=n.get(R);if(R.version>0&&k.__version!==R.version){pe(k,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let ae={[Nn]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},xe={[Dn]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Ne={[t1]:i.NEVER,[a1]:i.ALWAYS,[n1]:i.LESS,[Nd]:i.LEQUAL,[i1]:i.EQUAL,[o1]:i.GEQUAL,[s1]:i.GREATER,[r1]:i.NOTEQUAL};function tt(R,_){if(_.type===ci&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===yn||_.magFilter===Uo||_.magFilter===Fr||_.magFilter===Ci||_.minFilter===yn||_.minFilter===Uo||_.minFilter===Fr||_.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ae[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,xe[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,xe[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Dn||_.minFilter!==Fr&&_.minFilter!==Ci||_.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ut(R,_){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",w));let te=_.source,ue=d.get(te);ue===void 0&&(ue={},d.set(te,ue));let re=G(_);if(re!==R.__cacheKey){ue[re]===void 0&&(ue[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ue[re].usedTimes++;let z=ue[R.__cacheKey];z!==void 0&&(ue[R.__cacheKey].usedTimes--,z.usedTimes===0&&E(_)),R.__cacheKey=re,R.__webglTexture=ue[re].texture}return k}function se(R,_,k){let te=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=i.TEXTURE_3D);let ue=ut(R,_),re=_.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+k);let z=n.get(re);if(re.version!==z.__version||ue===!0){t.activeTexture(i.TEXTURE0+k);let q=Rt.getPrimaries(Rt.workingColorSpace),ne=_.colorSpace===Es?null:Rt.getPrimaries(_.colorSpace),be=_.colorSpace===Es||q===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ie=x(_.image,!1,s.maxTextureSize);ie=rt(_,ie);let Ae=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),$e=b(_.internalFormat,Ae,Re,_.colorSpace,_.isVideoTexture);tt(te,_);let we,at=_.mipmaps,st=_.isVideoTexture!==!0,pt=z.__version===void 0||ue===!0,F=re.dataReady,He=C(_,ie);if(_.isDepthTexture)$e=y(_.format===Kr,_.type),pt&&(st?t.texStorage2D(i.TEXTURE_2D,1,$e,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,$e,ie.width,ie.height,0,Ae,Re,null));else if(_.isDataTexture)if(at.length>0){st&&pt&&t.texStorage2D(i.TEXTURE_2D,He,$e,at[0].width,at[0].height);for(let J=0,oe=at.length;J<oe;J++)we=at[J],st?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ae,Re,we.data):t.texImage2D(i.TEXTURE_2D,J,$e,we.width,we.height,0,Ae,Re,we.data);_.generateMipmaps=!1}else st?(pt&&t.texStorage2D(i.TEXTURE_2D,He,$e,ie.width,ie.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Ae,Re,ie.data)):t.texImage2D(i.TEXTURE_2D,0,$e,ie.width,ie.height,0,Ae,Re,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){st&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,$e,at[0].width,at[0].height,ie.depth);for(let J=0,oe=at.length;J<oe;J++)if(we=at[J],_.format!==li)if(Ae!==null)if(st){if(F)if(_.layerUpdates.size>0){let Ge=Ku(we.width,we.height,_.format,_.type);for(let ze of _.layerUpdates){let ct=we.data.subarray(ze*Ge/we.data.BYTES_PER_ELEMENT,(ze+1)*Ge/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ze,we.width,we.height,1,Ae,ct)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ie.depth,Ae,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,$e,we.width,we.height,ie.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,we.width,we.height,ie.depth,Ae,Re,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,$e,we.width,we.height,ie.depth,0,Ae,Re,we.data)}else{st&&pt&&t.texStorage2D(i.TEXTURE_2D,He,$e,at[0].width,at[0].height);for(let J=0,oe=at.length;J<oe;J++)we=at[J],_.format!==li?Ae!==null?st?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(i.TEXTURE_2D,J,$e,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,we.width,we.height,Ae,Re,we.data):t.texImage2D(i.TEXTURE_2D,J,$e,we.width,we.height,0,Ae,Re,we.data)}else if(_.isDataArrayTexture)if(st){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,$e,ie.width,ie.height,ie.depth),F)if(_.layerUpdates.size>0){let J=Ku(ie.width,ie.height,_.format,_.type);for(let oe of _.layerUpdates){let Ge=ie.data.subarray(oe*J/ie.data.BYTES_PER_ELEMENT,(oe+1)*J/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ie.width,ie.height,1,Ae,Re,Ge)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ae,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,ie.width,ie.height,ie.depth,0,Ae,Re,ie.data);else if(_.isData3DTexture)st?(pt&&t.texStorage3D(i.TEXTURE_3D,He,$e,ie.width,ie.height,ie.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ae,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,$e,ie.width,ie.height,ie.depth,0,Ae,Re,ie.data);else if(_.isFramebufferTexture){if(pt)if(st)t.texStorage2D(i.TEXTURE_2D,He,$e,ie.width,ie.height);else{let J=ie.width,oe=ie.height;for(let Ge=0;Ge<He;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,$e,J,oe,0,Ae,Re,null),J>>=1,oe>>=1}}else if(at.length>0){if(st&&pt){let J=Be(at[0]);t.texStorage2D(i.TEXTURE_2D,He,$e,J.width,J.height)}for(let J=0,oe=at.length;J<oe;J++)we=at[J],st?F&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Ae,Re,we):t.texImage2D(i.TEXTURE_2D,J,$e,Ae,Re,we);_.generateMipmaps=!1}else if(st){if(pt){let J=Be(ie);t.texStorage2D(i.TEXTURE_2D,He,$e,J.width,J.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,$e,Ae,Re,ie);g(_)&&m(te),z.__version=re.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function pe(R,_,k){if(_.image.length!==6)return;let te=ut(R,_),ue=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let re=n.get(ue);if(ue.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let z=Rt.getPrimaries(Rt.workingColorSpace),q=_.colorSpace===Es?null:Rt.getPrimaries(_.colorSpace),ne=_.colorSpace===Es||z===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!be&&!ie?Ae[oe]=x(_.image[oe],!0,s.maxCubemapSize):Ae[oe]=ie?_.image[oe].image:_.image[oe],Ae[oe]=rt(_,Ae[oe]);let Re=Ae[0],$e=r.convert(_.format,_.colorSpace),we=r.convert(_.type),at=b(_.internalFormat,$e,we,_.colorSpace),st=_.isVideoTexture!==!0,pt=re.__version===void 0||te===!0,F=ue.dataReady,He=C(_,Re);tt(i.TEXTURE_CUBE_MAP,_);let J;if(be){st&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,at,Re.width,Re.height);for(let oe=0;oe<6;oe++){J=Ae[oe].mipmaps;for(let Ge=0;Ge<J.length;Ge++){let ze=J[Ge];_.format!==li?$e!==null?st?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,0,0,ze.width,ze.height,$e,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,at,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,0,0,ze.width,ze.height,$e,we,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,at,ze.width,ze.height,0,$e,we,ze.data)}}}else{if(J=_.mipmaps,st&&pt){J.length>0&&He++;let oe=Be(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,at,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ie){st?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,$e,we,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,at,Ae[oe].width,Ae[oe].height,0,$e,we,Ae[oe].data);for(let Ge=0;Ge<J.length;Ge++){let ct=J[Ge].image[oe].image;st?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,0,0,ct.width,ct.height,$e,we,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,at,ct.width,ct.height,0,$e,we,ct.data)}}else{st?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,we,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,at,$e,we,Ae[oe]);for(let Ge=0;Ge<J.length;Ge++){let ze=J[Ge];st?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,0,0,$e,we,ze.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,at,$e,we,ze.image[oe])}}}g(_)&&m(i.TEXTURE_CUBE_MAP),re.__version=ue.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function qe(R,_,k,te,ue,re){let z=r.convert(k.format,k.colorSpace),q=r.convert(k.type),ne=b(k.internalFormat,z,q,k.colorSpace),be=n.get(_),ie=n.get(k);if(ie.__renderTarget=_,!be.__hasExternalTextures){let Ae=Math.max(1,_.width>>re),Re=Math.max(1,_.height>>re);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,re,ne,Ae,Re,_.depth,0,z,q,null):t.texImage2D(ue,re,ne,Ae,Re,0,z,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ue,ie.__webglTexture,0,me(_)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ue,ie.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let te=_.depthTexture,ue=te&&te.isDepthTexture?te.type:null,re=y(_.stencilBuffer,ue),z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=me(_);Fe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,re,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,re,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,re,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,R)}else{let te=_.textures;for(let ue=0;ue<te.length;ue++){let re=te[ue],z=r.convert(re.format,re.colorSpace),q=r.convert(re.type),ne=b(re.internalFormat,z,q,re.colorSpace),be=me(_);k&&Fe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ne,_.width,_.height):Fe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ne,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ne,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(_.depthTexture);te.__renderTarget=_,(!te.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let ue=te.__webglTexture,re=me(_);if(_.depthTexture.format===Vr)Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(_.depthTexture.format===Kr)Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Je(R){let _=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let ue=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",ue)};te.addEventListener("dispose",ue),_.__depthDisposeCallback=ue}_.__boundDepthTexture=te}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ke(_.__webglFramebuffer,R)}else if(k){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=i.createRenderbuffer(),ve(_.__webglDepthbuffer[te],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ve(_.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,_,k){let te=n.get(R);_!==void 0&&qe(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Je(R)}function gt(R){let _=R.texture,k=n.get(R),te=n.get(_);R.addEventListener("dispose",S);let ue=R.textures,re=R.isWebGLCubeRenderTarget===!0,z=ue.length>1;if(z||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=_.version,o.memory.textures++),re){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let ne=0;ne<_.mipmaps.length;ne++)k.__webglFramebuffer[q][ne]=i.createFramebuffer()}else k.__webglFramebuffer[q]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)k.__webglFramebuffer[q]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(z)for(let q=0,ne=ue.length;q<ne;q++){let be=n.get(ue[q]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Fe(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<ue.length;q++){let ne=ue[q];k.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let be=r.convert(ne.format,ne.colorSpace),ie=r.convert(ne.type),Ae=b(ne.internalFormat,be,ie,ne.colorSpace,R.isXRRenderTarget===!0),Re=me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,k.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),tt(i.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps&&_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)qe(k.__webglFramebuffer[q][ne],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ne);else qe(k.__webglFramebuffer[q],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);g(_)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){for(let q=0,ne=ue.length;q<ne;q++){let be=ue[q],ie=n.get(be);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),tt(i.TEXTURE_2D,be),qe(k.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,0),g(be)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,te.__webglTexture),tt(q,_),_.mipmaps&&_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)qe(k.__webglFramebuffer[ne],R,_,i.COLOR_ATTACHMENT0,q,ne);else qe(k.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,q,0);g(_)&&m(q),t.unbindTexture()}R.depthBuffer&&Je(R)}function le(R){let _=R.textures;for(let k=0,te=_.length;k<te;k++){let ue=_[k];if(g(ue)){let re=v(R),z=n.get(ue).__webglTexture;t.bindTexture(re,z),m(re),t.unbindTexture()}}}let ge=[],I=[];function ke(R){if(R.samples>0){if(Fe(R)===!1){let _=R.textures,k=R.width,te=R.height,ue=i.COLOR_BUFFER_BIT,re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(R),q=_.length>1;if(q)for(let ne=0;ne<_.length;ne++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ne=0;ne<_.length;ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[ne]);let be=n.get(_[ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,ue,i.NEAREST),c===!0&&(ge.length=0,I.length=0,ge.push(i.COLOR_ATTACHMENT0+ne),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ge.push(re),I.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ne=0;ne<_.length;ne++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,z.__webglColorRenderbuffer[ne]);let be=n.get(_[ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function Fe(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(R){let _=o.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function rt(R,_){let k=R.colorSpace,te=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Fn&&k!==Es&&(Rt.getTransfer(k)===zt?(te!==li||ue!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Be(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=X,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=ce,this.setTextureCube=Z,this.rebindTextures=je,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Fe}function pv(i,e){function t(n,s=Es){let r,o=Rt.getTransfer(s);if(n===ts)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Td)return i.BYTE;if(n===Sd)return i.SHORT;if(n===ko)return i.UNSIGNED_SHORT;if(n===Mh)return i.INT;if(n===Js)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===ta)return i.HALF_FLOAT;if(n===Ad)return i.ALPHA;if(n===Cd)return i.RGB;if(n===li)return i.RGBA;if(n===Pd)return i.LUMINANCE;if(n===Id)return i.LUMINANCE_ALPHA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===co)return i.RED;if(n===wh)return i.RED_INTEGER;if(n===Ld)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Sh)return i.RGBA_INTEGER;if(n===Ka||n===$a||n===Ja||n===ja)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===l0||n===h0||n===f0||n===u0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===l0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===h0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===f0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===u0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===d0||n===p0||n===m0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===d0||n===p0)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===m0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===g0||n===x0||n===y0||n===v0||n===b0||n===M0||n===E0||n===_0||n===w0||n===T0||n===S0||n===R0||n===A0||n===C0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===g0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===x0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===y0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===v0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===b0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===M0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===E0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===w0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===T0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===S0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===R0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===A0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===C0)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===P0||n===I0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===P0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===I0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dd||n===L0||n===D0||n===H0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===L0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===D0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===H0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K0=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pe=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mv={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,$0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},J0=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=new $0,g=t.getContextAttributes(),m=null,v=null,b=[],y=[],C=new he,w=null,S=new un;S.viewport=new Ut;let A=new un;A.viewport=new Ut;let E=[S,A],M=new K0,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let pe=b[se];return pe===void 0&&(pe=new zo,b[se]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(se){let pe=b[se];return pe===void 0&&(pe=new zo,b[se]=pe),pe.getGripSpace()},this.getHand=function(se){let pe=b[se];return pe===void 0&&(pe=new zo,b[se]=pe),pe.getHandSpace()};function D(se){let pe=y.indexOf(se.inputSource);if(pe===-1)return;let qe=b[pe];qe!==void 0&&(qe.update(se.inputSource,se.frame,l||o),qe.dispatchEvent({type:se.type,data:se.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let se=0;se<b.length;se++){let pe=y[se];pe!==null&&(y[se]=null,b[se].disconnect(pe))}L=null,X=null,x.reset(),e.setRenderTarget(m),u=null,d=null,f=null,s=null,v=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new fi(u.framebufferWidth,u.framebufferHeight,{format:li,type:ts,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let pe=null,qe=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=g.stencil?Kr:Vr,qe=g.stencil?Zr:Js);let Ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new fi(d.textureWidth,d.textureHeight,{format:li,type:ts,depthTexture:new ac(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(se){for(let pe=0;pe<se.removed.length;pe++){let qe=se.removed[pe],ve=y.indexOf(qe);ve>=0&&(y[ve]=null,b[ve].disconnect(qe))}for(let pe=0;pe<se.added.length;pe++){let qe=se.added[pe],ve=y.indexOf(qe);if(ve===-1){for(let Je=0;Je<b.length;Je++)if(Je>=y.length){y.push(qe),ve=Je;break}else if(y[Je]===null){y[Je]=qe,ve=Je;break}if(ve===-1)break}let Ke=b[ve];Ke&&Ke.connect(qe)}}let V=new P,ce=new P;function Z(se,pe,qe){V.setFromMatrixPosition(pe.matrixWorld),ce.setFromMatrixPosition(qe.matrixWorld);let ve=V.distanceTo(ce),Ke=pe.projectionMatrix.elements,Je=qe.projectionMatrix.elements,je=Ke[14]/(Ke[10]-1),gt=Ke[14]/(Ke[10]+1),le=(Ke[9]+1)/Ke[5],ge=(Ke[9]-1)/Ke[5],I=(Ke[8]-1)/Ke[0],ke=(Je[8]+1)/Je[0],me=je*I,Fe=je*ke,Se=ve/(-I+ke),rt=Se*-I;if(pe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(rt),se.translateZ(Se),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ke[10]===-1)se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Be=je+Se,R=gt+Se,_=me-rt,k=Fe+(ve-rt),te=le*gt/R*Be,ue=ge*gt/R*Be;se.projectionMatrix.makePerspective(_,k,te,ue,Be,R),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ae(se,pe){pe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(pe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let pe=se.near,qe=se.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(qe=x.depthFar)),M.near=A.near=S.near=pe,M.far=A.far=S.far=qe,(L!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,X=M.far),S.layers.mask=se.layers.mask|2,A.layers.mask=se.layers.mask|4,M.layers.mask=S.layers.mask|A.layers.mask;let ve=se.parent,Ke=M.cameras;ae(M,ve);for(let Je=0;Je<Ke.length;Je++)ae(Ke[Je],ve);Ke.length===2?Z(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),xe(se,M,ve)};function xe(se,pe,qe){qe===null?se.matrix.copy(pe.matrixWorld):(se.matrix.copy(qe.matrixWorld),se.matrix.invert(),se.matrix.multiply(pe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(pe.projectionMatrix),se.projectionMatrixInverse.copy(pe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=jr*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ne=null;function tt(se,pe){if(h=pe.getViewerPose(l||o),p=pe,h!==null){let qe=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let ve=!1;qe.length!==M.cameras.length&&(M.cameras.length=0,ve=!0);for(let Je=0;Je<qe.length;Je++){let je=qe[Je],gt=null;if(u!==null)gt=u.getViewport(je);else{let ge=f.getViewSubImage(d,je);gt=ge.viewport,Je===0&&(e.setRenderTargetTextures(v,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(v))}let le=E[Je];le===void 0&&(le=new un,le.layers.enable(Je),le.viewport=new Ut,E[Je]=le),le.matrix.fromArray(je.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(je.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(gt.x,gt.y,gt.width,gt.height),Je===0&&(M.matrix.copy(le.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ve===!0&&M.cameras.push(le)}let Ke=s.enabledFeatures;if(Ke&&Ke.includes("depth-sensing")){let Je=f.getDepthInformation(qe[0]);Je&&Je.isValid&&Je.texture&&x.init(e,Je,s.renderState)}}for(let qe=0;qe<b.length;qe++){let ve=y[qe],Ke=b[qe];ve!==null&&Ke!==void 0&&Ke.update(ve,pe,l||o)}Ne&&Ne(se,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let ut=new zd;ut.setAnimationLoop(tt),this.setAnimationLoop=function(se){Ne=se},this.dispose=function(){}}},Ys=new Zn,yv=new ot;function vv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(Ys)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function l(v,b){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let C=b.program;n.updateUBOMapping(v,C);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let b=f();v.__bindingPointIndex=b;let y=i.createBuffer(),C=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=s[v.id],y=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,S=y.length;w<S;w++){let A=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,M=A.length;E<M;E++){let L=A[E];if(u(L,w,E,C)===!0){let X=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],G=0;for(let Y=0;Y<D.length;Y++){let V=D[Y],ce=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,X+G,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,G),G+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,C){let w=v.value,S=b+"_"+y;if(C[S]===void 0)return typeof w=="number"||typeof w=="boolean"?C[S]=w:C[S]=w.clone(),!0;{let A=C[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return C[S]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function p(v){let b=v.uniforms,y=0,C=16;for(let S=0,A=b.length;S<A;S++){let E=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,L=E.length;M<L;M++){let X=E[M],D=Array.isArray(X.value)?X.value:[X.value];for(let G=0,Y=D.length;G<Y;G++){let V=D[G],ce=x(V),Z=y%C,ae=Z%ce.boundary,xe=Z+ae;y+=ae,xe!==0&&C-xe<ce.storage&&(y+=C-xe),X.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=ce.storage}}}let w=y%C;return w>0&&(y+=C-w),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var cc=class{constructor(e={}){let{canvas:t=w1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=Ss,this.toneMappingExposure=1;let y=this,C=!1,w=0,S=0,A=null,E=-1,M=null,L=new Ut,X=new Ut,D=null,G=new _e(0),Y=0,V=t.width,ce=t.height,Z=1,ae=null,xe=null,Ne=new Ut(0,0,V,ce),tt=new Ut(0,0,V,ce),ut=!1,se=new to,pe=!1,qe=!1,ve=new ot,Ke=new ot,Je=new P,je=new Ut,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ge(){return A===null?Z:1}let I=n;function ke(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ze,!1),I===null){let B="webgl2";if(I=ke(B,T),I===null)throw ke(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let me,Fe,Se,rt,Be,R,_,k,te,ue,re,z,q,ne,be,ie,Ae,Re,$e,we,at,st,pt,F;function He(){me=new Uy(I),me.init(),st=new pv(I,me),Fe=new Py(I,me,e,st),Se=new fv(I,me),Fe.reverseDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),rt=new zy(I),Be=new j2,R=new dv(I,me,Se,Be,Fe,st,rt),_=new Ly(y),k=new Ny(y),te=new q1(I),pt=new Ay(I,te),ue=new Fy(I,te,rt,pt),re=new Gy(I,ue,te,rt),$e=new Oy(I,Fe,R),ie=new Iy(Be),z=new J2(y,_,k,me,Fe,pt,ie),q=new vv(y,Be),ne=new ev,be=new ov(me),Re=new Ry(y,_,k,Se,re,u,c),Ae=new lv(y,re,Fe),F=new bv(I,rt,Fe,Se),we=new Cy(I,me,rt),at=new By(I,me,rt),rt.programs=z.programs,y.capabilities=Fe,y.extensions=me,y.properties=Be,y.renderLists=ne,y.shadowMap=Ae,y.state=Se,y.info=rt}He();let J=new J0(y,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(V,ce,!1))},this.getSize=function(T){return T.set(V,ce)},this.setSize=function(T,B,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,ce=B,t.width=Math.floor(T*Z),t.height=Math.floor(B*Z),K===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(V*Z,ce*Z).floor()},this.setDrawingBufferSize=function(T,B,K){V=T,ce=B,Z=K,t.width=Math.floor(T*K),t.height=Math.floor(B*K),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,B,K,$){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,B,K,$),Se.viewport(L.copy(Ne).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,B,K,$){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,B,K,$),Se.scissor(X.copy(tt).multiplyScalar(Z).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(T){Se.setScissorTest(ut=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(T=!0,B=!0,K=!0){let $=0;if(T){let O=!1;if(A!==null){let Te=A.texture.format;O=Te===Sh||Te===Th||Te===wh}if(O){let Te=A.texture.type,Xe=Te===ts||Te===Js||Te===ko||Te===Zr||Te===Eh||Te===_h,Ve=Re.getClearColor(),Ie=Re.getClearAlpha(),ht=Ve.r,lt=Ve.g,nt=Ve.b;Xe?(p[0]=ht,p[1]=lt,p[2]=nt,p[3]=Ie,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=ht,x[1]=lt,x[2]=nt,x[3]=Ie,I.clearBufferiv(I.COLOR,0,x))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),K&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ne.dispose(),be.dispose(),Be.dispose(),_.dispose(),k.dispose(),re.dispose(),pt.dispose(),F.dispose(),z.dispose(),J.dispose(),J.removeEventListener("sessionstart",Vi),J.removeEventListener("sessionend",fe),de.stop()};function oe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=rt.autoReset,B=Ae.enabled,K=Ae.autoUpdate,$=Ae.needsUpdate,O=Ae.type;He(),rt.autoReset=T,Ae.enabled=B,Ae.autoUpdate=K,Ae.needsUpdate=$,Ae.type=O}function ze(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ct(T){let B=T.target;B.removeEventListener("dispose",ct),Dt(B)}function Dt(T){Mt(T),Be.remove(T)}function Mt(T){let B=Be.get(T).programs;B!==void 0&&(B.forEach(function(K){z.releaseProgram(K)}),T.isShaderMaterial&&z.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,K,$,O,Te){B===null&&(B=gt);let Xe=O.isMesh&&O.matrixWorld.determinant()<0,Ve=al(T,B,K,$,O);Se.setMaterial($,Xe);let Ie=K.index,ht=1;if($.wireframe===!0){if(Ie=ue.getWireframeAttribute(K),Ie===void 0)return;ht=2}let lt=K.drawRange,nt=K.attributes.position,Ze=lt.start*ht,Ee=(lt.start+lt.count)*ht;Te!==null&&(Ze=Math.max(Ze,Te.start*ht),Ee=Math.min(Ee,(Te.start+Te.count)*ht)),Ie!==null?(Ze=Math.max(Ze,0),Ee=Math.min(Ee,Ie.count)):nt!=null&&(Ze=Math.max(Ze,0),Ee=Math.min(Ee,nt.count));let Nt=Ee-Ze;if(Nt<0||Nt===1/0)return;pt.setup(O,$,Ve,K,Ie);let Bn,St=we;if(Ie!==null&&(Bn=te.get(Ie),St=at,St.setIndex(Bn)),O.isMesh)$.wireframe===!0?(Se.setLineWidth($.wireframeLinewidth*ge()),St.setMode(I.LINES)):St.setMode(I.TRIANGLES);else if(O.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),Se.setLineWidth(Ue*ge()),O.isLineSegments?St.setMode(I.LINES):O.isLineLoop?St.setMode(I.LINE_LOOP):St.setMode(I.LINE_STRIP)}else O.isPoints?St.setMode(I.POINTS):O.isSprite&&St.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)St.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))St.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ue=O._multiDrawStarts,It=O._multiDrawCounts,At=O._multiDrawCount,Ct=Ie?te.get(Ie).bytesPerElement:1,ds=Be.get($).currentProgram.getUniforms();for(let Pn=0;Pn<At;Pn++)ds.setValue(I,"_gl_DrawID",Pn),St.render(Ue[Pn]/Ct,It[Pn])}else if(O.isInstancedMesh)St.renderInstances(Ze,Nt,O.count);else if(K.isInstancedBufferGeometry){let Ue=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,Ue);St.renderInstances(Ze,Nt,It)}else St.render(Ze,Nt)};function dt(T,B,K){T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,jn(T,B,K),T.side=zi,T.needsUpdate=!0,jn(T,B,K),T.side=kt):jn(T,B,K)}this.compile=function(T,B,K=null){K===null&&(K=T),m=be.get(K),m.init(B),b.push(m),K.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),T!==K&&T.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let $=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let Te=O.material;if(Te)if(Array.isArray(Te))for(let Xe=0;Xe<Te.length;Xe++){let Ve=Te[Xe];dt(Ve,K,O),$.add(Ve)}else dt(Te,K,O),$.add(Te)}),b.pop(),m=null,$},this.compileAsync=function(T,B,K=null){let $=this.compile(T,B,K);return new Promise(O=>{function Te(){if($.forEach(function(Xe){Be.get(Xe).currentProgram.isReady()&&$.delete(Xe)}),$.size===0){O(T);return}setTimeout(Te,10)}me.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let sn=null;function hn(T){sn&&sn(T)}function Vi(){de.stop()}function fe(){de.start()}let de=new zd;de.setAnimationLoop(hn),typeof self!="undefined"&&de.setContext(self),this.setAnimationLoop=function(T){sn=T,J.setAnimationLoop(T),T===null?de.stop():de.start()},J.addEventListener("sessionstart",Vi),J.addEventListener("sessionend",fe),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,A),m=be.get(T,b.length),m.init(B),b.push(m),Ke.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),se.setFromProjectionMatrix(Ke),qe=this.localClippingEnabled,pe=ie.init(this.clippingPlanes,qe),g=ne.get(T,v.length),g.init(),v.push(g),J.enabled===!0&&J.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&We(Te,B,-1/0,y.sortObjects)}We(T,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ae,xe),le=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,le&&Re.addToRenderList(g,T),this.info.render.frame++,pe===!0&&ie.beginShadows();let K=m.state.shadowsArray;Ae.render(K,T,B),pe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,O=g.transmissive;if(m.setupLights(),B.isArrayCamera){let Te=B.cameras;if(O.length>0)for(let Xe=0,Ve=Te.length;Xe<Ve;Xe++){let Ie=Te[Xe];Me($,O,T,Ie)}le&&Re.render(T);for(let Xe=0,Ve=Te.length;Xe<Ve;Xe++){let Ie=Te[Xe];j(g,T,Ie,Ie.viewport)}}else O.length>0&&Me($,O,T,B),le&&Re.render(T),j(g,T,B);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,B),pt.resetDefaultState(),E=-1,M=null,b.pop(),b.length>0?(m=b[b.length-1],pe===!0&&ie.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function We(T,B,K,$){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||se.intersectsSprite(T)){$&&je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ke);let Xe=re.update(T),Ve=T.material;Ve.visible&&g.push(T,Xe,Ve,K,je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||se.intersectsObject(T))){let Xe=re.update(T),Ve=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),je.copy(T.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),je.copy(Xe.boundingSphere.center)),je.applyMatrix4(T.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ve)){let Ie=Xe.groups;for(let ht=0,lt=Ie.length;ht<lt;ht++){let nt=Ie[ht],Ze=Ve[nt.materialIndex];Ze&&Ze.visible&&g.push(T,Xe,Ze,K,je.z,nt)}}else Ve.visible&&g.push(T,Xe,Ve,K,je.z,null)}}let Te=T.children;for(let Xe=0,Ve=Te.length;Xe<Ve;Xe++)We(Te[Xe],B,K,$)}function j(T,B,K,$){let O=T.opaque,Te=T.transmissive,Xe=T.transparent;m.setupLightsView(K),pe===!0&&ie.setGlobalState(y.clippingPlanes,K),$&&Se.viewport(L.copy($)),O.length>0&&rn(O,B,K),Te.length>0&&rn(Te,B,K),Xe.length>0&&rn(Xe,B,K),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Me(T,B,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?ta:ts,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rt.workingColorSpace}));let Te=m.state.transmissionRenderTarget[$.id],Xe=$.viewport||L;Te.setSize(Xe.z,Xe.w);let Ve=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),le&&Re.render(K);let Ie=y.toneMapping;y.toneMapping=Ss;let ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),pe===!0&&ie.setGlobalState(y.clippingPlanes,$),rn(T,K,$),R.updateMultisampleRenderTarget(Te),R.updateRenderTargetMipmap(Te),me.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let nt=0,Ze=B.length;nt<Ze;nt++){let Ee=B[nt],Nt=Ee.object,Bn=Ee.geometry,St=Ee.material,Ue=Ee.group;if(St.side===kt&&Nt.layers.test($.layers)){let It=St.side;St.side=dn,St.needsUpdate=!0,en(Nt,K,$,Bn,St,Ue),St.side=It,St.needsUpdate=!0,lt=!0}}lt===!0&&(R.updateMultisampleRenderTarget(Te),R.updateRenderTargetMipmap(Te))}y.setRenderTarget(Ve),y.setClearColor(G,Y),ht!==void 0&&($.viewport=ht),y.toneMapping=Ie}function rn(T,B,K){let $=B.isScene===!0?B.overrideMaterial:null;for(let O=0,Te=T.length;O<Te;O++){let Xe=T[O],Ve=Xe.object,Ie=Xe.geometry,ht=$===null?Xe.material:$,lt=Xe.group;Ve.layers.test(K.layers)&&en(Ve,B,K,Ie,ht,lt)}}function en(T,B,K,$,O,Te){T.onBeforeRender(y,B,K,$,O,Te),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(y,B,K,$,T,Te),O.transparent===!0&&O.side===kt&&O.forceSinglePass===!1?(O.side=dn,O.needsUpdate=!0,y.renderBufferDirect(K,B,$,O,T,Te),O.side=zi,O.needsUpdate=!0,y.renderBufferDirect(K,B,$,O,T,Te),O.side=kt):y.renderBufferDirect(K,B,$,O,T,Te),T.onAfterRender(y,B,K,$,O,Te)}function jn(T,B,K){B.isScene!==!0&&(B=gt);let $=Be.get(T),O=m.state.lights,Te=m.state.shadowsArray,Xe=O.state.version,Ve=z.getParameters(T,O.state,Te,B,K),Ie=z.getProgramCacheKey(Ve),ht=$.programs;$.environment=T.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(T.isMeshStandardMaterial?k:_).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,ht===void 0&&(T.addEventListener("dispose",ct),ht=new Map,$.programs=ht);let lt=ht.get(Ie);if(lt!==void 0){if($.currentProgram===lt&&$.lightsStateVersion===Xe)return mr(T,Ve),lt}else Ve.uniforms=z.getUniforms(T),T.onBeforeCompile(Ve,y),lt=z.acquireProgram(Ve,Ie),ht.set(Ie,lt),$.uniforms=Ve.uniforms;let nt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(nt.clippingPlanes=ie.uniform),mr(T,Ve),$.needsLights=fa(T),$.lightsStateVersion=Xe,$.needsLights&&(nt.ambientLightColor.value=O.state.ambient,nt.lightProbe.value=O.state.probe,nt.directionalLights.value=O.state.directional,nt.directionalLightShadows.value=O.state.directionalShadow,nt.spotLights.value=O.state.spot,nt.spotLightShadows.value=O.state.spotShadow,nt.rectAreaLights.value=O.state.rectArea,nt.ltc_1.value=O.state.rectAreaLTC1,nt.ltc_2.value=O.state.rectAreaLTC2,nt.pointLights.value=O.state.point,nt.pointLightShadows.value=O.state.pointShadow,nt.hemisphereLights.value=O.state.hemi,nt.directionalShadowMap.value=O.state.directionalShadowMap,nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,nt.spotShadowMap.value=O.state.spotShadowMap,nt.spotLightMatrix.value=O.state.spotLightMatrix,nt.spotLightMap.value=O.state.spotLightMap,nt.pointShadowMap.value=O.state.pointShadowMap,nt.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=lt,$.uniformsList=null,lt}function pr(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Wr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function mr(T,B){let K=Be.get(T);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function al(T,B,K,$,O){B.isScene!==!0&&(B=gt),R.resetTextureUnits();let Te=B.fog,Xe=$.isMeshStandardMaterial?B.environment:null,Ve=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fn,Ie=($.isMeshStandardMaterial?k:_).get($.envMap||Xe),ht=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,lt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),nt=!!K.morphAttributes.position,Ze=!!K.morphAttributes.normal,Ee=!!K.morphAttributes.color,Nt=Ss;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let Bn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=Bn!==void 0?Bn.length:0,Ue=Be.get($),It=m.state.lights;if(pe===!0&&(qe===!0||T!==M)){let Xt=T===M&&$.id===E;ie.setState($,T,Xt)}let At=!1;$.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==It.state.version||Ue.outputColorSpace!==Ve||O.isBatchedMesh&&Ue.batching===!1||!O.isBatchedMesh&&Ue.batching===!0||O.isBatchedMesh&&Ue.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ue.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ue.instancing===!1||!O.isInstancedMesh&&Ue.instancing===!0||O.isSkinnedMesh&&Ue.skinning===!1||!O.isSkinnedMesh&&Ue.skinning===!0||O.isInstancedMesh&&Ue.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ue.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ue.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ue.instancingMorph===!1&&O.morphTexture!==null||Ue.envMap!==Ie||$.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==ht||Ue.vertexTangents!==lt||Ue.morphTargets!==nt||Ue.morphNormals!==Ze||Ue.morphColors!==Ee||Ue.toneMapping!==Nt||Ue.morphTargetsCount!==St)&&(At=!0):(At=!0,Ue.__version=$.version);let Ct=Ue.currentProgram;At===!0&&(Ct=jn($,B,O));let ds=!1,Pn=!1,Ni=!1,Ht=Ct.getUniforms(),zn=Ue.uniforms;if(Se.useProgram(Ct.program)&&(ds=!0,Pn=!0,Ni=!0),$.id!==E&&(E=$.id,Pn=!0),ds||M!==T){Se.buffers.depth.getReversed()?(ve.copy(T.projectionMatrix),S1(ve),R1(ve),Ht.setValue(I,"projectionMatrix",ve)):Ht.setValue(I,"projectionMatrix",T.projectionMatrix),Ht.setValue(I,"viewMatrix",T.matrixWorldInverse);let tn=Ht.map.cameraPosition;tn!==void 0&&tn.setValue(I,Je.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&Ht.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ht.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Pn=!0,Ni=!0)}if(O.isSkinnedMesh){Ht.setOptional(I,O,"bindMatrix"),Ht.setOptional(I,O,"bindMatrixInverse");let Xt=O.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Ht.setValue(I,"boneTexture",Xt.boneTexture,R))}O.isBatchedMesh&&(Ht.setOptional(I,O,"batchingTexture"),Ht.setValue(I,"batchingTexture",O._matricesTexture,R),Ht.setOptional(I,O,"batchingIdTexture"),Ht.setValue(I,"batchingIdTexture",O._indirectTexture,R),Ht.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Ht.setValue(I,"batchingColorTexture",O._colorsTexture,R));let oi=K.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&$e.update(O,K,Ct),(Pn||Ue.receiveShadow!==O.receiveShadow)&&(Ue.receiveShadow=O.receiveShadow,Ht.setValue(I,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(zn.envMap.value=Ie,zn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(zn.envMapIntensity.value=B.environmentIntensity),Pn&&(Ht.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&Mo(zn,Ni),Te&&$.fog===!0&&q.refreshFogUniforms(zn,Te),q.refreshMaterialUniforms(zn,$,Z,ce,m.state.transmissionRenderTarget[T.id]),Wr.upload(I,pr(Ue),zn,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wr.upload(I,pr(Ue),zn,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ht.setValue(I,"center",O.center),Ht.setValue(I,"modelViewMatrix",O.modelViewMatrix),Ht.setValue(I,"normalMatrix",O.normalMatrix),Ht.setValue(I,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Xt=$.uniformsGroups;for(let tn=0,gn=Xt.length;tn<gn;tn++){let On=Xt[tn];F.update(On,Ct),F.bind(On,Ct)}}return Ct}function Mo(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function fa(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,B,K){Be.get(T.texture).__webglTexture=B,Be.get(T.depthTexture).__webglTexture=K;let $=Be.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let K=Be.get(T);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,K=0){A=T,w=B,S=K;let $=!0,O=null,Te=!1,Xe=!1;if(T){let Ie=Be.get(T);if(Ie.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Ie.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ie.__hasExternalTextures)R.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Ie.__boundDepthTexture!==nt){if(nt!==null&&Be.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let ht=T.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(Xe=!0);let lt=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(lt[B])?O=lt[B][K]:O=lt[B],Te=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?O=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(lt)?O=lt[K]:O=lt,L.copy(T.viewport),X.copy(T.scissor),D=T.scissorTest}else L.copy(Ne).multiplyScalar(Z).floor(),X.copy(tt).multiplyScalar(Z).floor(),D=ut;if(Se.bindFramebuffer(I.FRAMEBUFFER,O)&&$&&Se.drawBuffers(T,O),Se.viewport(L),Se.scissor(X),Se.setScissorTest(D),Te){let Ie=Be.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,K)}else if(Xe){let Ie=Be.get(T.texture),ht=B||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ie.__webglTexture,K||0,ht)}E=-1},this.readRenderTargetPixels=function(T,B,K,$,O,Te,Xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe]),Ve){Se.bindFramebuffer(I.FRAMEBUFFER,Ve);try{let Ie=T.texture,ht=Ie.format,lt=Ie.type;if(!Fe.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-$&&K>=0&&K<=T.height-O&&I.readPixels(B,K,$,O,st.convert(ht),st.convert(lt),Te)}finally{let Ie=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,B,K,$,O,Te,Xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe]),Ve){let Ie=T.texture,ht=Ie.format,lt=Ie.type;if(!Fe.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-$&&K>=0&&K<=T.height-O){Se.bindFramebuffer(I.FRAMEBUFFER,Ve);let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,Te.byteLength,I.STREAM_READ),I.readPixels(B,K,$,O,st.convert(ht),st.convert(lt),0);let Ze=A!==null?Be.get(A).__webglFramebuffer:null;Se.bindFramebuffer(I.FRAMEBUFFER,Ze);let Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await T1(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Te),I.deleteBuffer(nt),I.deleteSync(Ee),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,K=0){T.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let $=Math.pow(2,-K),O=Math.floor(T.image.width*$),Te=Math.floor(T.image.height*$),Xe=B!==null?B.x:0,Ve=B!==null?B.y:0;R.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,Xe,Ve,O,Te),Se.unbindTexture()},this.copyTextureToTexture=function(T,B,K=null,$=null,O=0){T.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],B=arguments[2],O=arguments[3]||0,K=null);let Te,Xe,Ve,Ie,ht,lt,nt,Ze,Ee,Nt=T.isCompressedTexture?T.mipmaps[O]:T.image;K!==null?(Te=K.max.x-K.min.x,Xe=K.max.y-K.min.y,Ve=K.isBox3?K.max.z-K.min.z:1,Ie=K.min.x,ht=K.min.y,lt=K.isBox3?K.min.z:0):(Te=Nt.width,Xe=Nt.height,Ve=Nt.depth||1,Ie=0,ht=0,lt=0),$!==null?(nt=$.x,Ze=$.y,Ee=$.z):(nt=0,Ze=0,Ee=0);let Bn=st.convert(B.format),St=st.convert(B.type),Ue;B.isData3DTexture?(R.setTexture3D(B,0),Ue=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Ue=I.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Ue=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);let It=I.getParameter(I.UNPACK_ROW_LENGTH),At=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ct=I.getParameter(I.UNPACK_SKIP_PIXELS),ds=I.getParameter(I.UNPACK_SKIP_ROWS),Pn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Nt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Nt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ie),I.pixelStorei(I.UNPACK_SKIP_ROWS,ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,lt);let Ni=T.isDataArrayTexture||T.isData3DTexture,Ht=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let zn=Be.get(T),oi=Be.get(B),Xt=Be.get(zn.__renderTarget),tn=Be.get(oi.__renderTarget);Se.bindFramebuffer(I.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let gn=0;gn<Ve;gn++)Ni&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.get(T).__webglTexture,O,lt+gn),T.isDepthTexture?(Ht&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.get(B).__webglTexture,O,Ee+gn),I.blitFramebuffer(Ie,ht,Te,Xe,nt,Ze,Te,Xe,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ht?I.copyTexSubImage3D(Ue,O,nt,Ze,Ee+gn,Ie,ht,Te,Xe):I.copyTexSubImage2D(Ue,O,nt,Ze,Ee+gn,Ie,ht,Te,Xe);Se.bindFramebuffer(I.READ_FRAMEBUFFER,null),Se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ht?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ue,O,nt,Ze,Ee,Te,Xe,Ve,Bn,St,Nt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Ue,O,nt,Ze,Ee,Te,Xe,Ve,Bn,Nt.data):I.texSubImage3D(Ue,O,nt,Ze,Ee,Te,Xe,Ve,Bn,St,Nt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,nt,Ze,Te,Xe,Bn,St,Nt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,nt,Ze,Nt.width,Nt.height,Bn,Nt.data):I.texSubImage2D(I.TEXTURE_2D,O,nt,Ze,Te,Xe,Bn,St,Nt);I.pixelStorei(I.UNPACK_ROW_LENGTH,It),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,ds),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pn),O===0&&B.generateMipmaps&&I.generateMipmap(Ue),Se.unbindTexture()},this.copyTextureToTexture3D=function(T,B,K=null,$=null,O=0){return T.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,$=arguments[1]||null,T=arguments[2],B=arguments[3],O=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,K,$,O)},this.initRenderTarget=function(T){Be.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){w=0,S=0,A=null,Se.reset(),pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var no=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=N0,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new P,Qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),s=Bt(s,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ti=class extends Mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Ro=new P,Dr=new P,Hr=new P,Nr=new he,Ao=new he,Wd=new ot,Ua=new P,Co=new P,Fa=new P,$u=new he,kl=new he,Ju=new he,pi=class extends qt{constructor(e=new ti){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Qs(n,3,0,!1)),Lr.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ba(Ua.set(-.5,-.5,0),Hr,o,Dr,s,r),Ba(Co.set(.5,-.5,0),Hr,o,Dr,s,r),Ba(Fa.set(.5,.5,0),Hr,o,Dr,s,r),$u.set(0,0),kl.set(1,0),Ju.set(1,1);let a=e.ray.intersectTriangle(Ua,Co,Fa,!1,Ro);if(a===null&&(Ba(Co.set(-.5,.5,0),Hr,o,Dr,s,r),kl.set(0,1),a=e.ray.intersectTriangle(Ua,Fa,Co,!1,Ro),a===null))return;let c=e.ray.origin.distanceTo(Ro);c<e.near||c>e.far||t.push({distance:c,point:Ro.clone(),uv:_s.getInterpolation(Ro,Ua,Co,Fa,$u,kl,Ju,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ba(i,e,t,n,s,r){Nr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ao.x=r*Nr.x-s*Nr.y,Ao.y=s*Nr.x+r*Nr.y):Ao.copy(Nr),i.copy(e),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(Wd)}var ju=new P,Qu=new Ut,ed=new Ut,Mv=new P,td=new ot,za=new P,Wl=new Rn,nd=new ot,Xl=new js,er=class extends ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(s),e.ray.intersectsSphere(Wl)!==!1&&(nd.copy(s).invert(),Xl.copy(e.ray).applyMatrix4(nd),!(this.boundingBox!==null&&Xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qu.fromBufferAttribute(s.attributes.skinIndex,e),ed.fromBufferAttribute(s.attributes.skinWeight,e),ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ed.getComponent(r);if(o!==0){let a=Qu.getComponent(r);td.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Mv.copy(ju).applyMatrix4(td),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},is=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ss=class extends bn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Dn,h=Dn,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},id=new ot,Ev=new ot,tr=class i{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ev;id.multiplyMatrices(a,t[r]),id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ss(t,e,e,li,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new is),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Cs=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ur=new ot,sd=new ot,Oa=[],rd=new ui,_v=new ot,Po=new ee,Io=new Rn,Yo=class extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_v)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),rd.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Io.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),sd.multiplyMatrices(n,Ur),Po.matrixWorld=sd,Po.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ss(new Float32Array(s*this.count),s,this.count,co,ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nr=class extends Mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new P,hc=new P,od=new ot,Lo=new js,Ga=new Rn,ql=new P,ad=new P,Ps=class extends qt{constructor(e=new Et,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(hc);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;od.copy(s).invert(),Lo.copy(e.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=u,g=p-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),b=Va(this,e,Lo,c,m,v);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(u),m=Va(this,e,Lo,c,x,g);m&&t.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=u,g=p-1;x<g;x+=l){let m=Va(this,e,Lo,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Va(this,e,Lo,c,p-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(lc.fromBufferAttribute(o,s),hc.fromBufferAttribute(o,r),t.distanceSqToSegment(lc,hc,ql,ad)>n)return;ql.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ql);if(!(c<e.near||c>e.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var cd=new P,ld=new P,fc=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)cd.fromBufferAttribute(t,s),ld.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(ld);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uc=class extends Ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ir=class extends Mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hd=new ot,j0=new js,ka=new Rn,Wa=new P,mi=class extends qt{constructor(e=new Et,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;hd.copy(s).invert(),j0.copy(e.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let p=d,x=u;p<x;p++){let g=l.getX(p);Wa.fromBufferAttribute(f,g),fd(Wa,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,x=u;p<x;p++)Wa.fromBufferAttribute(f,p),fd(Wa,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(i,e,t,n,s,r,o){let a=j0.distanceSqToPoint(i);if(a<t){let c=new P;j0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pi=class extends bn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,c=new ot;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(fn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(fn(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zo=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Q0=class extends Zo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xa=new P,Yl=new Ih,Zl=new Ih,Kl=new Ih,Un=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),l=Xa);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Yl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,x,g),Zl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,x,g),Kl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Zl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Kl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Yl.calc(c),Zl.calc(c),Kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ud(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function wv(i,e){let t=1-i;return t*t*e}function Tv(i,e){return 2*(1-i)*i*e}function Sv(i,e){return i*i*e}function Oo(i,e,t,n){return wv(i,e)+Tv(i,t)+Sv(i,n)}function Rv(i,e){let t=1-i;return t*t*t*e}function Av(i,e){let t=1-i;return 3*t*t*i*e}function Cv(i,e){return 3*(1-i)*i*i*e}function Pv(i,e){return i*i*i*e}function Go(i,e,t,n,s){return Rv(i,e)+Av(i,t)+Cv(i,n)+Pv(i,s)}var dc=class extends gi{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends gi{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y),Go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends gi{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends gi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends gi{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends gi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(e,s.x,r.x,o.x),Oo(e,s.y,r.y,o.y),Oo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ud(a,c.x,l.x,h.x,f.x),ud(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:Q0,CatmullRomCurve3:Un,CubicBezierCurve:dc,CubicBezierCurve3:Ko,EllipseCurve:Zo,LineCurve:pc,LineCurve3:eh,QuadraticBezierCurve:mc,QuadraticBezierCurve3:so,SplineCurve:gc}),th=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xc[s.type]().fromJSON(s))}return this}},sr=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pc(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new mc(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new dc(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Zo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class i extends Et{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=fn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new P,d=new he,u=new P,p=new P,x=new P,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(p)}for(let v=0;v<=t;v++){let b=n+v*h*s,y=Math.sin(b),C=Math.cos(b);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*C,o.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let S=c[3*w+0]*y,A=c[3*w+1],E=c[3*w+0]*C;l.push(S,A,E)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,C=y,w=y+e.length,S=y+e.length+1,A=y+1;r.push(C,w,A),r.push(S,A,w)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},xi=class i extends rs{constructor(e=1,t=1,n=4,s=8){let r=new sr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},En=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function v(){let y=new P,C=new P,w=0,S=(t-e)/n;for(let A=0;A<=r;A++){let E=[],M=A/r,L=M*(t-e)+e;for(let X=0;X<=s;X++){let D=X/s,G=D*c+a,Y=Math.sin(G),V=Math.cos(G);C.x=L*Y,C.y=-M*n+g,C.z=L*V,f.push(C.x,C.y,C.z),y.set(Y,S,V).normalize(),d.push(y.x,y.y,y.z),u.push(D,1-M),E.push(p++)}x.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){let M=x[E][A],L=x[E+1][A],X=x[E+1][A+1],D=x[E][A+1];(e>0||E!==0)&&(h.push(M,L,D),w+=3),(t>0||E!==r-1)&&(h.push(L,X,D),w+=3)}l.addGroup(m,w,0),m+=w}function b(y){let C=p,w=new he,S=new P,A=0,E=y===!0?e:t,M=y===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),p++;let L=p;for(let X=0;X<=s;X++){let G=X/s*c+a,Y=Math.cos(G),V=Math.sin(G);S.x=E*V,S.y=g*M,S.z=E*Y,f.push(S.x,S.y,S.z),d.push(0,M,0),w.x=Y*.5+.5,w.y=V*.5*M+.5,u.push(w.x,w.y),p++}for(let X=0;X<s;X++){let D=C+X,G=L+X;y===!0?h.push(G,G+1,D):h.push(G+1,G,D),A+=3}l.addGroup(m,A,y===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wn=class i extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class extends sr{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sr().fromJSON(s))}return this}},Iv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=Uv(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return $o(r,o,t,a,c,u,0),o}};function Xd(i,e,t,n,s){let r,o;if(s===Yv(i,e,t,n)>0)for(r=e;r<t;r+=n)o=dd(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=dd(r,i[r],i[r+1],o);return o&&Dc(o,o.next)&&(jo(o),o=o.next),o}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dc(t,t.next)||Kt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $o(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Gv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Dv(i,n,s,r):Lv(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hv(rr(i),e,t),$o(i,e,t,n,s,r,2)):o===2&&Nv(i,e,t,n,s,r):$o(rr(i),e,t,n,s,r,1);break}}}function Lv(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Gr(s,a,r,c,o,l,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<d?h:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,m=nh(u,p,e,t,n),v=nh(x,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=v;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Gr(a,h,c,f,l,d,b.x,b.y)&&Kt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Gr(a,h,c,f,l,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Gr(a,h,c,f,l,d,b.x,b.y)&&Kt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Gr(a,h,c,f,l,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hv(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Dc(s,r)&&qd(s,n,n.next,r)&&Jo(s,r)&&Jo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),jo(n),jo(n.next),n=i=r),n=n.next}while(n!==i);return rr(n)}function Nv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wv(o,a)){let c=Yd(o,a);o=rr(o,o.next),c=rr(c,c.next),$o(o,e,t,n,s,r,0),$o(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Uv(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(kv(l));for(s.sort(Fv),r=0;r<s.length;r++)t=Bv(s[r],t);return t}function Fv(i,e){return i.x-e.x}function Bv(i,e){let t=zv(i,e);if(!t)return e;let n=Yd(t,i);return rr(n,n.next),rr(t,t.next)}function zv(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Gr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Jo(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&Ov(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function Ov(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function Gv(i,e,t,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vv(s)}function Vv(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Wv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xv(i,e)&&(Jo(i,e)&&Jo(e,i)&&qv(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||Dc(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dc(i,e){return i.x===e.x&&i.y===e.y}function qd(i,e,t,n){let s=Ya(Kt(i,e,t)),r=Ya(Kt(i,e,n)),o=Ya(Kt(t,n,i)),a=Ya(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&qa(i,t,e)||r===0&&qa(i,n,e)||o===0&&qa(t,i,n)||a===0&&qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ya(i){return i>0?1:i<0?-1:0}function Xv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jo(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function qv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yd(i,e){let t=new ih(i.i,i.x,i.y),n=new ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dd(i,e,t,n){let s=new ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pd(e),md(n,e);let o=e.length;t.forEach(pd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,md(n,t[c]);let a=Iv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function md(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends Et{constructor(e=new An([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zv,b,y=!1,C,w,S,A;m&&(b=m.getSpacedPoints(h),y=!0,d=!1,C=m.computeFrenetFrames(h,!1),w=new P,S=new P,A=new P),d||(g=0,u=0,p=0,x=0);let E=a.extractPoints(l),M=E.shape,L=E.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let le=0,ge=L.length;le<ge;le++){let I=L[le];Rs.isClockWise(I)&&(L[le]=I.reverse())}}let D=Rs.triangulateShape(M,L),G=M;for(let le=0,ge=L.length;le<ge;le++){let I=L[le];M=M.concat(I)}function Y(le,ge,I){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ge,I)}let V=M.length,ce=D.length;function Z(le,ge,I){let ke,me,Fe,Se=le.x-ge.x,rt=le.y-ge.y,Be=I.x-le.x,R=I.y-le.y,_=Se*Se+rt*rt,k=Se*R-rt*Be;if(Math.abs(k)>Number.EPSILON){let te=Math.sqrt(_),ue=Math.sqrt(Be*Be+R*R),re=ge.x-rt/te,z=ge.y+Se/te,q=I.x-R/ue,ne=I.y+Be/ue,be=((q-re)*R-(ne-z)*Be)/(Se*R-rt*Be);ke=re+Se*be-le.x,me=z+rt*be-le.y;let ie=ke*ke+me*me;if(ie<=2)return new he(ke,me);Fe=Math.sqrt(ie/2)}else{let te=!1;Se>Number.EPSILON?Be>Number.EPSILON&&(te=!0):Se<-Number.EPSILON?Be<-Number.EPSILON&&(te=!0):Math.sign(rt)===Math.sign(R)&&(te=!0),te?(ke=-rt,me=Se,Fe=Math.sqrt(_)):(ke=Se,me=rt,Fe=Math.sqrt(_/2))}return new he(ke/Fe,me/Fe)}let ae=[];for(let le=0,ge=G.length,I=ge-1,ke=le+1;le<ge;le++,I++,ke++)I===ge&&(I=0),ke===ge&&(ke=0),ae[le]=Z(G[le],G[I],G[ke]);let xe=[],Ne,tt=ae.concat();for(let le=0,ge=L.length;le<ge;le++){let I=L[le];Ne=[];for(let ke=0,me=I.length,Fe=me-1,Se=ke+1;ke<me;ke++,Fe++,Se++)Fe===me&&(Fe=0),Se===me&&(Se=0),Ne[ke]=Z(I[ke],I[Fe],I[Se]);xe.push(Ne),tt=tt.concat(Ne)}for(let le=0;le<g;le++){let ge=le/g,I=u*Math.cos(ge*Math.PI/2),ke=p*Math.sin(ge*Math.PI/2)+x;for(let me=0,Fe=G.length;me<Fe;me++){let Se=Y(G[me],ae[me],ke);ve(Se.x,Se.y,-I)}for(let me=0,Fe=L.length;me<Fe;me++){let Se=L[me];Ne=xe[me];for(let rt=0,Be=Se.length;rt<Be;rt++){let R=Y(Se[rt],Ne[rt],ke);ve(R.x,R.y,-I)}}}let ut=p+x;for(let le=0;le<V;le++){let ge=d?Y(M[le],tt[le],ut):M[le];y?(S.copy(C.normals[0]).multiplyScalar(ge.x),w.copy(C.binormals[0]).multiplyScalar(ge.y),A.copy(b[0]).add(S).add(w),ve(A.x,A.y,A.z)):ve(ge.x,ge.y,0)}for(let le=1;le<=h;le++)for(let ge=0;ge<V;ge++){let I=d?Y(M[ge],tt[ge],ut):M[ge];y?(S.copy(C.normals[le]).multiplyScalar(I.x),w.copy(C.binormals[le]).multiplyScalar(I.y),A.copy(b[le]).add(S).add(w),ve(A.x,A.y,A.z)):ve(I.x,I.y,f/h*le)}for(let le=g-1;le>=0;le--){let ge=le/g,I=u*Math.cos(ge*Math.PI/2),ke=p*Math.sin(ge*Math.PI/2)+x;for(let me=0,Fe=G.length;me<Fe;me++){let Se=Y(G[me],ae[me],ke);ve(Se.x,Se.y,f+I)}for(let me=0,Fe=L.length;me<Fe;me++){let Se=L[me];Ne=xe[me];for(let rt=0,Be=Se.length;rt<Be;rt++){let R=Y(Se[rt],Ne[rt],ke);y?ve(R.x,R.y+b[h-1].y,b[h-1].x+I):ve(R.x,R.y,f+I)}}}se(),pe();function se(){let le=s.length/3;if(d){let ge=0,I=V*ge;for(let ke=0;ke<ce;ke++){let me=D[ke];Ke(me[2]+I,me[1]+I,me[0]+I)}ge=h+g*2,I=V*ge;for(let ke=0;ke<ce;ke++){let me=D[ke];Ke(me[0]+I,me[1]+I,me[2]+I)}}else{for(let ge=0;ge<ce;ge++){let I=D[ge];Ke(I[2],I[1],I[0])}for(let ge=0;ge<ce;ge++){let I=D[ge];Ke(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(le,s.length/3-le,0)}function pe(){let le=s.length/3,ge=0;qe(G,ge),ge+=G.length;for(let I=0,ke=L.length;I<ke;I++){let me=L[I];qe(me,ge),ge+=me.length}n.addGroup(le,s.length/3-le,1)}function qe(le,ge){let I=le.length;for(;--I>=0;){let ke=I,me=I-1;me<0&&(me=le.length-1);for(let Fe=0,Se=h+g*2;Fe<Se;Fe++){let rt=V*Fe,Be=V*(Fe+1),R=ge+ke+rt,_=ge+me+rt,k=ge+me+Be,te=ge+ke+Be;Je(R,_,k,te)}}}function ve(le,ge,I){c.push(le),c.push(ge),c.push(I)}function Ke(le,ge,I){je(le),je(ge),je(I);let ke=s.length/3,me=v.generateTopUV(n,s,ke-3,ke-2,ke-1);gt(me[0]),gt(me[1]),gt(me[2])}function Je(le,ge,I,ke){je(le),je(ge),je(ke),je(ge),je(I),je(ke);let me=s.length/3,Fe=v.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);gt(Fe[0]),gt(Fe[1]),gt(Fe[3]),gt(Fe[1]),gt(Fe[2]),gt(Fe[3])}function je(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function gt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xc[s.type]().fromJSON(s)),new i(n,e.options)}},Zv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-f),new he(d,1-p),new he(x,1-m)]:[new he(a,1-c),new he(h,1-f),new he(u,1-p),new he(g,1-m)]}};function Kv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Is=class i extends Et{constructor(e=new An([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,p=d.holes;Rs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Rs.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Rs.triangulateShape(u,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];u=u.concat(v)}for(let g=0,m=u.length;g<m;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],b=v[0]+f,y=v[1]+f,C=v[2]+f;n.push(b,y,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $v(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function $v(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qe=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new P,d=new P,u=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],b=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let w=C/t;f.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(w+y,1-b),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let b=h[m][v+1],y=h[m][v],C=h[m+1][v],w=h[m+1][v+1];(m!==0||o>0)&&u.push(b,y,w),(m!==n-1||c<Math.PI)&&u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,f=new P,d=new P;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let x=p/s*r,g=u/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let x=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,v=(s+1)*u+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ii=class i extends Et{constructor(e=new so(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new he,h=new P,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(u,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),m()}function g(b){h=e.getPointAt(b/t,h);let y=o.normals[b],C=o.binormals[b];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,A=Math.sin(S),E=-Math.cos(S);c.x=E*y.x+A*C.x,c.y=E*y.y+A*C.y,c.z=E*y.z+A*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),w=(s+1)*b+(y-1),S=(s+1)*b+y,A=(s+1)*(b-1)+y;p.push(C,w,A),p.push(w,S,A)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ro=class extends Mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends ro{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},or=class extends Mn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ls=class extends Mn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Za(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function gd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Zd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Br,endingEnd:Br}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zr:r=e,a=2*t-n;break;case ec:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zr:o=e,c=2*n-t;break;case ec:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-u)*g+(1.5+u)*x+.5*p,y=u*g-u*x;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+v*o[l+C]+b*o[c+C]+y*o[f+C];return r}},yc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},rh=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Jv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[d+p]||x!==t[u+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Jr;var Hs=class extends yi{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=$r;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends yi{};vc.prototype.ValueTypeName="color";var os=class extends yi{};os.prototype.ValueTypeName="number";var oh=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},as=class extends yi{InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends yi{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=$r;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends yi{};cs.prototype.ValueTypeName="vector";var oo=class{constructor(e="",t=-1,n=[],s=Rh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(eb(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(yi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=jv(c);c=gd(c,1,h),l=gd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new os(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],d=s[f];d||(s[f]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,u,p,x){if(u.length!==0){let g=[],m=[];Zd(u,g,m,p),g.length!==0&&x.push(new f(d,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)u[d[p].morphTargets[x]]=-1;for(let x in u){let g=[],m=[];for(let v=0;v!==d[p].morphTargets.length;++v){let b=d[p];g.push(b.time),m.push(b.morphTarget===x?1:0)}s.push(new os(".morphTargetInfluence["+x+"]",g,m))}c=u.length*o}else{let u=".bones["+t[f].name+"]";n(cs,u+".position",d,"pos",s),n(as,u+".quaternion",d,"rot",s),n(cs,u+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Qv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return vc;case"quaternion":return as;case"bool":case"boolean":return Hs;case"string":return Ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function eb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qv(i.type);if(i.times===void 0){let t=[],n=[];Zd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ws={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},tb=new ah,ls=class{constructor(e){this.manager=e!==void 0?e:tb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},ch=class extends Error{constructor(e,t){super(e),this.response=t}},Qo=class extends ls{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ws.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:s});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ki[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,p=u!==0,x=0,g=new ReadableStream({start(m){v();function v(){f.read().then(({done:b,value:y})=>{if(b)m.close();else{x+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:u});for(let w=0,S=h.length;w<S;w++){let A=h[w];A.onProgress&&A.onProgress(C)}m.enqueue(y),v()}},b=>{m.error(b)})}}});return new Response(g)}else throw new ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(p=>u.decode(p))}}}).then(l=>{ws.add(e,l);let h=Ki[e];delete Ki[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=Ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var lh=class extends ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ws.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Wo("img");function c(){h(),ws.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var bc=class extends ls{constructor(e){super(e)}load(e,t,n,s){let r=new bn,o=new lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ao=class extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mc=class extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new ot,xd=new P,yd=new P,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=class extends ea{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ec=class extends ao{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vd=new ot,Do=new P,Jl=new P,fh=class extends ea{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Do.setFromMatrixPosition(e.matrixWorld),n.position.copy(Do),Jl.copy(n.position),Jl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jl),n.updateMatrixWorld(),s.makeTranslation(-Do.x,-Do.y,-Do.z),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},Li=class extends ao{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uh=class extends ea{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _c=class extends ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ws.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ws.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ws.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ws.add(e,c),r.manager.itemStart(e)}};var wc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=bd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function bd(){return performance.now()}var dh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){vn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;vn.multiplyQuaternionsFlat(e,o,e,t,e,n),vn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Lh="\\[\\]\\.:\\/",nb=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",ib="[^"+Lh.replace("\\.","")+"]",sb=/((?:WC+[\/:])*)/.source.replace("WC",Dh),rb=/(WCOD+)?/.source.replace("WCOD",ib),ob=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),ab=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),cb=new RegExp("^"+sb+rb+ob+ab+"$"),lb=["material","materials","bones","map"],ph=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nb,"")}static parseTrackName(e){let t=cb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=ph;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Br,endingEnd:Br};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Km,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Jm:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Rh:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===$m;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Zm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=zr,s.endingEnd=zr):(e?s.endingStart=this.zeroSlopeAtStart?zr:Br:s.endingStart=ec,t?s.endingEnd=this.zeroSlopeAtEnd?zr:Br:s.endingEnd=ec)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},hb=new Float32Array(1),Tc=class extends ns{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let f=0;f!==r;++f){let d=s[f],u=d.name,p=h[u];if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,u));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new dh(Ot.create(n,u,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,u),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete f[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yc(new Float32Array(2),new Float32Array(2),1,hb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?oo.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Rh),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new mh(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?oo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Md=new ot,Sc=class{constructor(e,t,n=0,s=1/0){this.ray=new js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(Ed),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gh(e[s],this,n,t);return n.sort(Ed),n}};function Ed(i,e){return i.distance-e.distance}function gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gh(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ia=new P;function vi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ia.copy(e),ia[n]=0,ia.normalize();let l=.5*o/(o+a),h=1-ia.angleTo(i)/c;return Math.sign(ia[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Hc=class extends an{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new P,x=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/u)){case 0:p.set(1,0,0),d[m+0]=vi(p,c,"z","y",r,n),d[m+1]=1-vi(p,c,"y","z",r,t);break;case 1:p.set(-1,0,0),d[m+0]=1-vi(p,c,"z","y",r,n),d[m+1]=1-vi(p,c,"y","z",r,t);break;case 2:p.set(0,1,0),d[m+0]=1-vi(p,c,"x","z",r,e),d[m+1]=vi(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),d[m+0]=1-vi(p,c,"x","z",r,e),d[m+1]=1-vi(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),d[m+0]=1-vi(p,c,"x","y",r,e),d[m+1]=1-vi(p,c,"y","x",r,t);break;case 5:p.set(0,0,-1),d[m+0]=vi(p,c,"x","y",r,e),d[m+1]=1-vi(p,c,"y","x",r,t);break}}};function ho(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Et,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Kd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let p=Kd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Kd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Hh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,b=a.length;v<b;v++){let y=a[v],C=i.attributes[y];c[y]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let w=i.morphAttributes[y];w&&(l[y]||(l[y]=[]),w.forEach((S,A)=>{let E=new S.array.constructor(S.count*S.itemSize);l[y][A]=new S.constructor(E,S.itemSize,S.normalized)}))}let u=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),g=u*x;for(let v=0;v<r;v++){let b=n?n.getX(v):v,y="";for(let C=0,w=a.length;C<w;C++){let S=a[C],A=i.getAttribute(S),E=A.itemSize;for(let M=0;M<E;M++)y+=`${~~(A[f[M]](b)*x+g)},`}if(y in t)h.push(t[y]);else{for(let C=0,w=a.length;C<w;C++){let S=a[C],A=i.getAttribute(S),E=i.morphAttributes[S],M=A.itemSize,L=c[S],X=l[S];for(let D=0;D<M;D++){let G=f[D],Y=d[D];if(L[Y](o,A[G](b)),E)for(let V=0,ce=E.length;V<ce;V++)X[V][Y](o,E[V][G](b))}}t[y]=o,h.push(o),o++}}let m=i.clone();for(let v in i.attributes){let b=c[v];if(m.setAttribute(v,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),v in l)for(let y=0;y<l[v].length;y++){let C=l[v][y];m.morphAttributes[v][y]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return m.setIndex(h),m}function Nh(i,e){if(e===Hd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===na||e===Cc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===na)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var uo=class extends ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Fs.extractUrlBase(e);o=Fs.resolveURL(l,this.path)}else o=Fs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ep){try{o[Tt.KHR_BINARY_GLTF]=new sf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ff(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case Tt.KHR_MATERIALS_UNLIT:o[f]=new Oh;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[f]=new rf(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[f]=new of;break;case Tt.KHR_MESH_QUANTIZATION:o[f]=new af;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zh=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new _e(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Fn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Us(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Li(h),l.distance=f;break;case"spot":l=new Ec(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,hs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Oh=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}},Gh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],Fn),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],Fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Gt)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ef=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},tf=class{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,d,s.mode,s.filter).then(function(u){return u.buffer}):o.ready.then(function(){let u=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(u),h,f,d,s.mode,s.filter),u})})}else return null}},nf=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==bi.TRIANGLES&&l.mode!==bi.TRIANGLE_STRIP&&l.mode!==bi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],d=l[0].count,u=[];for(let p of f){let x=new ot,g=new P,m=new vn,v=new P(1,1,1),b=new Yo(p.geometry,p.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,x.compose(g,m,v));for(let y in c)if(y==="_COLOR_0"){let C=c[y];b.instanceColor=new Cs(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);qt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),u.push(b)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},ep="glTF",sa=12,$d={JSON:1313821514,BIN:5130562},sf=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-sa,r=new DataView(e,sa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===$d.JSON){let l=new Uint8Array(e,sa+o,a);this.content=n.decode(l)}else if(c===$d.BIN){let l=sa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=lf[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=lf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],u=fo[d.componentType];l[f]=u.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){s.decodeDracoFile(h,function(u){for(let p in u.attributes){let x=u.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}f(u)},a,l,Fn,d)})})}},of=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},af=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Nc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(n-t)/h,d=f*f,u=d*f,p=e*l,x=p-l,g=-2*u+3*d,m=u-d,v=1-g,b=m-d+f;for(let y=0;y!==a;y++){let C=o[x+y+a],w=o[x+y+c]*h,S=o[p+y+a],A=o[p+y]*h;r[y]=v*C+b*w+g*S+m*A}return r}},ub=new vn,cf=class extends Nc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ub.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jd={9728:Dn,9729:yn,9984:bh,9985:Uo,9986:Fr,9987:Ci},jd={33071:ji,33648:Vo,10497:Nn},Uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},db={CUBICSPLINE:void 0,LINEAR:Jr,STEP:$r},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ro({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function hs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xb(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bh(t.attributes):e=i.indices+":"+Bh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Bh(i.targets[n]);return e}function Bh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vb=new ot,ff=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new bc(this.options.manager):this.textureLoader=new _c(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ar(r,a,s),hs(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Fs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Uh[s.type],a=fo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Uh[s.type],l=fo[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,d=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(u&&u!==f){let m=Math.floor(d/u),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(v);b||(x=new l(a,m*u,s.count*u/h),b=new io(x,u/h),t.cache.add(v,b)),g=new Qs(b,c,d%u/h,p)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),g=new vt(x,c,p);if(s.sparse!==void 0){let m=Uh.SCALAR,v=fo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,C=new v(o[1],b,s.sparse.count*m),w=new l(o[2],y,s.sparse.count*c);a!==null&&(g=new vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,A=C.length;S<A;S++){let E=C[S];if(g.setX(E,w[S*c]),c>=2&&g.setY(E,w[S*c+1]),c>=3&&g.setZ(E,w[S*c+2]),c>=4&&g.setW(E,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jd[d.magFilter]||yn,h.minFilter=Jd[d.minFilter]||Ci,h.wrapS=jd[d.wrapS]||Nn,h.wrapT=jd[d.wrapT]||Nn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dn&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(d,u){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new bn(x);g.needsUpdate=!0,d(g)}),t.load(Fs.resolveURL(f,r.path),p,void 0,u)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),hs(f,o),f.userData.mimeType=o.mimeType||yb(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ir,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new nr,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ro}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Tt.KHR_MATERIALS_UNLIT]){let f=s[Tt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fn),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Gt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kt);let h=r.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==mt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mt){let f=r.emissiveFactor;a.emissive=new _e().setRGB(f[0],f[1],f[2],Fn)}return r.emissiveTexture!==void 0&&o!==mt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),hs(f,r),t.associations.set(f,{materials:e}),r.extensions&&ar(s,f,r),f})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Qd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=xb(l),f=s[h];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qd(new Et,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?pb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let u=0,p=h.length;u<p;u++){let x=h[u],g=o[u],m,v=l[u];if(g.mode===bi.TRIANGLES||g.mode===bi.TRIANGLE_STRIP||g.mode===bi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new er(x,v):new ee(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===bi.TRIANGLE_STRIP?m.geometry=Nh(m.geometry,Cc):g.mode===bi.TRIANGLE_FAN&&(m.geometry=Nh(m.geometry,na));else if(g.mode===bi.LINES)m=new fc(x,v);else if(g.mode===bi.LINE_STRIP)m=new Ps(x,v);else if(g.mode===bi.LINE_LOOP)m=new uc(x,v);else if(g.mode===bi.POINTS)m=new mi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),hs(m,r),g.extensions&&ar(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let u=0,p=f.length;u<p;u++)t.associations.set(f[u],{meshes:e,primitives:u});if(f.length===1)return r.extensions&&ar(s,f[0],r),f[0];let d=new Pe;r.extensions&&ar(s,d,r),t.associations.set(d,{meshes:e});for(let u=0,p=f.length;u<p;u++)d.add(f[u]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Gi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new As(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),hs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let d=new ot;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new tr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,d=s.channels.length;f<d;f++){let u=s.channels[f],p=s.samplers[u.sampler],x=u.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let d=f[0],u=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let v=0,b=d.length;v<b;v++){let y=d[v],C=u[v],w=p[v],S=x[v],A=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let E=n._createAnimationTracks(y,C,w,S,A);if(E)for(let M=0;M<E.length;M++)m.push(E[M])}return new oo(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],d=l[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,vb)});for(let u=0,p=f.length;u<p;u++)h.add(f[u]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new is:l.length>1?h=new Pe:l.length===1?h=l[0]:h=new qt,h!==l[0])for(let f=0,d=l.length;f<d;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),hs(h,r),r.extensions&&ar(n,h,r),r.matrix!==void 0){let f=new ot;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Pe;n.name&&(r.name=s.createUniqueName(n.name)),hs(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);let l=h=>{let f=new Map;for(let[d,u]of s.associations)(d instanceof Mn||d instanceof bn)&&f.set(d,u);return h.traverse(d=>{let u=s.associations.get(d);u!=null&&f.set(d,u)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Bs[r.path]===Bs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Bs[r.path]){case Bs.weights:l=os;break;case Bs.rotation:l=as;break;case Bs.position:case Bs.scale:l=cs;break;default:n.itemSize===1?l=os:l=cs;break}let h=s.interpolation!==void 0?db[s.interpolation]:Jr,f=this._getArrayFromAccessor(n);for(let d=0,u=c.length;d<u;d++){let p=new l(c[d]+"."+Bs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof as?cf:Nc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bb(i,e,t){let n=e.attributes,s=new ui;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=hf(fo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],u=d.min,p=d.max;if(u!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(p[2]))),d.normalized){let x=hf(fo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Rt.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Rt.workingColorSpace}" not supported.`),hs(i,e),bb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?mb(i,e.targets,t):i})}var uf={},np=new Set,Mb={kitten:.6,dino:.6},tp=3.2;async function ip(i=""){let e=new uo;await Promise.all(["kitten","dino"].map(async t=>{let n=await e.loadAsync(`models/char_${t}.glb${i}`),s=null;if(n.scene.traverse(l=>{l.isSkinnedMesh&&!s&&(s=l)}),!s)throw new Error("no skin in char_"+t);n.scene.updateMatrixWorld(!0);let r=s.skeleton,o=new Map(r.bones.map((l,h)=>[l,h])),a=[],c=(l,h)=>{let f=o.has(l);f&&a.push({name:l.name,parent:h,i:o.get(l),inverse:r.boneInverses[o.get(l)].clone(),rest:l.matrixWorld.clone(),pos:l.position.clone(),quat:l.quaternion.clone(),scale:l.scale.clone()});for(let d of l.children)c(d,f?l.name:h)};c(n.scene,null);for(let l of n.animations)for(let h of l.tracks)h.name="cb_"+h.name;uf[t]={geo:s.geometry,bones:a,bind:s.bindMatrix.clone(),clips:Object.fromEntries(n.animations.map(l=>[l.name,l]))}}))}function Uc(i,e,t=e){let n=i.clone();return n.wrapS=n.wrapT=Nn,n.repeat.set(e,t),n.needsUpdate=!0,n}var Fc=i=>!!uf[i];function Bc(i,e,t,n={}){let{geo:s,bones:r,bind:o,clips:a}=uf[i],{body:c,head:l}=e,h={head:l,tail_1:e.tail};e.arms.forEach((A,E)=>{h["arm_"+E]=A}),e.ears.forEach((A,E)=>{h["ear_"+E]=A}),e.feet.forEach((A,E)=>{h["foot_"+E]=A});let f={},d={},u={},p=new ot,x=(A,E)=>(E.decompose(A.position,A.quaternion,A.scale),A),g=(A,E)=>x(new Pe,p.copy(u[A]).invert().multiply(E)),m=new ot;for(let A of r){u[A.name]=A.rest;let E=f[A.name]=new is;E.name="cb_"+A.name,E.position.copy(A.pos),E.quaternion.copy(A.quat),E.scale.copy(A.scale),A.parent?d[A.parent].add(E):(x(E,A.rest),c.add(E)),d[A.name]=E;let M=h[A.name];if(!M)continue;let L=A.name.startsWith("ear"),X=L?new ot().compose(l.position,l.quaternion,l.scale):m,D=g(A.name,X);E.add(D),D.add(M),M.updateMatrix();let G=new ot().multiplyMatrices(X,M.matrix);M.add(d[A.name]=x(new is,G.invert().multiply(A.rest)))}let v={};for(let A of["hips","chest"]){d[A].add(v[A]=g(A,m));for(let E of n[A]||[])v[A].add(E)}let b=[],y=[];for(let A of r)b[A.i]=d[A.name],y[A.i]=A.inverse;let C=new er(s,t);C.name="skin",c.add(C),C.bind(new tr(b,y),o),C.boundingSphere=new Rn(new P(0,.75,0),1.6);let w=new Tc(c),S={};for(let A of["idle","walk"])S[A]=w.clipAction(a[A]),S[A].play(),S[A].setEffectiveWeight(A==="idle"?1:0);return e.neck=v.chest,e.rig={mixer:w,act:S,stride:Mb[i],phase:0,w:0,seed:i==="dino"?1.7:0,last:new P,parent:null,speed:0},np.add(e),e}function Eb(i,e,t,n){let s=i.rig;if(!s)return;let r=n>.12?1:0;s.w=t?s.w+(r-s.w)*(1-Math.exp(-t*10)):r,s.w<.001&&(s.w=0),s.phase=t?(s.phase+t*Math.min(tp,n/s.stride))%1:e*Math.min(tp,n/s.stride)%1;let{idle:o,walk:a}=s.act;o.time=(e+s.seed)%o.getClip().duration,a.time=s.phase*a.getClip().duration,o.setEffectiveWeight(1-s.w),a.setEffectiveWeight(s.w),s.mixer.update(0)}function sp(i,e){if(e>0)for(let t of np){let n=t.rig,s=t.root.parent;if(!s){n.parent=null;continue}let r=0;if(s===n.parent){let a=t.root.position.x-n.last.x,c=t.root.position.z-n.last.z;r=Math.hypot(a,c)/e/t.root.scale.x,r>12&&(r=0)}n.parent=s,n.last.copy(t.root.position),n.speed+=(r-n.speed)*(1-Math.exp(-e*14));let o=!0;for(let a=t.root;a&&o;a=a.parent)o=a.visible;o&&Eb(t,i,e,n.speed)}}var ii={fur:16772562,belly:16776435,back:16173463,stripe:15312493,inner:16749732,nose:15561091,bow:16746164,bowDark:15754394,collar:16751814,bell:16765527};var zc=null;function _b(){if(zc)return zc;let i=(a,c,l,h=1,f=1,d=!0)=>{let u=document.createElement("canvas");u.width=a,u.height=c,l(u.getContext("2d"),a,c);let p=new Pi(u);return d&&(p.wrapS=p.wrapT=Nn,p.repeat.set(h,f)),p.colorSpace=Gt,p},e=11,t=()=>(e=e*16807%2147483647)/2147483647,n=(a,c,l)=>{a.fillStyle="#f7f7f7",a.fillRect(0,0,c,l),a.lineCap="round";for(let h=0;h<2200;h++){let f=t()*c,d=t()*l,u=Math.PI/2+(t()-.5)*.9,p=3+t()*5,x=232+t()*23|0;a.strokeStyle=`rgb(${x},${x},${x})`,a.lineWidth=1+t()*1.4,a.beginPath(),a.moveTo(f,d),a.lineTo(f+Math.cos(u)*p,d+Math.sin(u)*p),a.stroke()}},s=(a,c,l)=>(h,f)=>{let d=f/2,u=(v,b,y,C,w=0)=>{h.beginPath(),h.ellipse(v,b,y,C,w,0,Math.PI*2),h.fill()};h.fillStyle=l,u(d,d,d-2,d-2);let p=h.createLinearGradient(0,f*.18,0,f*.95);p.addColorStop(0,a),p.addColorStop(1,c),h.fillStyle=p,u(d,d+f*.07,f*.37,f*.38),h.fillStyle=l,u(d,d+f*.02,f*.19,f*.22),h.fillStyle="rgba(255,255,255,0.45)",u(d,f*.8,f*.2,f*.07),h.fillStyle="#ffffff",u(f*.67,f*.32,f*.15,f*.17,-.5),u(f*.33,f*.72,f*.07,f*.07);let x=f*.3,g=f*.34,m=f*.085;h.beginPath();for(let v=0;v<8;v++){let b=v/8*Math.PI*2,y=v%2?m*.28:m;h.lineTo(x+Math.cos(b)*y,g+Math.sin(b)*y)}h.closePath(),h.fill()},r=a=>{let c=(h,f,d,u,p)=>{a.fillStyle=h,a.beginPath(),a.ellipse(f,d,u,p,0,0,Math.PI*2),a.fill()},l=a.createLinearGradient(0,24,0,118);l.addColorStop(0,"#342755"),l.addColorStop(.46,"#627ac2"),l.addColorStop(1,"#8ae5ef"),c("#35233b",64,64,63,63),c(l,64,69,55,51),a.fillStyle="#1e1937",a.beginPath(),a.moveTo(64,12),a.bezierCurveTo(32,21,29,96,64,108),a.bezierCurveTo(99,96,96,21,64,12),a.fill(),c("rgba(255,255,255,0.42)",65,110,13,4),c("#ffffff",42,39,17,18),c("#ffffff",97,88,8,8),a.beginPath();for(let h=0;h<8;h++){let f=h*Math.PI/4,d=h%2?3:10;a.lineTo(87+d*Math.cos(f),34+d*Math.sin(f))}a.fill()},o=(a,c,l)=>{a.fillStyle="#ffffff",a.fillRect(0,0,c,l);let h=a.createLinearGradient(0,10,0,110);h.addColorStop(0,"#ffffff"),h.addColorStop(.48,"#f4c69c"),h.addColorStop(1,"#ffe7ca"),a.fillStyle=h;for(let f of[-1,0,1])for(let d of[c/4,3*c/4]){let u=f?78:94;a.beginPath(),a.moveTo(d+f*24-9,0),a.bezierCurveTo(d+f*20-6,39,d+f*11-3,u,d+f*11,u),a.bezierCurveTo(d+f*11+3,u,d+f*20+6,39,d+f*24+9,0),a.fill()}};return zc={fur:i(256,256,n,6,3),furFine:i(256,256,n,3,1.5),kittenEye:i(128,128,r,1,1,!1),tabby:i(256,256,o,1,1,!1),blush:i(64,64,a=>{let c=a.createRadialGradient(32,32,6,32,32,32);c.addColorStop(0,"#ffffff"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(0,0,64,64)},1,1,!1),ponyEye:i(128,128,s("#4a2f7a","#d6a8ff","#251a3a"),1,1,!1)},zc}var rp=(i,e,t,n)=>i.z+e.z*Math.sqrt(Math.max(0,1-((t-i.x)/e.x)**2-((n-i.y)/e.y)**2)),wb=(i,e,t)=>new P((t.x-i.x)/e.x**2,(t.y-i.y)/e.y**2,(t.z-i.z)/e.z**2).normalize(),Tb=new P(0,0,1);function Oc(i,e,t,n,s,r=.01){let o=new P(n,s,rp(e,t,n,s)),a=wb(e,t,o);return i.position.copy(o).addScaledVector(a,r),i.quaternion.setFromUnitVectors(Tb,a),i}function si(i,e){let t=new Pe;e(t),t.updateMatrixWorld(!0);let n=[];return t.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(s.matrixWorld);for(let o of Object.keys(r.attributes))["position","normal","uv","color"].includes(o)||r.deleteAttribute(o);n.push(r)}),new ee(ho(n,!1),i)}function pf(i,e,t=.5,n=28){let s=new En(1,n),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*i,c=r.getY(o)*e;r.setXYZ(o,a,c,-(a*a+c*c)/(2*t))}return s}function zs(i,e){let t=i.attributes.position,n=new _e,s=new Float32Array(t.count*3);for(let r=0;r<t.count;r++)e(n,t.getX(r),t.getY(r),t.getZ(r)),n.toArray(s,r*3);return i.setAttribute("color",new vt(s,3)),i}function df(i,e,t,n,s,r,o=0){let a=new Ii(i,e,t,n,!1),c=a.attributes.position,l=new P,h=new P,f=r?new Float32Array(c.count*3):null,d=new _e,u=e-o;for(let p=0;p<=e;p++){let x=Math.min(p,u),g=x/e,m=t*s(g),v=p>u?(p-u)/o*Math.PI/2:0;i.getPointAt(g,h),h.addScaledVector(a.tangents[x],m*Math.sin(v)),r&&r(g,d);for(let b=0;b<=n;b++){let y=p*(n+1)+b;l.fromBufferAttribute(a.attributes.normal,x*(n+1)+b),l.multiplyScalar(m*Math.cos(v)).add(h),c.setXYZ(y,l.x,l.y,l.z),f&&d.toArray(f,y*3)}}return f&&a.setAttribute("color",new vt(f,3)),a.computeVertexNormals(),a}function Sb(i,e,t,{x:n,y:s,rx:r,ry:o,tex:a,lash:c=!0,line:l=2760499,disc:h=pf(r,o,t.x)}){let f=new mt({color:l}),d=new mt({map:a,transparent:!0,alphaTest:.5,side:kt}),u=c&&new $t(1,.13,5,18,Math.PI*.86),p=new $t(r*.8,r*.17,6,16,Math.PI),x=c&&new Wn(r*.16,r*.5,5);return[-1,1].map(g=>{let m=new Pe;Oc(m,e,t,g*n,s,.006);let v=new Pe,b=new ee(h,d);v.add(b),c&&v.add(si(f,w=>{let S=new ee(u,f);S.scale.set(r*1.02,o*1.02,r*.5),S.rotation.z=Math.PI*.07,S.position.z=.004,w.add(S);for(let[A,E]of[[.42,1],[.2,.8]]){let M=new ee(x,f);M.scale.setScalar(E);let L=A*Math.PI;M.position.set(g*Math.cos(L)*r*1.08,Math.sin(L)*o*1.05,.004),M.rotation.z=-g*(Math.PI/2-L)-g*.5,w.add(M)}}));let y=new ee(p,f);y.position.y=-o*.25,y.scale.set(1,.9,.4);let C=new ee(p,f);return C.rotation.z=Math.PI,C.position.y=o*.2,C.scale.set(1,.7,.4),m.add(v,y,C),i.add(m),{g:m,open:v,happy:y,sleep:C}})}function Rb(i){return e=>{for(let t of i){t.open.visible=e==="open"||e==="half"||e==="wide",t.happy.visible=e==="happy",t.sleep.visible=e==="sleep";let n=e==="wide"?1.18:1;t.open.scale.set(n,e==="half"?.5:n,1),t.open.position.y=e==="half"?-.02:0}}}function op({toon:i,outlined:e}){let t=_b(),n=Fc("kitten"),{smoothstep:s}=Gi,r=new _e(ii.fur),o=new _e(ii.belly),a=new _e(ii.back),c=i(16777215,{vertexColors:!0,map:t.furFine,bumpMap:t.furFine,bumpScale:.16}),l=i(ii.fur,{map:t.furFine}),h=i(ii.belly,{map:t.furFine}),f=(fe,de,We=.022)=>e(new ee(fe,de),We),d=new Pe,u=new Pe;d.add(u);let p=zs(new Qe(1,28,18),(fe,de,We,j)=>{let Me=j-.38*Math.abs(de)+.18*We*We;fe.copy(a).lerp(r,s(j,-.85,.62)).lerp(o,s(Me,.37,.65))}),x=p.attributes.position;for(let fe=0;fe<x.count;fe++){let de=x.getY(fe);x.setX(fe,x.getX(fe)*(1-.17*de)),x.setZ(fe,x.getZ(fe)*(1-.1*de)+.09*de)}p.computeVertexNormals();let g=f(p,c,.026);g.scale.set(.392,.39,.413),g.position.set(0,.402,0),n||u.add(g);let m=(fe,de,We,j)=>fe.copy(a).lerp(r,s(j-We*.4,-.7,.5)),v=zs(new Qe(1,14,10),m),b=zs(new Qe(1,10,7),m);n||u.add(e(si(c,fe=>{for(let de of[-1,1]){let We=new ee(v);We.scale.set(.173,.201,.225),We.position.set(de*.268,.219,-.069),We.rotation.z=-de*.22,fe.add(We);let j=new ee(b);j.scale.set(.112,.119,.117),j.position.set(de*.33,.517,.114),fe.add(j)}}),.007));let y=zs(new Qe(1,14,8),(fe,de,We,j)=>fe.copy(r).lerp(o,s(j,-.55,.7))),C=new Qe(1,8,5),w=new xi(.085,.14,3,10),S=[-1,1].map(fe=>{let de=new Pe;de.position.set(fe*.2,.06,.17);let We=f(y,c,.025);We.scale.set(.145,.097,.168),We.position.set(fe*.015,.037,.045),n||de.add(We),n||de.add(e(si(h,Me=>{for(let rn of[-1,0,1]){let en=new ee(C);en.scale.set(.058,.064,.071),en.position.set(fe*.015+rn*.073,.012,.17-Math.abs(rn)*.022),Me.add(en)}}),.003));let j=n?new Pe:f(w,l,.018);return j.position.set(0,.13,-.06),j.rotation.x=.35,j.visible=!1,de.add(j),de.userData={leg:j,rest:de.position.clone()},u.add(de),de}),A=zs(new Qe(1,14,10),(fe,de,We)=>fe.copy(r).lerp(o,1-s(We,-.44,.16))),E=i(ii.inner),M=si(E,fe=>{let de=new ee(C);de.scale.set(.047,.037,.02),de.position.set(0,-.033,.106),fe.add(de);let We=new Qe(1,7,4);for(let j of[-1,0,1]){let Me=new ee(We);Me.scale.set(.018,.023,.016),Me.position.set(j*.047,.044-Math.abs(j)*.015,.107-Math.abs(j)*.009),Me.rotation.z=-j*.35,fe.add(Me)}}),L=[-1,1].map(fe=>{let de=new Pe;de.position.set(fe*.37,.56,.12);let We=f(A,c,.03);We.scale.set(.111,.155,.112),We.position.set(fe*.009,-.118,.066);let j=M.clone();return j.position.copy(We.position),n||de.add(We,j),de.rotation.z=fe*.3,u.add(de),de}),X=L[1],D=f(new $t(.35,.04,6,28),i(ii.collar),.01);D.rotation.x=Math.PI/2+.12,D.scale.set(1.04,1,1),D.position.set(0,.68,.02),u.add(D);let G=new Pe;G.position.set(0,.665,.39);let Y=i(ii.bell,{emissive:3811840}),V=f(new Qe(.062,12,8),Y,.006);V.position.y=-.065;let ce=new ee(new $t(.022,.009,5,10),Y);ce.position.y=-.002;let Z=new ee(new an(.075,.01,.02),new mt({color:7031312}));Z.position.set(0,-.085,.05),Z.rotation.x=-.6;let ae=new ee(new Qe(.012,6,4),Z.material);ae.position.set(0,-.1,.045),G.add(V,ce,Z,ae),u.add(G);let xe=new Pe;xe.position.set(0,.24,-.34);let Ne=new Un([new P(0,.035,.105),new P(.095,-.003,-.126),new P(.37,-.035,-.265),new P(.63,.03,-.292),new P(.753,.23,-.222),new P(.75,.43,-.108),new P(.68,.61,-.095),new P(.718,.75,-.173),new P(.842,.82,-.315)]),tt=new _e(ii.stripe),se=df(Ne,44,.12,12,fe=>.84+.24*Math.sin(Math.PI*fe)-.23*fe,(fe,de)=>{let We=Math.min(Math.abs(fe-.4),Math.abs(fe-.59),Math.abs(fe-.77));de.copy(a).lerp(r,.45).lerp(tt,1-s(We,.022,.062)),de.lerp(o,s(fe,.82,.895))},4);n||xe.add(f(se,c,.008)),u.add(xe);let pe=new Pe;pe.position.y=.98,u.add(pe);let qe=new P(0,0,0),ve=new P(.56,.48,.5),Ke=(fe,de)=>1+.145*s(Math.abs(fe),.38,.96)*s(-de,-.1,.45),Je=zs(new Qe(1,36,24),(fe,de,We,j)=>{let Me=j-.52*We-.36*Math.abs(de);fe.copy(a).lerp(r,s(Me,-.81,.69)).lerp(o,s(Me,.83,1.14))}),je=Je.attributes.position;for(let fe=0;fe<je.count;fe++)je.setX(fe,je.getX(fe)*Ke(je.getX(fe),je.getY(fe)));Je.computeVertexNormals();let gt=i(16777215,{vertexColors:!0,map:t.tabby,bumpMap:t.fur,bumpScale:.16}),le=f(Je,gt,.024);le.scale.copy(ve),n||pe.add(le);let ge=(fe,de)=>{let We=new Qe(1,fe,de),j=We.attributes.position;for(let Me=0;Me<j.count;Me++){let rn=.92-.57*j.getY(Me);j.setXYZ(Me,j.getX(Me)*rn,j.getY(Me),j.getZ(Me)*rn)}return We.computeVertexNormals(),We},I=ge(7,5),ke=(fe,de,We,j,Me,rn,en)=>{let jn=new ee(I);jn.position.set(de,We,j),jn.scale.set(Me,rn,Me*.75),jn.rotation.z=en,fe.add(jn)};n||pe.add(e(si(l,fe=>{for(let de of[-1,1])ke(fe,de*.529,-.124,.137,.086,.119,-de*1.48),ke(fe,de*.482,-.206,.121,.08,.124,-de*2.09);ke(fe,-.047,.462,.04,.042,.074,-.54),ke(fe,.008,.464,.044,.038,.056,-.91)}),.005));let me=zs(ge(14,10),(fe,de,We,j)=>fe.copy(r).lerp(a,s(We-.36*j,-.45,.86))),Fe=new _e(ii.inner),Se=new _e(16767693),rt=zs(ge(12,8),(fe,de,We)=>fe.copy(Se).lerp(Fe,s(We,-.86,.35))),Be=[-1,1].map(fe=>{let de=new Pe;de.position.set(fe*.3,.33,0),de.rotation.z=-fe*.3;let We=f(me,c,.045);We.scale.set(.192,.224,.132),We.position.set(fe*.065,.072,.023);let j=new ee(rt,c);j.scale.set(.134,.161,.065),j.position.set(fe*.065,.066,.096),j.rotation.x=-.14;let Me=si(h,rn=>{ke(rn,fe*.098,-.007,.168,.038,.09,-fe*.15),ke(rn,fe*.058,-.006,.177,.036,.063,fe*.38)});return n||de.add(We,j,Me),pe.add(de),de}),R=new Pe;R.position.set(.02,.05,.075),R.rotation.set(-.15,.1,.35),Be[0].add(R);let _=new Pe;_.position.set(-.085,.035,.226),_.rotation.set(-.525,-.32,.08),Be[0].add(_),R.attach(_);let k=i(ii.bow),te=i(ii.bowDark),ue=new Qe(1,12,8);_.add(e(si(k,fe=>{for(let de of[-1,1]){let We=new ee(ue);We.scale.set(.1,.07,.045),We.position.set(de*.085,.012,0),We.rotation.z=de*.28;let j=new ee(new Qe(1,8,6));j.scale.set(.022,.055,.012),j.position.set(de*.035,-.06,-.005),j.rotation.z=de*.35,fe.add(We,j)}}),.014)),_.add(e(si(te,fe=>{for(let We of[-1,1]){let j=new ee(C);j.scale.set(.04,.03,.02),j.position.set(We*.05,.004,.035),fe.add(j)}let de=new ee(new Qe(1,10,8));de.scale.set(.044,.044,.078),de.position.z=-.013,fe.add(de)}),.012)),_.add(si(i(16777215),fe=>{for(let[de,We]of[[-.11,.03],[-.07,-.02],[.08,.035],[.12,-.01]]){let j=new ee(new En(.011,8));j.position.set(de,We,.046),fe.add(j)}}));let re=.117,z=.123,q=pf(re,z,ve.x,36),ne=q.attributes.position;for(let fe=0;fe<ne.count;fe++)ne.setZ(fe,ne.getZ(fe)+ne.getY(fe)**2*.6);let be=Sb(pe,qe,ve,{x:.205,y:-.035,rx:re,ry:z,tex:t.kittenEye,lash:!1,disc:q});be.forEach((fe,de)=>{fe.open.rotation.z=de?.12:-.12});let ie=new mt({map:t.blush,color:16741774,transparent:!0,opacity:.55,depthWrite:!1}),Ae=pf(.119,.071,.5,20),Re=[-1,1].map(fe=>{let de=new ee(Ae,ie);return Oc(de,qe,ve,fe*.34,-.15,.016),de.position.x*=Ke(de.position.x/ve.x,de.position.y/ve.y),pe.add(de),de}),$e=new mt({color:12224624});pe.add(si($e,fe=>{for(let de of[-1,1])for(let We of[-1,0,1]){let j=new so(new P(de*.39,-.149+We*.037,.31),new P(de*.55,-.113+We*.073,.32),new P(de*(.723-We*We*.029),-.152+We*.116,.194));fe.add(new ee(df(j,7,.0052,4,Me=>1-.72*Me*Me)))}}));let we=new Pe;Oc(we,qe,ve,0,-.15,.006),pe.add(we);let at=new P(.048,-.007,-.01),st=new P(.083,.065,.054);we.add(si(h,fe=>{let de=new Qe(1,12,8);for(let We of[-1,1]){let j=new ee(de);j.scale.copy(st),j.position.copy(at),j.position.x*=We,fe.add(j)}})),we.add(si($e,fe=>{let de=new Qe(.006,5,4);for(let We of[-1,1])for(let[j,Me]of[[.07,.017],[.1,.006],[.083,-.009]]){let rn=new ee(de);rn.position.set(We*j,Me,rp(at,st,j,Me)),fe.add(rn)}}));let pt=new ee(ge(12,8),i(ii.nose));pt.rotation.z=Math.PI,pt.scale.set(.036,.025,.023),pt.position.set(0,.044,.04),we.add(pt);let F=new mt({color:6502213});we.add(si(F,fe=>{let de=new ee(new cn(.006,.007,.033,6));de.position.set(0,.014,.041),fe.add(de);for(let We of[-1,1]){let j=new Ko(new P(0,0,.04),new P(We*.013,-.029,.046),new P(We*.055,-.04,.046),new P(We*.071,-.01,.044));fe.add(new ee(df(j,9,.008,5,Me=>1-.44*Me**4)))}}));let He=new Qe(.05,10,8);He.scale(1,1.15,.35);let J=new ee(He,new mt({color:10108498}));J.position.set(0,-.056,.042),J.visible=!1,we.add(J);let oe=new Pe,Ge=f(new Wn(.28,.56,14),i(12166911),.025);Ge.position.y=.26;let ze=f(new Qe(.08,10,8),i(16777215),.02);ze.position.set(0,.56,0);let ct=f(new $t(.27,.05,6,18),i(16777215),.02);ct.rotation.x=Math.PI/2,oe.add(Ge,ze,ct),oe.position.set(.06,.36,-.06),oe.rotation.z=-.4,oe.visible=!1,pe.add(oe);let Dt=new ee(new Qe(.09,14,10),new Ls({color:12576511,transparent:!0,opacity:.7}));Oc(Dt,qe,ve,.1,-.12,.09),Dt.visible=!1,pe.add(Dt);let Mt=new Pe,dt=new ee(new Qe(.05,10,8),i(10475775)),sn=new ee(new Wn(.05,.08,10),i(10475775));sn.position.y=.05,Mt.add(dt,sn),Mt.position.set(.44,.2,.22),Mt.visible=!1,pe.add(Mt);let hn=Rb(be);hn("open");let Vi={root:d,body:u,head:pe,eyes:be,arms:L,ears:Be,tail:xe,feet:S,blush:Re,blushMat:ie,mouth:we,yawn:J,cap:oe,bubble:Dt,sweat:Mt,setEyes:hn,height:1.5,bow:R,bell:G,paw:X};if(n){let fe=Uc(t.furFine,.69);Bc("kitten",Vi,i(16777215,{vertexColors:!0,map:fe,bumpMap:fe,bumpScale:.16}),{chest:[D,G]})}return d.traverse(fe=>{fe.userData.what="pet"}),Vi}var kc=Math.PI*2,po={back:new _e(11783039),front:new _e(14215583),belly:16776174,spine:5274947,seam:6322240,nostril:7440716},Gc;function Ab(){if(Gc)return Gc;let i=(u,p,x,g=1)=>{let m=document.createElement("canvas");m.width=u,m.height=p,x(m.getContext("2d"),u,p);let v=new Pi(m);return v.colorSpace=Gt,g>1&&(v.wrapS=Nn,v.repeat.x=g),v},e=7,t=()=>(e=e*16807%2147483647)/2147483647,s=i(256,128,(u,p,x)=>{u.fillStyle="#f6f6f6",u.fillRect(0,0,p,x);for(let g=0;g<p*x/8;g++){let m=t()*p,v=t()*x;u.strokeStyle=t()<.5?"rgba(94,87,55,.085)":"rgba(255,255,255,.8)",u.lineWidth=.65+t(),u.beginPath(),u.moveTo(m,v),u.lineTo(m+t()*3-1,v+1+t()*3),u.stroke()}}),r=(u,p,x,g=!1)=>{u.fillStyle=g?"#f6f6f6":"#eeeeee",u.fillRect(0,0,p,x),u.lineCap="round";let m=12;for(let v=0;v<p*x/(g?10:7);v++){let b=t()*p-m,y=t()*x-m,C=g?2.4+t()*2.5:4+t()*5,w=g?t()*kc:(t()-.5)*1.6+(t()<.5?0:Math.PI),S=g?.6+t()*.8:.22+t()*.41,A=t()<(g?.65:.5);u.strokeStyle=A?"rgba(255,255,255,.68)":"rgba(210,210,210,.48)",u.lineWidth=(g?1.7:1)+t()*1.5;for(let E=b;E<p+m;E+=p)for(let M=y;M<x+m;M+=x)u.beginPath(),u.arc(E,M,C,w-S,w+S),u.stroke()}},o=i(256,128,r),a=i(1024,512,(u,p,x)=>{u.fillStyle=u.createPattern(o.image,"repeat"),u.fillRect(0,0,p,x);for(let g of[.06,.44,.75]){u.save(),u.translate(p*g,0),u.fillStyle="rgba(91,85,48,.08)",u.fillRect(-2,0,4,x),u.fillStyle="rgba(91,85,48,.18)",u.fillRect(-.75,0,1.5,x),u.fillStyle="#fff";for(let m=0;m<x;m+=8)u.fillRect(2,m,1.6,5);u.restore()}}),c=i(256,256,(u,p,x)=>{r(u,p,x,!0),u.translate(128,128);let g=u.createRadialGradient(0,0,91,0,0,128);g.addColorStop(0,"rgba(164,128,69,0)"),g.addColorStop(1,"rgba(164,128,69,.26)"),u.fillStyle=g,u.fillRect(-128,-128,p,x);let m=u.createLinearGradient(0,-88,0,-20);m.addColorStop(0,"rgba(158,98,33,.46)"),m.addColorStop(1,"rgba(158,98,33,0)"),u.fillStyle=m,u.fillRect(-128,-128,p,x),u.setLineDash([7,5]),u.lineCap="round";for(let[v,b]of[[117,"rgba(147,112,61,.48)"],[115,"#fff"]])u.beginPath(),u.arc(0,0,v,0,kc),u.lineWidth=2,u.strokeStyle=b,u.stroke()}),l=i(128,128,(u,p,x)=>{let g=u.createLinearGradient(0,0,0,x);for(let[m,v]of[[0,"#f1ba26"],[.12,"#ffda4b"],[.155,"#ffe575"],[.21,"#f6c736"],[.4,"#cb891d"],[.7,"#ce8816"],[.83,"#e39c14"],[1,"#f1ba26"]])g.addColorStop(m,v);u.fillStyle=g,u.fillRect(0,0,p,x);for(let[m,v,b]of[[0,5,"rgba(164,90,0,.20)"],[4,3,"rgba(255,254,210,.29)"]]){u.beginPath();for(let y=m-48;y<=p+16;y+=16)u.moveTo(y,0),u.lineTo(y+32,x);u.lineWidth=v,u.strokeStyle=b,u.stroke()}},13),h=i(64,64,u=>{let p=u.createRadialGradient(32,32,6,32,32,32);p.addColorStop(0,"#fff"),p.addColorStop(.65,"#ffffffe6"),p.addColorStop(1,"#ffffff00"),u.fillStyle=p,u.fillRect(0,0,64,64)}),f=(u,p,x,g=0)=>i(256,208,(m,v,b)=>{let y=(S,A,E,M,L)=>{m.fillStyle=L,m.beginPath(),m.ellipse(S,A,E,M,0,0,kc),m.fill()},C=(S,A)=>{m.strokeStyle=S,m.lineWidth=A,m.stroke()};m.fillStyle="#3e682e",m.fillRect(0,0,v,b),y(128,103,120,96,"#5a813f"),y(128,105,116,92,"#365929"),m.save();let w=m.createLinearGradient(0,10,0,200);if(w.addColorStop(0,"#80a64e"),w.addColorStop(.38,"#95b95d"),w.addColorStop(1,"#739747"),y(128,104,111,87,w),m.clip(),m.lineCap="round",g)m.beginPath(),m.moveTo(60,104+g*21),m.quadraticCurveTo(128,104-g*64,196,104+g*21),C("#3b5c2c",15),C("#293e23",9);else{let S=(E,M)=>{m.moveTo(8,E+M),m.quadraticCurveTo(128,E-M,248,E+M)};m.save(),m.beginPath(),S(u,10),m.lineTo(248,p+12),m.quadraticCurveTo(128,p-12,8,p+12),m.closePath(),m.fillStyle="#fffef5",m.fill(),m.clip();let A=(u+p)/2;y(102,A,x,x*1.09,"#282926"),y(102,A+x*.61,x*.55,x*.23,"#464237"),y(102-x*.29,A-x*.35,x*.27,x*.27,"#fff"),m.restore(),m.beginPath(),S(u,10),S(p,12),C("#55793c",4),m.setLineDash([5,5]),m.beginPath(),S(u-7,10),S(p+7,12),C("#b1c87b",2)}m.restore(),m.globalCompositeOperation="multiply",m.drawImage(s.image,0,0,v,b)}),d={open:f(94,138,20),half:f(114,142,17),wide:f(38,170,31),happy:f(0,0,0,1),sleep:f(0,0,0,-1)};return Gc={felt:s,fur:o,panels:a,patch:c,rib:l,cheek:h,eyes:d},Gc}function ra(i,e,t){let n=new Qe(1,i,e),s=n.attributes.position,r=new P,o=new P,a=new _e,c=new vt(new Float32Array(s.count*3),3);for(let l=0;l<s.count;l++)r.fromBufferAttribute(s,l),a.lerpColors(po.back,po.front,(r.z+1)/2),t(r,a,o.copy(r)),o.normalize(),n.attributes.normal.setXYZ(l,o.x,o.y,o.z),s.setXYZ(l,r.x,r.y,r.z),c.setXYZ(l,a.r,a.g,a.b);return n.setAttribute("color",c),n}function ap(i,e,t){let n=[],s=[],r=[],o=(c,l,h)=>{let f=t(c,l,h);n.push(f.x,f.y,f.z),s.push((c+1)/2,(l+1)/2)};o(0,0,e[0][1]);for(let c=1;c<e.length;c++){let[l,h]=e[c],f=1+(c-1)*i;for(let d=0;d<i;d++){let u=kc*d/i;o(l*Math.cos(u),l*Math.sin(u),h);let p=f+d,x=f+(d+1)%i;c===1?r.push(0,p,x):r.push(p-i,p,x,p-i,x,x-i)}}let a=new Et;return a.setIndex(r),a.setAttribute("position",new it(n,3)),a.setAttribute("uv",new it(s,2)),a.computeVertexNormals(),a}var cp=(i,e,t,n)=>i.z+e.z*Math.sqrt(Math.max(0,1-((t-i.x)/e.x)**2-((n-i.y)/e.y)**2)),lp=(i,e,t)=>new P((t.x-i.x)/e.x**2,(t.y-i.y)/e.y**2,(t.z-i.z)/e.z**2).normalize(),Cb=new P(0,0,1);function Vc(i,e,t,n,s,r=.03){let o=new P(n,s,cp(e,t,n,s)),a=lp(e,t,o);return i.position.copy(o).addScaledVector(a,r),i.quaternion.setFromUnitVectors(Cb,a),i}function hp({toon:i,outlined:e}){let t=Ab(),n=Fc("dino"),s=i(16777215,{map:t.felt,vertexColors:!0}),r=(z,q,ne=!1)=>i(z,{map:q,vertexColors:ne,bumpMap:q,bumpScale:.24}),o=r(16777215,t.fur,!0),a=r(16777215,t.panels,!0),c=(z,q=o,ne=.018)=>e(new ee(z,q),ne),l=z=>new mt({color:z}),h=new Pe,f=new Pe;h.add(f);let d=new P(0,.436,0),u=new P(.544,.414,.492),p=new P(0,.05,.01),x=new P(.5,.47,.47),g=z=>1-.085*z-.032*z*z,m=(z,q,ne,be)=>{if(n)return;let ie=ra(44,28,(Re,$e,we)=>{let at=be?Gi.smoothstep(-Re.y,.28,.72):Gi.smoothstep(Re.y,-.05,.31);if($e.multiplyScalar(1-.36*at),be&&Re.z>0){let He=((Math.abs(Re.x)-.26)/.31)**2+((Re.y-.44)/.24)**2;$e.multiplyScalar(.78+.22*Gi.smoothstep(He,.45,1.7))}let st=g(Re.y);we.y=Re.y*st+(1-Re.y*Re.y)*(.085+.064*Re.y),Re.x*=st,Re.z*=st;let pt=1-Gi.smoothstep(Re.z,.1,.46),F=.006*Math.sin(9*Re.x+9*Re.y+6*Re.z+(be?0:2))+.004*Math.sin(11*Re.x-14*Re.y+16*Re.z)+.003*Math.sin(21*Re.x+24*Re.y-11*Re.z);Re.addScaledVector(we,pt*F)}),Ae=c(ie,a,.02);Ae.scale.copy(ne),Ae.position.copy(q),z.add(Ae)};m(f,d,u,!1);let v=new Pe;v.position.y=.95,f.add(v),m(v,p,x,!0);let b=(z,q,ne,be)=>{let ie=(be-z.y)/q.y,Ae=g(ie);return z.z+q.z*Math.sqrt(Math.max(0,Ae*Ae*(1-ie*ie)-(ne/q.x)**2))},y=ap(36,[[0,.034],[.28,.033],[.55,.028],[.78,.02],[.91,.014],[.975,.009],[1,-.005]],(z,q,ne)=>{let be=z*(.324-.015*q),ie=.352+q*.279;return new P(be,ie,b(d,u,be,ie)+ne)}),C=new ee(y,r(po.belly,t.patch));f.add(C);let w=c(new $t(.504,.11,16,56),i(16777215,{map:t.rib}),.01);w.rotation.set(Math.PI/2+.062,.04,0),w.scale.set(1.025,.976,.97),w.position.set(0,.64,0),f.add(w);let S=ra(20,12,(z,q)=>{z.y<-.85?(z.x*=1.23,z.z*=1.23,q.setHex(16772540)):z.y<-.65?(z.x*=1.09,z.z*=1.09,z.y=-.59,q.setHex(15385987)):z.y<-.48&&(z.x*=.92,z.z*=.92,q.setHex(10925674)),z.y<0?z.y*=.5:q.multiplyScalar(1-.18*z.y),z.z+=.2}),A=[-1,1].map(z=>{let q=n?new Pe:c(S);return n||q.scale.set(.17,.14,.211),q.position.set(z*.22,.07,.24),n||(q.rotation.y=z*.12),f.add(q),q}),E=new Qe(1,10,6),M=r(13755803,t.fur),L=[-1,1].map(z=>{let q=new Pe;q.position.set(z*.44,.5,.1);let ne=c(ra(16,12,(ie,Ae)=>{let Re=1-.24*ie.y-.15*Math.exp(-((ie.y-.24)**2)*14);ie.x=ie.x*Re+z*(.1*(1-ie.y*ie.y)+.23*ie.y),ie.z*=Re,Ae.multiplyScalar(1-.3*Gi.smoothstep(ie.y,-.3,.75))}));ne.scale.set(.122,.18,.125),ne.position.set(z*.017,-.124,.133),ne.rotation.x=-.54;let be=c(E,M);return be.scale.set(.058,.068,.062),be.position.set(-z*.051,-.155,.249),n||q.add(ne,be),q.rotation.z=z*.35,f.add(q),q}),X=ra(16,6,(z,q)=>{q.setHex(po.spine).multiplyScalar(.7+.42*Math.abs(z.y)),z.y*=1.26-.26*z.y*z.y}).rotateZ(Math.PI/2),D=(z,q,ne,be)=>{if(n)return;let ie=c(X,s,.024);ie.scale.set(be*.48,be,be),ie.position.set(0,q,ne),z.add(ie)};for(let[z,q]of[[-.09,.064],[.22,.076],[.56,.081],[.9,.081],[1.23,.078],[1.54,.074],[1.82,.068]]){let ne=Math.cos(z);D(v,p.y+(x.y+.009)*ne,p.z-(x.z*g(ne)+.009)*Math.sin(z),q)}for(let[z,q]of[[.492,.065],[.369,.06]])D(f,z,-b(d,u,0,z)-.008,q);let G=new Pe;G.position.set(0,.2,-.36);let Y=z=>.94-.5*z,V=z=>-.042-.059*z+.064*z*z,ce=c(ra(18,12,(z,q,ne)=>{let be=z.y;ne.y=be*Y(be)+.5*(1-be*be)-z.z*(.128*be-.059)/.154,z.x*=Y(be),z.z=z.z*Y(be)+V(be)/.154,q.setHex(12505986).multiplyScalar(.78+.28*be)}));ce.scale.set(.17,.277,.154),ce.position.z=-.166,ce.rotation.x=-Math.PI/2,n||G.add(ce);for(let[z,q]of[[.12,.052],[.46,.044],[.76,.035]])D(G,V(z)+.154*Y(z)*Math.sqrt(1-z*z)+.005,-.166-z*.277,q);f.add(G);let Z=(z,q,ne,be,ie,Ae=!1)=>{let Re=z.quaternion.clone().invert(),$e=ap(be,ie,(we,at,st)=>{let pt=new P(we*q,at*ne,0).applyQuaternion(z.quaternion).add(z.position);pt.sub(p).divide(x).normalize();let F=g(pt.y);return pt.x*=F,pt.z*=F,pt.multiply(x).add(p),pt.addScaledVector(lp(p,x,pt),st),pt.sub(z.position).applyQuaternion(Re)});if(Ae){let we=$e.attributes.uv;for(let at=0;at<we.count;at++)we.setX(at,1-we.getX(at))}return $e},ae=z=>i(16777215,{map:t.eyes[z]}),xe=ae("open"),Ne=ae("happy"),tt=ae("sleep"),ut=[-1,1].map(z=>{let q=Vc(new Pe,p,x,z*.13,.27,.035);q.rotateZ(z*-.06);let ne=Z(q,.152,.121,28,[[0,.024],[.48,.022],[.78,.015],[.88,.012],[.95,.014],[1,-.004]],z<0),be=new ee(ne,xe),ie=new ee(ne,Ne),Ae=new ee(ne,tt);return q.add(be,ie,Ae),v.add(q),{g:q,open:be,happy:ie,sleep:Ae}}),se=new Qe(1,8,5),pe=l(po.nostril),qe=new mt({map:t.cheek,color:16746387,transparent:!0,opacity:.55,depthWrite:!1}),ve=[-1,1].map(z=>{let q=Vc(new ee(se,pe),p,x,z*.053,.008,.005);q.scale.set(.011,.017,.007),q.rotateZ(-z*.37),v.add(q);let ne=Vc(new ee(void 0,qe),p,x,z*.31,.02,.045);return ne.geometry=Z(ne,.104,.065,20,[[0,.005],[.6,.005],[1,.003]]),v.add(ne),ne}),Ke=-.1,Je=new Pe,je=new P(0,Ke,cp(p,x,0,Ke)+.03);Je.position.copy(je),v.add(Je);let gt=z=>Ke+.046*(z/.303)**2+.003*Math.cos(z*22),le=Array.from({length:17},(z,q)=>{let ne=.306*Math.sin((q/16-.5)*Math.PI),be=gt(ne),ie=q===0||q===16?-.008:.008;return new P(ne,be,b(p,x,ne,be)+ie).sub(je)});Je.add(new ee(new Ii(new Un(le),32,.0085,6,!1),l(po.seam)));let ge=(z,q,ne)=>{let be=new An,ie=z-q/2,Ae=z+q/2,Re=z*.96;return be.moveTo(ie+.006,0),be.quadraticCurveTo(ie,0,ie+.003,-.006),be.lineTo(Re-.006,-ne+.004),be.quadraticCurveTo(Re,-ne-.004,Re+.006,-ne+.004),be.lineTo(Ae-.003,-.006),be.quadraticCurveTo(Ae,0,Ae-.006,0),be.closePath(),be},I=new Oi([ge(-.226,.106,.084),ge(-.111,.08,.058),ge(0,.074,.05),ge(.111,.08,.058),ge(.226,.106,.084)],{depth:.005,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:2}),ke=I.attributes.position;for(let z=0;z<ke.count;z++){let q=ke.getX(z),ne=ke.getY(z),be=gt(q)+ne;ke.setXYZ(z,q,be-Ke,b(p,x,q,be)+.003+ne*ne+ke.getZ(z)-je.z)}I.computeVertexNormals(),Je.add(new ee(I,i(16776950)));let me=new ee(new Qe(.06,10,8),new mt({color:7024431}));me.scale.set(1.3,1,.3),me.position.set(0,-.035,0),me.visible=!1,Je.add(me);let Fe=new Pe,Se=e(new ee(new Wn(.32,.6,14),i(8162544)),.025);Se.position.y=.28;let rt=e(new ee(new Qe(.08,10,8),i(16777215)),.02);rt.position.set(0,.6,0);let Be=e(new ee(new $t(.31,.055,6,18),i(16777215)),.02);Be.rotation.x=Math.PI/2,Fe.add(Se,rt,Be),Fe.position.set(.08,.46,-.04),Fe.rotation.z=-.4,Fe.visible=!1,v.add(Fe);let R=new ee(new Qe(.09,14,10),new Ls({color:12576511,transparent:!0,opacity:.7}));Vc(R,p,x,.08,-.04,.09),R.visible=!1,v.add(R);let _=new Pe,k=new ee(new Qe(.05,10,8),i(10475775)),te=new ee(new Wn(.05,.08,10),i(10475775));te.position.y=.05,_.add(k,te),_.position.set(.42,.2,.22),_.visible=!1,v.add(_);function ue(z){let q=z==="open"||z==="half"||z==="wide";q&&(xe.map=t.eyes[z]);for(let ne of ut)ne.open.visible=q,ne.happy.visible=z==="happy",ne.sleep.visible=z==="sleep"}ue("open");let re={root:h,body:f,head:v,eyes:ut,arms:L,ears:[],tail:G,feet:A,blush:ve,blushMat:qe,mouth:Je,yawn:me,cap:Fe,bubble:R,sweat:_,setEyes:ue,height:1.5};if(n){let z=Uc(t.fur,.45,.9);Bc("dino",re,i(16777215,{vertexColors:!0,map:z,bumpMap:z,bumpScale:.24}),{hips:[C],chest:[w]})}return h.traverse(z=>{z.userData.what="pet"}),re}var Pb={santa_hat:{name:"圣诞帽",emoji:"🎅",slot:"head"},beanie:{name:"毛线帽",emoji:"🧶",slot:"head"},flower_crown:{name:"花环",emoji:"🌸",slot:"head"},beret:{name:"贝雷帽",emoji:"🎨",slot:"head"},witch_hat:{name:"小巫师帽",emoji:"🧙",slot:"head"},crown:{name:"小王冠",emoji:"👑",slot:"head"},bunny_ears:{name:"兔耳发箍",emoji:"🐰",slot:"head"},round_glasses:{name:"圆眼镜",emoji:"👓",slot:"face"},heart_sunglasses:{name:"爱心墨镜",emoji:"😎",slot:"face"},red_scarf:{name:"红围巾",emoji:"🧣",slot:"neck"},knit_scarf:{name:"条纹毛线围巾",emoji:"🧶",slot:"neck"},bow_tie:{name:"领结",emoji:"🎀",slot:"neck"}},wt=P,us=new wt(.56,.48,.5),Ib=new wt(0,0,1),Lb=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Xc=i=>i*i*(3-2*i);function fp(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),o=Xc(i-n),a=Xc(e-s),c=Xc(t-r),l=(f,d,u)=>f+(d-f)*u,h=(f,d,u)=>Lb(n+f,s+d,r+u);return 2*l(l(l(h(0,0,0),h(1,0,0),o),l(h(0,1,0),h(1,1,0),o),a),l(l(h(0,0,1),h(1,0,1),o),l(h(0,1,1),h(1,1,1),o),a),c)-1}function mf(i,e,t=7,n=0){i=Db(i);let s=i.attributes.position,r=i.attributes.normal,o=new wt,a=new wt;for(let c=0;c<s.count;c++){o.fromBufferAttribute(s,c),a.fromBufferAttribute(r,c);let l=.6*fp(o.x*t+n,o.y*t,o.z*t)+.4*fp(o.x*t*2.3,o.y*t*2.3+n,o.z*t*2.3);o.addScaledVector(a,e*l),s.setXYZ(c,o.x,o.y,o.z)}return i.computeVertexNormals(),i}function Db(i){let e=i.attributes.position,t=i.attributes.normal,n=new Map,s=new wt;for(let r=0;r<e.count;r++){let o=`${e.getX(r).toFixed(4)},${e.getY(r).toFixed(4)},${e.getZ(r).toFixed(4)}`,a=n.get(o);a||n.set(o,a={n:new wt,idx:[]}),a.n.add(s.fromBufferAttribute(t,r)),a.idx.push(r)}for(let r of n.values()){r.n.normalize();for(let o of r.idx)t.setXYZ(o,r.n.x,r.n.y,r.n.z)}return i}function ri(i,e){let t=new Pe;e(t),t.updateMatrixWorld(!0);let n=[],s=[];t.traverse(o=>{o.isMesh&&s.push(o.userData.color!=null)});let r=s.some(Boolean);return t.traverse(o=>{var c;if(!o.isMesh)return;let a=o.geometry.clone().applyMatrix4(o.matrixWorld);for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);if(a.attributes.uv||a.setAttribute("uv",new vt(new Float32Array(a.attributes.position.count*2),2)),r){let l=new _e((c=o.userData.color)!=null?c:16777215),h=a.attributes.position.count,f=new Float32Array(h*3);for(let d=0;d<h;d++)f.set([l.r,l.g,l.b],d*3);a.setAttribute("color",new vt(f,3))}n.push(a)}),n.some(o=>!o.index)&&(n=n.map(o=>o.index?o.toNonIndexed():o)),new ee(ho(n,!1),i)}var Wc=(i,e)=>{let t=new ee(i);return e!=null&&(t.userData.color=e),t};function fs(i,e,t,n,{closed:s=!1,flatZ:r=1}={}){let o=new Un(i,s,"catmullrom",.5),a=new Ii(o,e,1,t,s),c=a.attributes.position,l=new wt,h=new wt;for(let f=0;f<=e;f++){let d=f/e;o.getPointAt(s&&f===e?0:d,l);let u=n(d);for(let p=0;p<=t;p++){let x=f*(t+1)+p;h.fromBufferAttribute(c,x).sub(l).multiplyScalar(u),h.z*=r,c.setXYZ(x,l.x+h.x,l.y+h.y,l.z+h.z)}}return a.computeVertexNormals(),a}function oa(i,e,t=0){let n=Math.sqrt(Math.max(0,1-(e/us.y)**2)),s=new wt(us.x*n*Math.sin(i),e,us.z*n*Math.cos(i)),r=new wt(s.x/us.x**2,s.y/us.y**2,s.z/us.z**2).normalize();return{p:s.addScaledVector(r,t),n:r}}function up(i,e,t,n,s){let r=Math.atan2(e,t),o=[new wt(i*e,n,t)];for(let a=1;a<=6;a++){let c=r+(1.4-r)*(a/6),l=oa(c,n,.018).p;o.push(new wt(i*l.x,n,l.z))}return fs(o,24,6,()=>s)}var gf=(i,e)=>(i.quaternion.setFromUnitVectors(Ib,e),i);function dp(i,e,t=1,n=0){let s=[];for(let r=0;r<64;r++){let o=r/64*Math.PI*2,a=16*Math.sin(o)**3,c=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);s.push(new he(a/32*i*t,(c+2.5)/29*e*t+n))}return s}var Hb={santa_hat({toon:i,mk:e}){let t=new Pe,n=.19,s=e(fs([new wt(0,0,0),new wt(.005,.16,0),new wt(.06,.31,0),new wt(.19,.38,.01),new wt(.3,.3,.02)],40,16,a=>n*Math.max(.12,1-a)**.85+.008),i(15751779),.018),r=e(mf(new $t(n+.005,.068,10,36).rotateX(Math.PI/2),.018,9),i(16777215),.018);r.position.y=.02;let o=e(mf(new Qe(.075,14,10),.015,12,3),i(16777215),.016);return o.position.set(.31,.27,.02),t.add(s,r,o),t.position.set(0,.415,-.01),t.rotation.set(-.12,0,-.1),{root:t}},beanie({toon:i,mk:e}){let t=new Pe,n=.4*Math.PI,s=new Qe(1,40,14,0,Math.PI*2,0,n),r=s.attributes.position,o=new wt;for(let d=0;d<r.count;d++){o.fromBufferAttribute(r,d);let u=Math.atan2(o.x,o.z),p=1+.022*Math.cos(u*22)*Math.min(1,Math.hypot(o.x,o.z)*2.5);r.setXYZ(d,o.x*.565*p,o.y*.5,o.z*.525*p)}s.computeVertexNormals(),t.add(e(s,i(16756932),.02));let a=.5*Math.cos(n)+.01,c=Math.sin(n)*.985,l=[];for(let d=0;d<48;d++){let u=d/48*Math.PI*2;l.push(new wt(.565*c*Math.sin(u),a,.525*c*Math.cos(u)))}let h=e(fs(l,96,10,d=>.058*(1+.1*Math.cos(d*Math.PI*2*30)),{closed:!0}),i(16773364),.016);t.add(h);let f=e(mf(new Qe(.11,16,12),.022,10,5),i(16777215),.018);return f.position.set(0,.54,-.01),t.add(f),t.position.set(0,.02,0),t.rotation.set(-.16,0,0),{root:t,hide:["bow"]}},flower_crown({toon:i,mk:e}){let t=new Pe,n=l=>.29-.18*Math.sin(l)**2+.035*(1-Math.cos(l))/2,s=[];for(let l=0;l<40;l++){let h=l/40*Math.PI*2;s.push(oa(h,n(h),.012).p)}t.add(e(fs(s,120,6,()=>.022,{closed:!0}),i(8177290),.012));let r=[16754377,16774134,16763038,13219583,16754377,16774134],o=[],a=11;for(let l=0;l<a;l++){let h=(l+.5)/a*Math.PI*2-Math.PI/a+1e-4,f=Math.cos(h),d=.06+.022*Math.max(0,f);o.push({az:h,size:d,col:r[l%r.length]})}let c=new Qe(1,10,7);return t.add(e(ri(i(16777215,{vertexColors:!0}),l=>{for(let h of o){let{p:f,n:d}=oa(h.az,n(h.az),.03),u=gf(new Pe,d);u.position.copy(f),u.rotateZ(h.az*2.3);for(let p=0;p<5;p++){let x=p/5*Math.PI*2,g=Wc(c,h.col);g.scale.set(h.size*.62,h.size*.48,h.size*.3),g.position.set(Math.cos(x)*h.size*.62,Math.sin(x)*h.size*.62,0),g.rotation.z=x,u.add(g)}l.add(u)}}),.01)),t.add(ri(i(16777215,{vertexColors:!0}),l=>{for(let h of o){let{p:f,n:d}=oa(h.az,n(h.az),.03+h.size*.25),u=gf(Wc(new Qe(h.size*.36,10,7),16766814),d);u.position.copy(f),u.scale.z=.6,l.add(u)}for(let h=0;h<o.length;h++){let f=o[h].az+Math.PI/o.length,{p:d,n:u}=oa(f,n(f),.02);for(let p of[-1,1]){let x=gf(new Pe,u);x.position.copy(d);let g=Wc(new Qe(1,8,6),9426580);g.scale.set(.05,.022,.012),g.position.x=p*.04,g.rotation.z=p*.4,x.add(g),l.add(x)}}})),{root:t}},beret({toon:i,mk:e}){let t=new Pe,n=new Qe(1,36,18),s=n.attributes.position,r=new wt;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c);let l=Math.hypot(r.x,r.z),h=r.y>0?r.y*(.09+.07*(1-l)):r.y*.04;s.setXYZ(c,r.x*.335,h,r.z*.32)}n.computeVertexNormals(),t.add(e(n,i(8366316),.018));let o=e(new $t(.27,.022,8,40).rotateX(Math.PI/2),i(6984408),.012);o.position.y=-.02;let a=e(new cn(.012,.022,.07,8),i(6984408),.01);return a.position.set(0,.16,0),a.rotation.z=-.5,t.add(o,a),t.position.set(.07,.43,0),t.rotation.set(-.15,0,-.38),{root:t}},witch_hat({toon:i,mk:e}){let t=new Pe,n=new cn(1,1,.03,36);n.scale(.24,1,.33);let s=e(n,i(10192864),.014),r=e(fs([new wt(0,0,0),new wt(0,.18,0),new wt(-.02,.36,0),new wt(.06,.5,0),new wt(.17,.53,0)],40,16,l=>.165*Math.max(.06,1-l)**1.05+.006),i(10192864),.016),o=e(new cn(.162,.168,.05,24,1,!0),i(16754377,{side:kt}),.01);o.position.y=.04;let a=new An;for(let l=0;l<10;l++){let h=l/10*Math.PI*2,f=l%2?.022:.05;l?a.lineTo(Math.sin(h)*f,Math.cos(h)*f):a.moveTo(0,f)}let c=e(new Oi(a,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),i(16766814,{emissive:3811840}),.008);return c.position.set(0,.2,.135),c.rotation.x=-.12,t.add(s,r,o,c),t.position.set(0,.445,-.01),t.rotation.set(-.14,0,-.06),{root:t}},crown({toon:i,mk:e}){let t=new Pe,n=i(16765286,{emissive:3810304});return t.add(e(ri(n,s=>{s.add(new ee(new rs([new he(.15,0),new he(.172,0),new he(.178,.02),new he(.172,.085),new he(.15,.085),new he(.15,0)],28)));for(let r=0;r<5;r++){let o=r/5*Math.PI*2,a=new ee(new Wn(.045,.12,4));a.position.set(Math.sin(o)*.162,.14,Math.cos(o)*.162),a.rotation.y=o,a.scale.z=.5;let c=new ee(new Qe(.02,8,6));c.position.set(Math.sin(o)*.162,.205,Math.cos(o)*.162),s.add(a,c)}}),.012)),t.add(ri(i(16777215,{vertexColors:!0,emissive:2236962}),s=>{let r=[16739227,8308991,9167012,13215487,16752491];for(let o=0;o<5;o++){let a=o/5*Math.PI*2,c=Wc(new Qe(.024,10,8),r[o]);c.position.set(Math.sin(a)*.178,.045,Math.cos(a)*.178),c.scale.set(1,1.1,.6),c.rotation.y=a,s.add(c)}})),t.position.set(.02,.42,0),t.rotation.set(-.1,0,-.14),t.scale.setScalar(1.2),{root:t}},bunny_ears({toon:i,mk:e}){let t=new Pe,n=.17,s=[];for(let a=0;a<=20;a++){let c=-.49+a/20*.98,l=1-(c/us.x)**2-(n/us.z)**2,h=us.y*Math.sqrt(Math.max(0,l))+.02;s.push(new wt(c,h,n+.012*(1-Math.abs(c)*2)))}t.add(e(fs(s,60,8,()=>.026),i(16751814),.012));let r=a=>a?[new wt(0,0,0),new wt(.01,.16,0),new wt(.03,.29,0),new wt(.12,.37,0),new wt(.24,.33,0)]:[new wt(0,0,0),new wt(0,.14,0),new wt(-.01,.28,0),new wt(0,.42,0)],o=a=>c=>a*(c<.15?.55+.45*Xc(c/.15):c>.78?Math.sqrt(Math.max(1e-4,1-((c-.78)/.22)**2)):1);for(let a of[-1,1]){let c=a>0,l=new Pe,h=r(c);l.add(e(fs(h,30,12,o(.074),{flatZ:.42}),i(16777215),.016));let f=new ee(fs(h.map(d=>d.clone()),30,10,o(.042),{flatZ:.3}),i(16757711));f.position.z=.016,l.add(f),l.position.set(a*.115,.42,n+.005),l.rotation.set(-.1,0,-a*.18+(c?-.08:0)),t.add(l)}return{root:t}},round_glasses({toon:i,mk:e}){let t=new Pe,n=.135,s=.5,r=.32,o=.205,a=-.035,c=i(9067076);t.add(e(ri(c,u=>{for(let x of[-1,1]){let g=new ee(new $t(n,.016,8,32));g.position.set(x*o,a,s),g.rotation.y=x*r,u.add(g),u.add(new ee(up(x,o+n*Math.cos(r),s-n*Math.sin(r),a+.01,.012)))}let p=new ee(new $t(.06,.013,6,14,Math.PI));p.position.set(0,a+.015,s+.03),p.scale.y=.6,u.add(p)}),.01));let l=new mt({color:14676479,transparent:!0,opacity:.18,depthWrite:!1}),h=new mt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),f=ri(l,u=>{for(let p of[-1,1]){let x=new ee(new En(n,28));x.position.set(p*o,a,s+.002),x.rotation.y=p*r,u.add(x)}}),d=ri(h,u=>{for(let p of[-1,1]){let x=new Pe;x.position.set(p*o,a,s+.006),x.rotation.y=p*r;for(let[g,m,v]of[[-.045,.05,.022],[-.008,.075,.012]]){let b=new ee(new xi(v*.5,.05,2,6));b.scale.z=.05,b.position.set(g,m,0),b.rotation.z=-.75,x.add(b)}u.add(x)}});return f.renderOrder=2,d.renderOrder=3,t.add(f,d),{root:t}},heart_sunglasses({toon:i,mk:e}){let t=new Pe,n=.3,s=.27,r=.505,o=.32,a=.205,c=-.03,l=dp(n,s),h=dp(n,s,.74,s*.03),f=new An(l);f.holes.push(new sr(h.slice().reverse()));let d=new Oi(f,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:4});d.translate(0,0,-.011),t.add(e(ri(i(16740270),g=>{for(let v of[-1,1]){let b=new ee(d);b.position.set(v*a,c,r),b.rotation.y=v*o,g.add(b),g.add(new ee(up(v,a+n*.47*Math.cos(o),r-n*.47*Math.sin(o),c+.05,.013)))}let m=new ee(new $t(.05,.014,6,14,Math.PI));m.position.set(0,c+.04,r+.02),m.scale.y=.55,g.add(m)}),.01));let u=new mt({color:12729466,transparent:!0,opacity:.82,depthWrite:!1}),p=ri(u,g=>{for(let m of[-1,1]){let v=new ee(new Is(new An(h),6));v.position.set(m*a,c,r),v.rotation.y=m*o,g.add(v)}}),x=ri(new mt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}),g=>{for(let m of[-1,1]){let v=new Pe;v.position.set(m*a,c,r+.006),v.rotation.y=m*o;let b=new ee(new xi(.012,.05,2,6));b.scale.z=.05,b.position.set(-.05,.04,0),b.rotation.z=-.7;let y=new ee(new En(.012,8));y.position.set(-.012,.075,0),v.add(b,y),g.add(v)}});return p.renderOrder=2,x.renderOrder=3,t.add(p,x),{root:t}},red_scarf(i){return pp(i,!1)},knit_scarf(i){return pp(i,!0)},bow_tie({toon:i,mk:e}){let t=new Pe,n=new Qe(1,16,12),s=n.attributes.position,r=new wt;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c);let l=(r.x+1)/2,h=.35+.65*Math.sqrt(l);s.setXYZ(c,l*.105,r.y*.065*h,r.z*.028*(.6+.4*h))}n.computeVertexNormals(),t.add(e(ri(i(8173823),c=>{for(let l of[-1,1]){let h=new ee(n);h.scale.x=l,h.rotation.z=l*.06,c.add(h)}}),.012));let a=e(new Qe(.034,12,10),i(6135792),.01);return a.scale.set(.95,1.1,.75),a.position.z=.012,t.add(a),t.add(ri(new mt({color:16777215}),c=>{for(let[l,h]of[[-.075,.018],[-.05,-.025],[.06,.02],[.085,-.018]]){let f=new ee(new En(.009,8));f.position.set(l,h,.03),c.add(f)}})),t.position.set(0,.565,.4),t.rotation.set(-.22,0,0),t.scale.setScalar(1.35),{root:t,hide:["bell"]}}};function pp({toon:i,mk:e},t){let n=new Pe,s=[16752568,16774374,9427140,16774374],r=15882334,o=14239824,a=t?i(16777215,{vertexColors:!0}):i(r),c=(v,b)=>{if(!t)return v;let y=v.attributes.position,C=new Float32Array(y.count*3),w=new _e;for(let S=0;S<y.count;S++)w.setHex(b(S,y)),C.set([w.r,w.g,w.b],S*3);return v.setAttribute("color",new vt(C,3)),v},l=[],h=40;for(let v=0;v<h;v++){let b=v/h*Math.PI*2;l.push(new wt(.392*Math.sin(b),.625-.035*Math.cos(b),.36*Math.cos(b)+.015))}let f=120,d=12,u=fs(l,f,d,v=>.085*(1+.1*Math.sin(v*Math.PI*2*3+.5))*(t?1+.05*Math.cos(v*Math.PI*2*40):1),{closed:!0});c(u,v=>s[Math.floor(Math.floor(v/(d+1))/f*24)%4]),n.add(e(u,a,.018));let p=new Pe;p.position.set(.17,.585,.4);let x=e(t?c(new Qe(.075,14,10),()=>s[0]):new Qe(.075,14,10),a,.016);x.scale.set(1,.9,.7),p.add(x);let g=(v,b)=>{let y=new an(b,v,.04,2,12,1);y.translate(0,-v/2,0);let C=y.attributes.position,w=new wt;for(let S=0;S<C.count;S++){w.fromBufferAttribute(C,S);let A=-w.y/v;w.x*=1+.25*A,w.z+=-.06*A*A*0+.035*Math.sin(A*Math.PI),C.setXYZ(S,w.x,w.y,w.z)}return y.computeVertexNormals(),c(y,(S,A)=>s[Math.floor(-A.getY(S)/v*6)%4]),y},m=t?[.32,.27]:[.28,.23];for(let[v,b]of[[0,-1],[1,1]]){let y=e(g(m[v],.1),a,.014);y.position.set(b*.025,-.02,-.005+v*.012),y.rotation.set(-.12,0,b*.2+.05),p.add(y);let C=ri(i(t?s[2]:o),w=>{for(let S=0;S<4;S++){let A=new ee(new cn(.008,.006,.05,5));A.position.set(-.047+S*.031,-m[v]-.02,0),w.add(A)}});C.position.copy(y.position),C.rotation.copy(y.rotation),p.add(C)}return p.rotation.set(0,.35,0),n.add(p),{root:n,hide:["bell"]}}function Nb(i,e){let t=i[e];if(!t)return()=>{};let n=t.userData;return n.outfitHide||(n.outfitHide=0,n.outfitWasVisible=t.visible),n.outfitHide++,t.visible=!1,()=>{n.outfitHide=Math.max(0,n.outfitHide-1),n.outfitHide||(t.visible=n.outfitWasVisible)}}function mp(i,e,{toon:t,outlined:n}){var d,u;let s=Pb[e];if(!s)throw new Error(`unknown outfit: ${e}`);let r=(p,x,g=.016)=>p.isMesh?n(p,typeof x=="number"?x:.016):n(new ee(p,x),g),{root:o,hide:a=[]}=Hb[e]({toon:t,outlined:n,mk:r});o.name=`outfit:${e}`,o.userData.outfit=e;let c=(u=(d=i.root)==null?void 0:d.userData)==null?void 0:u.what;o.traverse(p=>{var x,g;p.castShadow=p.isMesh&&!((x=p.material)!=null&&x.transparent)&&((g=p.material)==null?void 0:g.side)!==dn,c&&(p.userData.what=c)}),(s.slot==="neck"?i.neck||i.body:i.head).add(o);let h=a.map(p=>Nb(i,p)),f=!1;return{root:o,id:e,slot:s.slot,remove(){var p;f||(f=!0,(p=o.parent)==null||p.remove(o),h.forEach(x=>x()),o.traverse(x=>{if(x.isMesh){x.geometry.dispose();for(let g of[].concat(x.material))g.dispose()}}))}}}async function gp(i,e=""){let t=new uo,n={};return await Promise.all(i.map(async s=>{let r=await t.loadAsync(`models/${s}.glb${e}`),o=null;if(r.scene.traverse(a=>{a.isMesh&&!o&&(a.updateWorldMatrix(!0,!1),o=a.geometry.clone(),o.userData.m=a.matrixWorld.clone())}),!o)throw new Error("no mesh in "+s);for(let a of Object.keys(o.attributes))["position","normal","color"].includes(a)||o.deleteAttribute(a);for(let a of["position","normal","color"]){let c=o.attributes[a];if(!c)continue;let l=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)l[h*3]=c.getX(h),l[h*3+1]=c.getY(h),l[h*3+2]=c.getZ(h);o.setAttribute(a,new vt(l,3))}o.applyMatrix4(o.userData.m),delete o.userData.m,o.attributes.normal&&(o.attributes.normal.needsUpdate=!0),o.computeBoundingSphere(),n[s]=o})),n}var Yt=1.55,yf=Yt/1.25,cr=i=>i.map(([e,t])=>[e*Yt,t*Yt]),Ub=cr([[.3,5.4],[2,5.1],[3.7,4],[5,2.4],[5.4,.6],[5.3,-1.1],[5,-2.7],[4.55,-4.3],[4.05,-5.75],[2.95,-6.95],[.8,-7.55],[-1.5,-7.45],[-3.6,-6.6],[-5,-4.9],[-5.5,-3.1],[-5.55,-1.2],[-5.3,.6],[-4.7,2.1],[-3.8,3.3],[-2.5,4.3],[-1,5.1]]),Fb=cr([[0,3.75],[1.3,3.65],[2.5,3.1],[3.5,2.15],[4.05,.95],[4.15,-.4],[3.95,-1.6],[3.5,-2.55],[2.5,-3.35],[1,-3.75],[-.6,-3.85],[-2.1,-3.55],[-3.3,-2.75],[-4,-1.5],[-4.1,-.2],[-3.7,.75],[-2.85,1.15],[-2.55,2.2],[-1.7,3.15]]),Bb=cr([[-3,-3.3],[-1.8,-3.35],[-.6,-3.65],[.6,-3.8],[1.55,-3.6],[2.3,-3.75],[3.3,-4.4],[3.5,-5.8],[2.45,-6.7],[.7,-7.05],[-1.4,-6.95],[-3.3,-6.1],[-4.5,-4.5]]),aa={x:-1.25*Yt,z:-3.54*Yt},xf={x:aa.x,z:aa.z+.59,r:.55},KM={x:-1.95*Yt,z:-5.45*Yt,r:.42},zb=[[xf.x,xf.z],...cr([[-1.95,-2.75],[-2.6,-2.35],[-3.1,-1.75],[-3.55,-1.1],[-4.1,-.7],[-4.8,-.45],[-5.6,-.3],[-6.3,-.2]])],Ob=[...cr([[-1.85,-5.05],[-1.6,-4.5],[-1.4,-4.05]]),[aa.x,aa.z-.14]],$M={x:-3.1*Yt,z:-1.75*Yt},Gb={x:1.3*Yt,z:-5*Yt},Vb={x:2.55*Yt,z:-4.97*Yt,half:.86};var kb=[[[.35,.75],[.5,1.6],[.6,2.45],[.75,3.4]],[[.35,.75],[-.4,.15],[-1.1,-.35],[-2,-.95],[-2.65,-1.35]],[[.35,.75],[1.2,.2],[2,-.2]]].map(cr);function mo(i,e=!0,t=200){return new Un(i.map(([s,r])=>new P(s,0,r)),e,"centripetal").getSpacedPoints(t).map(s=>[s.x,s.z])}function xp(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a||1,l=((i-t)*o+(e-n)*a)/c;l=l<0?0:l>1?1:l;let h=i-t-o*l,f=e-n-a*l;return h*h+f*f}function vf(i){let e=i.length,t=Float64Array.from(i,s=>s[0]),n=Float64Array.from(i,s=>s[1]);return(s,r)=>{let o=1/0,a=!1;for(let c=0,l=e-1;c<e;l=c++){let h=t[l],f=n[l],d=t[c],u=n[c],p=xp(s,r,h,f,d,u);p<o&&(o=p),f>r!=u>r&&s<(d-h)*(r-f)/(u-f)+h&&(a=!a)}return o=Math.sqrt(o),a?-o:o}}function bf(i){let e=i.length,t=Float64Array.from(i,s=>s[0]),n=Float64Array.from(i,s=>s[1]);return(s,r)=>{let o=1/0;for(let a=1;a<e;a++){let c=xp(s,r,t[a-1],n[a-1],t[a],n[a]);c<o&&(o=c)}return Math.sqrt(o)}}var JM=vf(mo(Ub)),jM=vf(mo(Fb)),QM=vf(mo(Bb)),Wb=mo(zb,!1,80),Xb=mo(Ob,!1,20),eE=bf(Wb),tE=bf(Xb);function yp(i,e){let t=i.map(l=>l[0]),n=i.map(l=>l[1]),s=Math.min(...t)-e,r=Math.max(...t)+e,o=Math.min(...n)-e,a=Math.max(...n)+e,c=bf(i);return(l,h)=>l<s||l>r||h<o||h>a?1/0:c(l,h)}var nE=kb.map(i=>yp(mo(i,!1,30),.56)),iE=yp(cr([[.35,.75],[.12,-.35],[.15,-1.45],[-.15,-2.45],[-.3,-3.05],[-.3,-3.7],[-.64,-4.25]]),.4);var Cn=i=>new _e(i),sE={grassShade:Cn(7321968),grassSun:Cn(11525996),grassTop:Cn(11459718),grassEdge:Cn(6663511),grassDamp:Cn(5283449),grassWorn:Cn(13151602),clover:Cn(14544536),path:Cn(15389344),rock:[Cn(13081202),Cn(14464134),Cn(11569774),Cn(13739130),Cn(11048070)],sand:Cn(16179371),wet:Cn(14467980),shallow:Cn(12570526),deep:Cn(7777958)};var Yc=(()=>{let i=new URLSearchParams(location.search).get("look");try{return i==="classic"?localStorage.setItem("nest.look","classic"):i&&localStorage.removeItem("nest.look"),(i||localStorage.getItem("nest.look"))==="classic"}catch{return i==="classic"}})(),Mf=i=>Uint8Array.from({length:32},(e,t)=>{let n=t/31,s=n*n*(3-2*n);return Math.round(i+(255-i)*s)}),oE=Mf(120),aE=Mf(36);function vp(){let i=new ss(Mf(Yc?120:36),32,1,co);return i.minFilter=i.magFilter=yn,i.needsUpdate=!0,i}function bp(i){if(Yc){i.toneMapping=Rc;return}let e=xt.tonemapping_pars_fragment,t="vec3 CustomToneMapping( vec3 color ) { return color; }";if(!e.includes(t)){i.toneMapping=Rc;return}xt.tonemapping_pars_fragment=e.replace(t,`vec3 CustomToneMapping( vec3 color ) {
	if ( toneMappingExposure < 0.0 ) return NeutralToneMapping( - color );
	color *= toneMappingExposure;
	color = clamp( ( color * ( 2.51 * color + 0.03 ) ) / ( color * ( 2.43 * color + 0.59 ) + 0.14 ), 0.0, 1.0 );
	float l = dot( color, vec3( 0.3, 0.6, 0.1 ) );
	return color * mix( vec3( 0.86, 0.94, 1.14 ), vec3( 1.07, 1.01, 0.89 ), smoothstep( 0.03, 0.5, l ) );
}`),i.toneMapping=vh}var cE=Mn.prototype.onBeforeCompile;var qb="varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",qc=(i,e)=>new Vt({vertexShader:qb,fragmentShader:`varying vec2 v; uniform sampler2D t; uniform vec2 px;
`+i,uniforms:{t:{value:null},px:{value:new he},...e},depthTest:!1,depthWrite:!1,toneMapped:!1});function Mp(i){let e=new he,t=[],n=null,s=new As(-1,1,1,-1,0,1),r=new ee(new di(2,2)),o=new no;r.frustumCulled=!1,o.add(r),o.matrixWorldAutoUpdate=!1;let a="vec3 c = ( texture2D( t, v + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, 1.0 ) ).rgb ) * 0.25;",c=qc(`uniform float th; void main(){ ${a} float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * smoothstep( th, min( th + 0.3, 1.0 ), l ), 1.0 ); }`,{th:{value:.8}}),l=qc(`void main(){ ${a} gl_FragColor = vec4( c, 1.0 ); }`),h=qc(`void main(){ vec3 c = texture2D( t, v ).rgb * 4.0;
    c += ( texture2D( t, v + px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v - px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v + px * vec2( 0.0, 1.0 ) ).rgb + texture2D( t, v - px * vec2( 0.0, 1.0 ) ).rgb ) * 2.0;
    c += texture2D( t, v + px ).rgb + texture2D( t, v - px ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb;
    gl_FragColor = vec4( c / 16.0, 1.0 ); }`);h.blending=Hn,h.transparent=!0;let f=qc("uniform sampler2D b; uniform float k; const vec3 tint = vec3( 1.12, 0.92, 0.7 ); void main(){ vec3 c = texture2D( t, v ).rgb, g = texture2D( b, v ).rgb * k; gl_FragColor = vec4( c + g * tint * ( 1.0 - c * 0.75 ), 1.0 ); }",{b:{value:null},k:{value:.5}});function d(){n&&n.dispose();for(let x of t)x.dispose();n=null,t.length=0}function u(x,g){d(),n=new fi(x,g,{samples:4,stencilBuffer:!0,generateMipmaps:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n.isXRRenderTarget=!0,n.texture.colorSpace=Gt,n.texture.internalFormat="RGBA8";for(let m=0,v=4;m<4;m++,v*=2)t.push(new fi(Math.max(1,Math.round(x/v)),Math.max(1,Math.round(g/v)),{depthBuffer:!1,generateMipmaps:!1}))}function p(x,g,m,v=1){x.uniforms.t.value=g.texture,x.uniforms.px.value.set(v/g.width,v/g.height),r.material=x,i.setRenderTarget(m),i.render(o,s)}return{dispose:d,render(x,g,m,v){i.getDrawingBufferSize(e),(!n||n.width!==e.x||n.height!==e.y)&&u(e.x,e.y);let b=i.info,y=b.autoReset,C=i.autoClear;b.reset(),b.autoReset=!1,i.setRenderTarget(n),i.render(x,g),c.uniforms.th.value=v,p(c,n,t[0]);for(let w=1;w<t.length;w++)p(l,t[w-1],t[w]);i.autoClear=!1;for(let w=t.length-1;w>0;w--)p(h,t[w],t[w-1]);i.autoClear=C,f.uniforms.b.value=t[0].texture,f.uniforms.k.value=m,p(f,n,null),b.autoReset=y}}}var Yb={x:-.6*Yt,z:-4.65*Yt,rotY:.15,s:.85},Zb={x:-.3*Yt},Kb=[[.35,.75],[.12,-.35],[.15,-1.45],[-.15,-2.45],[-.3,-3.05]].map(([i,e])=>[i*Yt,e*Yt]);function Ep(i=new Date){let e=new URLSearchParams(location.search).get("season");if(e&&["spring","summer","autumn","winter"].includes(e))return e;let t=i.getMonth()+1;return t>=3&&t<=5?"spring":t>=6&&t<=8?"summer":t>=9&&t<=11?"autumn":"winter"}var Zt=-.85,BE=3.25*Yt,_p=Math.atan2(3.05,.75),Zc=new P(Math.cos(_p),0,Math.sin(_p)),zE={dir:Zc,base:Zc.clone().multiplyScalar(2.45*Yt),tip:Zc.clone().multiplyScalar(6.2*Yt),bobber:Zc.clone().multiplyScalar(6.2*Yt+1.7).setY(Zt)},OE={x:-.85*yf,z:3.9*yf,w:1.4,d:.8};var wp=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)};function Ef(i,e=0){let t=0,n=1,s=0;for(let r of[3,7,13]){let o=i/(Math.PI*2)*r,a=Math.floor(o),c=o-a,l=c*c*(3-2*c);t+=n*(wp(a%r+e*31+r)*(1-l)+wp((a+1)%r+e*31+r)*l),s+=n,n*=.5}return t/s}var Mi=i=>new _e(i),Ei={grass:[Mi(10148216),Mi(9228140),Mi(10936452)],grassDark:Mi(7650655),strata:[Mi(13605482),Mi(15121800),Mi(11967110),Mi(14264439)],sand:Mi(16245422),wet:Mi(14928271),shallow:Mi(12570526),deep:Mi(7317664)};function Tp({R0:i,H:e=0,seed:t=1,cliff:n=()=>0,wob:s=.14,slope:r=[1.35,.32],beach:o=[.75,.12],rMax:a=9,segs:c=160,grassy:l=1}){let h=Zt+.1,f=w=>i*(1+s*Ef(w+Math.PI,t));function d(w,S){let A=f(S),E=n(S);if(w<=A)return e;let M=r[0]+(r[1]-r[0])*E,L=(w-A)/M;if(L<1){let Y=E>.5?Math.pow(L,.75+.5*(1-E))*(1.1-.1*L):L*L*(3-2*L),V=E*.05*Math.sin(S*37+w*9)*Math.sin(L*Math.PI);return e+(h-e)*Math.min(1,Y)+V}let X=o[0]+(o[1]-o[0])*E,D=w-A-M;if(D<X)return h-D*.14;let G=D-X;return Math.max(Zt-1.4,h-X*.14-G*.5-G*G*.12)}let u=[];for(let w=0;w<i*.8;w+=.45)u.push(w);for(let w=i*.8;w<i*(1+s)+r[0]+o[0]+1.2;w+=.07)u.push(w);for(let w=u[u.length-1]+.3;w<=a;w+=.5)u.push(w);let p=[],x=[],g=[],m=[],v=new _e;for(let w=0;w<u.length;w++){let S=u[w],A=w===0?1:c;for(let E=0;E<A;E++){let M=E/c*Math.PI*2,L=Math.cos(M)*S,X=Math.sin(M)*S,D=d(S,M);p.push(L,D,X);let G=f(M),Y=n(M),V=0;if(D>=e-.02&&S<=G+.05){let ce=Ef(M*3+S*.7,t+7);v.copy(Ei.grass[Math.floor(ce*2.99)]),l<1&&v.lerp(Ei.sand,1-l),V=1}else if(D>h+.04){let ce=(e-D)/Math.max(.01,e-h);if(Y>.45){let Z=Math.floor((e-D)/.2+Ef(M*4,t+3)*.8);v.copy(Ei.strata[(Z%4+4)%4]),ce<.08&&v.copy(Ei.grassDark)}else v.copy(Ei.grassDark).lerp(Ei.grass[0],.4),v.lerp(Ei.sand,Math.max(0,(ce-.6)/.4)),V=1-ce;l<1&&Y<=.45&&v.lerp(Ei.sand,1-l)}else if(D>Zt-.02)v.copy(Ei.sand);else{let ce=Math.min(1,(Zt-D)/1);v.copy(Ei.wet).lerp(Ei.shallow,Math.min(1,ce*1.6)).lerp(Ei.deep,Math.max(0,ce-.4))}x.push(v.r,v.g,v.b),g.push(V)}}let b=w=>w===0?0:1+(w-1)*c;for(let w=0;w<c;w++)m.push(0,b(1)+(w+1)%c,b(1)+w);for(let w=1;w<u.length-1;w++){let S=b(w),A=b(w+1);for(let E=0;E<c;E++){let M=(E+1)%c;m.push(S+E,S+M,A+E,S+M,A+M,A+E)}}let y=new Et;y.setAttribute("position",new it(p,3)),y.setAttribute("color",new it(x,3)),y.setAttribute("snowable",new it(g,1)),y.setIndex(m),y.computeVertexNormals();function C(w){let S=0,A=a;for(let E=0;E<24;E++){let M=(S+A)/2;d(M,w)>Zt?S=M:A=M}return S}return{geo:y,height:d,edge:f,shoreR:C}}var GE=[13081202,14464134,11569774,13739130,11048070].map(i=>new _e(i));var VE=Ep();var ln=(i=0,e=0,t=0)=>new P(i,e,t),Jc=i=>i<0?0:i>1?1:i;var Os=Math.PI*2;var Jb=new _e,jb=new _e,Qb=(i,e,t)=>Jb.setHex(i).lerp(jb.setHex(e),Jc(t)),eM=(i,e,t)=>Qb(i,e,t).getHex();function lr(i=[0,0,0],e=[0,0,0],t=1){let n=typeof t=="number"?[t,t,t]:t;return new ot().compose(ln(i[0],i[1],i[2]),new vn().setFromEuler(new Zn(e[0]||0,e[1]||0,e[2]||0)),ln(n[0],n[1],n[2]))}function Sp(i){for(let t of Object.keys(i.attributes))t!=="position"&&i.deleteAttribute(t);let e=Hh(i,1e-5);return e.computeVertexNormals(),e}var tM=i=>{for(let e of Object.keys(i.attributes))e!=="position"&&i.deleteAttribute(e);return i.index||i.setIndex([...Array(i.attributes.position.count).keys()]),i};var Cp=i=>tM(new Is(new An(i.map(([e,t])=>new he(e,t)))));function nM(i,e=0,t=0){let n=[];for(let s=0;s<28;s++){let r=s/28*Os;n.push([e+i*16*Math.sin(r)**3/17,t+i*(13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))/17+i*.1])}return Cp(n)}var Rp=new WeakMap;function Pp(i,e,t){let n=Rp.get(i);return n||Rp.set(i,n=new Map),n.has(e)||n.set(e,t()),n.get(e)}var iM=(i,e="vc",t={})=>Pp(i,e,()=>i(16777215,{vertexColors:!0,...t}));function sM(i,e){return Pp(i,"line"+e,()=>{let t=new ee(new an(.01,.01,.01),new mt);i(t,e);let n=t.children[0];return n&&n.material?n.material:null})}var _f=ln(),Ap=ln(),go=new _e,xo=class{constructor(){this.bones=[],this.idx={},this.parts=[]}bone(e,t,n){return this.idx[e]=this.bones.length,this.bones.push({name:e,parent:t==null?-1:this.idx[t],p:n.slice()}),this}add(e,t={}){var u,p;let n=e;for(let x of Object.keys(n.attributes))x!=="position"&&x!=="normal"&&n.deleteAttribute(x);n.index||n.setIndex([...Array(n.attributes.position.count).keys()]),n.attributes.normal||n.computeVertexNormals(),t.m&&n.applyMatrix4(t.m);let s=n.attributes.position,r=n.attributes.normal,o=s.count,a=new Float32Array(o*3),c=new Uint16Array(o*4),l=new Float32Array(o*4),h=(u=this.idx[t.bone||"body"])!=null?u:0,f=typeof t.color=="function"?t.color:null;f||go.setHex((p=t.color)!=null?p:16711935);for(let x=0;x<o;x++){if(_f.fromBufferAttribute(s,x),Ap.fromBufferAttribute(r,x),f){let g=f(_f,Ap);typeof g=="number"?go.setHex(g):go.copy(g)}if(a[x*3]=go.r,a[x*3+1]=go.g,a[x*3+2]=go.b,t.skin){let g=t.skin(_f);c[x*4]=g[0],c[x*4+1]=g[1],l[x*4]=1-g[2],l[x*4+1]=g[2]}else c[x*4]=h,l[x*4]=1}n.setAttribute("color",new vt(a,3)),n.setAttribute("skinIndex",new Qr(c,4)),n.setAttribute("skinWeight",new vt(l,4));let d=t.layer||"main";return this.parts.push({g:n,layer:d,out:d==="main"&&t.out!==!1}),this}ball(e,t,n,s,r={}){let o=new Qe(1,r.ws||18,r.hs||12,...r.part||[]);return this.add(o,{...r,color:n,bone:s,m:lr(e,r.rot,t)})}cone(e,t,n,s,r,o={}){return this.add(new Wn(t,n,o.seg||12),{...o,color:s,bone:r,m:lr(e,o.rot,o.scl||1)})}cyl(e,t,n,s,r,o,a={}){return this.add(new cn(t,n,s,a.seg||16,1,!!a.open,...a.theta||[]),{...a,color:r,bone:o,m:lr(e,a.rot,a.scl||1)})}torus(e,t,n,s,r,o={}){return this.add(new $t(t,n,o.rs||6,o.ts||22,o.arc||Os),{...o,color:s,bone:r,m:lr(e,o.rot,o.scl||1)})}box(e,t,n,s,r={}){return this.add(new an(t[0],t[1],t[2]),{...r,color:n,bone:s,m:lr(e,r.rot,1)})}stick(e,t,n,s,r,o={}){let a=ln(...e),c=ln(...t),l=c.clone().sub(a),h=l.length(),f=new xi(n,Math.max(.001,h),3,o.seg||8),d=new ot().compose(a.clone().add(c).multiplyScalar(.5),new vn().setFromUnitVectors(ln(0,1,0),l.normalize()),ln(1,1,1));return this.add(f,{...o,color:s,bone:r,m:d})}decal(e,t,n,s,r,o={}){var w;let a=ln(...e.c),c=ln(...e.r),l=ln(...t).normalize(),h=1/Math.sqrt((l.x/c.x)**2+(l.y/c.y)**2+(l.z/c.z)**2),f=a.clone().addScaledVector(l,h),d=(S,A)=>A.set((S.x-a.x)/c.x**2,(S.y-a.y)/c.y**2,(S.z-a.z)/c.z**2).normalize(),u=d(f,ln()),p=ln().crossVectors(ln(0,1,0),u);p.lengthSq()<1e-6&&p.set(1,0,0),p.normalize();let x=ln().crossVectors(u,p);o.spin&&(p.applyAxisAngle(u,o.spin),x.applyAxisAngle(u,o.spin));let g=n.clone?n.clone():n,m=g.attributes.position,v=new Float32Array(m.count*3),b=(w=o.lift)!=null?w:.006,y=ln(),C=ln();for(let S=0;S<m.count;S++){y.copy(f).addScaledVector(p,m.getX(S)).addScaledVector(x,m.getY(S)).sub(a);let A=1/Math.sqrt((y.x/c.x)**2+(y.y/c.y)**2+(y.z/c.z)**2);y.multiplyScalar(A).add(a),d(y,C),y.addScaledVector(C,b),m.setXYZ(S,y.x,y.y,y.z),v.set([C.x,C.y,C.z],S*3)}return g.setAttribute("normal",new vt(v,3)),this.add(g,{layer:"face",out:!1,...o,color:s,bone:r})}};function Kc(i,e){let t=new ot().makeScale(e,e,e),n=c=>{let l=i.parts.filter(c).map(f=>f.g);if(!l.length)return null;let h=l.length===1?l[0].clone():ho(l,!1);return h.applyMatrix4(t),h},s=n(c=>c.layer==="main"),r=n(c=>c.layer==="face"),o=n(c=>c.layer==="main"&&c.out);if(o){for(let c of Object.keys(o.attributes))["position","skinIndex","skinWeight"].includes(c)||o.deleteAttribute(c);o=Hh(o,1e-4),o.computeVertexNormals()}s.computeBoundingSphere();let a=s.boundingSphere.clone();return a.radius*=1.35,{main:s,face:r,line:o,sphere:a,S:e,bones:i.bones.map(c=>({name:c.name,parent:c.parent,p:c.p.map(l=>l*e)}))}}function rM(i,e,t){i.userData.dynamic=!0,i.traverse(n=>{n.userData.what=e,n.userData.id=t})}var oM=["idle","walk","hop","sleep","eat","happy","wave","talk"],Hi=Object.fromEntries(oM.map((i,e)=>[i,e]));var XE=[Hi.idle,Hi.walk,Hi.hop,Hi.sleep,Hi.eat,Hi.happy];var qE=[Hi.idle,Hi.walk,Hi.wave,Hi.happy,Hi.talk];var aM={cream:16774884,pink:16748465,deck:14461820,wood:11566674,sail:16775920,heart:16740250,flag:16748465,glass:9425906},$c=null,cM=i=>.12+.08*Math.max(0,i)**2+.025*Math.max(0,-i)**2;function ca(i,e,t,n,s=0){let r=i,o=i*.45,a=t*.2*(1-.6*Math.max(0,r)**2)*(1-.1*Math.max(0,-r)**2),c=cM(r),l=c+e*(c+.1);return n.set(o*(1+s),l,a*(1+s*2))}function lM(){if($c)return $c;let i=new xo;i.bone("b",null,[0,0,0]);let e=aM,t=new Qe(1,40,14,0,Os,Math.PI/2,Math.PI/2),n=t.attributes.position,s=ln();for(let D=0;D<n.count;D++)ca(n.getX(D),n.getY(D),n.getZ(D),s),n.setXYZ(D,s.x,s.y,s.z);i.add(Sp(t),{color:D=>D.y<.005?10475246:e.cream,bone:"b"});let r=new Qe(1,48,2,0,Os,Math.PI/2+.22,.2),o=r.attributes.position;for(let D=0;D<o.count;D++)ca(o.getX(D),o.getY(D),o.getZ(D),s,.012),o.setXYZ(D,s.x,s.y,s.z);i.add(Sp(r),{color:e.pink,bone:"b",out:!1});let a=[];for(let D=0;D<64;D++){let G=D/64*Os;ca(Math.cos(G),0,Math.sin(G),s),a.push(s.clone())}i.add(new Ii(new Un(a,!0),80,.018,6,!0),{color:e.pink,bone:"b"});let c=new An;a.forEach((D,G)=>G?c.lineTo(D.x*.97,-D.z*.94):c.moveTo(D.x*.97,-D.z*.94));let l=new Is(c,4);l.rotateX(-Math.PI/2),l.translate(0,.1,0),i.add(l,{color:D=>Math.abs((D.z*40%1+1)%1-.5)<.06?eM(e.deck,9067066,.35):e.deck,bone:"b",out:!1});for(let D of[-1,1])for(let G of[.12,.24]){let Y=ca(G/.45,-.25,D*Math.sqrt(Math.max(0,1-(G/.45)**2-.0625)),ln(),.02);i.torus([Y.x,Y.y,Y.z],.022,.007,e.wood,"b",{rot:[0,D<0?Math.PI:0,0],out:!1,rs:4,ts:12}),i.add(new En(.02,12).rotateY(D<0?Math.PI:0).translate(Y.x,Y.y,Y.z+D*.002),{color:e.glass,bone:"b",out:!1})}let h=ca(-.72,-.15,Math.sqrt(1-.72**2-.15**2),ln(),.03);i.add(new $t(.045,.014,6,16),{color:D=>Math.floor((Math.atan2(D.y-h.y,D.x-h.x)+Os)%Os/(Os/8))%2?e.pink:16777215,bone:"b",m:lr([h.x,h.y,h.z+.012],[0,0,0])}),i.cyl([.08,.5,0],.016,.021,.8,e.wood,"b",{seg:10}),i.ball([.08,.91,0],.024,16766282,"b",{ws:10,hs:8}),i.cyl([-.11,.21,0],.013,.013,.42,e.wood,"b",{rot:[0,0,Math.PI/2],seg:8}),i.stick([.08,.86,0],[.4,.21,0],.004,9072736,"b",{out:!1,seg:4});let f=Kc(i,1),d=new xo;d.bone("b",null,[0,0,0]);let u=.065,p=.38,x=.6,g=.045,m=12,v=10,b=(D,G)=>u-p*(1-D/m)*(G/v),y=D=>.02+x*(D/m),C=(D,G)=>{let Y=Jc((G-.02)/x),V=(u-D)/Math.max(.001,p*(1-Y));return Math.sin(Math.PI*Jc(V))*Math.sin(Math.PI*(.12+.88*Y))*(1-Y)**.3},w=(D,G)=>g*C(D,G),S=.007;for(let D of[1,-1]){let G=[],Y=[];for(let ae=0;ae<=m;ae++)for(let xe=0;xe<=v;xe++){let Ne=b(ae,xe),tt=y(ae),ut=C(Ne,tt);G.push(Ne,tt,g*ut+D*S*ut)}for(let ae=0;ae<m;ae++)for(let xe=0;xe<v;xe++){let Ne=ae*(v+1)+xe,tt=Ne+1,ut=Ne+v+1,se=ut+1;D<0?Y.push(Ne,tt,ut,tt,se,ut):Y.push(Ne,ut,tt,tt,ut,se)}let V=new Et;V.setAttribute("position",new it(G,3)),V.setIndex(Y),V.computeVertexNormals(),d.add(V,{color:ae=>ae.y>.045&&ae.y<.075?16767462:e.sail,bone:"b"});let ce=nM(.062,-.075,.17),Z=ce.attributes.position;for(let ae=0;ae<Z.count;ae++){let xe=Z.getX(ae),Ne=Z.getY(ae),tt=C(xe,Ne);Z.setXYZ(ae,xe,Ne,g*tt+D*(S*tt+.003))}if(D<0){let ae=ce.index.array;for(let xe=0;xe<ae.length;xe+=3){let Ne=ae[xe];ae[xe]=ae[xe+1],ae[xe+1]=Ne}}ce.computeVertexNormals(),d.add(ce,{color:e.heart,bone:"b",out:!1})}let A=Kc(d,1),E=new xo;E.bone("b",null,[0,0,0]),E.add(new xi(.028,.32,3,8),{color:e.sail,bone:"b",m:lr([-.105,0,0],[0,0,Math.PI/2],[1,1,1])});for(let D of[-.2,-.05])E.torus([D,0,0],.03,.006,e.pink,"b",{rot:[0,Math.PI/2,0],out:!1,ts:12,rs:4});let M=Kc(E,1),L=Cp([[0,0],[.12,-.025],[0,-.06]]),X=new xo;return X.bone("b",null,[0,0,0]),X.add(L,{color:e.flag,bone:"b"}),$c={hull:f,sail:A,furl:M,flag:Kc(X,1)},$c}function Ip({toon:i,outlined:e}){let t=lM(),n=iM(i,"vcDS",{side:kt}),s=(f,d)=>{let u=new ee(f.main,n);if(d){let p=sM(e,d);if(p&&f.line){let x=new ee(f.line,p);x.raycast=()=>{},u.add(x)}}return u},r=new Pe,o=new Pe;r.add(o),o.add(s(t.hull,.012));let a=new Pe;a.position.set(0,.21,0);let c=s(t.sail,.009);a.add(c),o.add(a);let l=s(t.furl,.008);l.position.set(0,.235,0),o.add(l);let h=s(t.flag,0);return h.position.set(.09,.9,0),o.add(h),rM(r,"boat","boat"),{root:r,length:.9,update(f,d,{sail:u=0}={}){let p=Jc(u);o.position.y=.012*Math.sin(f*1.6),o.rotation.x=.05*Math.sin(f*1.1),o.rotation.z=.03*Math.sin(f*1.3+1),a.scale.set(.35+.65*p,Math.max(.02,p),1+(.15*Math.sin(f*2.3)-.6+.6*p)*p),c.visible=p>.03,l.visible=p<.97,l.scale.set(1,1-.7*p,1-.7*p),h.rotation.y=.35*Math.sin(f*5)-.2}}}var Kn=Math.PI*2,ft=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i);var jc=`float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }`,yo=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Pi(n);return s.colorSpace=Gt,s},Qc=yo(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),la=yo(96,96,i=>{i.translate(48,52),i.scale(2.5,2.5),i.fillStyle="#ff6f91",i.beginPath(),i.moveTo(0,12),i.bezierCurveTo(-24,-4,-11,-21,0,-9),i.bezierCurveTo(11,-21,24,-4,0,12),i.fill(),i.fillStyle="rgba(255,255,255,.55)",i.beginPath(),i.ellipse(-7,-7,3,2,-.7,0,7),i.fill()}),Lp=yo(64,64,i=>{i.font="800 52px ui-rounded, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#dfe6ff",i.fillText("z",32,30)}),Dp=yo(96,96,i=>{i.fillStyle="#fff";let e=(t,n,s,r,o)=>{i.beginPath(),i.ellipse(t,n,s,r,o,0,7),i.fill()};e(48,62,20,16,0),e(22,42,8,11,-.4),e(39,27,8,12,-.1),e(58,27,8,12,.1),e(75,42,8,11,.4)}),$n=(i,e,t=.6)=>{let n=new pi(new ti({map:Qc,color:i,transparent:!0,opacity:t,depthWrite:!1,blending:Hn}));return n.scale.setScalar(e),n},Hp=()=>{let i=yo(256,256,e=>{let t=e.createLinearGradient(0,0,256,256);t.addColorStop(0,"#c02748"),t.addColorStop(1,"#98183a"),e.fillStyle=t,e.fillRect(0,0,256,256);let n=(s,r,o,a)=>{e.save(),e.translate(s,r),e.rotate(a),e.scale(o,o),e.fillStyle="#f0c274";for(let[c,l,h,f,d]of[[0,14,20,16,0],[-26,-6,8,11,-.4],[-9,-21,8,12,-.1],[10,-21,8,12,.1],[27,-6,8,11,.4]])e.beginPath(),e.ellipse(c,l,h,f,d,0,7),e.fill();e.restore()};for(let s=0;s<4;s++)for(let r=0;r<4;r++){let o=32+r*64,a=32+s*64;(r+s)%2?(e.fillStyle="#f0c274",e.beginPath(),e.arc(o,a,3.4,0,7),e.fill()):n(o,a,.36,(r*3+s)%3*.35-.35)}});return i.anisotropy=4,i},Np=yo(256,256,i=>{i.translate(128,128),i.globalCompositeOperation="lighter";for(let e=0;e<22;e++){let t=e/22*Kn+Math.sin(e*7.3)*.1,n=.035+.06*Math.abs(Math.sin(e*3.7)),s=i.createRadialGradient(0,0,8,0,0,126);s.addColorStop(0,"rgba(255,255,255,.34)"),s.addColorStop(.5,"rgba(255,255,255,.1)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s;for(let r of[1,.6,.3])i.beginPath(),i.moveTo(0,0),i.arc(0,0,126,t-n*r,t+n*r),i.fill()}});function Up(i){let e=[];for(let r=0;r<i;r++)e.push(ft(),ft(),ft(.5,1),ft());let t=new Et;t.setAttribute("position",new it(new Float32Array(i*3),3)),t.setAttribute("k",new it(e,4));let n={uT:{value:0},uP:{value:1},uA:{value:1}},s=new mi(t,new Vt({uniforms:n,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hn,vertexShader:`attribute vec4 k; uniform float uT, uP; varying float a; void main(){ float q = fract(k.x + uT*.075*(.8+.4*k.z)), arm = step(.5,k.y)*3.14159; float ang = q*9.5 + arm + uT*.25 + (k.w-.5)*.55, r = mix(.52,.16,smoothstep(0.,.25,q)) + .62*smoothstep(.15,1.,q) + (k.w-.5)*.12;
  if (k.z > .88) { ang = k.y*6.283 + uT*.2; r = .5 + k.w*.9; } vec3 p = vec3(cos(ang)*r, .42 + q*2.5, sin(ang)*r*.75); vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; a = smoothstep(0.,.08,q)*smoothstep(1.,.55,q)*(.45+.55*sin(uT*(3.+k.w*5.)+k.y*50.)); gl_PointSize = clamp(uP*(k.w*k.w*26.+9.)*3./-mv.z, 1.5, 20.); }`,fragmentShader:"varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(mix(vec3(1.,.72,.34), vec3(1.,.95,.8), smoothstep(.6,0.,d)), smoothstep(1.,.0,d)*max(a,0.)*uA); }"}));return s.frustumCulled=!1,s.renderOrder=6,{m:s,u:n}}function Fp(i){let e=[],t=[];for(let o=0;o<i;o++)e.push(ft(-1,1),ft(),ft()),t.push(ft(.4,1),ft());let n=new Et;n.setAttribute("position",new it(e,3)),n.setAttribute("k",new it(t,2));let s={uT:{value:0},uP:{value:1},uA:{value:1}},r=new mi(n,new Vt({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:"attribute vec2 k; uniform float uT, uP; varying float a; void main(){ float y = fract(position.y - uT*.028*(.6+k.x)); vec4 c = vec4(position.x*1.05 + sin(uT*.22+k.y*30.)*.12, y*2.3-1.15, 0., 1.); gl_Position = c; gl_PointSize = uP*(10.+34.*k.x*k.x); a = (.10+.16*k.y)*smoothstep(0.,.2,y)*smoothstep(1.05,.45,y); }",fragmentShader:"varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(1.,.93,.90, smoothstep(1.,.55,d)*(.65+.35*smoothstep(.4,.9,d))*a*uA); }"}));return r.frustumCulled=!1,r.renderOrder=20,{m:r,u:s}}function Bp(){let i=new Pe,e={uT:{value:0},uRoom:{value:0},uFlash:{value:new _e(0)},uDawn:{value:0}},t=new ee(new Qe(70,32,20),new Vt({uniforms:e,side:dn,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:jc+`varying vec3 d; uniform float uT, uRoom, uDawn; uniform vec3 uFlash;
void main(){ vec3 n = normalize(d); float y = n.y;
  vec3 c = mix(vec3(.50,.30,.47), vec3(.27,.20,.44), smoothstep(-.02,.14,y));
  c = mix(c, vec3(.10,.11,.32), smoothstep(.1,.42,y)); c = mix(c, vec3(.045,.06,.2), smoothstep(.4,.95,y));
  c += vec3(.42,.17,.10) * exp(-pow(abs(y-.01)*11.,1.3)) * .55;
  float a = atan(n.x, -n.z);
  float band = ns(vec2(a*3.+uT*.03, 1.)) * .22 + .34, cur = exp(-pow((y-band)*7.,2.)) * (.35+.65*ns(vec2(a*16.+uT*.12, y*2.)));
  c += mix(vec3(.05,.34,.34), vec3(.30,.16,.46), smoothstep(.2,.55,y)) * cur * .55 * smoothstep(1.9,.4,abs(a));
  if (uDawn > 0.) { vec3 m = mix(vec3(.96,.68,.50), vec3(.88,.62,.64), smoothstep(.0,.2,y)); m = mix(m, vec3(.46,.54,.82), smoothstep(.12,.7,y)); m += vec3(.30,.20,.08) * exp(-length(vec2(a*.9, (y-.03)*2.2))*2.6); c = mix(c, m, smoothstep(0., 1., uDawn*1.5 - y*.5)); } // 天亮：从海平线往上漫
  c += uFlash * smoothstep(-.1,.5,y) * .22;
  vec3 room = mix(vec3(.17,.085,.10), vec3(.085,.05,.10), smoothstep(-.35,.5,y));
  for (int i=0;i<16;i++){ float f=float(i); vec2 p = vec2(h1(vec2(f,3.))*3.-1.5, h1(vec2(f,7.))*1.1-.3); float r=.05+.07*h1(vec2(f,9.));
    float q = length(vec2(a,y)-p); vec3 w = mix(vec3(1.,.66,.34), vec3(1.,.42,.5), h1(vec2(f,5.))); room += w * smoothstep(r,r*.72,q) * (.13+.07*sin(uT*.6+f*2.)); }
  gl_FragColor = vec4(mix(c, room, uRoom) + (h1(gl_FragCoord.xy)-.5)/255.*1.5, 1.); }`}));t.renderOrder=-10,i.add(t);let n=520,s=[],r=[];for(let d=0;d<n;d++){let u=ft(Kn),p=Math.pow(Math.random(),.8)*.95+.05,x=Math.sqrt(1-p*p);s.push(Math.cos(u)*x*66,p*66,Math.sin(u)*x*66),r.push(ft(),Math.pow(Math.random(),4)*2.4+.9)}let o=new Et;o.setAttribute("position",new it(s,3)),o.setAttribute("k",new it(r,2));let a={uT:e.uT,uRoom:e.uRoom,uDawn:e.uDawn,uP:{value:1}},c=new mi(o,new Vt({uniforms:a,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hn,vertexShader:"attribute vec2 k; uniform float uT, uP; varying float a; void main(){ a = .45 + .55*sin(uT*(.6+k.x*2.)+k.x*40.); gl_PointSize = k.y*uP*1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying float a; uniform float uRoom, uDawn; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(vec3(1.,.95,.88), smoothstep(1.,.1,d)*a*(1.-uRoom)*(1.-uDawn)); }"}));c.renderOrder=-9,c.frustumCulled=!1,i.add(c);let l=new Pe,h=new ee(new En(2.1,40),new mt({color:16774102,toneMapped:!1,transparent:!0,depthWrite:!1})),f=$n(16769712,15,.42);return h.renderOrder=-8,f.renderOrder=-8,l.add(f,h),l.position.set(-17,27,-52),l.lookAt(0,0,0),i.add(l),{g:i,u:e,su:a,moon:l,update(d){e.uT.value=d;let u=(1-e.uRoom.value)*(1-e.uDawn.value);h.material.opacity=u,f.material.opacity=.42*u,e.uFlash.value.multiplyScalar(.94)}}}function zp(i,e){let n=new Uint8Array(1024*e.length);e.forEach((a,c)=>{for(let l=0;l<256;l++){let h=Math.round(a.shoreR(l/256*Kn)/8*255);n.set([h,h,h,255],(c*256+l)*4)}});let s=new ss(n,256,e.length);s.wrapS=Nn,s.magFilter=s.minFilter=yn,s.needsUpdate=!0;let r={uT:{value:0},uR:{value:200},tS:{value:s},uDawn:{value:0},uF:{value:new _e(0)}},o=new ee(new En(68,64),new Vt({uniforms:r,toneMapped:!1,transparent:!0,vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:jc+`varying vec3 w; uniform float uT, uR, uDawn; uniform sampler2D tS; uniform vec3 uF;
float foam(vec2 c, float row){ vec2 d = w.xz - c; float r = length(d); if (r > 9.) return 0.; float a = atan(d.y, d.x) / ${Kn.toFixed(5)};
  float q = r - texture2D(tS, vec2(a, row)).r * 8.; float n = ns(w.xz*3.+uT*.25)*.35;
  float e = smoothstep(.30,.0,abs(q-.10+n*.4)) * .85; float f = fract(q*.9 - uT*.16); return max(e, smoothstep(.13,0.,abs(f-.5)) * smoothstep(1.5,.15,q) * step(0.,q) * (.25+n)); }
void main(){ float D = length(w.xz); if (D > uR) discard; vec3 V = normalize(cameraPosition - w);
  vec2 p = w.xz; float far = length(cameraPosition.xz - p);
  float n1 = ns(p*vec2(.9,1.7)+vec2(uT*.3,uT*.2)), n2 = ns(p*vec2(2.1,4.)-vec2(uT*.4,-uT*.25));
  float fr = pow(1.-max(V.y,0.),4.);
  vec3 c = mix(vec3(.045,.085,.23), vec3(.30,.20,.42), clamp(fr*1.05,0.,1.)); c += (n1-.5)*.045;
  float sp = smoothstep(.72,.95,n1*.55+n2*.55); c += vec3(.42,.46,.72)*sp*.34*smoothstep(46.,6.,far);
  vec2 md = normalize(vec2(-17.,-52.)); vec2 v2 = normalize(p - cameraPosition.xz); float col = pow(max(dot(md,v2),0.), 260.);
  c += vec3(1.,.82,.55) * col * (.12 + .75*smoothstep(.5,.85,n2)) * .75;
  c = mix(c, mix(vec3(.34,.46,.66), vec3(.86,.62,.58), clamp(fr*1.3,0.,1.)) + sp*.26 + (n1-.5)*.06, uDawn);
  c += uF * (.10+.35*sp);
  float fo = ${e.map((a,c)=>`foam(vec2(${a.x.toFixed(2)},${a.z.toFixed(2)}), ${((c+.5)/e.length).toFixed(3)})`).reduce((a,c)=>`max(${a}, ${c})`)};
  c = mix(c, vec3(.72,.80,.97), clamp(fo,0.,1.)*.75);
  c = mix(c, vec3(.60,.34,.50), (.35*smoothstep(10.,34.,far) + .65*smoothstep(28.,64.,far)) * step(60., uR) * (1.-uDawn)); c = mix(c, mix(vec3(.708,.384,.521), vec3(.97,.70,.53), uDawn), smoothstep(44.,66.,far) * step(60., uR));
  gl_FragColor = vec4(c, 1.); }`}));return o.rotation.x=-Math.PI/2,o.position.y=i,o.renderOrder=-5,{m:o,u:r,update(a){r.uT.value=a,r.uF.value.multiplyScalar(.94)}}}function Op(i=420){let e=[],t=[];for(let o=0;o<i;o++)e.push(ft(),ft(),ft()),t.push(ft(.5,1),ft());let n=new Et;n.setAttribute("position",new it(e,3)),n.setAttribute("k",new it(t,2));let s={uT:{value:0},uP:{value:1},uC:{value:new P},uBall:{value:0},uA:{value:.8},uS:{value:0}},r=new mi(n,new Vt({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`attribute vec2 k; uniform float uT, uP, uBall, uS; uniform vec3 uC; varying float a;
void main(){ vec3 p = position; float s = uT*.045*k.x; 
  vec3 q = fract(vec3(p.x + sin(uT*.35+k.y*40.)*.014, p.y - s*1.2, p.z)) - .5; vec3 w = uC + q * vec3(20.,13.,20.);
  if (uBall > 0.) { float h = fract(p.y - uT*.05*k.x + uS*.35*(k.y-.35)), ang = p.x*6.283 + uT*.25*(k.y-.3) + uS*(.6+k.y); float y = (1.-h*2.); float r = sqrt(max(0.,1.-y*y))*sqrt(p.z); vec3 b = vec3(cos(ang)*r, -y, sin(ang)*r)*uBall + vec3(0.,1.1,0.); w = b; if (b.y < -.8) w.y = -99.; }
  vec4 mv = viewMatrix * vec4(w,1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(uP*k.x*34./-mv.z, 9.*uP); a = smoothstep(.6,3.,-mv.z); }`,fragmentShader:"varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(.95,.97,1., smoothstep(1.,.25,d)*a*uA); }"}));return r.frustumCulled=!1,r.renderOrder=6,{m:r,u:s}}function Gp(i=9e3){let e=u=>new vt(new Float32Array(i*u),u),t=new Et,n={position:e(3),vel:e(3),col:e(3),k:e(4)};for(let u in n)n[u].setUsage(Ah),t.setAttribute(u,n[u]);let s={uT:{value:0},uP:{value:1}},r=new mi(t,new Vt({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Hn,vertexShader:`attribute vec3 vel, col; attribute vec4 k; uniform float uT, uP; varying vec3 c; varying float a;
void main(){ float t = uT - k.x, q = t / k.y; if (t < 0. || q > 1.) { gl_Position = vec4(9.,9.,9.,1.); gl_PointSize = 0.; return; }
  vec3 p = position + vel * (1.-exp(-2.4*t))/2.4; p.y -= k.w*t*t;
  float tw = q > .55 ? .55+.45*sin(t*34.+k.z*90.) : 1.; a = (1.-smoothstep(.5,1.,q)) * tw; c = mix(vec3(1.,.97,.88), col, smoothstep(0.,.22,q));
  vec4 mv = viewMatrix * vec4(p,1.); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uP*k.z*150./-mv.z*(1.-.4*q), 2., 34.); }`,fragmentShader:"varying vec3 c; varying float a; void main(){ float d = length(gl_PointCoord-.5)*2.; float g = smoothstep(1.,0.,d); gl_FragColor = vec4(c*(g*g*1.2+smoothstep(.45,.0,d)), min(1.,a*g*1.5)); }"}));r.frustumCulled=!1,r.renderOrder=5;let o=0,a=new _e,c=new Set,l=[[16765562,16751964],[16748465,16765148],[9425919,14283263],[13215743,16757740],[10350792,16773800]],h=(u,p,x,g,m,v,b)=>{let y=o;o=(o+1)%i,a.set(x),n.position.setXYZ(y,u.x,u.y,u.z),n.vel.setXYZ(y,p[0],p[1],p[2]),n.col.setXYZ(y,a.r,a.g,a.b),n.k.setXYZW(y,g,m,v,b)},f=()=>{for(let u in n)n[u].needsUpdate=!0};function d(u,p,x){for(let g=0;g<18;g++){let m=g/18,v=x.x+(u.x-x.x)*m,b=x.z+(u.z-x.z)*m,y=x.y+(u.y-x.y)*(1-(1-m)**2);h({x:v+ft(-.03,.03),y,z:b},[0,-.2,0],16767392,p+m*.75,.5,.9,.05)}return p+.75}return{m:r,u:s,lit:c,PALS:l,burst(u,p,{n:x=130,r:g=3,pal:m=l[Math.floor(ft(l.length))],from:v=null,size:b=1.5}={}){let y=v?d(u,p,v):p,C=Math.random()<.22,w=ft(-.9,.9);for(let S=0;S<x;S++){let A=C?ft(-.12,.12):ft(-1,1),E=ft(Kn),M=Math.sqrt(1-A*A),L=g*2.4*(C?1:Math.random()<.3?ft(.3,.7):ft(.88,1.02)),X=[Math.cos(E)*M*L,A*L+(C?Math.sin(E)*M*L*.75+Math.cos(E)*w*L*.5:0),Math.sin(E)*M*L],D=ft(1.5,2.4),G=b*ft(.85,1.2),Y=m[S%4?0:1];for(let V=0;V<4;V++)h(u,X,Y,y+V*.055,D-V*.1,G*(1-V*.2),.3)}c.add({t:y,c:m[0]}),f()},shape(u,p,x,{hex:g=16765562,hex2:m=16756936,life:v=3.6,size:b=1.25,from:y=null}={}){let C=y?d(u,x,y):x;for(let w of p)h(u,[w[0]*2.4,w[1]*2.4+.05,(w[2]||0)*2.4],Math.random()<.72?g:m,C+ft(.08),v*ft(.85,1.05),b*ft(.85,1.25),.02);c.add({t:C,c:g}),f()},update(u,p){s.uT.value=u;for(let x of c)u>=x.t&&(c.delete(x),p(a.set(x.c)))}}}function Vp(i,e,t=900){let n=document.createElement("canvas");n.width=420,n.height=130;let s=n.getContext("2d",{willReadFrequently:!0});s.font="800 128px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,210,70,400);let r=s.getImageData(0,0,420,130).data,o=[];for(let a=0;a<130;a+=3)for(let c=0;c<420;c+=3)r[(a*420+c)*4+3]>120&&o.push([(c-210)/420*e,(65-a)/420*e,ft(-.1,.1)]);for(let a=o.length-1;a>0;a--){let c=Math.floor(ft(a+1));[o[a],o[c]]=[o[c],o[a]]}return o.slice(0,t)}var kp=(i,e=260)=>Array.from({length:e},(t,n)=>{let s=n/e*Kn,r=i/34*(n%5?1:ft(.3,.9));return[16*Math.sin(s)**3*r,(13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s))*r+.1*i,0]});function Wp(i,e=26){let t=[[.001,.52],[.13,.5],[.21,.42],[.225,.3],[.19,.14],[.145,0]].map(([f,d])=>new he(f,d)),n=new rs(t,14),s=n.attributes.position,r=[],o=new _e(16762222),a=new _e(15225903),c=new _e;for(let f=0;f<s.count;f++)c.copy(o).lerp(a,Math.min(1,s.getY(f)/.5)),r.push(c.r,c.g,c.b);n.setAttribute("color",new it(r,3));let l=new mt({vertexColors:!0,side:kt,toneMapped:!1}),h=[];return{list:h,launch(f,d,u=!1,p=null){if(h.length>=e){let b=h.shift();i.remove(b.g)}let x=new Pe,g=$n(16751178,1.7,.5);g.position.y=.2,x.add(new ee(n,l),g),i.add(x);let m=h.length,v=p||new P((m*.618%1-.5)*9+ft(-.4,.4),4.6+m*.37%1*4.6,-4.5-m*.53%1*7);h.push({g:x,from:f.clone(),to:v,t:u?d-99:d,ph:ft(9),rise:ft(7,9)})},update(f){for(let d of h){let u=Math.min(1,(f-d.t)/d.rise),p=1-(1-u)**2.2,x=Math.min(1,(f-d.t)*1.6);d.g.scale.setScalar(x*.95),d.g.position.set(d.from.x+(d.to.x-d.from.x)*p*p+Math.sin(f*.35+d.ph)*.35*p,d.from.y+(d.to.y-d.from.y)*p+Math.sin(f*.5+d.ph)*.12,d.from.z+(d.to.z-d.from.z)*p*p),d.g.rotation.z=Math.sin(f*.7+d.ph)*.07}}}}var wf=(i=1)=>new Vt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uA:{value:i}},vertexShader:"varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n, v; uniform float uA; void main(){ vec3 N = normalize(n); float f = pow(1.-abs(dot(N,normalize(v))), 2.6);
  float s = smoothstep(.965,.99,dot(N, normalize(vec3(-.55,.62,.56)))) + .5*smoothstep(.982,.995,dot(N, normalize(vec3(-.33,.79,.52)))) + .35*smoothstep(.05,.0,abs(length(N.xy-vec2(.1,-.05))-.86))*smoothstep(.1,.7,N.x-N.y*.3);
  gl_FragColor = vec4(mix(vec3(.62,.74,1.), vec3(1.), clamp(s,0.,1.)), clamp(f*.62+s*.6+.02,0.,1.)*uA); }`});var et=(i=0,e=0,t=0)=>new P(i,e,t),Lt=(i,e,t)=>i+(e-i)*t,hr=i=>Math.min(1,Math.max(0,i)),nn=i=>(i=hr(i),i*i*(3-2*i)),Tf=(i,e,t)=>{let n=(e-i)%Kn;return n>Math.PI&&(n-=Kn),n<-Math.PI&&(n+=Kn),i+n*t};async function Xp(i,{reduced:e=!1,ver:t=""}={}){var Jf,jf;let n=new cc({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!0});n.debug.checkShaderErrors=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),bp(n),n.toneMappingExposure=.86,n.shadowMap.enabled=!0,n.shadowMap.type=xh;let s=Math.min(devicePixelRatio||1,2),r=Mp(n),o=new no,a=new un(30,1,.1,160),c=vp();c.image.data.forEach((H,Q,U)=>{U[Q]=Math.round(70+H*185/255)});let l=(H,Q={})=>new Ls({color:H,gradientMap:c,...Q}),h=H=>H,f={toon:l,outlined:h},d=new Mc(6254808,3812444,.72),u=new Us(9677055,1.15),p=new Us(16759178,.62),x=new Us(16777215,0);u.position.set(-7,11,4),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.normalBias=.03,u.shadow.radius=5,Object.assign(u.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:30}),p.position.set(4,3.2,8),x.position.set(0,9,3),o.add(d,u,p,x);let g=Bp(),m=Op(e?160:420),v=Gp();o.add(g.g,m.m,v.m);let b=new Pe;o.add(b);let y=(H,Q=1)=>(H.onBeforeCompile=U=>{U.vertexShader=`varying vec3 vWN; varying vec3 vWP;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`),U.fragmentShader=`varying vec3 vWN; varying vec3 vWP;
`+U.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ float n = sin(vWP.x*9.+vWP.y*5.)*sin(vWP.z*8.-vWP.x*3.)*.10; float s = smoothstep(.42,.66,normalize(vWN).y+n) * ${Q.toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.60,.67,.90), s); }`)},H.customProgramCacheKey=()=>"snowy"+Q,H),C=et(10.5,0,-19),w={value:99},S={value:0},A=H=>{let Q=Tp(H),U=Q.geo.attributes.color,Le=Q.geo.attributes.snowable,ye=Q.geo.attributes.position,Ce=new _e(12174566),Ye=new _e;for(let De=0;De<U.count;De++){Ye.fromBufferAttribute(U,De);let _t=ye.getY(De);Ye.lerp(Ce,Math.max(Le.getX(De)*.94,_t>Zt+.12?.72:0)),U.setXYZ(De,Ye.r,Ye.g,Ye.b)}let W=l(16777215,{vertexColors:!0});W.onBeforeCompile=De=>{De.uniforms.uCut=w,De.uniforms.uT=S,De.vertexShader=`varying float vR; varying vec3 vP; varying vec3 vMv;
`+De.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR = length(transformed.xz); vP = transformed; vMv = (modelViewMatrix * vec4(transformed, 1.)).xyz;`),De.fragmentShader=jc+`varying float vR; varying vec3 vP; varying vec3 vMv; uniform float uCut, uT;
`+De.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (vR > uCut) discard; float snw = smoothstep(${(Zt+.14).toFixed(2)}, ${(Zt+.3).toFixed(2)}, vP.y);
{ float e = .12; vec2 q = vP.xz * vec2(.9, 1.5) + 7.; float h0 = ns(q) + .5*ns(q*2.3), hx = ns(q+vec2(e,0.)) + .5*ns((q+vec2(e,0.))*2.3), hz = ns(q+vec2(0.,e)) + .5*ns((q+vec2(0.,e))*2.3);
  float sh = dot(vec2(h0-hx, h0-hz)/e, normalize(vec2(-.8,.55))); diffuseColor.rgb *= 1. + snw * clamp(sh*.30, -.24, .24); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(.86,.90,1.10), snw*smoothstep(.5,1.2,h0)*.5); }`).replace("#include <opaque_fragment>",`{ vec2 g = vP.xz*34.; vec2 id = floor(g); float k = h1(id); vec2 o = vec2(h1(id+3.1), h1(id+9.7))*.6+.2; float tw = pow(.5+.5*sin(uT*(.5+k*1.6) + k*90. + dot(normalize(vMv), vec3(40.,60.,20.))), 14.); outgoingLight += snw * step(.90, k) * smoothstep(.22, .0, length(fract(g)-o)) * tw * vec3(1.5,1.45,1.6) * smoothstep(16.,5.,-vMv.z); }
#include <opaque_fragment>`)};let N=new ee(Q.geo,W);return N.receiveShadow=!0,Q.m=N,Q},E=A({R0:3.95,seed:3,wob:.06,slope:[.95,.4],beach:[.45,.2],rMax:7.4,segs:120}),M=A({R0:1.7,seed:8,wob:.12,slope:[.9,.4],beach:[.5,.2],rMax:5,segs:80});M.m.position.copy(C),b.add(E.m,M.m);let L=zp(Zt,[{x:0,z:0,shoreR:E.shoreR},{x:C.x,z:C.z,shoreR:M.shoreR}]);b.add(L.m);let X=(H,Q)=>E.height(Math.hypot(H,Q),Math.atan2(Q,H)),[D]=await Promise.all([gp(["cabin","pine","bush_a","rock_a","stump"],t),ip(t)]),G=y(l(16777215,{vertexColors:!0})),Y=new Pe;Y.position.copy(C),b.add(Y);let V=(H,Q,U,Le,ye=0,Ce=b,Ye=null)=>{let W=new ee(D[H],G);return W.position.set(Q,Ye!=null?Ye:(Ce===b?X(Q,U):0)-.02,U),W.scale.setScalar(Le),W.rotation.y=ye,W.castShadow=W.receiveShadow=!0,Ce.add(W),W},ce=2.05,Z=.16,ae=new Pe;ae.position.set(-.85,-.02,-2.3),ae.rotation.y=Z,ae.scale.setScalar(ce),b.add(ae),V("cabin",0,0,1,0,ae,.02);let xe=new mt({color:16757854}),Ne=[];for(let[H,Q,U,Le]of[[.22,.48,.42,0],[.51,.48,0,Math.PI/2]]){let ye=new ee(new an(.18,.18,.04),xe),Ce=$n(16754768,.8,.5);ye.position.set(H,Q,U),ye.rotation.y=Le,Ce.position.set(H+(Le?.1:0),Q,U+(Le?0:.1)),ae.add(ye,Ce),Ne.push(Ce)}let tt=new Li(16748608,3,6,1.5);tt.position.set(-.1,.62,.85),ae.add(tt);for(let[H,Q,U]of[[-3.15,-.75,1.35],[-2.65,-2.45,1.85],[.75,-3.3,1.95],[1.55,-2.75,1.5],[3.2,-1.55,1.35],[3.45,-.2,.95]])V("pine",H,Q,U,H*7);V("bush_a",-2.55,.1,.95,1),V("bush_a",1.1,-1.25,.8,2),V("rock_a",3.3,.85,.28,1),V("rock_a",-3.4,1.2,.32,2),V("rock_a",-2.3,3,.22,4);let ut=V("pine",2.1,-1.2,2,.6),se=[],pe=46,qe=[16761933,16740238,8376575,10350760,16753500];for(let H=0;H<pe;H++){let Q=H/pe,U=Q*5.2*Kn,Le=.5+Q*1.1,ye=(1.68-Le)*.43+.05,Ce=new ee(se.geo||(se.geo=new Qe(.026,8,6)),new mt({color:qe[H%5]}));Ce.position.set(Math.cos(U)*ye,Le,Math.sin(U)*ye),Ce.userData.c=new _e(qe[H%5]),ut.add(Ce),se.push(Ce)}let ve=new ee((()=>{let H=new An;for(let Q=0;Q<10;Q++){let U=Q/10*Kn+Math.PI/2,Le=Q%2?.055:.125;H[Q?"lineTo":"moveTo"](Math.cos(U)*Le,Math.sin(U)*Le)}return new Oi(H,{depth:.03,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})(),new mt({color:16766826}));ve.position.y=1.76,ut.add(ve);let Ke=$n(16762976,.9,.5);Ke.position.y=1.76,ut.add(Ke);let Je=.35,je=.35;V("pine",-.75,-.7,1.1,1,Y),V("pine",.7,-.95,.85,3,Y),V("rock_a",1.25,.2,.25,1,Y),V("stump",.16,.66,1.25,0,Y);let gt=new Pe;gt.add(new ee(new an(.44,.025,.3),l(13225694)));let le=new ee(new an(.44,.3,.02),l(14672880));le.position.set(0,.14,.18),le.rotation.x=.3,gt.add(le);let ge=new pi(new ti({map:la,transparent:!0}));ge.scale.setScalar(.13),ge.position.set(0,.15,.24),gt.add(ge),gt.position.set(.16,.3,.72),Y.add(gt);let I=new Li(9422079,.7,2.2,1.4);I.position.set(.16,.62,.62),Y.add(I);let ke=$n(16756832,1.6,.5);ke.position.set(-.55,.95,.35);let me=new Li(16750664,.7,4,1.5);me.position.set(-.55,1.1,.7),Y.add(ke,me);let Fe=new ee(new cn(.025,.03,.95,8),l(7031354));Fe.position.set(-.55,.47,.35);let Se=new ee(new Qe(.085,14,10),xe);Se.position.set(-.55,.95,.35),Y.add(Fe,Se);let rt=Array.from({length:5},(H,Q)=>{let U=$n(12567782,.3,.2);return U.material.blending=Bi,U.userData.p=Q/5,b.add(U),U}),Be=et(.28,1.56,-.12).multiplyScalar(ce).applyAxisAngle(et(0,1,0),Z).add(ae.position),R={},_=et(.42,0,1.6),k=new Pe,te=new Pe,ue=Hp(),re=new or({map:ue,specular:6959160,shininess:30,emissive:3803154}),z=new or({color:15316060,specular:16773324,shininess:46,emissive:3809288,side:kt}),q=.72,ne=.52,be=(H,Q,U,Le,ye,Ce,Ye=k)=>{let W=new ee(new Hc(H,Q,U,3,Le),ye);return W.position.y=Ce,W.castShadow=W.receiveShadow=!0,Ye.add(W),W};be(q,ne,q,.03,re,ne/2),be(.13,ne,q+.016,.006,z,ne/2+.002),be(q+.016,ne,.13,.006,z,ne/2+.002);let ie=be(q-.05,.1,q-.05,.01,new mt({color:16768150,toneMapped:!1}),ne+.03);ie.castShadow=!1,be(q+.09,.15,q+.09,.035,re,.075,te),be(.13,.152,q+.106,.006,z,.077,te),be(q+.106,.152,.13,.006,z,.077,te);let Ae=(H,Q,U=.35)=>{let Le=new Un(H.map(De=>et(...De))),ye=28,Ce=[],Ye=[];for(let De=0;De<=ye;De++){let _t=De/ye,Sn=Le.getPointAt(_t),jt=Q/2*(U<0?1:Lt(U,1,Math.sin(Math.PI*_t)));Ce.push(Sn.x,Sn.y,Sn.z-jt,Sn.x,Sn.y,Sn.z+jt),De<ye&&Ye.push(De*2,De*2+1,De*2+2,De*2+1,De*2+3,De*2+2)}let W=new Et;W.setAttribute("position",new it(Ce,3)),W.setIndex(Ye),W.computeVertexNormals();let N=new ee(W,z);return N.castShadow=!0,N};{let H=new Pe;H.position.y=.155;let Q=[[0,.02,0],[.1,.13,0],[.24,.2,0],[.34,.15,0],[.31,.05,0],[.16,.02,0],[0,.02,0]],U=[[0,.03,0],[.16,.05,.03],[.32,.02,.06],[.44,-.1,.09],[.5,-.27,.1]];for(let[ye,Ce]of[[.5,1],[Math.PI+.1,1],[-.75,.78],[Math.PI-1.25,.78]]){let Ye=Ae(Q,.15);Ye.rotation.y=ye,Ye.scale.setScalar(Ce),Ye.position.y=Ce<1?.035:0,H.add(Ye)}for(let ye of[-1.15,Math.PI+1.3]){let Ce=Ae(U,.1,-1);Ce.rotation.y=ye,Ce.scale.setScalar(.92),H.add(Ce)}let Le=new ee(new Qe(.068,16,12),z);Le.scale.set(1.15,.85,1.15),Le.position.y=.06,Le.castShadow=!0,H.add(Le),te.add(H)}let Re=ne;te.position.y=Re,k.add(te),k.position.copy(_),k.rotation.y=-.42,b.add(k);let $e=new Pe;b.add($e);let we=1,at=1,st=new pi(new ti({map:Np,color:16763271,transparent:!0,opacity:0,depthWrite:!1,blending:Hn}));st.position.copy(_).add(et(0,.75,-.6)),$e.add(st);let pt=$n(16756832,2.6,0);pt.position.copy(st.position),$e.add(pt);let F=$n(16767120,1.5,0);F.position.copy(_).add(et(0,ne+.04,.2)),$e.add(F);let He=Up(e?90:300);He.m.position.copy(_),$e.add(He.m);let J=Fp(e?0:22);o.add(J.m);let oe=(H,Q,U,Le,ye=Bi)=>{let Ce=new ee(oe.g||(oe.g=new di(1,1).rotateX(-Math.PI/2)),new mt({map:H,color:U,transparent:!0,opacity:Le,depthWrite:!1,blending:ye}));return Ce.scale.setScalar(Q),Ce.renderOrder=1,Ce},Ge=[[-1.12,2.3,1],[1.16,2.35,1.05],[-1.35,.75,1],[2.3,.75,1]].map(([H,Q,U],Le)=>{let ye=new Pe;ye.position.set(H,X(H,Q),Q),ye.scale.setScalar(U);let Ce=R.brass||(R.brass=new or({color:13209418,specular:16769192,shininess:40})),Ye=(jt,Ui,ki,Pt,ms)=>{let Eo=new ee(new cn(jt,Ui,ki,20),ms);return Eo.position.y=Pt,ye.add(Eo),Eo};Ye(.115,.125,.035,.018,Ce).castShadow=!0,Ye(.1,.11,.03,.27,Ce),Ye(.03,.095,.06,.315,Ce),Ye(.045,.045,.09,.08,R.wax||(R.wax=new mt({color:16769716})));let W=new ee(new $t(.045,.008,6,18),Ce);W.position.y=.37,ye.add(W);let N=Ye(.1,.11,.22,.145,R.glass||(R.glass=new or({color:16763271,transparent:!0,opacity:.22,specular:16777215,shininess:90,depthWrite:!1})));N.renderOrder=4;let De=new ee(R.fl||(R.fl=new Qe(.022,10,8)),R.fm||(R.fm=new mt({color:16773304,toneMapped:!1})));De.scale.y=1.9,De.position.y=.165;let _t=$n(16752714,.75,.6);_t.position.y=.17;let Sn=oe(Qc,1.9,16751178,.42,Hn);return Sn.position.y=.012,ye.add(De,_t,Sn),b.add(ye),{g:ye,fl:De,h:_t,pool:Sn,p:Le*1.7}});for(let H=0;H<9;H++){let Q=H/8,U=Lt(-.35,-.42,Q)+Math.sin(Q*3.4)*-.42+(H%2?.075:-.075),Le=Lt(3.95,2.12,Q),ye=oe(Dp,.16,4871584,.62);ye.position.set(U,X(U,Le)+.008,Le),ye.rotation.y=-.15+Math.cos(Q*3.4)*.35,$e.add(ye),ye.userData.op=.62,((Jf=$e.userData).paws||(Jf.paws=[])).push(ye)}let ze=[[-3.6,.1,-5.5,9,.34],[3.4,0,-6.5,10,.32],[0,-.1,-9,15,.34]].map(([H,Q,U,Le,ye])=>{let Ce=$n(11561618,1,ye);return Ce.material.blending=Bi,Ce.scale.set(Le,Le*.2,1),Ce.position.set(H,Zt+.35+Q,U),Ce.renderOrder=-4,Ce.userData={x:H,o:ye},b.add(Ce),Ce}),ct=new ee(new cn(.62,.3,1.9,24,1,!0),new Vt({transparent:!0,depthWrite:!1,side:kt,blending:Hn,toneMapped:!1,uniforms:{a:{value:0}},vertexShader:"varying float y; void main(){ y = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying float y; uniform float a; void main(){ gl_FragColor = vec4(1.,.82,.5, a*(1.-y)*(1.-y)*(1.-y)*.5); }"}));ct.position.y=1.4,k.add(ct);let Dt=new Li(16760944,0,4,1.4);Dt.position.y=.9,k.add(Dt);let Mt=new Pe;{let H=l(16774114,{side:kt,emissive:2890770});Mt.add(new ee(new di(.5,.34),H));let Q=new ee(new Et().setFromPoints([et(-.25,.17,.006),et(0,-.03,.012),et(.25,.17,.006)]).setIndex([0,1,2]),new mt({color:15646106}));Mt.add(Q);let U=new pi(new ti({map:la}));U.scale.setScalar(.13),U.position.set(0,-.02,.03),Mt.add(U),Mt.visible=!1,b.add(Mt)}let dt=new Pe;dt.position.set(1.72,0,1.28);{let H=new ee(new cn(.2,.25,.13,24),l(9067068));H.position.y=.065;let Q=new ee(new Qe(.115,16,8,0,Kn,0,1.5),l(15857151));Q.position.y=.11,Q.scale.y=.5;let U=new ee(D.pine,G);U.scale.setScalar(.125),U.position.set(.02,.15,0);let Le=new ee(new Qe(.235,28,20),wf());Le.position.y=.31,Le.renderOrder=7,H.castShadow=!0;let ye=$n(11065599,1.3,0);ye.position.y=.32,dt.add(H,Q,U,Le,ye),dt.userData={gl:ye}}b.add(dt);let sn=!1,hn=!1,Vi=0,fe=6.1,de=new Pe;{let H=new ee(new Qe(fe,64,48),wf());H.position.y=1.1,H.renderOrder=8;let Q=l(10115636,{emissive:4857874}),U=[[0,-3.2],[6.15,-3.2],[6.3,-3.05],[6.22,-2.75],[5.8,-2.5],[5.72,-1.45],[5.9,-1.2],[5.86,-.98],[5.62,-.86]].map(([N,De])=>new he(N,De)),Le=new ee(new rs(U,72),Q);Le.material.side=kt;let ye=new ee(new $t(5.72,.09,10,80),l(16765565,{emissive:6964248}));ye.rotation.x=Math.PI/2,ye.position.y=-.88;let Ce=new Pe,Ye=new pi(new ti({map:la}));Ye.scale.setScalar(.85),Ye.position.set(0,-1.95,6.1),Ce.add(Ye);let W=new ee(new En(26,48),new Vt({transparent:!0,toneMapped:!1,uniforms:{uA:{value:1}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p; uniform float uA; void main(){ float r = length(p); vec3 c = mix(vec3(.34,.17,.13), vec3(.15,.075,.095), smoothstep(4.,19.,r)); c *= 1.-.55*smoothstep(7.5,4.4,r); c *= .94+.06*sin(p.y*5.+sin(p.x*.6)*1.5); gl_FragColor = vec4(c, smoothstep(26.,15.,r)*uA); }"}));W.rotation.x=-Math.PI/2,W.position.y=-3.2,W.renderOrder=-6,de.add(W,Le,ye,Ce,H),de.visible=!1,b.add(de)}let We=(H,Q)=>(H.root.scale.setScalar(Q),H.root.traverse(U=>{U.isMesh&&!U.material.transparent&&(U.castShadow=!0)}),{m:H,s:Q,to:null,speed:1.5,face:0,act:"idle",t0:0,look:null,hopY:0,blink:2,seat:null,done:null}),j=We(op(f),.7),Me=We(hp(f),.86),rn=mp(j.m,"crown",f);b.add(j.m.root,Me.m.root);let en={root:new Pe};{let H=Ip(f).root.children[0].children[0],Q=H.geometry.index?H.geometry.toNonIndexed():H.geometry.clone(),U=Q.attributes.position,Le=U.count,ye=new Map,Ce=[],Ye=[],W=Pt=>{for(;Ce[Pt]!==Pt;)Pt=Ce[Pt]=Ce[Ce[Pt]];return Pt},N=[];for(let Pt=0;Pt<Le;Pt++){let ms=[U.getX(Pt),U.getY(Pt),U.getZ(Pt)].map(Eo=>Math.round(Eo*2e3)).join();ye.has(ms)||(ye.set(ms,Ce.length),Ce.push(Ce.length)),N.push(ye.get(ms))}for(let Pt=0;Pt<Le;Pt+=3)Ce[W(N[Pt])]=W(N[Pt+1]),Ce[W(N[Pt+1])]=W(N[Pt+2]);for(let Pt=0;Pt<Le;Pt++){let ms=W(N[Pt]);Ye[ms]=Math.max((jf=Ye[ms])!=null?jf:-9,U.getY(Pt))}let De=[];for(let Pt=0;Pt<Le;Pt+=3)Ye[W(N[Pt])]<.3&&De.push(Pt,Pt+1,Pt+2);Q.setIndex(De);let _t=new ee(Q,H.material);_t.scale.set(2.5,2.3,3.3),_t.castShadow=!0,en.root.add(_t);let Sn=new ee(new cn(.02,.026,.72,8),l(8015157));Sn.position.set(-.98,.76,0);let jt=new ee(new Qe(.085,14,10),new mt({color:16761962})),Ui=$n(16754768,1.2,.5),ki=new Li(16752720,.9,3,1.5);for(let Pt of[jt,Ui,ki])Pt.position.set(-.98,1.16,0);en.root.add(Sn,jt,Ui,ki),b.add(en.root)}let jn=.52,pr=et(Math.cos(jn),0,Math.sin(jn)),mr=E.shoreR(jn),al=pr.clone().multiplyScalar(mr+.98).setY(Zt+.03),Mo=pr.clone().multiplyScalar(mr-.62),fa=new Un([et(C.x-2.9,Zt+.03,C.z+3),et(6.6,Zt+.03,-11.5),et(8.6,Zt+.03,-5),et(8.9,Zt+.03,1.2),pr.clone().multiplyScalar(mr+2.6).setY(Zt+.03),al],!1,"centripetal"),T={q:0,on:!1,t0:0},B=et(.4,0,1.6),K=et(-.5,0,1.78),$=et(C.x+.16,0,C.z+.02),O=[],Te=(H,Q,U={})=>{let Le=O.find(ye=>!ye.visible);if(!Le){if(O.length>90)return;Le=new pi(new ti({transparent:!0,depthWrite:!1})),Le.renderOrder=7,O.push(Le),b.add(Le)}Le.material.map=H,Le.material.needsUpdate=!0,Le.visible=!0,Le.userData={t0:Ie,at:Q.clone(),dx:ft(-.3,.3),dz:ft(-.1,.25),life:1.5,size:.2,up:.8,...U}},Xe=H=>H.m.head.getWorldPosition(et()).add(et(0,.34,0)),Ve=(H,Q=6)=>{for(let U=0;U<Q;U++)Ze(U*.13,()=>Te(la,Xe(H).add(et(ft(-.25,.25),0,.15)),{size:ft(.14,.26)}))},Ie=0,ht=0,lt=[],nt=[],Ze=(H,Q)=>lt.push({t:Ie+H,fn:Q,seq:ht}),Ee=(H,Q,U)=>{H.act!==Q&&(H.act=Q,H.t0=Ie),U!==void 0&&(H.face=U)},Nt=(H,Q,U=1.6,Le=null)=>{H.to=Q.clone(),H.speed=U,H.done=Le},Bn=(H,Q)=>Math.atan2(Q.x-H.m.root.position.x,Q.z-H.m.root.position.z),St={open:{at:et(.02,.78,1.5),w:2.95,h:2.5,az:.06,el:.15,f:46},cat:{at:et(0,.85,1.2),w:3,h:2.35,az:-.12,el:.12},sky:{at:et(.1,2.75,0),w:6.2,h:6.2,az:.03,el:-.02},his:{at:et(C.x+.1,.85,C.z+.2),w:3.2,h:2.5,az:-.32,el:.13},nap:{at:et(-.6,.55,1.6),w:2.4,h:1.75,az:.08,el:.24},both:{at:et(.25,.8,1.45),w:2.9,h:2.2,az:.06,el:.11},near:{at:et(.2,.78,1.5),w:2.3,h:1.85,az:-.14,el:.08},home:{at:et(.1,1.15,.1),w:5.2,h:3.7,az:.2,el:.17},wide:{at:et(.3,1.7,0),w:8.2,h:6.4,az:.12,el:.16},list:{at:et(.15,3.2,0),w:6.4,h:7.4,az:-.05,el:.03},globe:{at:et(0,.1,0),w:13.4,h:12.8,az:.16,el:.15}},Ue={at:St.open.at.clone(),w:4.6,h:4,az:.45,el:.3,f:46},It={...St.open},At=1.6,Ct=(H,Q=1.6,U={})=>{Ni=null,It={...St[H],...U},At=Q,oi=null},ds=()=>{Ue.at.copy(It.at);for(let H of["w","h","az","el"])Ue[H]=It[H];Ue.f=It.f||30},Pn=10,Ni=null,Ht=0,zn=0,oi=null,Xt=1,tn=1,gn={l:0,r:0,t:0,b:0},On={l:0,r:0,t:0,b:0};function pm(H){let Q=1-Math.exp(-H*At),U=1-Math.exp(-H*3.2);oi&&oi(),Ue.at.lerp(It.at,Q);for(let De of["w","h","az","el"])Ue[De]=Lt(Ue[De],It[De],Q);Ue.f=Lt(Ue.f,It.f||30,Q),Math.abs(a.fov-Ue.f)>.01&&(a.fov=Ue.f,a.updateProjectionMatrix());for(let De in On)On[De]=Lt(On[De],gn[De],U);let Le=Math.max(.2,1-On.l-On.r),ye=Math.max(.2,1-On.t-On.b),Ce=Math.tan(a.fov*Math.PI/360),Ye=Math.max(Ue.h/ye/(2*Ce),Ue.w/Le/(2*Ce*a.aspect));Ni&&(Ye=Ni.dist(Ye));let W=Ue.az+(e?0:Math.sin(Ie*.13)*.05),N=Ue.el+(e?0:Math.sin(Ie*.17)*.012);a.position.set(Ue.at.x+Math.sin(W)*Math.cos(N)*Ye,Ue.at.y+Math.sin(N)*Ye,Ue.at.z+Math.cos(W)*Math.cos(N)*Ye),Pn=Ye,a.position.y=Math.max(a.position.y,.25),a.lookAt(Ue.at),a.setViewOffset(Xt,tn,Xt*(On.r-On.l)/2,tn*(On.b-On.t)/2,Xt,tn),m.u.uC.value.copy(Ue.at).lerp(a.position,.45)}function Gf(H,Q,U,Le){let ye=H.m,Ce=U-H.t0,Ye=H===j,W=1-Math.exp(-Le*9),N={y:0,rx:0,ry:0,rz:Math.sin(U*1.7+(Ye?0:2))*.035,sy:1+Math.sin(U*3.2)*.012,arms:[[.25,0],[.25,0]],hx:0,hz:Math.sin(U*.8)*.05,hy:Math.sin(U*.45+(Ye?0:1))*.18,eyes:"open",blush:.5,tail:2},De=(jt,Ui)=>{let ki=Ce%jt/.45;return ki<1?Math.sin(ki*Math.PI)*Ui:0};switch(H.act){case"wait":N.y=De(2.6,.14),N.hy=.35+Math.sin(U)*.15,N.arms=[[.5,-.5],[.5,-.5]],N.tail=5;break;case"tapg":N.arms=[[.4,-.5],[.9,-1.25+Math.sin(U*9)*.22]],N.rx=.1,N.hx=.1,N.hy=.3,N.eyes="wide",N.blush=.7,N.tail=7;break;case"peep":N.arms=[[.6,-1],[.9,-1.3]],N.rx=.16+Math.sin(U*2)*.03,N.hx=.05,N.hy=.4,N.hz=.16,N.eyes="wide",N.blush=.8,N.tail=5;break;case"cheer":N.y=De(.62,.3),N.arms=[[2.5+Math.sin(U*12)*.2,0],[2.5-Math.sin(U*12)*.2,0]],N.eyes="happy",N.blush=.9,N.hx=-.12,N.tail=8;break;case"up":N.hx=-.34,N.eyes="wide",N.arms=[[.5,-.7],[.5,-.7]],N.blush=.8;break;case"wave":N.arms[1]=[2.45+Math.sin(U*9)*.35,0],N.eyes="happy",N.hz=.1,N.tail=6;break;case"type":{N.rx=.1,N.hx=.12+Math.sin(U*2)*.03;let jt=U*15;N.arms=[[.35,-1.25+Math.sin(jt)*.16],[.35,-1.25-Math.sin(jt)*.16]],N.hy=Math.sin(U*.9)*.12;break}case"nap":N.rz=Math.PI/2-.06,N.y=.43+Math.sin(U*1.5)*.012,N.sy=1+Math.sin(U*1.5)*.018,N.arms=[[.4,-1.1],[.5,-.9]],N.hz=.05,N.hy=0,N.eyes="sleep",N.blush=.75,N.tail=.6;break;case"miss":N.arms=[[.7,-1],[.7,-1]],N.eyes="wide",N.y=De(1.3,.12),N.tail=6;break;case"hug":N.rx=.14,N.arms=[[1.25,-1],[1.25,-1]],N.eyes="happy",N.blush=1,N.sy=1+Math.sin(U*5)*.012,N.hy=0;break;case"posA":N.arms=Ye?[[.3,0],[2.5,0]]:[[2.5,0],[.3,0]],N.hz=Ye?.16:-.16,N.eyes="happy",N.rz=Ye?.07:-.07,N.hy=0,N.blush=.9;break;case"posB":N.y=De(.9,.24),N.arms=[[2.4,0],[2.4,0]],N.eyes="happy",N.hy=0;break;case"pat":N.arms[Ye?1:0]=[1.95,-.75+Math.sin(U*7)*.2],N.rx=.06,N.eyes="happy",N.hx=.12,N.hy=0;break;case"petted":N.hx=.14,N.hz=Math.sin(U*7)*.05,N.eyes="happy",N.blush=1,N.sy=.97+Math.sin(U*7)*.012,N.hy=0,N.tail=4;break;case"lean":N.rz=(Ye?-1:1)*(.13+Math.sin(U*1.1)*.012),N.hz=(Ye?-1:1)*.2,N.eyes="sleep",N.blush=.95,N.hy=0,N.arms=[[.3,-.35],[.3,-.35]],N.sy=1+Math.sin(U*1.5)*.014;break;case"kiss":{let jt=hr(Ce/.5);N.rx=.2*jt,N.eyes="happy",N.blush=1,N.arms=[[.7,-.9],[.7,-.9]],N.hy=0;break}case"leap":N.arms=[[2.3,0],[2.3,0]],N.eyes="happy",N.hx=-.1;break;case"run":N.arms=[[1.3,-.9],[1.3,-.9]],N.eyes="happy",N.hx=-.05,N.hy=0;break;case"row":N.arms=[[.5,-.9],[.5,-.9]],N.eyes="happy",N.hx=-.05;break}if(H.look){let jt=ye.body.worldToLocal(H.look.clone());N.hy=Math.max(-.8,Math.min(.8,Math.atan2(jt.x,jt.z)))}let _t=ye.body;_t.position.y=Lt(_t.position.y,N.y,H.act==="cheer"||H.act==="posB"?1:W),_t.rotation.x=Lt(_t.rotation.x,N.rx,W),_t.rotation.z=Lt(_t.rotation.z,N.rz,W),_t.scale.y=Lt(_t.scale.y,N.sy,W),ye.arms.forEach((jt,Ui)=>{let ki=Ui?1:-1;jt.rotation.z=Lt(jt.rotation.z,ki*N.arms[Ui][0],W),jt.rotation.x=Lt(jt.rotation.x,N.arms[Ui][1],W)}),ye.head.rotation.y=Lt(ye.head.rotation.y,N.hy,W*.6),ye.head.rotation.x=Lt(ye.head.rotation.x,N.hx,W),ye.head.rotation.z=Lt(ye.head.rotation.z,N.hz,W);let Sn=N.eyes;Sn==="open"&&U>H.blink&&(Sn="sleep",U>H.blink+.13&&(H.blink=U+ft(2,5))),ye.setEyes(Sn),ye.blushMat&&(ye.blushMat.opacity=Lt(ye.blushMat.opacity,N.blush,W)),ye.tail&&(ye.tail.rotation.y=Math.sin(U*N.tail)*.3),Ye&&(ye.cap.visible=H.act==="nap",rn.root.visible=H.act!=="nap"&&Vf,ye.bubble.visible=H.act==="nap",ye.bubble.visible&&ye.bubble.scale.setScalar(.4+Math.sin(U*.45%1*Math.PI)*1.1))}let Vf=!1;function kf(H,Q){let U=H.m.root;if(H.seat){H.seat(U);return}if(H.to){let ye=H.to.x-U.position.x,Ce=H.to.z-U.position.z,Ye=Math.hypot(ye,Ce),W=Math.min(Ye,H.speed*Q);if(Ye<.02){H.to=null;let N=H.done;H.done=null,N&&N()}else U.position.x+=ye/Ye*W,U.position.z+=Ce/Ye*W,U.rotation.y=Tf(U.rotation.y,Math.atan2(ye,Ce),1-Math.exp(-Q*9))}else U.rotation.y=Tf(U.rotation.y,H.face,1-Math.exp(-Q*7));let Le=U.position.z<-12;U.position.y=Le?0:X(U.position.x,U.position.z)}let ua=(H,Q,U=0)=>{H.seat=null,H.to=null,H.done=null,H.m.root.position.copy(Q),H.face=U,H.m.root.rotation.y=U};function Yn(H=.47,Q=.16,U=1.5){H=Math.max(H,.43),T.done||(T={q:1,on:!1,done:!0},ua(Me,et(Q+H,0,U))),Me.seat=null,Me.m.root.rotation.x=Me.m.root.rotation.z=0,k.visible=!1,j.look=Me.look=null,Nt(j,et(Q-H,0,U),2.4),Nt(Me,et(Q+H,0,U),2.4),j.face=Me.face=0}function ps(H=5,Q={}){for(let U=0;U<H;U++)Ze(U*ft(.35,.6),()=>{let Le=Math.min(5.5,2.2+2.6*(Xt/tn)),ye=ft(-12,-7),Ce=(U%2?1:-1)*ft(.3,Le);v.burst(et(Ce,ft(5.2,8.6),ye),Ie,{from:et(Ce*.8,Zt,ye),r:ft(2,3.1),...Q}),Gn("fw")})}let da=(H,Q=9)=>et(It.at.x-Math.sin(It.az)*Q,H,It.at.z-Math.cos(It.az)*Q),mm=Vp("2027",7.4),Wf=kp(4.4),Gn=()=>{},pa={open(){Ct("open",1.3),at=1,ua(j,K,.55),ua(Me,$,0),Ee(Me,"type");let H=()=>{Ee(j,"peep",1.05),Ze(3.4,()=>Ee(j,"tapg",.95)),Ze(5.6,()=>{Ee(j,"wave",.12),Ve(j,2)}),Ze(8,()=>Ee(j,"wait",.5)),Ze(10.5,H)};Ee(j,"wave",.12),Ze(2.4,H)},unwrap(){Ct("open",2,{w:3.1,h:2.7}),Ee(j,"up",.5),at=0,k.userData.open=Ie,Gn("open"),Ze(.35,()=>v.burst(et(_.x,1,_.z),Ie,{n:120,r:1.3,size:.55,pal:[16765562,16756936]})),Ze(.3,()=>{Mt.visible=!0,Mt.userData.t0=Ie}),Ze(1.2,()=>ps(2))},hello(){Mt.visible=!1,at=0,Ct("cat"),Vf=!0,Gn("pop"),Ee(j,"wave",0),O.length<30&&Ve(j,3),k.userData.gone=Ie},cheer(){Ct("sky",1.4),Ee(j,"cheer",0),ps(8),Ze(5,()=>Ee(j,"up"))},made(){Ct("his",.95),Ee(Me,"type",0),Ze(3.2,()=>{Ee(Me,"wave"),Ve(Me,4)}),Ze(7.5,()=>Ee(Me,"type")),Ee(j,"idle",0)},nap(){Ct("nap",1.5),Ee(j,"nap",0),j.to=null,T.done||(ua(Me,$,0),Ee(Me,"type"))},sail(){if(T.done)return pa.near();T={q:0,on:!0,t0:Ie,dur:10.5},Me.to=null,Me.seat=Q=>{let U=en.root.position,Le=Math.cos(en.root.rotation.y),ye=Math.sin(en.root.rotation.y);Q.position.set(U.x-Le*.16,U.y+.2,U.z+ye*.16),Q.rotation.order="YXZ",Q.rotation.set(-en.root.rotation.z,en.root.rotation.y+Math.PI/2,en.root.rotation.x)},Ee(Me,"row"),Ee(j,"miss"),Nt(j,et(B.x-.25,0,B.z),1.4),j.face=1,Gn("sail"),It={...St.his},At=5;let H=!0;oi=()=>{let Q=T.q,U=en.root.position,Le=nn((Q-.55)/.4);It.at=et(U.x,.35,U.z).lerp(et(3.5,.5,1.75),Le),It.w=Lt(3.7,6,Le),It.at.x=Math.max(It.at.x,U.x-It.w*.25),It.h=Lt(2.9,3.3,Le),It.el=Lt(.17,.2,Le),It.az=Lt(.5,.06,nn((Q-.35)/.55)),H&&(H=!1,ds())},Ze(10.5,()=>{let Q=Me.m.root,U=Q.position.clone(),Le=Mo.clone().setY(X(Mo.x,Mo.z)),ye=Ie;T.on=!1,T.done=!0,Ee(Me,"leap"),Gn("pop"),j.look=null,Me.seat=Ce=>{let Ye=hr((Ie-ye)/.75);Ce.rotation.x*=.8,Ce.rotation.z*=.8,Ye>=1&&(Ce.rotation.x=Ce.rotation.z=0),Ce.position.lerpVectors(U,Le,Ye),Ce.position.y+=Math.sin(Ye*Math.PI)*.75,Ce.rotation.y=Tf(Ce.rotation.y,Math.atan2(B.x-Le.x,B.z-Le.z),.15),Ye>=1&&(Me.seat=null,oi=null,Ct("near",1.1,{at:et(B.x,.8,B.z),w:2.9,h:2.1,az:.02}),Ee(Me,"run"),Nt(Me,et(B.x+.45,0,B.z+.02),2.3,()=>{Ee(j,"hug",1.25),Ee(Me,"hug",-1.35),Gn("pop"),Ve(j,7),Ve(Me,5),ps(3)}),Nt(j,et(B.x-.43,0,B.z),1.5),j.face=1.25)}})},near(){Yn(),Ct("near"),Ee(j,"hug",1.3),Ee(Me,"hug",-1.3),Ve(j,5)},photo(){Yn(.45),Ct("both",1.8),Ee(j,"posA",.06),Ee(Me,"posA",-.06),Ze(2.3,()=>Yf()),Ze(3.6,()=>{Ee(j,"posB"),Ee(Me,"posB")}),Ze(4.75,()=>Yf()),Ze(6,()=>{Ee(j,"idle"),Ee(Me,"idle")})},home(){Yn(.5,.15,1.2),Ct("home",1.1),je=1,Ee(j,"idle",-2.5),Ee(Me,"idle",2.7),Gn("glow"),Ze(4.2,()=>{j.face=.9,Me.face=-.9,Ee(j,"hug"),Ee(Me,"idle"),Ve(Me,4)})},stars(){Yn(.46,.15,1.4),Ct("sky",1,{h:7,at:et(0,3.1,0)}),Ee(j,"up",-2.9),Ee(Me,"up",2.9),cl=Ie+.9,Ze(.8,()=>xr.position.copy(da(6.1)));for(let H=0;H<5;H++)Ze(.6+H*1.3,()=>xm())},pat(){Yn(.43,.2,1.55),Ct("near",1.5),Ee(j,"petted",.35),Ee(Me,"pat",-.75),Ve(j,9),Ze(2.4,()=>Ve(j,6))},quiet(){Yn(.34,.15,1.5),Ct("both",.8),Ee(j,"idle",.12),Ee(Me,"idle",-.12),Gn("soft")},together(){Yn(.31,.15,1.5),Ct("home",.35,{w:4.4,h:3}),Ee(j,"lean",0),Ee(Me,"lean",0)},year(){Yn(.42),Ct("sky",1.5,{at:et(0,3.2,0),w:7.6,h:7}),Ee(j,"cheer",0),Ee(Me,"cheer",0),Ze(.5,()=>Xf()),Ze(3.4,()=>ps(6,{r:2}))},love(){Yn(.33,.15,1.55),Ct("near",1.6),Ee(j,"kiss",.8),Ee(Me,"petted",-1.1),Ve(j,9),Ve(Me,9),Ze(.9,()=>{v.shape(da(6.4),Wf,Ie,{hex:16740241,hex2:16761556,from:et(0,Zt,-9)}),Gn("fw")}),Ze(4,()=>{Ee(j,"idle",.1),Ee(Me,"idle",-.1)})},list(){Yn(.42,.15,1.5),Ct("list",1.1),Ee(j,"idle",0),Ee(Me,"idle",0),je=1,sn=!0},end(){Yn(.52,.15,1.5),Ct("both",1.2,{w:3.5,h:2.7}),Ee(j,"petted",.7),Ee(Me,"wave",-.5),sn=!0,je=1},yes(){Yn(.42),Ct("sky",1.3,{at:et(0,3.1,0),w:7.6,h:6.9}),Ee(j,"cheer",0),Ee(Me,"cheer",0),Ze(.3,()=>Xf()),Ze(3.2,()=>ps(4)),Ze(6.4,()=>ps(8)),Ve(j,9),Ze(4.9,()=>{v.shape(da(6.2),Wf,Ie,{hex:16740241,hex2:16761556,from:et(0,Zt,-9)})}),Ze(9,()=>{Ct("home",.5,{w:4.6,h:3.4}),Ee(j,"lean",0),Ee(Me,"lean",0),Yn(.31,.15,1.5),hn=!0})},dive({hit:H,done:Q}={}){Ze(4.1,()=>Q&&Q());let U=Ie,Le=Pn,ye=!1;Ct("globe",2.2),gr=1,Gn("whoosh"),Ee(j,"wave",0),Ee(Me,"wave",0);let Ce=et(0,1.1,0);Ni={dist(){let Ye=Ie-U,W=nn(Ye/.7),N=hr((Ye-.5)/1.6),De=nn((Ye-1.9)/2.6);return Lt(Lt(Le,Le*1.07,W),4.3,N*N*(3-2*N))+De*3.4}},oi=()=>{let Ye=Ie-U,W=nn((Ye-.5)/1.3),N=nn((Ye-1.7)/3);m.u.uS.value=Math.min(Ye,2.2)**2*1.5,It.at=et(.1,Lt(.1,1.15,W)+N*.55,Lt(0,.5,W)),It.f=Lt(30,64,W)-N*16,It.az=.16-W*.25+N*.75,It.el=.15+W*.02+N*.1,At=5,!ye&&a.position.distanceTo(Ce)<fe+.25&&(ye=!0,Jt=.1,gr=0,zn=1,Gn("open"),H&&H(),Ee(j,"cheer",.2),Ee(Me,"cheer",.2),Ze(.5,()=>{Ve(j,8),Ve(Me,6)}))}},cozy(){Ht=zn=0,m.u.uS.value=0,Yn(.31,.15,1.5),Ct("home",.8,{w:4.6,h:3.4}),Ee(j,"lean",0),Ee(Me,"lean",0),ps(3)},egg(){Ct("globe",.85),gr=1,Ee(j,"wave",0),Ee(Me,"wave",0),Gn("soft")},eggOut(){gr=0}};function Xf(){v.shape(da(6.5),mm,Ie,{life:4.6,size:1.05,from:et(0,Zt,-9)}),Gn("fw")}let Jt=0,gr=0,cl=-99,xr=new Pe,ll=Array.from({length:11},(H,Q)=>{let U=Q/11*Kn;return et(16*Math.sin(U)**3*.1,(13*Math.cos(U)-5*Math.cos(2*U)-2*Math.cos(3*U)-Math.cos(4*U))*.1,0)}),hl=new Ps(new Et().setFromPoints([...ll,ll[0]]),new nr({color:13623551,transparent:!0,opacity:0,toneMapped:!1})),gm=ll.map(H=>{let Q=$n(15397631,.6,0);return Q.position.copy(H),xr.add(Q),Q});xr.add(hl),xr.position.set(0,6.1,-9),o.add(xr);let qf=Array.from({length:4},()=>{let H=new ee(new di(3.4,.05),new Vt({transparent:!0,depthWrite:!1,blending:Hn,toneMapped:!1,uniforms:{a:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float a; void main(){ gl_FragColor=vec4(1.,.96,.88, a*v.x*v.x*smoothstep(1.,.0,abs(v.y-.5)*2.)); }"}));return H.visible=!1,o.add(H),H});function xm(){let H=qf.find(Le=>!Le.visible);if(!H)return;H.visible=!0;let Q=ft(-9,-1),U=ft(8,12.5);H.userData={t0:Ie,x:Q,y:U},H.rotation.z=-.5}let fl=Wp(b),RM=null,ul=null,dl=0;function Yf(){Gn("snap"),dl=1}let Zf=new wc,ym=!0,ma=0,pl=0;function Kf(H,Q=!1){Ie+=H,pl++;for(let W=lt.length-1;W>=0;W--)lt[W].seq!==ht&&lt.splice(W,1);for(let W of lt.filter(N=>Ie>=N.t))lt.splice(lt.indexOf(W),1),W.fn();let U=Ie;Ht+=Math.sign(zn-Ht)*Math.min(Math.abs(zn-Ht),H/2.1);{let W=nn(Ht);g.u.uDawn.value=L.u.uDawn.value=W,d.color.setRGB(Lt(.115,1,W),Lt(.162,.82,W),Lt(.686,.78,W)),d.intensity=Lt(.72,.85,W),p.intensity=Lt(.62,1.05,W),u.intensity=1.15*(1-W*.55)}g.update(U),L.update(U),m.u.uT.value=U,v.update(U,W=>{x.color.copy(W),x.intensity=1.1,g.u.uFlash.value.copy(W),L.u.uF.value.copy(W)}),x.intensity*=Math.exp(-H*3.2);{let W=T.on?nn(T.q=hr((U-T.t0)/T.dur))*.999:T.done?.999:0,N=fa.getTangentAt(W),De=en.root;if(De.position.copy(fa.getPointAt(W)),De.position.y+=Math.sin(U*1.6)*.025,De.rotation.order="YXZ",De.rotation.set(Math.sin(U*1.1)*.035,-Math.atan2(N.z,N.x),Math.sin(U*1.4)*.03+(T.done?.05:0)),T.on&&T.q>.04&&T.q<.96&&Math.floor(U*9)!==Math.floor((U-H)*9))for(let _t of[-1,1])Te(Qc,et(De.position.x-N.x*1-N.z*_t*.28,Zt+.05,De.position.z-N.z*1+N.x*_t*.28),{size:.5,up:0,life:1.9,dx:-N.z*_t*.5,dz:N.x*_t*.5,a:.42,flat:!0})}kf(j,H),kf(Me,H);for(let W of[j,Me])W.seat&&W.m.rig&&(W.m.rig.last.copy(W.m.root.position),W.m.rig.speed=0);sp(U,H),Gf(j,Me,U,H),Gf(Me,j,U,H),j.act==="nap"&&Math.floor(U*1.1)!==Math.floor((U-H)*1.1)&&Te(Lp,Xe(j).add(et(-.1,-.1,.2)),{size:.24,up:.9,life:2.4,dx:.35,dz:0});for(let W of O){if(!W.visible)continue;let N=W.userData,De=(U-N.t0)/N.life;if(De>=1){W.visible=!1;continue}W.position.set(N.at.x+N.dx*De+Math.sin(De*9+N.dx*20)*.03,N.at.y+N.up*De,N.at.z+N.dz*De),W.material.opacity=Math.min(1,De*8)*(1-De*De)*(N.a||1),N.flat?W.scale.set(N.size*(.6+De*1.4),N.size*(.16+De*.3),1):W.scale.setScalar(N.size*(.5+Math.min(1,De*5)*.5))}let Le=k.userData.open,ye=k.userData.gone;if(Le){let W=U-Le;k.rotation.z=0,F.material.opacity*=.95,te.position.set(W*.5,Re+W*2.6-W*W*1.9,-W*.3),te.rotation.set(-W*2,0,-W*3),te.visible=W<1.7,ct.material.uniforms.a.value=nn(W*4)*(ye?1-nn((U-ye)*1.2):1),Dt.intensity=3*ct.material.uniforms.a.value,ye&&U-ye>1&&k.scale.setScalar(Math.max(.001,1-nn((U-ye-1)*2)))}else{let W=(U+1.1)%5.2,N=W/.7,De=N<1?Math.sin(N*Math.PI*4)*(1-N):0,_t=.5+.5*Math.sin(U*1.5);k.rotation.z=De*.035,te.position.y=Re+.022+_t*.03+Math.abs(De)*.06,te.rotation.z=Math.sin(U*1.5+.6)*.018+De*.05,Dt.intensity=.55+_t*.3,F.material.opacity=.1+_t*.08+Math.abs(De)*.2}if(Mt.visible){let W=Math.min(1,(U-Mt.userData.t0)/1.5),N=nn(W);Mt.position.set(_.x,.5,_.z).lerp(et().lerpVectors(a.position,Ue.at,.45),N*N),Mt.position.y+=Math.sin(W*Math.PI)*.5,Mt.quaternion.copy(a.quaternion),Mt.rotateZ(Math.sin(W*7)*.25*(1-W)),Mt.rotateY((1-N)*5),Mt.scale.setScalar(.5+N*1.1)}{S.value=U,we=Lt(we,at,1-Math.exp(-H*1.6)),$e.visible=we>.01,He.u.uT.value=U,He.u.uA.value=we,st.material.opacity=.2*we,st.material.rotation=U*.05,st.scale.setScalar(3.7+Math.sin(U*.8)*.12),pt.material.opacity=.12*we;for(let W of $e.userData.paws)W.material.opacity=W.userData.op*we;J.u.uT.value=U,J.u.uA.value=Jt>.02?0:.35+.65*we,J.m.position.copy(a.position),J.m.quaternion.copy(a.quaternion);for(let W of Ge){let N=.86+.09*Math.sin(U*7.3+W.p)+.05*Math.sin(U*17+W.p*3);W.fl.scale.y=1.9*N,W.h.material.opacity=.55*N,W.pool.material.opacity=.36*N}for(let W of ze)W.position.x=W.userData.x+Math.sin(U*.07+W.userData.x)*.7,W.material.opacity=Jt>.02?0:W.userData.o*(1-nn(Math.hypot(Ue.at.x,Ue.at.z-1)/1.5-1))}Je=Lt(Je,je,1-Math.exp(-H*.9)),se.forEach((W,N)=>{let De=N/pe<Je*1.05?.72+.5*Math.sin(U*2.4+N*1.9):.12;W.material.color.copy(W.userData.c).multiplyScalar(Math.max(.1,De))}),Ke.material.opacity=.18+.4*Je+Math.sin(U*2)*.05,Ne.forEach((W,N)=>{W.material.opacity=.38+.24*Je+Math.sin(U*3.1+N)*.03}),tt.intensity=(2.2+2.2*Je)*(1-.7*nn(Ht));for(let W of rt){let N=(U*.13+W.userData.p)%1;W.position.set(Be.x+Math.sin(N*5+1)*.1+N*.5,Be.y+N*1.5,Be.z),W.scale.setScalar(.25+N*.7),W.material.opacity=Math.sin(N*Math.PI)*.2}I.intensity=.7+Math.sin(U*7)*.1,fl.update(U);{let W=U-cl,N=cl>0&&W>0?Math.min(1,W*.5)*(1-nn((W-9)/2)):0;xr.visible=N>.001,hl.material.opacity=N*.55,hl.geometry.setDrawRange(0,Math.floor(hr(W/3.6)*12)+1),gm.forEach((De,_t)=>{De.material.opacity=N*hr(W*3-_t)*(.8+Math.sin(U*4+_t*2)*.2)})}for(let W of qf)if(W.visible){let N=(U-W.userData.t0)/1.1;if(N>1){W.visible=!1;continue}W.position.set(W.userData.x+N*11,W.userData.y-N*6,-16),W.material.uniforms.a.value=Math.sin(N*Math.PI)}{let W=sn?Math.pow(Math.max(0,Math.sin(U*(hn?2.6:1.5))),3):0;dt.userData.gl.material.opacity=W*(hn?.95:.6),dt.position.y=hn?Math.abs(Math.sin(U*2.6))*.1:0}Jt+=Math.sign(gr-Jt)*Math.min(Math.abs(gr-Jt),H/2.6);let Ce=nn(Jt),Ye=Jt>.02;if(de.visible=Ye,g.u.uRoom.value=nn(Jt*1.35),L.u.uR.value=Ye?Lt(60,Math.sqrt(fe*fe-(1.1-Zt)**2)-.02,Math.min(1,nn(Jt*1.8))):200,w.value=L.u.uR.value,M.m.visible=Y.visible=Jt<.3,en.root.visible=Jt<.3,fl.list.forEach(W=>{W.g.visible=Jt<.4}),m.u.uBall.value=Jt>.45?fe*.93:0,m.u.uA.value=Jt>.45?nn((Jt-.45)*3):.8*(1-nn(Jt*2.4)),dt.visible=sn&&Jt<.3,dt.visible){Vi=Lt(Vi,1,1-Math.exp(-H*4));let W=nn(Jt/.26);dt.position.y+=W*1.5,dt.scale.setScalar(Math.max(.01,Vi)*(1+W*1.9)),dt.rotation.y=W*4,dt.userData.gl.material.opacity=Math.max(dt.userData.gl.material.opacity,W)}if(de.visible){de.scale.setScalar(1),de.children[4].material.uniforms.uA.value=Ce,de.children[0].material.uniforms.uA.value=Ce;for(let W of[1,2,3])de.children[W].visible=Jt>.25;v.m.visible=Jt<.3}else v.m.visible=!0;if(pm(H),!Q&&(r.render(o,a,.5,.8),dl&&(dl=0,ul)))try{let W=tn*(1-gn.t-gn.b),N=Xt*(1-gn.l-gn.r),De=Math.min(W,N)*.94,_t=document.createElement("canvas");_t.width=_t.height=360,_t.getContext("2d").drawImage(i,(Xt*gn.l+(N-De)/2)*s,(tn*gn.t+(W-De)/2)*s,De*s,De*s,0,0,360,360),ul(_t)}catch{}}function vm(){if(!ym)return;let H=Zf.getDelta();Kf(Math.min(.05,H)),pl>40&&(ma=ma*.95+(H>.034?.05:0),ma>.6&&s>1&&(s=Math.max(1,s-.5),ma=0,pl=0,ml()))}function ml(){Xt=innerWidth,tn=innerHeight,n.setPixelRatio(s),n.setSize(Xt,tn,!1),a.aspect=Xt/tn,a.updateProjectionMatrix();let H=n.getPixelRatio()*Math.min(1.25,Math.max(.8,tn/800));g.su.uP.value=m.u.uP.value=v.u.uP.value=He.u.uP.value=J.u.uP.value=H}addEventListener("resize",ml),ml(),pa.open();let AM=new Sc,CM=new he,$f=(H,Q,U,Le,ye=0)=>{let Ce=H.getWorldPosition(et()).add(et(0,ye,0)).project(a);return Ce.z<1&&Math.hypot((Ce.x*.5+.5)*Xt-Q,(.5-Ce.y*.5)*tn-U)<Le};return document.addEventListener("visibilitychange",()=>{Zf.getDelta()}),{start(){n.setAnimationLoop(vm)},step:Kf,get T(){return Ie},beat(H,Q){pa[H]&&(ht++,pa[H](Q))},pad(H){gn={l:0,r:0,t:0,b:0,...H}},snapPad(){Object.assign(On,gn)},lantern(H=!1){let Q=(Math.random()<.5?j:Me).m.root.position;fl.launch(et(Q.x+.2,1.2,Q.z-.2),Ie,H)},tap(H,Q){if(sn&&Jt===0&&$f(dt,H,Q,46,.3))return"globe";for(let U of[j,Me])if($f(U.m.root,H,Q,60,.6))return Ve(U,4),U===j?"cat":"dino";return null},miniAt(){let H=dt.getWorldPosition(et()).add(et(0,.3,0)).project(a);return{x:(H.x*.5+.5)*Xt,y:(.5-H.y*.5)*tn}},loud(){hn=!0},quietMini(){hn=!1},boom:H=>ps(H),on(H){H.cue&&(Gn=H.cue),H.snap&&(ul=H.snap)},debug:{cam:a,scene:o,R:n,cat:j,dino:Me,camS:Ue,shots:St}}}var Wt=null,Xn=null,ur=null,hM=0,Af=!1,Sf=.5,vo=i=>440*2**((i-69)/12),fM=[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]],uM=[[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[74,1],[72,1.5],[69,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]],dM=[[41,57,60],[36,55,64],[41,57,60],[46,58,62],[41,57,60],[36,55,64],[38,58,65],[41,57,60]];function _i(i,e,t,n,s="sine",r=ur){let o=Wt.createOscillator(),a=Wt.createGain();o.type=s,o.frequency.value=i,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.008),a.gain.exponentialRampToValueAtTime(8e-4,e+t),o.connect(a).connect(r),o.start(e),o.stop(e+t+.05)}var pM=(i,e,t)=>{_i(vo(i+12),e,2.2,t),_i(vo(i+12)*3.01,e,.5,t*.22),_i(vo(i),e,1.4,t*.3,"triangle")};function qp(){let i=.7142857142857143,e=Wt.currentTime+.25;for(let t of[fM,uM]){let n=0;t.forEach(([s,r])=>{pM(s,e+n*i+Math.random()*.012,.13),n+=r}),dM.forEach((s,r)=>{let o=e+(1+r*4)*i;s.forEach((a,c)=>{_i(vo(a),o+c*.05,3.4,c?.028:.05,"triangle"),c&&_i(vo(a+12),o+(c+.5)*i,1.2,.03)})}),e+=32*i}hM=setTimeout(qp,(e-Wt.currentTime-.3)*1e3)}function fr(i,e,t,n=.7,s="lowpass",r=0,o=e){let a=Wt.sampleRate*i,c=Wt.createBuffer(1,a,Wt.sampleRate),l=c.getChannelData(0);for(let p=0;p<a;p++)l[p]=(Math.random()*2-1)*(1-p/a)**2;let h=Wt.createBufferSource(),f=Wt.createBiquadFilter(),d=Wt.createGain(),u=Wt.currentTime+r;h.buffer=c,f.type=s,f.Q.value=n,f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(o,u+i),d.gain.value=t,h.connect(f).connect(d).connect(Xn),h.start(u)}var Rf=(i=.4)=>Xn&&Xn.gain.setTargetAtTime(Af||document.hidden?0:.8,Wt.currentTime,i),wi={start(){if(Wt){Wt.resume&&Wt.resume();return}try{Wt=new(window.AudioContext||window.webkitAudioContext)}catch{return}Xn=Wt.createGain(),Xn.gain.value=0,Xn.connect(Wt.destination),ur=Wt.createGain(),ur.gain.value=Sf,ur.connect(Xn);let i=Wt.createDelay(1),e=Wt.createGain(),t=Wt.createGain();i.delayTime.value=.36,e.gain.value=.34,t.gain.value=.3,ur.connect(i),i.connect(e),e.connect(i),i.connect(t),t.connect(Xn),Rf(1),qp(),document.addEventListener("visibilitychange",()=>{Rf(.1),document.hidden||Wt.resume()})},mute(i){Af=i,Rf(.08)},cue(i){if(!Wt||Af||document.hidden)return;let e=Wt.currentTime;i==="fw"?(fr(.5,700,.1,.5,"lowpass",.75,120),fr(.9,5200,.018,.8,"bandpass",.95)):i==="snap"?(fr(.05,3200,.3,1,"bandpass"),fr(.06,2200,.26,1,"bandpass",.09)):i==="pop"?(_i(620,e,.22,.1,"sine",Xn),_i(930,e+.07,.3,.08,"sine",Xn)):i==="open"||i==="glow"?[72,77,81,84,89].forEach((t,n)=>_i(vo(t+(i==="open"?0:5)),e+n*.075,1.2,.07,"sine",Xn)):i==="whoosh"?(fr(2.2,200,.22,.6,"bandpass",0,3600),fr(1.6,5200,.03,.8,"bandpass",1.5)):i==="sail"?fr(3.5,420,.1,.4,"lowpass",0,900):i==="tick"?(_i(520,e,.12,.1,"triangle",Xn),_i(1040,e+.06,.25,.06,"sine",Xn)):i==="no"&&(_i(240,e,.14,.1,"triangle",Xn),_i(200,e+.12,.2,.1,"triangle",Xn)),i==="soft"?ur.gain.setTargetAtTime(Sf*.6,e,1):i==="full"&&ur.gain.setTargetAtTime(Sf,e,1)}};var bt=(i,e=document)=>e.querySelector(i),mM=bt("#ui"),Jn=document.body,em=new TextEncoder,Hf=i=>new Promise(e=>setTimeout(e,i)),dr=matchMedia("(prefers-reduced-motion: reduce)").matches,sl={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},tm='<svg viewBox="0 0 96 96" aria-hidden="true"><g fill="currentColor"><ellipse cx="48" cy="62" rx="20" ry="16"/><ellipse cx="22" cy="42" rx="8" ry="11" transform="rotate(-23 22 42)"/><ellipse cx="39" cy="27" rx="8" ry="12" transform="rotate(-6 39 27)"/><ellipse cx="58" cy="27" rx="8" ry="12" transform="rotate(6 58 27)"/><ellipse cx="75" cy="42" rx="8" ry="11" transform="rotate(23 75 42)"/></g></svg>',nm='<svg class="peek" viewBox="0 0 92 58" aria-hidden="true"><g class="head"><path d="M16 30 L15 7 Q16 3 20 6 L34 16 Z M76 30 L77 7 Q76 3 72 6 L58 16 Z" fill="#f2cf9f"/><path d="M19 22 L19 11 L28 17 Z M73 22 L73 11 L64 17 Z" fill="#ff9fb0"/><path d="M12 62 Q8 14 46 13 Q84 14 80 62 Z" fill="#fff3dd"/><path d="M40 13 Q46 27 52 13 Z" fill="#f2cf9f"/><g class="lid" fill="#4a2f3b"><ellipse cx="31" cy="36" rx="5" ry="6.4"/><ellipse cx="61" cy="36" rx="5" ry="6.4"/><circle cx="33" cy="33.5" r="1.9" fill="#fff"/><circle cx="63" cy="33.5" r="1.9" fill="#fff"/></g><ellipse cx="22" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><ellipse cx="70" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><path d="M43.6 42 h4.8 l-2.4 2.8 z" fill="#e8788a"/></g><g fill="#fff8ea" stroke="#eccfae" stroke-width="1.2"><path d="M13 58 V50 Q13 43 21 43 Q29 43 29 50 V58 Z M63 58 V50 Q63 43 71 43 Q79 43 79 50 V58 Z"/><path d="M19 52 v5 M23 52 v5 M69 52 v5 M73 52 v5" fill="none"/></g></svg>',qn=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild},Ft=(i,e)=>(i.textContent=e,i),Yp=i=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(i)].map(e=>e.segment):i.match(/❤️|[\uD800-\uDBFF][\uDC00-\uDFFF]|[^]/g),_n=null,Pf="open",Nf={},im=0,sm=()=>innerWidth>innerHeight&&innerWidth>=700,Tn={beat(i,e){Pf=i,_n&&_n.beat(i,e)},pad(i){Nf=i,_n&&_n.pad(rm(i))},lantern(i){_n?_n.lantern(i):im++},loud(){_n&&_n.loud()},quietMini(){_n&&_n.quietMini()},tap(i,e){return _n?_n.tap(i,e):null}},rm=i=>{let e=sm(),t=e?{r:Math.min(.48,(Math.min(innerWidth*.44,560)+innerWidth*.04)/innerWidth)}:null;return{open:{t:e?.44:.47,b:.13},letter:t||{b:.52,t:.03},list:t||{b:.66},end:{b:e?.5:.46,t:.04},ok:{b:e?.42:.34},egg:{b:.26,t:.03}}[i]||{}};addEventListener("resize",()=>Tn.pad(Nf));async function gM(){try{if(/[?&]flat/.test(location.search))throw new Error("flat");let i=document.createElement("canvas").getContext("webgl2");if(!i)throw new Error("no webgl2");let e=i.getExtension("WEBGL_lose_context");e&&e.loseContext();let t=await Xp(bt("#c"),{reduced:dr,ver:window.G.models});for(_n=t,window.STAGE=t,t.on({cue:wi.cue,snap:xM}),t.pad(rm(Nf)),t.snapPad(),Pf!=="open"&&(t.beat("hello"),t.beat(Pf));im-- >0;)t.lantern(!0);t.start(),Jn.classList.add("ready"),bt("#c").addEventListener("webglcontextlost",()=>{_n=null,Jn.classList.remove("ready"),Jn.classList.add("flat")})}catch(i){console.warn("3d",i),Jn.classList.add("flat")}}var el=0;function xM(i){let e=bt("#flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on");let t=document.createElement("div");t.className="pola",t.style.setProperty("--r",(el%2?7:-8)+"deg");let n=sm();t.style.left=(el%2?n?31:56:5)+"%",t.style.top=(el%2?n?12:9:n?50:6)+"%",el++,t.append(i),bt("#photos").append(t),setTimeout(()=>t.remove(),6200)}var bo=null;function Gs(i,e){let t=bo;return t&&(t.classList.remove("in"),t.inert=!0,setTimeout(()=>t.remove(),700)),bo=e,e.classList.add(i.split(" ")[0]),mM.append(e),Jn.dataset.s=i,Tn.pad(i),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("in"))),e}var wn=null,Uf=null,om="",yM=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join(""),Zp=i=>crypto.subtle.digest("SHA-256",em.encode(i)),Kp=i=>btoa(String.fromCharCode(...new Uint8Array(i))),If=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),vM=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"http://localhost:8787":"https://api.hizilo.com",am=/[a-z0-9]{24}/;function bM(){let i=new URLSearchParams(location.search).get("k");return[location.hash,i,sl.get("nest.g1.key")].map(e=>(am.exec(e||"")||[])[0]).filter(Boolean)}async function cm(i,e){let t=await crypto.subtle.importKey("raw",await Zp("g1|"+i),"AES-GCM",!1,["encrypt","decrypt"]),n=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:e.slice(0,12)},t,e.slice(12))));Uf=t,om=yM(await Zp("g1-api|"+i)),sl.set("nest.g1.key",i),wn=n.text,await Promise.race([Hf(2500),Promise.all(Object.entries(n.fonts).map(async([s,r])=>{try{let o=new FontFace("g-"+s,If(r).buffer);await o.load(),document.fonts.add(o)}catch{}}))])}var MM=async i=>{let e=crypto.getRandomValues(new Uint8Array(12));return Kp(e)+"."+Kp(await crypto.subtle.encrypt({name:"AES-GCM",iv:e},Uf,em.encode(i)))},EM=async i=>{let[e,t]=i.split(".");return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:If(e)},Uf,If(t)))};async function lm(i){let e=new AbortController,t=setTimeout(()=>e.abort(),9e3);try{let n=await fetch(vM+"/gift",{method:i?"POST":"GET",headers:{authorization:"Bearer "+om,...i?{"content-type":"application/json"}:{}},body:i&&JSON.stringify(i),signal:e.signal});if(!n.ok){let s=new Error("api "+n.status);throw s.code=n.status,s}return n.json()}finally{clearTimeout(t)}}var Qt={ticks:{},wishes:[],q:[]};try{Qt={...Qt,...JSON.parse(sl.get("nest.g1.list")||"{}")}}catch{}var rl=()=>sl.set("nest.g1.list",JSON.stringify(Qt)),Cf=null,Ff=()=>{},ha=!1,hm=()=>Cf||(Cf=(async()=>{await null;try{for(;Qt.q.length;){let i={...Qt.q[0]},e=i.tmp;delete i.tmp;try{let t=await lm(i);if(i.op==="add"){let n=Qt.wishes.find(s=>s.id===e);n&&(n.id=t.id),Qt.q.forEach(s=>{s.id===e&&(s.id=t.id)})}}catch(t){if(!t.code||t.code>=500||t.code===401)throw t}Qt.q.shift(),rl()}ha=!1}catch{ha=!0}finally{Cf=null}Ff()})()),tl=i=>(Qt.q.push(i),rl(),hm());async function _M(){if(await hm(),!ha)try{let i=await lm();if(Qt.q.length)return;let e=[];for(let t of i.wishes)try{e.push({id:t.id,s:await EM(t.box),t:t.t})}catch{}if(Qt.q.length)return;Qt.ticks=i.ticks,Qt.wishes=e,rl(),Ff()}catch{ha=!0}}function wM(){let i=wn.open,e=qn('<section><div><h1 class="up"></h1><h2 class="up"></h2><div class="ticket up"><span></span><span></span></div></div><button class="btn" type="button"></button></section>');Ft(bt("h1",e),i.en),Ft(bt("h2",e),i.zh);let t=e.querySelectorAll(".ticket span");Ft(t[0],i.lines[0]),Ft(t[1],i.lines[1]);let n=Ft(bt(".btn",e),i.button);Gs("open",e),n.addEventListener("click",async()=>{n.disabled=!0,wi.start(),bt("#mute").hidden=!1,Tn.beat("unwrap"),e.classList.remove("in"),await Hf(_n?2100:500),fm()},{once:!0})}function fm(){let i=wn.letter,e=qn(`<section><div class="sheet">${nm}<div class="scroll" tabindex="0"><h2></h2></div><div class="foot"><div class="trail" aria-hidden="true">${i.paras.map(()=>tm).join("")}</div><button class="more" type="button"></button></div></div></section>`),t=bt(".scroll",e),n=bt(".more",e),s=e.querySelectorAll(".trail svg");Ft(bt("h2",e),i.title),Ft(n,wn.ui.tap);let r=-1,o=0,a=null,c=0,l=0,h=(x,g)=>{let m=document.createElement("p");g&&(m.className=g),m.setAttribute("aria-label",x),Yp(x).forEach((b,y)=>{let C=document.createElement("span");C.className="ch",C.style.setProperty("--i",y),C.textContent=b,C.setAttribute("aria-hidden","true"),m.append(C)}),t.append(m);let v=Yp(x).length*46+500;return[m,v]},f=x=>{let g=Math.max(0,x.offsetTop-t.offsetTop-Math.max(24,(t.clientHeight-x.offsetHeight)*.4));t.scrollTo({top:g,behavior:dr?"auto":"smooth"})},d=()=>{if(clearTimeout(c),o=0,a&&a.classList.add("all"),r<i.paras.length-1)n.classList.add("idle");else{let x=qn('<button class="btn" type="button"></button>');Ft(x,wn.ui.next),x.addEventListener("click",g=>{g.stopPropagation(),il()}),n.replaceWith(x)}},u=()=>{let x=performance.now();if(x-l<350)return;if(o){d();return}if(r>=i.paras.length-1)return;r++,l=x;let g=i.paras[r];s[r].classList.add("on"),n.classList.remove("idle"),Tn.beat(g.beat);let[m,v]=h(g.t);if(a=m,r===i.paras.length-1){let[b]=h(i.sign,"sign");b.style.setProperty("animation-delay","1s"),b.querySelectorAll(".ch").forEach((C,w)=>C.style.setProperty("--i",w+20)),v+=1100;let y=m;a={classList:{add:C=>{y.classList.add(C),b.classList.add(C)}}},f(b)}else f(m);o=x+v,c=setTimeout(d,v)},p=null;e.addEventListener("pointerdown",x=>{p=[x.clientX,x.clientY]}),e.addEventListener("click",x=>{x.target.closest(".btn")||p&&Math.hypot(x.clientX-p[0],x.clientY-p[1])>12||u()}),t.addEventListener("keydown",x=>{(x.key===" "||x.key==="Enter")&&(x.preventDefault(),u())}),e.classList.add("tapall"),e.style.pointerEvents="auto",Tn.beat("hello"),Gs("letter",e),setTimeout(()=>bo===e&&r<0&&u(),1700)}var $p=!1,Lf=!1;function il(){let i=wn.list,e=qn(`<section><div class="sheet">${nm}<div class="scroll"><h2></h2><p class="en"></p><ul></ul><div class="slot"></div><p class="note" role="status"></p></div><div class="foot"><span></span><button class="btn go" type="button"></button></div></div></section>`),t=bt("ul",e),n=bt(".slot",e);Ft(bt("h2",e),i.title),Ft(bt(".en",e),i.en),Ft(bt(".go",e),wn.ui.toEnd).addEventListener("click",Bf);let s=(c,l,h,f)=>{let d=document.createElement("li"),u=qn(`<button class="wish" type="button" role="checkbox"><span class="box">${tm}</span><span class="t"></span></button>`);if(Ft(bt(".t",u),c),u.setAttribute("aria-checked",!!l),u.addEventListener("click",()=>{let p=u.getAttribute("aria-checked")!=="true";u.setAttribute("aria-checked",p),wi.cue("tick"),p&&Tn.lantern(),h(p)}),d.append(u),f){let p=qn('<button class="del" type="button">×</button>');p.setAttribute("aria-label",wn.ui.del),p.addEventListener("click",f),d.append(p)}t.append(d)},r=()=>{t.textContent="",i.items.forEach((h,f)=>s(h,Qt.ticks[f],d=>{Qt.ticks[f]=d?1:0,tl({op:"tick",i:f,on:d})})),Qt.wishes.forEach(h=>s(h.s,h.t,f=>{h.t=f?1:0,tl({op:"mark",id:h.id,on:f})},()=>{Qt.wishes=Qt.wishes.filter(f=>f!==h),tl({op:"del",id:h.id}),r()}));let c=document.createElement("li"),l=qn('<button class="wish soft" type="button"><span class="box"></span><span class="t"></span></button>');Ft(bt(".t",l),i.more),l.addEventListener("click",a),c.append(l),t.append(c),Ft(bt(".note",e),ha&&Qt.q.length?wn.ui.offline:"")},o=()=>{n.textContent="";let c=Ft(qn('<button class="add" type="button"></button>'),i.add);c.addEventListener("click",a),n.append(c)};function a(){n.textContent="";let c=qn('<form class="form"><input maxlength="60" enterkeyhint="done" autocomplete="off"><button class="btn" type="submit"></button></form>'),l=bt("input",c);l.placeholder=wn.ui.ph,l.setAttribute("aria-label",wn.ui.ph),Ft(bt("button",c),wn.ui.save),n.append(c),l.focus(),c.scrollIntoView({block:"center"}),c.addEventListener("submit",async h=>{h.preventDefault();let f=l.value.trim();if(!f){o();return}let d="tmp"+Date.now().toString(36);Qt.wishes.push({id:d,s:f,t:0}),rl(),wi.cue("pop"),Tn.lantern(),l.blur(),scrollTo(0,0),o(),r(),bt(".scroll",e).scrollTo({top:1e5,behavior:"smooth"}),tl({op:"add",box:await MM(f),tmp:d})})}if(o(),r(),Ff=()=>bo===e&&r(),Tn.beat("list"),wi.cue("full"),!$p){$p=!0;let c=Object.values(Qt.ticks).filter(Boolean).length+Qt.wishes.length;for(let l=0;l<Math.min(12,c);l++)Tn.lantern(!0)}Gs("list",e),Of(e),_M()}function Bf(){TM();let i=wn.end,e=qn('<section><div class="win" role="dialog"><h2></h2><p></p><p></p><button class="btn" type="button"></button><button class="no" type="button" aria-disabled="true"></button></div></section>'),t=e.querySelectorAll("p");Ft(bt("h2",e),i.en),Ft(t[0],i.lines[0]),Ft(t[1],i.lines[1]),Ft(bt(".btn",e),i.yes).addEventListener("click",zf,{once:!0});let n=Ft(bt(".no",e),i.no);n.addEventListener("click",()=>{n.classList.remove("shake"),n.offsetWidth,n.classList.add("shake"),wi.cue("no")}),Tn.beat("end"),Gs("end",e),Of(e)}function zf(i){let e=wn.end,t=qn('<section><h2></h2><p class="l1"></p><div class="lines late"><p></p><p></p></div><div class="row late"><button class="btn" type="button"></button><button class="ghost" type="button"></button></div></section>'),n=t.querySelectorAll(".lines p"),s=t.querySelectorAll(".late");Ft(bt("h2",t),e.ok),Ft(bt(".l1",t),e.okLine),Ft(n[0],e.last[0]),Ft(n[1],e.last[1]),s[1].inert=!0,Ft(bt(".btn",t),wn.ui.home).addEventListener("click",()=>ol(!0)),Ft(bt(".ghost",t),wn.ui.again).addEventListener("click",()=>location.reload()),Tn.beat(i===!0?"cozy":"yes"),i===!0||wi.cue("open"),wi.cue("full"),Gs("ok",t),Of(t),setTimeout(()=>s[0].classList.add("on"),i===!0?300:dr?1500:5200),setTimeout(()=>{s[1].classList.add("on"),s[1].inert=!1,Lf&&Tn.quietMini()},i===!0?600:dr?2500:8e3)}function Of(i){if(_n||!Jn.classList.contains("flat"))return;let e=qn('<button class="spark" type="button" aria-label="✨"><i></i></button>');e.addEventListener("click",ol),i.append(e)}var nl=null;document.addEventListener("pointerdown",i=>{nl=[i.clientX,i.clientY]});document.addEventListener("pointerup",i=>{if(!/^(list|end|ok)$/.test(Jn.dataset.s)||i.target.closest&&i.target.closest("button, .sheet, .win, form")||!nl||Math.hypot(i.clientX-nl[0],i.clientY-nl[1])>14)return;let e=Tn.tap(i.clientX,i.clientY);e==="globe"?ol():e&&wi.cue("pop")});var Df=!1;function Jp(){if(Df)return;Df=!0;let i=()=>{Jn.classList.add("leave"),setTimeout(()=>{try{sessionStorage.setItem("nest.in",Date.now())}catch{}location.href="../"},950)};if(bo&&bo.classList.remove("in"),!_n||dr){i();return}Tn.pad("none");let e=!1,t=()=>{e||(e=!0,i())};Tn.beat("dive",{hit(){let n=bt("#flash");n.classList.remove("on"),n.offsetWidth,n.classList.add("on")},done:t}),setTimeout(t,9e3)}addEventListener("pageshow",i=>{i.persisted&&(Df=!1,Jn.classList.remove("leave"),um())});var jp=!1;async function TM(){if(jp||navigator.connection&&navigator.connection.saveData)return;jp=!0;let i=new Set,e=[],t=new URL("../",location.href),n=r=>{let o=new URL(r,t);o.origin===t.origin&&!i.has(o.href)&&(i.add(o.href),e.push(o.href))};try{let r=await(await fetch(t.href)).text();for(let o of r.matchAll(/(?:src|href)="([^"#]+\.(?:js|css)\?v=\d+)"/g))n(o[1]);n("vendor/three.module.min.js")}catch{return}let s=async()=>{for(;e.length;){let r=e.shift();try{let o=await fetch(r);if(!/\.js/.test(r)||/vendor/.test(r)){await o.arrayBuffer();continue}let a=await o.text();for(let c of a.matchAll(/from "(\.\/[\w-]+\.js\?v=\d+)"/g))n(c[1]);if(/three\/addons/.test(a))for(let c of a.matchAll(/from "three\/addons\/([^"]+)"/g))n("vendor/addons/"+c[1]);if(/\/models3d\.js/.test(r)){let c=new URL(r).search;for(let l of((/const NAMES = \[([^\]]+)\]/.exec(a)||[])[1]||"").matchAll(/"(\w+)"/g))n(`models/${l[1]}.glb${c}`)}}catch{}}};await Promise.all([s(),s(),s()]),window.WARM=i.size}function ol(i){if(Jn.dataset.s==="egg")return;i=i===!0;let e=i&&Lf;Lf=!0,Tn.quietMini();let t=Jn.dataset.s,n=qn('<section><button class="hit" type="button"></button></section>');bt(".hit",n).setAttribute("aria-label",wn.ui.next),wn.egg.forEach(h=>n.append(Ft(document.createElement("p"),h)));let s=[...n.querySelectorAll("p")],r=0,o=!1,a=()=>{r<s.length?s[r++].classList.add("on"):o||(o=!0,i&&(clearInterval(l),setTimeout(Jp,1600)))},c=setTimeout(()=>{a(),l=setInterval(a,2300)},dr?400:2400),l=0;bt(".hit",n).addEventListener("click",()=>{if(!o){r&&a();return}i||(clearTimeout(c),clearInterval(l),Tn.beat("eggOut"),wi.cue("full"),({list:il,end:Bf,ok:um}[t]||il)())}),Tn.beat("egg"),Gs("egg",n),e&&(clearTimeout(c),r=s.length,o=!0,setTimeout(Jp,_n&&!dr?2700:300))}function um(){zf(!0)}/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.GO={letter:fm,list:il,ending:Bf,success:zf,egg:ol});var Qp=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff3dc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff3dc"/>${i?'<path d="M16 9.5l5 5M21 9.5l-5 5"/>':'<path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'}</svg>`;{let i=bt("#mute"),e=!1;i.innerHTML=Qp(!1),i.addEventListener("click",()=>{e=!e,wi.mute(e),i.innerHTML=Qp(e),i.setAttribute("aria-label",e?"打开声音":"关掉声音")})}function SM(i,e){Jn.classList.remove("loading");let t=qn('<section class="lost"><p></p><form class="form"><input autocomplete="off" aria-label="链接"><button class="btn" type="submit">打开</button></form></section>');Ft(bt("p",t),e),Gs("lost",t),bt("form",t).addEventListener("submit",async n=>{n.preventDefault();let s=(am.exec(bt("input",t).value.split("#")[1]||bt("input",t).value)||[])[0];try{await cm(s,i)}catch{Ft(bt("p",t),"这条链接打不开，再核对一下是不是完整的。");return}dm()})}function dm(){Jn.classList.remove("loading"),gM(),wM()}(async()=>{let i=null;for(let e of[0,1200,3e3]){await Hf(e);try{let t=await fetch(window.G.bin);if(t.ok){i=new Uint8Array(await t.arrayBuffer());break}}catch{}}if(!i){Jn.classList.remove("loading");let e=qn('<section class="lost"><p>网络有点慢，没打开。</p><button class="btn" type="button">再试一次</button></section>');bt("button",e).addEventListener("click",()=>location.reload()),Gs("lost",e);return}for(let e of bM())try{await cm(e,i),dm();return}catch{}SM(i,"链接好像没复制完整。把收到的整条链接贴在这里：")})();})();
