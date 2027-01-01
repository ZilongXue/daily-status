(()=>{var Fp=0,wf=1,Bp=2;var Zu=1,K0=2,Wi=3,Pi=0,sn=1,Ot=2,vs=0,bs=1,Wn=2,Tf=3,Sf=4,Op=5,Xs=100,zp=101,Gp=102,Vp=103,kp=104,Wp=200,Xp=201,qp=202,Yp=203,Il=204,Pl=205,Zp=206,Kp=207,$p=208,Jp=209,jp=210,Qp=211,em=212,tm=213,nm=214,Ll=0,Dl=1,Hl=2,Ur=3,Nl=4,Ul=5,Fl=6,Bl=7,Ku=0,im=1,sm=2,Ms=0,rm=1,om=2,am=3,cm=4,$0=5,lm=6,dc=7,Rf="attached",hm="detached",$u=300,Fr=301,Br=302,Ol=303,zl=304,pc=306,An=1e3,qi=1001,Po=1002,Rn=1003,J0=1004;var Ar=1005;var un=1006,To=1007;var bi=1008;var Ki=1009,Ju=1010,ju=1011,Lo=1012,j0=1013,Ys=1014,ni=1015,Wo=1016,Q0=1017,eh=1018,Or=1020,Qu=35902,ed=1021,td=1022,ii=1023,nd=1024,id=1025,Dr=1026,zr=1027,Qr=1028,th=1029,sd=1030,nh=1031;var ih=1033,Na=33776,Ua=33777,Fa=33778,Ba=33779,Gl=35840,Vl=35841,kl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37808,Kl=37809,$l=37810,Jl=37811,jl=37812,Ql=37813,e0=37814,t0=37815,n0=37816,i0=37817,s0=37818,r0=37819,o0=37820,a0=37821,Oa=36492,c0=36494,l0=36495,rd=36283,h0=36284,f0=36285,u0=36286,fm=2200,um=2201,dm=2202,Gr=2300,Vr=2301,Zc=2302,Cr=2400,Ir=2401,za=2402,sh=2500,pm=2501,od=0,mc=1,Xo=2,mm=3200,gm=3201;var rh=0,xm=1,gs="",Bt="srgb",Cn="srgb-linear",gc="linear",Ht="srgb";var lr=7680;var Af=519,ym=512,vm=513,bm=514,ad=515,Mm=516,_m=517,Em=518,wm=519,d0=35044,oh=35048;var Cf="300 es",Yi=2e3,Ga=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,So=Math.PI/180,kr=180/Math.PI;function si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function Tm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ro(i,e,t){return(1-t)*i+t*e}function Rm(i,e,t,n){return Ro(i,e,1-Math.exp(-t*n))}function Am(i,e=1){return e-Math.abs(ah(i,e*2)-e)}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lm(i,e){return i+Math.random()*(e-i)}function Dm(i){return i*(.5-Math.random())}function Hm(i){i!==void 0&&(If=i);let e=If+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(i){return i*So}function Um(i){return i*kr}function Fm(i){return(i&i-1)===0&&i!==0}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hi={DEG2RAD:So,RAD2DEG:kr,generateUUID:si,clamp:tn,euclideanModulo:ah,mapLinear:Tm,inverseLerp:Sm,lerp:Ro,damp:Rm,pingpong:Am,smoothstep:Cm,smootherstep:Im,randInt:Pm,randFloat:Lm,randFloatSpread:Dm,seededRandom:Hm,degToRad:Nm,radToDeg:Um,isPowerOfTwo:Fm,ceilPowerOfTwo:Bm,floorPowerOfTwo:Om,setQuaternionFromProperEuler:zm,normalize:Lt,denormalize:vi},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],b=s[4],y=s[7],C=s[2],w=s[5],S=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*g+a*b+c*w,r[6]=o*p+a*y+c*S,r[1]=l*x+h*v+f*C,r[4]=l*g+h*b+f*w,r[7]=l*p+h*y+f*S,r[2]=d*x+u*v+m*C,r[5]=d*g+u*b+m*w,r[8]=d*p+u*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new xt;function cd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gm(){let i=Do("canvas");return i.style.display="block",i}var Pf={};function Eo(i){i in Pf||(Pf[i]=!0,console.warn(i))}function Vm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function km(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tt={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ht&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ht&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gs?gc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lf=[.64,.33,.3,.6,.15,.06],Df=[.2126,.7152,.0722],Hf=[.3127,.329],Nf=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[Cn]:{primaries:Lf,whitePoint:Hf,transfer:gc,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:Df,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Lf,whitePoint:Hf,transfer:Ht,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:Df,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var hr,p0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=Do("canvas")),hr.width=e.width,hr.height=e.height;let n=hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,Va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?p0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,pn=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qi,s=qi,r=un,o=bi,a=ii,c=Ki,l=i.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=si(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=$u;pn.DEFAULT_ANISOTROPY=1;var Ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(u+1)/2,C=(p+1)/2,w=(h+d)/4,S=(f+x)/4,R=(m+g)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=S/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=R/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},m0=class extends $i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends m0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var g0=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let g=1-a,p=c*d+l*u+h*m+f*x,v=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),w=Math.atan2(C,p*v);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}let y=a*v;if(c=c*g+d*y,l=l*g+u*y,h=h*g+m*y,f=f*g+x*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+h*f+c*u-l*d,e[t+1]=c*m+h*d+l*f-a*u,e[t+2]=l*m+h*u+a*d-c*f,e[t+3]=h*m-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new I,Ff=new dn,oi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),ia.subVectors(this.max,fo),fr.subVectors(e.a,fo),ur.subVectors(e.b,fo),dr.subVectors(e.c,fo),hs.subVectors(ur,fr),fs.subVectors(dr,ur),Bs.subVectors(fr,dr);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,hs.z,0,-hs.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return!jc(t,fr,ur,dr,ia)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,fr,ur,dr,ia))?!1:(sa.crossVectors(hs,fs),t=[sa.x,sa.y,sa.z],jc(t,fr,ur,dr,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,na=new oi,fr=new I,ur=new I,dr=new I,hs=new I,fs=new I,Bs=new I,fo=new I,ia=new I,sa=new I,Os=new I;function jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ym=new oi,uo=new I,Qc=new I,bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Qc)),this.expandByPoint(uo.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new I,el=new I,ra=new I,us=new I,tl=new I,oa=new I,nl=new I,Zs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){el.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),us.copy(this.origin).sub(el);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=us.dot(this.direction),c=-us.dot(ra),l=us.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(el).addScaledVector(ra,d),u}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){tl.subVectors(t,e),oa.subVectors(n,e),nl.crossVectors(tl,oa);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;us.subVectors(this.origin,e);let c=a*this.direction.dot(oa.crossVectors(us,oa));if(c<0)return null;let l=a*this.direction.dot(tl.cross(us));if(l<0||c+l>o)return null;let h=-a*us.dot(nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d+x*a,t[4]=m*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=m*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=m*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,u=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,Km)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ds.crossVectors(n,Vn),ds.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ds.crossVectors(n,Vn)),ds.normalize(),aa.crossVectors(Vn,ds),s[0]=ds.x,s[4]=aa.x,s[8]=Vn.x,s[1]=ds.y,s[5]=aa.y,s[9]=Vn.y,s[2]=ds.z,s[6]=aa.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],b=n[7],y=n[11],C=n[15],w=s[0],S=s[4],R=s[8],_=s[12],M=s[1],L=s[5],q=s[9],D=s[13],U=s[2],Y=s[6],V=s[10],he=s[14],K=s[3],de=s[7],ve=s[11],Te=s[15];return r[0]=o*w+a*M+c*U+l*K,r[4]=o*S+a*L+c*Y+l*de,r[8]=o*R+a*q+c*V+l*ve,r[12]=o*_+a*D+c*he+l*Te,r[1]=h*w+f*M+d*U+u*K,r[5]=h*S+f*L+d*Y+u*de,r[9]=h*R+f*q+d*V+u*ve,r[13]=h*_+f*D+d*he+u*Te,r[2]=m*w+x*M+g*U+p*K,r[6]=m*S+x*L+g*Y+p*de,r[10]=m*R+x*q+g*V+p*ve,r[14]=m*_+x*D+g*he+p*Te,r[3]=v*w+b*M+y*U+C*K,r[7]=v*S+b*L+y*Y+C*de,r[11]=v*R+b*q+y*V+C*ve,r[15]=v*_+b*D+y*he+C*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*u-n*c*u)+x*(+t*c*u-t*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+g*(+t*l*f-t*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=f*g*l-x*d*l+x*c*u-a*g*u-f*c*p+a*d*p,b=m*d*l-h*g*l-m*c*u+o*g*u+h*c*p-o*d*p,y=h*x*l-m*f*l+m*a*u-o*x*u-h*a*p+o*f*p,C=m*f*c-h*x*c-m*a*d+o*x*d+h*a*g-o*f*g,w=t*v+n*b+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=v*S,e[1]=(x*d*r-f*g*r-x*s*u+n*g*u+f*s*p-n*d*p)*S,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*S,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*u-n*c*u)*S,e[4]=b*S,e[5]=(h*g*r-m*d*r+m*s*u-t*g*u-h*s*p+t*d*p)*S,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*S,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*u+t*c*u)*S,e[8]=y*S,e[9]=(m*f*r-h*x*r-m*n*u+t*x*u+h*n*p-t*f*p)*S,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*u-t*a*u)*S,e[12]=C*S,e[13]=(h*x*s-m*f*s+m*n*d-t*x*d-h*n*g+t*f*g)*S,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*S,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*d+t*a*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,x=o*h,g=o*f,p=a*f,v=c*l,b=c*h,y=c*f,C=n.x,w=n.y,S=n.z;return s[0]=(1-(x+p))*C,s[1]=(u+y)*C,s[2]=(m-b)*C,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+b)*S,s[9]=(g-v)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xi.copy(this);let l=1/r,h=1/o,f=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=f,xi.elements[9]*=f,xi.elements[10]*=f,t.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Yi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,m;if(a===Yi)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ga)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yi){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(o-r),d=(t+e)*l,u=(n+s)*h,m,x;if(a===Yi)m=(o+r)*f,x=-2*f;else if(a===Ga)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new I,xi=new tt,Zm=new I(0,0,0),Km=new I(1,1,1),ds=new I,aa=new I,Vn=new I,Bf=new tt,Of=new dn,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$m=0,zf=new I,mr=new dn,zi=new tt,ca=new I,po=new I,Jm=new I,jm=new dn,Gf=new I(1,0,0),Vf=new I(0,1,0),kf=new I(0,0,1),Wf={type:"added"},Qm={type:"removed"},gr={type:"childadded",child:null},il={type:"childremoved",child:null},kt=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Xn,n=new dn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new xt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Gf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(kf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(po,ca,this.up):zi.lookAt(ca,po,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(zi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new I(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new I,Gi=new I,sl=new I,Vi=new I,xr=new I,yr=new I,Xf=new I,rl=new I,ol=new I,al=new I,cl=new Ct,ll=new Ct,hl=new Ct,xs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Gi.subVectors(n,t),sl.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Gi),c=yi.dot(sl),l=Gi.dot(Gi),h=Gi.dot(sl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return cl.setScalar(0),ll.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(e,t),ll.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Gi.subVectors(e,t),yi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),yi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),yr.subVectors(r,n),rl.subVectors(e,n);let c=xr.dot(rl),l=yr.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let h=xr.dot(ol),f=yr.dot(ol);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xr,o);al.subVectors(e,r);let u=xr.dot(al),m=yr.dot(al);if(m>=0&&u<=m)return t.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(yr,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Xf.subVectors(r,s),a=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(Xf,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},la={h:0,s:0,l:0};function fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=ah(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fl(o,r,e+1/3),this.g=fl(o,r,e),this.b=fl(o,r,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Tt.fromWorkingColorSpace(Sn.copy(this),e),Math.round(tn(Sn.r*255,0,255))*65536+Math.round(tn(Sn.g*255,0,255))*256+Math.round(tn(Sn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Bt){Tt.fromWorkingColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(la);let n=Ro(ps.h,la.h,t),s=Ro(ps.s,la.s,t),r=Ro(ps.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new we;we.NAMES=ld;var e1=0,Mn=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=si(),this.name="",this.blending=bs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Pl&&(n.blendDst=this.blendDst),this.blendEquation!==Xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yt=class extends Mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new I,ha=new ue,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=d0,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==d0&&(e.usage=this.usage),e}};var Wr=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ka=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},t1=0,ti=new tt,ul=new kt,vr=new I,kn=new oi,mo=new oi,fn=new I,St=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cd(e)?ka:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(kn.min,mo.min),kn.expandByPoint(fn),fn.addVectors(kn.max,mo.max),kn.expandByPoint(fn)):(kn.expandByPoint(mo.min),kn.expandByPoint(mo.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(e,l),fn.add(vr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,h=new I,f=new I,d=new ue,u=new ue,m=new ue,x=new I,g=new I;function p(R,_,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(L),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(L),a[R].add(x),a[_].add(x),a[M].add(x),c[R].add(g),c[_].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,_=v.length;R<_;++R){let M=v[R],L=M.start,q=M.count;for(let D=L,U=L+q;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new I,y=new I,C=new I,w=new I;function S(R){C.fromBufferAttribute(s,R),w.copy(C);let _=a[R];b.copy(_),b.sub(C.multiplyScalar(C.dot(_))).normalize(),y.crossVectors(w,_);let L=y.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,L)}for(let R=0,_=v.length;R<_;++R){let M=v[R],L=M.start,q=M.count;for(let D=L,U=L+q;D<U;D+=3)S(e.getX(D+0)),S(e.getX(D+1)),S(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new vt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new tt,zs=new Zs,fa=new bn,Yf=new I,ua=new I,da=new I,pa=new I,dl=new I,ma=new I,Zf=new I,ga=new I,ie=class extends kt{constructor(e=new St,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(dl.fromBufferAttribute(f,e),o?ma.addScaledVector(dl,h):ma.addScaledVector(dl.sub(t),h))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(fa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(fa,Yf)===null||zs.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),zs.copy(e.ray).applyMatrix4(qf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,C=b;y<C;y+=3){let w=a.getX(y),S=a.getX(y+1),R=a.getX(y+2);s=xa(this,p,e,n,l,h,f,w,S,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=xa(this,o,e,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,C=b;y<C;y+=3){let w=y,S=y+1,R=y+2;s=xa(this,p,e,n,l,h,f,w,S,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let v=g,b=g+1,y=g+2;s=xa(this,o,e,n,l,h,f,v,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function n1(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pi,a),c===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:i}}function xa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ua),i.getVertexPosition(c,da),i.getVertexPosition(l,pa);let h=n1(i,e,t,n,ua,da,pa,Zf);if(h){let f=new I;xs.getBarycoord(Zf,ua,da,pa,f),s&&(h.uv=xs.getInterpolatedAttribute(s,a,c,l,f,new ue)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,c,l,f,new ue)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};xs.getNormal(ua,da,pa,d.normal),h.face=d,h.barycoord=f}return h}var rn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function m(x,g,p,v,b,y,C,w,S,R,_){let M=y/S,L=C/R,q=y/2,D=C/2,U=w/2,Y=S+1,V=R+1,he=0,K=0,de=new I;for(let ve=0;ve<V;ve++){let Te=ve*L-D;for(let We=0;We<Y;We++){let lt=We*M-q;de[x]=lt*v,de[g]=Te*b,de[p]=U,l.push(de.x,de.y,de.z),de[x]=0,de[g]=0,de[p]=w>0?1:-1,h.push(de.x,de.y,de.z),f.push(We/S),f.push(1-ve/R),he+=1}}for(let ve=0;ve<R;ve++)for(let Te=0;Te<S;Te++){let We=d+Te+Y*ve,lt=d+Te+Y*(ve+1),oe=d+(Te+1)+Y*(ve+1),pe=d+(Te+1)+Y*ve;c.push(We,lt,pe),c.push(lt,oe,pe),K+=6}a.addGroup(u,K,_),u+=K,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Xr(i[t]);for(let s in n)e[s]=n[s]}return e}function i1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var s1={clone:Xr,merge:Hn},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=o1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=i1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wa=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new I,Kf=new ue,$f=new ue,nn=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,$f),t.subVectors($f,Kf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Mr=1,x0=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(br,Mr,e,t);s.layers=this.layers,this.add(s);let r=new nn(br,Mr,e,t);r.layers=this.layers,this.add(r);let o=new nn(br,Mr,e,t);o.layers=this.layers,this.add(o);let a=new nn(br,Mr,e,t);a.layers=this.layers,this.add(a);let c=new nn(br,Mr,e,t);c.layers=this.layers,this.add(c);let l=new nn(br,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xa=class extends pn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},y0=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:vs});r.uniforms.tEquirect.value=t;let o=new ie(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=un),new x0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pl=new I,a1=new I,c1=new xt,Xi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c1.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new bn,ya=new I,qr=class{constructor(e=new Xi,t=new Xi,n=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,g-u,y-p).normalize(),n[1].setComponents(c+r,d+l,g+u,y+p).normalize(),n[2].setComponents(c+o,d+h,g+m,y+v).normalize(),n[3].setComponents(c-o,d-h,g-m,y-v).normalize(),n[4].setComponents(c-a,d-f,g-x,y-b).normalize(),t===Yi)n[5].setComponents(c+a,d+f,g+x,y+b).normalize();else if(t===Ga)n[5].setComponents(a,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let b=0;b<l;b++){let y=b*f-r;m.push(y,-v,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let b=v+l*p,y=v+l*(p+1),C=v+1+l*(p+1),w=v+1+l*p;u.push(b,y,w),u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,u1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,H1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,cg=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Cx=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:h1,alphahash_pars_fragment:f1,alphamap_fragment:u1,alphamap_pars_fragment:d1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:x1,batching_pars_vertex:y1,batching_vertex:v1,begin_vertex:b1,beginnormal_vertex:M1,bsdfs:_1,iridescence_fragment:E1,bumpmap_pars_fragment:w1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:A1,color_fragment:C1,color_pars_fragment:I1,color_pars_vertex:P1,color_vertex:L1,common:D1,cube_uv_reflection_fragment:H1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:B1,emissivemap_pars_fragment:O1,colorspace_fragment:z1,colorspace_pars_fragment:G1,envmap_fragment:V1,envmap_common_pars_fragment:k1,envmap_pars_fragment:W1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:ng,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:Z1,fog_fragment:K1,fog_pars_fragment:$1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:j1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:hg,lights_fragment_end:fg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:xg,map_particle_fragment:yg,map_particle_pars_fragment:vg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:_g,morphcolor_vertex:Eg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Sg,normal_fragment_begin:Rg,normal_fragment_maps:Ag,normal_pars_fragment:Cg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Ug,opaque_fragment:Fg,packing:Bg,premultiplied_alpha_fragment:Og,project_vertex:zg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:Kg,skinning_pars_vertex:$g,skinning_vertex:Jg,skinnormal_vertex:jg,specularmap_fragment:Qg,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:cx,background_vert:lx,background_frag:hx,backgroundCube_vert:fx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distanceRGBA_vert:xx,distanceRGBA_frag:yx,equirect_vert:vx,equirect_frag:bx,linedashed_vert:Mx,linedashed_frag:_x,meshbasic_vert:Ex,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Sx,meshmatcap_vert:Rx,meshmatcap_frag:Ax,meshnormal_vert:Cx,meshnormal_frag:Ix,meshphong_vert:Px,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Hx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Bx,shadow_vert:Ox,shadow_frag:zx,sprite_vert:Gx,sprite_frag:Vx},Ne={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Ii={basic:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new we(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Hn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Hn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Hn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Hn([Ne.lights,Ne.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:Hn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var va={r:0,b:0,g:0},Vs=new Xn,kx=new tt;function Wx(i,e,t,n,s,r,o){let a=new we(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function x(v){let b=!1,y=m(v);y===null?p(a,c):y&&y.isColor&&(p(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===pc)?(h===void 0&&(h=new ie(new rn(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Xr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(b.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Vs)),h.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ht,(f!==y||d!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ie(new Mi(2,2),new zt({name:"BackgroundMaterial",uniforms:Xr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(va,hd(i)),n.buffers.color.setClear(va.r,va.g,va.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g}}function Xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,L,q,D,U){let Y=!1,V=f(D,q,L);r!==V&&(r=V,l(r.object)),Y=u(M,D,q,U),Y&&m(M,D,q,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,L,q,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,L,q){let D=q.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let Y=U[L.id];Y===void 0&&(Y={},U[L.id]=Y);let V=Y[D];return V===void 0&&(V=d(c()),Y[D]=V),V}function d(M){let L=[],q=[],D=[];for(let U=0;U<t;U++)L[U]=0,q[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:q,attributeDivisors:D,object:M,attributes:{},index:null}}function u(M,L,q,D){let U=r.attributes,Y=L.attributes,V=0,he=q.getAttributes();for(let K in he)if(he[K].location>=0){let ve=U[K],Te=Y[K];if(Te===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),ve===void 0||ve.attribute!==Te||Te&&ve.data!==Te.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(M,L,q,D){let U={},Y=L.attributes,V=0,he=q.getAttributes();for(let K in he)if(he[K].location>=0){let ve=Y[K];ve===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor));let Te={};Te.attribute=ve,ve&&ve.data&&(Te.data=ve.data),U[K]=Te,V++}r.attributes=U,r.attributesNum=V,r.index=D}function x(){let M=r.newAttributes;for(let L=0,q=M.length;L<q;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let q=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;q[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==L&&(i.vertexAttribDivisor(M,L),U[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let q=0,D=L.length;q<D;q++)L[q]!==M[q]&&(i.disableVertexAttribArray(q),L[q]=0)}function b(M,L,q,D,U,Y,V){V===!0?i.vertexAttribIPointer(M,L,q,U,Y):i.vertexAttribPointer(M,L,q,D,U,Y)}function y(M,L,q,D){x();let U=D.attributes,Y=q.getAttributes(),V=L.defaultAttributeValues;for(let he in Y){let K=Y[he];if(K.location>=0){let de=U[he];if(de===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let ve=de.normalized,Te=de.itemSize,We=e.get(de);if(We===void 0)continue;let lt=We.buffer,oe=We.type,pe=We.bytesPerElement,Le=oe===i.INT||oe===i.UNSIGNED_INT||de.gpuType===j0;if(de.isInterleavedBufferAttribute){let Me=de.data,Ge=Me.stride,$e=de.offset;if(Me.isInstancedInterleavedBuffer){for(let Xe=0;Xe<K.locationSize;Xe++)p(K.location+Xe,Me.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Xe=0;Xe<K.locationSize;Xe++)g(K.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Xe=0;Xe<K.locationSize;Xe++)b(K.location+Xe,Te/K.locationSize,oe,ve,Ge*pe,($e+Te/K.locationSize*Xe)*pe,Le)}else{if(de.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)p(K.location+Me,de.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<K.locationSize;Me++)g(K.location+Me);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Me=0;Me<K.locationSize;Me++)b(K.location+Me,Te/K.locationSize,oe,ve,Te*pe,Te/K.locationSize*Me*pe,Le)}}else if(V!==void 0){let ve=V[he];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(K.location,ve);break;case 3:i.vertexAttrib3fv(K.location,ve);break;case 4:i.vertexAttrib4fv(K.location,ve);break;default:i.vertexAttrib1fv(K.location,ve)}}}}v()}function C(){R();for(let M in n){let L=n[M];for(let q in L){let D=L[q];for(let U in D)h(D[U].object),delete D[U];delete L[q]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let q in L){let D=L[q];for(let U in D)h(D[U].object),delete D[U];delete L[q]}delete n[M.id]}function S(M){for(let L in n){let q=n[L];if(q[M.id]===void 0)continue;let D=q[M.id];for(let U in D)h(D[U].object),delete D[U];delete q[M.id]}}function R(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function qx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ii&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ki&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ni&&!R)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xi,a=new xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,b=v*4,y=p.clippingState||null;c.value=y,y=h(m,d,b,u);for(let C=0;C!==b;++C)y[C]=t[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=u;b!==x;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Kx(i){let e=new WeakMap;function t(o,a){return a===Ol?o.mapping=Fr:a===zl&&(o.mapping=Br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===zl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new y0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,Jf=[.125,.215,.35,.446,.526,.582],qs=20,ml=new Es,jf=new we,gl=null,xl=0,yl=0,vl=!1,Ws=(1+Math.sqrt(5))/2,_r=1/Ws,Qf=[new I(-Ws,_r,0),new I(Ws,_r,0),new I(-_r,0,Ws),new I(_r,0,Ws),new I(0,Ws,-_r),new I(0,Ws,_r),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],qa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,xl,yl),this._renderer.xr.enabled=vl,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Wo,format:ii,colorSpace:Cn,depthBuffer:!1},s=eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$x(r)),this._blurMaterial=Jx(r,e,t)}return s}_compileMaterial(e){let t=new ie(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,n,s){let a=new nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jf),h.toneMapping=Ms,h.autoClear=!1;let u=new yt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ie(new rn,u),x=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,x=!0):(u.color.copy(jf),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;ba(s,v*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fr||e.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ba(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qf[(s-r-1)%Qf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ie(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*qs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):qs;g>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qs}`);let p=[],v=0;for(let S=0;S<qs;++S){let R=S/x,_=Math.exp(-R*R/2);p.push(_),S===0?v+=_:S<g&&(v+=2*_)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-Pr?s-b+Pr:0),w=4*(this._cubeSize-y);ba(t,C,w,3*y,2*y),c.setRenderTarget(t),c.render(f,ml)}};function $x(i){let e=[],t=[],n=[],s=i,r=i-Pr+1+Jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Pr?c=Jf[o-i+Pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*u),b=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let w=0;w<u;w++){let S=w%3*2/3-1,R=w>2?0:-1,_=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];v.set(_,x*m*w),b.set(d,g*m*w);let M=[w,w,w,w,w,w];y.set(M,p*m*w)}let C=new St;C.setAttribute("position",new vt(v,x)),C.setAttribute("uv",new vt(b,g)),C.setAttribute("faceIndex",new vt(y,p)),e.push(C),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eu(i,e,t){let n=new ri(i,e,t);return n.texture.mapping=pc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jx(i,e,t){let n=new Float32Array(qs),s=new I(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function tu(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function nu(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function jx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ol||c===zl,h=c===Fr||c===Br;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new qa(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new qa(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Eo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ey(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let b=0,y=v.length;b<y;b+=3){let C=v[b+0],w=v[b+1],S=v[b+2];d.push(C,w,w,S,S,C)}}else if(m!==void 0){let v=m.array;x=m.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let C=b+0,w=b+1,S=b+2;d.push(C,w,w,S,S,C)}}else return;let g=new(cd(d)?ka:Wr)(d,1);g.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ty(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function f(d,u,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=u[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ny(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,e,t){let n=new WeakMap,s=new Ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let _=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*C*4*f),S=new Ho(w,y,C,f);S.type=ni,S.needsUpdate=!0;let R=b*4;for(let M=0;M<f;M++){let L=g[M],q=p[M],D=v[M],U=y*C*4*M;for(let Y=0;Y<L.count;Y++){let V=Y*R;u===!0&&(s.fromBufferAttribute(L,Y),w[U+V+0]=s.x,w[U+V+1]=s.y,w[U+V+2]=s.z,w[U+V+3]=0),m===!0&&(s.fromBufferAttribute(q,Y),w[U+V+4]=s.x,w[U+V+5]=s.y,w[U+V+6]=s.z,w[U+V+7]=0),x===!0&&(s.fromBufferAttribute(D,Y),w[U+V+8]=s.x,w[U+V+9]=s.y,w[U+V+10]=s.z,w[U+V+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new ue(y,C)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ya=class extends pn{constructor(e,t,n,s,r,o,a,c,l,h=Dr){if(h!==Dr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Dr&&(n=Ys),n===void 0&&h===zr&&(n=Or),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ud=new pn,iu=new Ya(1,1),dd=new Ho,pd=new g0,md=new Xa,su=[],ru=[],ou=new Float32Array(16),au=new Float32Array(9),cu=new Float32Array(4);function eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;cu.set(n),i.uniformMatrix2fv(this.addr,!1,cu),an(t,n)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;au.set(n),i.uniformMatrix3fv(this.addr,!1,au),an(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;ou.set(n),i.uniformMatrix4fv(this.addr,!1,ou),an(t,n)}}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=ad,r=iu):r=ud,t.setTexture2D(e||r,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||md,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return cy;case 35674:return ly;case 35675:return hy;case 35676:return fy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(i,e){i.uniform1fv(this.addr,e)}function Sy(i,e){let t=eo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ry(i,e){let t=eo(e,this.size,3);i.uniform3fv(this.addr,t)}function Ay(i,e){let t=eo(e,this.size,4);i.uniform4fv(this.addr,t)}function Cy(i,e){let t=eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iy(i,e){let t=eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Py(i,e){let t=eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ly(i,e){i.uniform1iv(this.addr,e)}function Dy(i,e){i.uniform2iv(this.addr,e)}function Hy(i,e){i.uniform3iv(this.addr,e)}function Ny(i,e){i.uniform4iv(this.addr,e)}function Uy(i,e){i.uniform1uiv(this.addr,e)}function Fy(i,e){i.uniform2uiv(this.addr,e)}function By(i,e){i.uniform3uiv(this.addr,e)}function Oy(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ud,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pd,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||md,r[o])}function ky(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dd,r[o])}function Wy(i){switch(i){case 5126:return Ty;case 35664:return Sy;case 35665:return Ry;case 35666:return Ay;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Hy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return By;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return ky}}var v0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},b0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wy(t.type)}},M0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function lu(i,e){i.seq.push(e),i.map[e.id]=e}function Xy(i,e,t){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),o=bl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lu(t,l===void 0?new v0(a,i,e):new b0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new M0(a),lu(t,f)),t=f}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Xy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qy=37297,Yy=0;function Zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fu=new xt;function Ky(i){Tt._getMatrix(fu,Tt.workingColorSpace,i);let e=`mat3( ${fu.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case gc:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zy(i.getShaderSource(e),o)}else return s}function $y(i,e){let t=Ky(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jy(i,e){let t;switch(e){case rm:t="Linear";break;case om:t="Reinhard";break;case am:t="Cineon";break;case cm:t="ACESFilmic";break;case lm:t="AgX";break;case dc:t="Neutral";break;case $0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ma=new I;function jy(){Tt.getLuminanceCoefficients(Ma);let i=Ma.x.toFixed(4),e=Ma.y.toFixed(4),t=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function e2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function wo(i){return i!==""}function du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _0(i){return i.replace(n2,s2)}var i2=new Map;function s2(i,e){let t=pt[e];if(t===void 0){let n=i2.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _0(t)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(r2,o2)}function o2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function a2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===K0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function c2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case Br:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Br&&(e="ENVMAP_MODE_REFRACTION"),e}function h2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:e="ENVMAP_BLENDING_MULTIPLY";break;case im:e="ENVMAP_BLENDING_MIX";break;case sm:e="ENVMAP_BLENDING_ADD";break}return e}function f2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function u2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=a2(t),l=c2(t),h=l2(t),f=h2(t),d=f2(t),u=Qy(t),m=e2(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(g=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,$y("linearToOutputTexel",t.outputColorSpace),jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),o=_0(o),o=du(o,t),o=pu(o,t),a=_0(a),a=du(a,t),a=pu(a,t),o=mu(o),a=mu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=v+g+o,y=v+p+a,C=hu(s,s.VERTEX_SHADER,b),w=hu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(L){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(w).trim(),Y=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,w);else{let he=uu(s,C,"vertex"),K=uu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+he+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||U==="")&&(V=!1);V&&(L.diagnostics={runnable:Y,programLog:q,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(C),s.deleteShader(w),R=new Nr(s,x),_=t2(s,x)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,qy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var d2=0,E0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w0(e),t.set(e,n)),n}},w0=class{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}};function p2(i,e,t,n,s,r,o){let a=new No,c=new E0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,L,q,D){let U=q.fog,Y=D.geometry,V=_.isMeshStandardMaterial?q.environment:null,he=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),K=he&&he.mapping===pc?he.image.height:null,de=m[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=ve!==void 0?ve.length:0,We=0;Y.morphAttributes.position!==void 0&&(We=1),Y.morphAttributes.normal!==void 0&&(We=2),Y.morphAttributes.color!==void 0&&(We=3);let lt,oe,pe,Le;if(de){let Et=Ii[de];lt=Et.vertexShader,oe=Et.fragmentShader}else lt=_.vertexShader,oe=_.fragmentShader,c.update(_),pe=c.getVertexShaderID(_),Le=c.getFragmentShaderID(_);let Me=i.getRenderTarget(),Ge=i.state.buffers.depth.getReversed(),$e=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,mt=!!_.map,fe=!!_.matcap,ge=!!he,P=!!_.aoMap,Ue=!!_.lightMap,me=!!_.bumpMap,Ie=!!_.normalMap,xe=!!_.displacementMap,Qe=!!_.emissiveMap,Ce=!!_.metalnessMap,A=!!_.roughnessMap,E=_.anisotropy>0,k=_.clearcoat>0,se=_.dispersion>0,ae=_.iridescence>0,Q=_.sheen>0,O=_.transmission>0,Z=E&&!!_.anisotropyMap,re=k&&!!_.clearcoatMap,_e=k&&!!_.clearcoatNormalMap,ne=k&&!!_.clearcoatRoughnessMap,$=ae&&!!_.iridescenceMap,J=ae&&!!_.iridescenceThicknessMap,et=Q&&!!_.sheenColorMap,Ee=Q&&!!_.sheenRoughnessMap,rt=!!_.specularMap,nt=!!_.specularColorMap,ht=!!_.specularIntensityMap,H=O&&!!_.transmissionMap,Ae=O&&!!_.thicknessMap,j=!!_.gradientMap,ee=!!_.alphaMap,Se=_.alphaTest>0,De=!!_.alphaHash,at=!!_.extensions,Dt=Ms;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let Xt={shaderID:de,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:oe,defines:_.defines,customVertexShaderID:pe,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:$e,instancingColor:$e&&D.instanceColor!==null,instancingMorph:$e&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Cn,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:fe,envMap:ge,envMapMode:ge&&he.mapping,envMapCubeUVHeight:K,aoMap:P,lightMap:Ue,bumpMap:me,normalMap:Ie,displacementMap:d&&xe,emissiveMap:Qe,normalMapObjectSpace:Ie&&_.normalMapType===xm,normalMapTangentSpace:Ie&&_.normalMapType===rh,metalnessMap:Ce,roughnessMap:A,anisotropy:E,anisotropyMap:Z,clearcoat:k,clearcoatMap:re,clearcoatNormalMap:_e,clearcoatRoughnessMap:ne,dispersion:se,iridescence:ae,iridescenceMap:$,iridescenceThicknessMap:J,sheen:Q,sheenColorMap:et,sheenRoughnessMap:Ee,specularMap:rt,specularColorMap:nt,specularIntensityMap:ht,transmission:O,transmissionMap:H,thicknessMap:Ae,gradientMap:j,opaque:_.transparent===!1&&_.blending===bs&&_.alphaToCoverage===!1,alphaMap:ee,alphaTest:Se,alphaHash:De,combine:_.combine,mapUv:mt&&x(_.map.channel),aoMapUv:P&&x(_.aoMap.channel),lightMapUv:Ue&&x(_.lightMap.channel),bumpMapUv:me&&x(_.bumpMap.channel),normalMapUv:Ie&&x(_.normalMap.channel),displacementMapUv:xe&&x(_.displacementMap.channel),emissiveMapUv:Qe&&x(_.emissiveMap.channel),metalnessMapUv:Ce&&x(_.metalnessMap.channel),roughnessMapUv:A&&x(_.roughnessMap.channel),anisotropyMapUv:Z&&x(_.anisotropyMap.channel),clearcoatMapUv:re&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:et&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(_.sheenRoughnessMap.channel),specularMapUv:rt&&x(_.specularMap.channel),specularColorMapUv:nt&&x(_.specularColorMap.channel),specularIntensityMapUv:ht&&x(_.specularIntensityMap.channel),transmissionMapUv:H&&x(_.transmissionMap.channel),thicknessMapUv:Ae&&x(_.thicknessMap.channel),alphaMapUv:ee&&x(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ie||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(mt||ee),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ge,skinning:D.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&Tt.getTransfer(_.map.colorSpace)===Ht,decodeVideoTextureEmissive:Qe&&_.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(_.emissiveMap.colorSpace)===Ht,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ot,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)M.push(L),M.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(v(M,_),b(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let M=m[_.type],L;if(M){let q=Ii[M];L=s1.clone(q.uniforms)}else L=_.uniforms;return L}function C(_,M){let L;for(let q=0,D=h.length;q<D;q++){let U=h[q];if(U.cacheKey===M){L=U,++L.usedTimes;break}}return L===void 0&&(L=new u2(i,M,_,r),h.push(L)),L}function w(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function S(_){c.remove(_)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:R}}function m2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,u,m,x,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,d,u,m,x,g){let p=o(f,d,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(f,d,u,m,x,g){let p=o(f,d,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||g2),n.length>1&&n.sort(d||xu),s.length>1&&s.sort(d||xu)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function x2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function y2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new we};break;case"SpotLight":t={position:new I,direction:new I,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function v2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b2=0;function M2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _2(i){let e=new y2,t=v2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new tt,o=new tt;function a(l){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,v=0,b=0,y=0,C=0,w=0,S=0;l.sort(M2);for(let _=0,M=l.length;_<M;_++){let L=l[_],q=L.color,D=L.intensity,U=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=q.r*D,f+=q.g*D,d+=q.b*D;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],D);S++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let he=L.shadow,K=t.get(L);K.shadowIntensity=he.intensity,K.shadowBias=he.bias,K.shadowNormalBias=he.normalBias,K.shadowRadius=he.radius,K.shadowMapSize=he.mapSize,n.directionalShadow[u]=K,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=L.shadow.matrix,v++}n.directional[u]=V,u++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(q).multiplyScalar(D),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;let he=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,he.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[x]=he.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=he.intensity,K.shadowBias=he.bias,K.shadowNormalBias=he.normalBias,K.shadowRadius=he.radius,K.shadowMapSize=he.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=Y,y++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(q).multiplyScalar(D),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let he=L.shadow,K=t.get(L);K.shadowIntensity=he.intensity,K.shadowBias=he.bias,K.shadowNormalBias=he.normalBias,K.shadowRadius=he.radius,K.shadowMapSize=he.mapSize,K.shadowCameraNear=he.camera.near,K.shadowCameraFar=he.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=V,m++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(D),V.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==u||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==S)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,R.directionalLength=u,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=S,n.version=b2++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function vu(i){let e=new _2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function E2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vu(i),e.set(s,[a])):r>=o.length?(a=new vu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var T0=class extends Mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},S0=class extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`;function S2(i,e,t){let n=new qr,s=new ue,r=new ue,o=new Ct,a=new T0({depthPacking:gm}),c=new S0,l={},h=t.maxTextureSize,f={[Pi]:sn,[sn]:Pi,[Ot]:Ot},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:w2,fragmentShader:T2}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let p=this.type;this.render=function(w,S,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),q=i.state;q.setBlending(vs),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let D=p!==Wi&&this.type===Wi,U=p===Wi&&this.type!==Wi;for(let Y=0,V=w.length;Y<V;Y++){let he=w[Y],K=he.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let de=K.getFrameExtents();if(s.multiply(de),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,K.mapSize.y=r.y)),K.map===null||D===!0||U===!0){let Te=this.type!==Wi?{minFilter:Rn,magFilter:Rn}:{};K.map!==null&&K.map.dispose(),K.map=new ri(s.x,s.y,Te),K.map.texture.name=he.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ve=K.getViewportCount();for(let Te=0;Te<ve;Te++){let We=K.getViewport(Te);o.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),q.viewport(o),K.updateMatrices(he,Te),n=K.getFrustum(),y(S,R,K.camera,he,this.type)}K.isPointLightShadow!==!0&&this.type===Wi&&v(K,R),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,M,L)};function v(w,S){let R=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,R,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,R,u,x,null)}function b(w,S,R,_){let M=null,L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let q=M.uuid,D=S.uuid,U=l[q];U===void 0&&(U={},l[q]=U);let Y=U[D];Y===void 0&&(Y=M.clone(),U[D]=Y,S.addEventListener("dispose",C)),M=Y}if(M.visible=S.visible,M.wireframe=S.wireframe,_===Wi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let q=i.properties.get(M);q.light=R}return M}function y(w,S,R,_,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Wi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let D=e.update(w),U=w.material;if(Array.isArray(U)){let Y=D.groups;for(let V=0,he=Y.length;V<he;V++){let K=Y[V],de=U[K.materialIndex];if(de&&de.visible){let ve=b(w,de,_,M);w.onBeforeShadow(i,w,S,R,D,ve,K),i.renderBufferDirect(R,null,D,ve,w,K),w.onAfterShadow(i,w,S,R,D,ve,K)}}}else if(U.visible){let Y=b(w,U,_,M);w.onBeforeShadow(i,w,S,R,D,Y,null),i.renderBufferDirect(R,null,D,Y,w,null),w.onAfterShadow(i,w,S,R,D,Y,null)}}let q=w.children;for(let D=0,U=q.length;D<U;D++)y(q[D],S,R,_,M)}function C(w){w.target.removeEventListener("dispose",C);for(let R in l){let _=l[R],M=w.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var R2={[Ll]:Dl,[Hl]:Fl,[Nl]:Bl,[Ur]:Ul,[Dl]:Ll,[Fl]:Hl,[Bl]:Nl,[Ul]:Ur};function A2(i,e){function t(){let H=!1,Ae=new Ct,j=null,ee=new Ct(0,0,0,0);return{setMask:function(Se){j!==Se&&!H&&(i.colorMask(Se,Se,Se,Se),j=Se)},setLocked:function(Se){H=Se},setClear:function(Se,De,at,Dt,Xt){Xt===!0&&(Se*=Dt,De*=Dt,at*=Dt),Ae.set(Se,De,at,Dt),ee.equals(Ae)===!1&&(i.clearColor(Se,De,at,Dt),ee.copy(Ae))},reset:function(){H=!1,j=null,ee.set(-1,0,0,0)}}}function n(){let H=!1,Ae=!1,j=null,ee=null,Se=null;return{setReversed:function(De){if(Ae!==De){let at=e.get("EXT_clip_control");Ae?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);let Dt=Se;Se=null,this.setClear(Dt)}Ae=De},getReversed:function(){return Ae},setTest:function(De){De?Me(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(De){j!==De&&!H&&(i.depthMask(De),j=De)},setFunc:function(De){if(Ae&&(De=R2[De]),ee!==De){switch(De){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Nl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=De}},setLocked:function(De){H=De},setClear:function(De){Se!==De&&(Ae&&(De=1-De),i.clearDepth(De),Se=De)},reset:function(){H=!1,j=null,ee=null,Se=null,Ae=!1}}}function s(){let H=!1,Ae=null,j=null,ee=null,Se=null,De=null,at=null,Dt=null,Xt=null;return{setTest:function(Et){H||(Et?Me(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Et){Ae!==Et&&!H&&(i.stencilMask(Et),Ae=Et)},setFunc:function(Et,ln,Ln){(j!==Et||ee!==ln||Se!==Ln)&&(i.stencilFunc(Et,ln,Ln),j=Et,ee=ln,Se=Ln)},setOp:function(Et,ln,Ln){(De!==Et||at!==ln||Dt!==Ln)&&(i.stencilOp(Et,ln,Ln),De=Et,at=ln,Dt=Ln)},setLocked:function(Et){H=Et},setClear:function(Et){Xt!==Et&&(i.clearStencil(Et),Xt=Et)},reset:function(){H=!1,Ae=null,j=null,ee=null,Se=null,De=null,at=null,Dt=null,Xt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,b=null,y=null,C=null,w=null,S=new we(0,0,0),R=0,_=!1,M=null,L=null,q=null,D=null,U=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,he=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=he>=2);let de=null,ve={},Te=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),lt=new Ct().fromArray(Te),oe=new Ct().fromArray(We);function pe(H,Ae,j,ee){let Se=new Uint8Array(4),De=i.createTexture();i.bindTexture(H,De),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<j;at++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Ae+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return De}let Le={};Le[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(Ur),me(!1),Ie(wf),Me(i.CULL_FACE),P(vs);function Me(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ge(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function $e(H,Ae){return f[H]!==Ae?(i.bindFramebuffer(H,Ae),f[H]=Ae,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ae),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Xe(H,Ae){let j=u,ee=!1;if(H){j=d.get(Ae),j===void 0&&(j=[],d.set(Ae,j));let Se=H.textures;if(j.length!==Se.length||j[0]!==i.COLOR_ATTACHMENT0){for(let De=0,at=Se.length;De<at;De++)j[De]=i.COLOR_ATTACHMENT0+De;j.length=Se.length,ee=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ee=!0);ee&&i.drawBuffers(j)}function mt(H){return m!==H?(i.useProgram(H),m=H,!0):!1}let fe={[Xs]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};fe[Vp]=i.MIN,fe[kp]=i.MAX;let ge={[Wp]:i.ZERO,[Xp]:i.ONE,[qp]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[jp]:i.SRC_ALPHA_SATURATE,[$p]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[Pl]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Kp]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[em]:i.ONE_MINUS_CONSTANT_COLOR,[tm]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function P(H,Ae,j,ee,Se,De,at,Dt,Xt,Et){if(H===vs){x===!0&&(Ge(i.BLEND),x=!1);return}if(x===!1&&(Me(i.BLEND),x=!0),H!==Op){if(H!==g||Et!==_){if((p!==Xs||y!==Xs)&&(i.blendEquation(i.FUNC_ADD),p=Xs,y=Xs),Et)switch(H){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFunc(i.ONE,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,b=null,C=null,w=null,S.set(0,0,0),R=0,g=H,_=Et}return}Se=Se||Ae,De=De||j,at=at||ee,(Ae!==p||Se!==y)&&(i.blendEquationSeparate(fe[Ae],fe[Se]),p=Ae,y=Se),(j!==v||ee!==b||De!==C||at!==w)&&(i.blendFuncSeparate(ge[j],ge[ee],ge[De],ge[at]),v=j,b=ee,C=De,w=at),(Dt.equals(S)===!1||Xt!==R)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Xt),S.copy(Dt),R=Xt),g=H,_=!1}function Ue(H,Ae){H.side===Ot?Ge(i.CULL_FACE):Me(i.CULL_FACE);let j=H.side===sn;Ae&&(j=!j),me(j),H.blending===bs&&H.transparent===!1?P(vs):P(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ee=H.stencilWrite;a.setTest(ee),ee&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Qe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function Ie(H){H!==Fp?(Me(i.CULL_FACE),H!==L&&(H===wf?i.cullFace(i.BACK):H===Bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),L=H}function xe(H){H!==q&&(V&&i.lineWidth(H),q=H)}function Qe(H,Ae,j){H?(Me(i.POLYGON_OFFSET_FILL),(D!==Ae||U!==j)&&(i.polygonOffset(Ae,j),D=Ae,U=j)):Ge(i.POLYGON_OFFSET_FILL)}function Ce(H){H?Me(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function A(H){H===void 0&&(H=i.TEXTURE0+Y-1),de!==H&&(i.activeTexture(H),de=H)}function E(H,Ae,j){j===void 0&&(de===null?j=i.TEXTURE0+Y-1:j=de);let ee=ve[j];ee===void 0&&(ee={type:void 0,texture:void 0},ve[j]=ee),(ee.type!==H||ee.texture!==Ae)&&(de!==j&&(i.activeTexture(j),de=j),i.bindTexture(H,Ae||Le[H]),ee.type=H,ee.texture=Ae)}function k(){let H=ve[de];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function O(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(H){lt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),lt.copy(H))}function Ee(H){oe.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function rt(H,Ae){let j=l.get(Ae);j===void 0&&(j=new WeakMap,l.set(Ae,j));let ee=j.get(H);ee===void 0&&(ee=i.getUniformBlockIndex(Ae,H.name),j.set(H,ee))}function nt(H,Ae){let ee=l.get(Ae).get(H);c.get(Ae)!==ee&&(i.uniformBlockBinding(Ae,ee,H.__bindingPointIndex),c.set(Ae,ee))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,ve={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,v=null,b=null,y=null,C=null,w=null,S=new we(0,0,0),R=0,_=!1,M=null,L=null,q=null,D=null,U=null,lt.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:Ge,bindFramebuffer:$e,drawBuffers:Xe,useProgram:mt,setBlending:P,setMaterial:Ue,setFlipSided:me,setCullFace:Ie,setLineWidth:xe,setPolygonOffset:Qe,setScissorTest:Ce,activeTexture:A,bindTexture:E,unbindTexture:k,compressedTexImage2D:se,compressedTexImage3D:ae,texImage2D:$,texImage3D:J,updateUBOMapping:rt,uniformBlockBinding:nt,texStorage2D:_e,texStorage3D:ne,texSubImage2D:Q,texSubImage3D:O,compressedTexSubImage2D:Z,compressedTexSubImage3D:re,scissor:et,viewport:Ee,reset:ht}}function bu(i,e,t,n){let s=C2(n);switch(t){case ed:return i*e;case nd:return i*e;case id:return i*e*2;case Qr:return i*e/s.components*s.byteLength;case th:return i*e/s.components*s.byteLength;case sd:return i*e*2/s.components*s.byteLength;case nh:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case ih:return i*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case e0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case t0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case n0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case i0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case s0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case r0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case o0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case a0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oa:case c0:case l0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rd:case h0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case f0:case u0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C2(i){switch(i){case Ki:case Ju:return{byteLength:1,components:1};case Lo:case ju:case Wo:return{byteLength:2,components:1};case Q0:case eh:return{byteLength:2,components:4};case Ys:case j0:case ni:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function I2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return u?new OffscreenCanvas(A,E):Do("canvas")}function x(A,E,k){let se=1,ae=Ce(A);if((ae.width>k||ae.height>k)&&(se=k/Math.max(ae.width,ae.height)),se<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Q=Math.floor(se*ae.width),O=Math.floor(se*ae.height);f===void 0&&(f=m(Q,O));let Z=E?m(Q,O):f;return Z.width=Q,Z.height=O,Z.getContext("2d").drawImage(A,0,0,Q,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+O+")."),Z}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,E,k,se,ae=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=E;if(E===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),E===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let O=ae?gc:Tt.getTransfer(se);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=O===Ht?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(A,E){let k;return A?E===null||E===Ys||E===Or?k=i.DEPTH24_STENCIL8:E===ni?k=i.DEPTH32F_STENCIL8:E===Lo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ys||E===Or?k=i.DEPTH_COMPONENT24:E===ni?k=i.DEPTH_COMPONENT32F:E===Lo&&(k=i.DEPTH_COMPONENT16),k}function C(A,E){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==un?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function w(A){let E=A.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function S(A){let E=A.target;E.removeEventListener("dispose",S),M(E)}function R(A){let E=n.get(A);if(E.__webglInit===void 0)return;let k=A.source,se=d.get(k);if(se){let ae=se[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&_(A),Object.keys(se).length===0&&d.delete(k)}n.remove(A)}function _(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let k=A.source,se=d.get(k);delete se[E.__cacheKey],o.memory.textures--}function M(A){let E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let ae=0;ae<E.__webglFramebuffer[se].length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[se][ae]);else i.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)i.deleteFramebuffer(E.__webglFramebuffer[se]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=A.textures;for(let se=0,ae=k.length;se<ae;se++){let Q=n.get(k[se]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(k[se])}n.remove(A)}let L=0;function q(){L=0}function D(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function U(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function Y(A,E){let k=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let se=A.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(k,A,E);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function V(A,E){let k=n.get(A);if(A.version>0&&k.__version!==A.version){oe(k,A,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function he(A,E){let k=n.get(A);if(A.version>0&&k.__version!==A.version){oe(k,A,E);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function K(A,E){let k=n.get(A);if(A.version>0&&k.__version!==A.version){pe(k,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}let de={[An]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},ve={[Rn]:i.NEAREST,[J0]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Te={[ym]:i.NEVER,[wm]:i.ALWAYS,[vm]:i.LESS,[ad]:i.LEQUAL,[bm]:i.EQUAL,[Em]:i.GEQUAL,[Mm]:i.GREATER,[_m]:i.NOTEQUAL};function We(A,E){if(E.type===ni&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===un||E.magFilter===To||E.magFilter===Ar||E.magFilter===bi||E.minFilter===un||E.minFilter===To||E.minFilter===Ar||E.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,de[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,de[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,de[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ve[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==Ar&&E.minFilter!==bi||E.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function lt(A,E){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",w));let se=E.source,ae=d.get(se);ae===void 0&&(ae={},d.set(se,ae));let Q=U(E);if(Q!==A.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ae[Q].usedTimes++;let O=ae[A.__cacheKey];O!==void 0&&(ae[A.__cacheKey].usedTimes--,O.usedTimes===0&&_(E)),A.__cacheKey=Q,A.__webglTexture=ae[Q].texture}return k}function oe(A,E,k){let se=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=i.TEXTURE_3D);let ae=lt(A,E),Q=E.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+k);let O=n.get(Q);if(Q.version!==O.__version||ae===!0){t.activeTexture(i.TEXTURE0+k);let Z=Tt.getPrimaries(Tt.workingColorSpace),re=E.colorSpace===gs?null:Tt.getPrimaries(E.colorSpace),_e=E.colorSpace===gs||Z===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ne=x(E.image,!1,s.maxTextureSize);ne=Qe(E,ne);let $=r.convert(E.format,E.colorSpace),J=r.convert(E.type),et=b(E.internalFormat,$,J,E.colorSpace,E.isVideoTexture);We(se,E);let Ee,rt=E.mipmaps,nt=E.isVideoTexture!==!0,ht=O.__version===void 0||ae===!0,H=Q.dataReady,Ae=C(E,ne);if(E.isDepthTexture)et=y(E.format===zr,E.type),ht&&(nt?t.texStorage2D(i.TEXTURE_2D,1,et,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,et,ne.width,ne.height,0,$,J,null));else if(E.isDataTexture)if(rt.length>0){nt&&ht&&t.texStorage2D(i.TEXTURE_2D,Ae,et,rt[0].width,rt[0].height);for(let j=0,ee=rt.length;j<ee;j++)Ee=rt[j],nt?H&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,$,J,Ee.data):t.texImage2D(i.TEXTURE_2D,j,et,Ee.width,Ee.height,0,$,J,Ee.data);E.generateMipmaps=!1}else nt?(ht&&t.texStorage2D(i.TEXTURE_2D,Ae,et,ne.width,ne.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,$,J,ne.data)):t.texImage2D(i.TEXTURE_2D,0,et,ne.width,ne.height,0,$,J,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){nt&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,et,rt[0].width,rt[0].height,ne.depth);for(let j=0,ee=rt.length;j<ee;j++)if(Ee=rt[j],E.format!==ii)if($!==null)if(nt){if(H)if(E.layerUpdates.size>0){let Se=bu(Ee.width,Ee.height,E.format,E.type);for(let De of E.layerUpdates){let at=Ee.data.subarray(De*Se/Ee.data.BYTES_PER_ELEMENT,(De+1)*Se/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,De,Ee.width,Ee.height,1,$,at)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,ne.depth,$,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,et,Ee.width,Ee.height,ne.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,Ee.width,Ee.height,ne.depth,$,J,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,et,Ee.width,Ee.height,ne.depth,0,$,J,Ee.data)}else{nt&&ht&&t.texStorage2D(i.TEXTURE_2D,Ae,et,rt[0].width,rt[0].height);for(let j=0,ee=rt.length;j<ee;j++)Ee=rt[j],E.format!==ii?$!==null?nt?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,$,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,j,et,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?H&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ee.width,Ee.height,$,J,Ee.data):t.texImage2D(i.TEXTURE_2D,j,et,Ee.width,Ee.height,0,$,J,Ee.data)}else if(E.isDataArrayTexture)if(nt){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,et,ne.width,ne.height,ne.depth),H)if(E.layerUpdates.size>0){let j=bu(ne.width,ne.height,E.format,E.type);for(let ee of E.layerUpdates){let Se=ne.data.subarray(ee*j/ne.data.BYTES_PER_ELEMENT,(ee+1)*j/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,$,J,Se)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,$,J,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,et,ne.width,ne.height,ne.depth,0,$,J,ne.data);else if(E.isData3DTexture)nt?(ht&&t.texStorage3D(i.TEXTURE_3D,Ae,et,ne.width,ne.height,ne.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,$,J,ne.data)):t.texImage3D(i.TEXTURE_3D,0,et,ne.width,ne.height,ne.depth,0,$,J,ne.data);else if(E.isFramebufferTexture){if(ht)if(nt)t.texStorage2D(i.TEXTURE_2D,Ae,et,ne.width,ne.height);else{let j=ne.width,ee=ne.height;for(let Se=0;Se<Ae;Se++)t.texImage2D(i.TEXTURE_2D,Se,et,j,ee,0,$,J,null),j>>=1,ee>>=1}}else if(rt.length>0){if(nt&&ht){let j=Ce(rt[0]);t.texStorage2D(i.TEXTURE_2D,Ae,et,j.width,j.height)}for(let j=0,ee=rt.length;j<ee;j++)Ee=rt[j],nt?H&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,$,J,Ee):t.texImage2D(i.TEXTURE_2D,j,et,$,J,Ee);E.generateMipmaps=!1}else if(nt){if(ht){let j=Ce(ne);t.texStorage2D(i.TEXTURE_2D,Ae,et,j.width,j.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,J,ne)}else t.texImage2D(i.TEXTURE_2D,0,et,$,J,ne);g(E)&&p(se),O.__version=Q.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function pe(A,E,k){if(E.image.length!==6)return;let se=lt(A,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let Q=n.get(ae);if(ae.version!==Q.__version||se===!0){t.activeTexture(i.TEXTURE0+k);let O=Tt.getPrimaries(Tt.workingColorSpace),Z=E.colorSpace===gs?null:Tt.getPrimaries(E.colorSpace),re=E.colorSpace===gs||O===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,$=[];for(let ee=0;ee<6;ee++)!_e&&!ne?$[ee]=x(E.image[ee],!0,s.maxCubemapSize):$[ee]=ne?E.image[ee].image:E.image[ee],$[ee]=Qe(E,$[ee]);let J=$[0],et=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),rt=b(E.internalFormat,et,Ee,E.colorSpace),nt=E.isVideoTexture!==!0,ht=Q.__version===void 0||se===!0,H=ae.dataReady,Ae=C(E,J);We(i.TEXTURE_CUBE_MAP,E);let j;if(_e){nt&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,rt,J.width,J.height);for(let ee=0;ee<6;ee++){j=$[ee].mipmaps;for(let Se=0;Se<j.length;Se++){let De=j[Se];E.format!==ii?et!==null?nt?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,De.width,De.height,et,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,rt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,De.width,De.height,et,Ee,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,rt,De.width,De.height,0,et,Ee,De.data)}}}else{if(j=E.mipmaps,nt&&ht){j.length>0&&Ae++;let ee=Ce($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){nt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,$[ee].width,$[ee].height,et,Ee,$[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,$[ee].width,$[ee].height,0,et,Ee,$[ee].data);for(let Se=0;Se<j.length;Se++){let at=j[Se].image[ee].image;nt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,at.width,at.height,et,Ee,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,rt,at.width,at.height,0,et,Ee,at.data)}}else{nt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,et,Ee,$[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,et,Ee,$[ee]);for(let Se=0;Se<j.length;Se++){let De=j[Se];nt?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,et,Ee,De.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,rt,et,Ee,De.image[ee])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ae.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Le(A,E,k,se,ae,Q){let O=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),re=b(k.internalFormat,O,Z,k.colorSpace),_e=n.get(E),ne=n.get(k);if(ne.__renderTarget=E,!_e.__hasExternalTextures){let $=Math.max(1,E.width>>Q),J=Math.max(1,E.height>>Q);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,re,$,J,E.depth,0,O,Z,null):t.texImage2D(ae,Q,re,$,J,0,O,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ie(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ae,ne.__webglTexture,0,me(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ae,ne.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(A,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let se=E.depthTexture,ae=se&&se.isDepthTexture?se.type:null,Q=y(E.stencilBuffer,ae),O=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=me(E);Ie(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,Q,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,A)}else{let se=E.textures;for(let ae=0;ae<se.length;ae++){let Q=se[ae],O=r.convert(Q.format,Q.colorSpace),Z=r.convert(Q.type),re=b(Q.internalFormat,O,Z,Q.colorSpace),_e=me(E);k&&Ie(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,re,E.width,E.height):Ie(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(E.depthTexture);se.__renderTarget=E,(!se.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let ae=se.__webglTexture,Q=me(E);if(E.depthTexture.format===Dr)Ie(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(E.depthTexture.format===zr)Ie(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function $e(A){let E=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ae)};se.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=se}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ge(E.__webglFramebuffer,A)}else if(k){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=i.createRenderbuffer(),Me(E.__webglDepthbuffer[se],A,!1);else{let ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Me(E.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(A,E,k){let se=n.get(A);E!==void 0&&Le(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&$e(A)}function mt(A){let E=A.texture,k=n.get(A),se=n.get(E);A.addEventListener("dispose",S);let ae=A.textures,Q=A.isWebGLCubeRenderTarget===!0,O=ae.length>1;if(O||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=E.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let re=0;re<E.mipmaps.length;re++)k.__webglFramebuffer[Z][re]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(O)for(let Z=0,re=ae.length;Z<re;Z++){let _e=n.get(ae[Z]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Ie(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<ae.length;Z++){let re=ae[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let _e=r.convert(re.format,re.colorSpace),ne=r.convert(re.type),$=b(re.internalFormat,_e,ne,re.colorSpace,A.isXRRenderTarget===!0),J=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),We(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Le(k.__webglFramebuffer[Z][re],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,re);else Le(k.__webglFramebuffer[Z],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let Z=0,re=ae.length;Z<re;Z++){let _e=ae[Z],ne=n.get(_e);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),We(i.TEXTURE_2D,_e),Le(k.__webglFramebuffer,A,_e,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,0),g(_e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),We(Z,E),E.mipmaps&&E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Le(k.__webglFramebuffer[re],A,E,i.COLOR_ATTACHMENT0,Z,re);else Le(k.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,Z,0);g(E)&&p(Z),t.unbindTexture()}A.depthBuffer&&$e(A)}function fe(A){let E=A.textures;for(let k=0,se=E.length;k<se;k++){let ae=E[k];if(g(ae)){let Q=v(A),O=n.get(ae).__webglTexture;t.bindTexture(Q,O),p(Q),t.unbindTexture()}}}let ge=[],P=[];function Ue(A){if(A.samples>0){if(Ie(A)===!1){let E=A.textures,k=A.width,se=A.height,ae=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(A),Z=E.length>1;if(Z)for(let re=0;re<E.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let re=0;re<E.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let _e=n.get(E[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,k,se,0,0,k,se,ae,i.NEAREST),c===!0&&(ge.length=0,P.length=0,ge.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ge.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let re=0;re<E.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let _e=n.get(E[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function Ie(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(A){let E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function Qe(A,E){let k=A.colorSpace,se=A.format,ae=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Cn&&k!==gs&&(Tt.getTransfer(k)===Ht?(se!==ii||ae!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function Ce(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=he,this.setTextureCube=K,this.rebindTextures=Xe,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Ie}function P2(i,e){function t(n,s=gs){let r,o=Tt.getTransfer(s);if(n===Ki)return i.UNSIGNED_BYTE;if(n===Q0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===ju)return i.SHORT;if(n===Lo)return i.UNSIGNED_SHORT;if(n===j0)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Wo)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===ii)return i.RGBA;if(n===nd)return i.LUMINANCE;if(n===id)return i.LUMINANCE_ALPHA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Qr)return i.RED;if(n===th)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Fa||n===Ba)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===kl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Kl||n===$l||n===Jl||n===jl||n===Ql||n===e0||n===t0||n===n0||n===i0||n===s0||n===r0||n===o0||n===a0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===e0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===t0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===n0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===i0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===s0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===r0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===o0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===a0)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===c0||n===l0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===c0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===l0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===h0||n===f0||n===u0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===h0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===f0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===u0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R0=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Re=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L2={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},D2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H2=`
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

}`,A0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:D2,fragmentShader:H2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C0=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,x=new A0,g=t.getContextAttributes(),p=null,v=null,b=[],y=[],C=new ue,w=null,S=new nn;S.viewport=new Ct;let R=new nn;R.viewport=new Ct;let _=[S,R],M=new R0,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let pe=b[oe];return pe===void 0&&(pe=new Ao,b[oe]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let pe=b[oe];return pe===void 0&&(pe=new Ao,b[oe]=pe),pe.getGripSpace()},this.getHand=function(oe){let pe=b[oe];return pe===void 0&&(pe=new Ao,b[oe]=pe),pe.getHandSpace()};function D(oe){let pe=y.indexOf(oe.inputSource);if(pe===-1)return;let Le=b[pe];Le!==void 0&&(Le.update(oe.inputSource,oe.frame,l||o),Le.dispatchEvent({type:oe.type,data:oe.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let oe=0;oe<b.length;oe++){let pe=y[oe];pe!==null&&(y[oe]=null,b[oe].disconnect(pe))}L=null,q=null,x.reset(),e.setRenderTarget(p),u=null,d=null,f=null,s=null,v=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ri(u.framebufferWidth,u.framebufferHeight,{format:ii,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let pe=null,Le=null,Me=null;g.depth&&(Me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=g.stencil?zr:Dr,Le=g.stencil?Or:Ys);let Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ri(d.textureWidth,d.textureHeight,{format:ii,type:Ki,depthTexture:new Ya(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(oe){for(let pe=0;pe<oe.removed.length;pe++){let Le=oe.removed[pe],Me=y.indexOf(Le);Me>=0&&(y[Me]=null,b[Me].disconnect(Le))}for(let pe=0;pe<oe.added.length;pe++){let Le=oe.added[pe],Me=y.indexOf(Le);if(Me===-1){for(let $e=0;$e<b.length;$e++)if($e>=y.length){y.push(Le),Me=$e;break}else if(y[$e]===null){y[$e]=Le,Me=$e;break}if(Me===-1)break}let Ge=b[Me];Ge&&Ge.connect(Le)}}let V=new I,he=new I;function K(oe,pe,Le){V.setFromMatrixPosition(pe.matrixWorld),he.setFromMatrixPosition(Le.matrixWorld);let Me=V.distanceTo(he),Ge=pe.projectionMatrix.elements,$e=Le.projectionMatrix.elements,Xe=Ge[14]/(Ge[10]-1),mt=Ge[14]/(Ge[10]+1),fe=(Ge[9]+1)/Ge[5],ge=(Ge[9]-1)/Ge[5],P=(Ge[8]-1)/Ge[0],Ue=($e[8]+1)/$e[0],me=Xe*P,Ie=Xe*Ue,xe=Me/(-P+Ue),Qe=xe*-P;if(pe.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Qe),oe.translateZ(xe),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Ge[10]===-1)oe.projectionMatrix.copy(pe.projectionMatrix),oe.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Ce=Xe+xe,A=mt+xe,E=me-Qe,k=Ie+(Me-Qe),se=fe*mt/A*Ce,ae=ge*mt/A*Ce;oe.projectionMatrix.makePerspective(E,k,se,ae,Ce,A),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function de(oe,pe){pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let pe=oe.near,Le=oe.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),M.near=R.near=S.near=pe,M.far=R.far=S.far=Le,(L!==M.near||q!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,q=M.far),S.layers.mask=oe.layers.mask|2,R.layers.mask=oe.layers.mask|4,M.layers.mask=S.layers.mask|R.layers.mask;let Me=oe.parent,Ge=M.cameras;de(M,Me);for(let $e=0;$e<Ge.length;$e++)de(Ge[$e],Me);Ge.length===2?K(M,S,R):M.projectionMatrix.copy(S.projectionMatrix),ve(oe,M,Me)};function ve(oe,pe,Le){Le===null?oe.matrix.copy(pe.matrixWorld):(oe.matrix.copy(Le.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(pe.projectionMatrix),oe.projectionMatrixInverse.copy(pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=kr*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(oe){c=oe,d!==null&&(d.fixedFoveation=oe),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Te=null;function We(oe,pe){if(h=pe.getViewerPose(l||o),m=pe,h!==null){let Le=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Me=!1;Le.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let $e=0;$e<Le.length;$e++){let Xe=Le[$e],mt=null;if(u!==null)mt=u.getViewport(Xe);else{let ge=f.getViewSubImage(d,Xe);mt=ge.viewport,$e===0&&(e.setRenderTargetTextures(v,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(v))}let fe=_[$e];fe===void 0&&(fe=new nn,fe.layers.enable($e),fe.viewport=new Ct,_[$e]=fe),fe.matrix.fromArray(Xe.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Xe.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(mt.x,mt.y,mt.width,mt.height),$e===0&&(M.matrix.copy(fe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(fe)}let Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")){let $e=f.getDepthInformation(Le[0]);$e&&$e.isValid&&$e.texture&&x.init(e,$e,s.renderState)}}for(let Le=0;Le<b.length;Le++){let Me=y[Le],Ge=b[Le];Me!==null&&Ge!==void 0&&Ge.update(Me,pe,l||o)}Te&&Te(oe,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),m=null}let lt=new fd;lt.setAnimationLoop(We),this.setAnimationLoop=function(oe){Te=oe},this.dispose=function(){}}},ks=new Xn,N2=new tt;function U2(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,hd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,ks.copy(y),ks.x*=-1,ks.y*=-1,ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),g.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(ks)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,b){let y=b.program;n.uniformBlockBinding(v,y)}function l(v,b){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let C=b.program;n.updateUBOMapping(v,C);let w=e.render.frame;r[v.id]!==w&&(d(v),r[v.id]=w)}function h(v){let b=f();v.__bindingPointIndex=b;let y=i.createBuffer(),C=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let b=s[v.id],y=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,S=y.length;w<S;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,M=R.length;_<M;_++){let L=R[_];if(u(L,w,_,C)===!0){let q=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],U=0;for(let Y=0;Y<D.length;Y++){let V=D[Y],he=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,q+U,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,U),U+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,y,C){let w=v.value,S=b+"_"+y;if(C[S]===void 0)return typeof w=="number"||typeof w=="boolean"?C[S]=w:C[S]=w.clone(),!0;{let R=C[S];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[S]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(v){let b=v.uniforms,y=0,C=16;for(let S=0,R=b.length;S<R;S++){let _=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,L=_.length;M<L;M++){let q=_[M],D=Array.isArray(q.value)?q.value:[q.value];for(let U=0,Y=D.length;U<Y;U++){let V=D[U],he=x(V),K=y%C,de=K%he.boundary,ve=K+de;y+=de,ve!==0&&C-ve<he.storage&&(y+=C-ve),q.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=he.storage}}}let w=y%C;return w>0&&(y+=C-w),v.__size=y,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function g(v){let b=v.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Za=class{constructor(e={}){let{canvas:t=Gm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Ms,this.toneMappingExposure=1;let y=this,C=!1,w=0,S=0,R=null,_=-1,M=null,L=new Ct,q=new Ct,D=null,U=new we(0),Y=0,V=t.width,he=t.height,K=1,de=null,ve=null,Te=new Ct(0,0,V,he),We=new Ct(0,0,V,he),lt=!1,oe=new qr,pe=!1,Le=!1,Me=new tt,Ge=new tt,$e=new I,Xe=new Ct,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ge(){return R===null?K:1}let P=n;function Ue(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",De,!1),P===null){let B="webgl2";if(P=Ue(B,T),P===null)throw Ue(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let me,Ie,xe,Qe,Ce,A,E,k,se,ae,Q,O,Z,re,_e,ne,$,J,et,Ee,rt,nt,ht,H;function Ae(){me=new Qx(P),me.init(),nt=new P2(P,me),Ie=new Yx(P,me,e,nt),xe=new A2(P,me),Ie.reverseDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Qe=new ny(P),Ce=new m2,A=new I2(P,me,xe,Ce,Ie,nt,Qe),E=new Kx(y),k=new jx(y),se=new l1(P),ht=new Xx(P,se),ae=new ey(P,se,Qe,ht),Q=new sy(P,ae,se,Qe),et=new iy(P,Ie,A),ne=new Zx(Ce),O=new p2(y,E,k,me,Ie,ht,ne),Z=new U2(y,Ce),re=new x2,_e=new E2(me),J=new Wx(y,E,k,xe,Q,u,c),$=new S2(y,Q,Ie),H=new F2(P,Qe,Ie,xe),Ee=new qx(P,me,Qe),rt=new ty(P,me,Qe),Qe.programs=O.programs,y.capabilities=Ie,y.extensions=me,y.properties=Ce,y.renderLists=re,y.shadowMap=$,y.state=xe,y.info=Qe}Ae();let j=new C0(y,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(V,he,!1))},this.getSize=function(T){return T.set(V,he)},this.setSize=function(T,B,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,he=B,t.width=Math.floor(T*K),t.height=Math.floor(B*K),W===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(V*K,he*K).floor()},this.setDrawingBufferSize=function(T,B,W){V=T,he=B,K=W,t.width=Math.floor(T*W),t.height=Math.floor(B*W),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Te)},this.setViewport=function(T,B,W,X){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,B,W,X),xe.viewport(L.copy(Te).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,B,W,X){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,B,W,X),xe.scissor(q.copy(We).multiplyScalar(K).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){xe.setScissorTest(lt=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ve=T},this.getClearColor=function(T){return T.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor.apply(J,arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha.apply(J,arguments)},this.clear=function(T=!0,B=!0,W=!0){let X=0;if(T){let F=!1;if(R!==null){let be=R.texture.format;F=be===ih||be===nh||be===th}if(F){let be=R.texture.type,Be=be===Ki||be===Ys||be===Lo||be===Or||be===Q0||be===eh,qe=J.getClearColor(),Ye=J.getClearAlpha(),ct=qe.r,ft=qe.g,Fe=qe.b;Be?(m[0]=ct,m[1]=ft,m[2]=Fe,m[3]=Ye,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=ct,x[1]=ft,x[2]=Fe,x[3]=Ye,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",De,!1),re.dispose(),_e.dispose(),Ce.dispose(),E.dispose(),k.dispose(),Q.dispose(),ht.dispose(),H.dispose(),O.dispose(),j.dispose(),j.removeEventListener("sessionstart",hn),j.removeEventListener("sessionend",te),ye.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Qe.autoReset,B=$.enabled,W=$.autoUpdate,X=$.needsUpdate,F=$.type;Ae(),Qe.autoReset=T,$.enabled=B,$.autoUpdate=W,$.needsUpdate=X,$.type=F}function De(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function at(T){let B=T.target;B.removeEventListener("dispose",at),Dt(B)}function Dt(T){Xt(T),Ce.remove(T)}function Xt(T){let B=Ce.get(T).programs;B!==void 0&&(B.forEach(function(W){O.releaseProgram(W)}),T.isShaderMaterial&&O.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,W,X,F,be){B===null&&(B=mt);let Be=F.isMesh&&F.matrixWorld.determinant()<0,qe=$t(T,B,W,X,F);xe.setMaterial(X,Be);let Ye=W.index,ct=1;if(X.wireframe===!0){if(Ye=ae.getWireframeAttribute(W),Ye===void 0)return;ct=2}let ft=W.drawRange,Fe=W.attributes.position,gt=ft.start*ct,At=(ft.start+ft.count)*ct;be!==null&&(gt=Math.max(gt,be.start*ct),At=Math.min(At,(be.start+be.count)*ct)),Ye!==null?(gt=Math.max(gt,0),At=Math.min(At,Ye.count)):Fe!=null&&(gt=Math.max(gt,0),At=Math.min(At,Fe.count));let Nt=At-gt;if(Nt<0||Nt===1/0)return;ht.setup(F,X,qe,W,Ye);let yn,dt=Ee;if(Ye!==null&&(yn=se.get(Ye),dt=rt,dt.setIndex(yn)),F.isMesh)X.wireframe===!0?(xe.setLineWidth(X.wireframeLinewidth*ge()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(F.isLine){let Ze=X.linewidth;Ze===void 0&&(Ze=1),xe.setLineWidth(Ze*ge()),F.isLineSegments?dt.setMode(P.LINES):F.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else F.isPoints?dt.setMode(P.POINTS):F.isSprite&&dt.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))dt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ze=F._multiDrawStarts,jn=F._multiDrawCounts,ot=F._multiDrawCount,wn=Ye?se.get(Ye).bytesPerElement:1,Ci=Ce.get(X).currentProgram.getUniforms();for(let Jt=0;Jt<ot;Jt++)Ci.setValue(P,"_gl_DrawID",Jt),dt.render(Ze[Jt]/wn,jn[Jt])}else if(F.isInstancedMesh)dt.renderInstances(gt,Nt,F.count);else if(W.isInstancedBufferGeometry){let Ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,jn=Math.min(W.instanceCount,Ze);dt.renderInstances(gt,Nt,jn)}else dt.render(gt,Nt)};function Et(T,B,W){T.transparent===!0&&T.side===Ot&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Ai(T,B,W),T.side=Pi,T.needsUpdate=!0,Ai(T,B,W),T.side=Ot):Ai(T,B,W)}this.compile=function(T,B,W=null){W===null&&(W=T),p=_e.get(W),p.init(B),b.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==W&&T.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let X=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let be=F.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){let qe=be[Be];Et(qe,W,F),X.add(qe)}else Et(be,W,F),X.add(be)}),b.pop(),p=null,X},this.compileAsync=function(T,B,W=null){let X=this.compile(T,B,W);return new Promise(F=>{function be(){if(X.forEach(function(Be){Ce.get(Be).currentProgram.isReady()&&X.delete(Be)}),X.size===0){F(T);return}setTimeout(be,10)}me.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ln=null;function Ln(T){ln&&ln(T)}function hn(){ye.stop()}function te(){ye.start()}let ye=new fd;ye.setAnimationLoop(Ln),typeof self!="undefined"&&ye.setContext(self),this.setAnimationLoop=function(T){ln=T,j.setAnimationLoop(T),T===null?ye.stop():ye.start()},j.addEventListener("sessionstart",hn),j.addEventListener("sessionend",te),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,R),p=_e.get(T,b.length),p.init(B),b.push(p),Ge.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),oe.setFromProjectionMatrix(Ge),Le=this.localClippingEnabled,pe=ne.init(this.clippingPlanes,Le),g=re.get(T,v.length),g.init(),v.push(g),j.enabled===!0&&j.isPresenting===!0){let be=y.xr.getDepthSensingMesh();be!==null&&Pe(be,B,-1/0,y.sortObjects)}Pe(T,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,ve),fe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,fe&&J.addToRenderList(g,T),this.info.render.frame++,pe===!0&&ne.beginShadows();let W=p.state.shadowsArray;$.render(W,T,B),pe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,F=g.transmissive;if(p.setupLights(),B.isArrayCamera){let be=B.cameras;if(F.length>0)for(let Be=0,qe=be.length;Be<qe;Be++){let Ye=be[Be];ke(X,F,T,Ye)}fe&&J.render(T);for(let Be=0,qe=be.length;Be<qe;Be++){let Ye=be[Be];Oe(g,T,Ye,Ye.viewport)}}else F.length>0&&ke(X,F,T,B),fe&&J.render(T),Oe(g,T,B);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,B),ht.resetDefaultState(),_=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],pe===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Pe(T,B,W,X){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||oe.intersectsSprite(T)){X&&Xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ge);let Be=Q.update(T),qe=T.material;qe.visible&&g.push(T,Be,qe,W,Xe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||oe.intersectsObject(T))){let Be=Q.update(T),qe=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xe.copy(T.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Xe.copy(Be.boundingSphere.center)),Xe.applyMatrix4(T.matrixWorld).applyMatrix4(Ge)),Array.isArray(qe)){let Ye=Be.groups;for(let ct=0,ft=Ye.length;ct<ft;ct++){let Fe=Ye[ct],gt=qe[Fe.materialIndex];gt&&gt.visible&&g.push(T,Be,gt,W,Xe.z,Fe)}}else qe.visible&&g.push(T,Be,qe,W,Xe.z,null)}}let be=T.children;for(let Be=0,qe=be.length;Be<qe;Be++)Pe(be[Be],B,W,X)}function Oe(T,B,W,X){let F=T.opaque,be=T.transmissive,Be=T.transparent;p.setupLightsView(W),pe===!0&&ne.setGlobalState(y.clippingPlanes,W),X&&xe.viewport(L.copy(X)),F.length>0&&He(F,B,W),be.length>0&&He(be,B,W),Be.length>0&&He(Be,B,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ke(T,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ri(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Wo:Ki,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let be=p.state.transmissionRenderTarget[X.id],Be=X.viewport||L;be.setSize(Be.z,Be.w);let qe=y.getRenderTarget();y.setRenderTarget(be),y.getClearColor(U),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),fe&&J.render(W);let Ye=y.toneMapping;y.toneMapping=Ms;let ct=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),pe===!0&&ne.setGlobalState(y.clippingPlanes,X),He(T,W,X),A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be),me.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Fe=0,gt=B.length;Fe<gt;Fe++){let At=B[Fe],Nt=At.object,yn=At.geometry,dt=At.material,Ze=At.group;if(dt.side===Ot&&Nt.layers.test(X.layers)){let jn=dt.side;dt.side=sn,dt.needsUpdate=!0,On(Nt,W,X,yn,dt,Ze),dt.side=jn,dt.needsUpdate=!0,ft=!0}}ft===!0&&(A.updateMultisampleRenderTarget(be),A.updateRenderTargetMipmap(be))}y.setRenderTarget(qe),y.setClearColor(U,Y),ct!==void 0&&(X.viewport=ct),y.toneMapping=Ye}function He(T,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let F=0,be=T.length;F<be;F++){let Be=T[F],qe=Be.object,Ye=Be.geometry,ct=X===null?Be.material:X,ft=Be.group;qe.layers.test(W.layers)&&On(qe,B,W,Ye,ct,ft)}}function On(T,B,W,X,F,be){T.onBeforeRender(y,B,W,X,F,be),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,B,W,X,T,be),F.transparent===!0&&F.side===Ot&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,y.renderBufferDirect(W,B,X,F,T,be),F.side=Pi,F.needsUpdate=!0,y.renderBufferDirect(W,B,X,F,T,be),F.side=Ot):y.renderBufferDirect(W,B,X,F,T,be),T.onAfterRender(y,B,W,X,F,be)}function Ai(T,B,W){B.isScene!==!0&&(B=mt);let X=Ce.get(T),F=p.state.lights,be=p.state.shadowsArray,Be=F.state.version,qe=O.getParameters(T,F.state,be,B,W),Ye=O.getProgramCacheKey(qe),ct=X.programs;X.environment=T.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(T.isMeshStandardMaterial?k:E).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,ct===void 0&&(T.addEventListener("dispose",at),ct=new Map,X.programs=ct);let ft=ct.get(Ye);if(ft!==void 0){if(X.currentProgram===ft&&X.lightsStateVersion===Be)return en(T,qe),ft}else qe.uniforms=O.getUniforms(T),T.onBeforeCompile(qe,y),ft=O.acquireProgram(qe,Ye),ct.set(Ye,ft),X.uniforms=qe.uniforms;let Fe=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=ne.uniform),en(T,qe),X.needsLights=Vt(T),X.lightsStateVersion=Be,X.needsLights&&(Fe.ambientLightColor.value=F.state.ambient,Fe.lightProbe.value=F.state.probe,Fe.directionalLights.value=F.state.directional,Fe.directionalLightShadows.value=F.state.directionalShadow,Fe.spotLights.value=F.state.spot,Fe.spotLightShadows.value=F.state.spotShadow,Fe.rectAreaLights.value=F.state.rectArea,Fe.ltc_1.value=F.state.rectAreaLTC1,Fe.ltc_2.value=F.state.rectAreaLTC2,Fe.pointLights.value=F.state.point,Fe.pointLightShadows.value=F.state.pointShadow,Fe.hemisphereLights.value=F.state.hemi,Fe.directionalShadowMap.value=F.state.directionalShadowMap,Fe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Fe.spotShadowMap.value=F.state.spotShadowMap,Fe.spotLightMatrix.value=F.state.spotLightMatrix,Fe.spotLightMap.value=F.state.spotLightMap,Fe.pointShadowMap.value=F.state.pointShadowMap,Fe.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=ft,X.uniformsList=null,ft}function as(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function en(T,B){let W=Ce.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function $t(T,B,W,X,F){B.isScene!==!0&&(B=mt),A.resetTextureUnits();let be=B.fog,Be=X.isMeshStandardMaterial?B.environment:null,qe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Cn,Ye=(X.isMeshStandardMaterial?k:E).get(X.envMap||Be),ct=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ft=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Fe=!!W.morphAttributes.position,gt=!!W.morphAttributes.normal,At=!!W.morphAttributes.color,Nt=Ms;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let yn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,dt=yn!==void 0?yn.length:0,Ze=Ce.get(X),jn=p.state.lights;if(pe===!0&&(Le===!0||T!==M)){let zn=T===M&&X.id===_;ne.setState(X,T,zn)}let ot=!1;X.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==jn.state.version||Ze.outputColorSpace!==qe||F.isBatchedMesh&&Ze.batching===!1||!F.isBatchedMesh&&Ze.batching===!0||F.isBatchedMesh&&Ze.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ze.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ze.instancing===!1||!F.isInstancedMesh&&Ze.instancing===!0||F.isSkinnedMesh&&Ze.skinning===!1||!F.isSkinnedMesh&&Ze.skinning===!0||F.isInstancedMesh&&Ze.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ze.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ze.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ze.instancingMorph===!1&&F.morphTexture!==null||Ze.envMap!==Ye||X.fog===!0&&Ze.fog!==be||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ne.numPlanes||Ze.numIntersection!==ne.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==ft||Ze.morphTargets!==Fe||Ze.morphNormals!==gt||Ze.morphColors!==At||Ze.toneMapping!==Nt||Ze.morphTargetsCount!==dt)&&(ot=!0):(ot=!0,Ze.__version=X.version);let wn=Ze.currentProgram;ot===!0&&(wn=Ai(X,B,F));let Ci=!1,Jt=!1,Ui=!1,Pt=wn.getUniforms(),Qn=Ze.uniforms;if(xe.useProgram(wn.program)&&(Ci=!0,Jt=!0,Ui=!0),X.id!==_&&(_=X.id,Jt=!0),Ci||M!==T){xe.buffers.depth.getReversed()?(Me.copy(T.projectionMatrix),km(Me),Wm(Me),Pt.setValue(P,"projectionMatrix",Me)):Pt.setValue(P,"projectionMatrix",T.projectionMatrix),Pt.setValue(P,"viewMatrix",T.matrixWorldInverse);let ei=Pt.map.cameraPosition;ei!==void 0&&ei.setValue(P,$e.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&Pt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Jt=!0,Ui=!0)}if(F.isSkinnedMesh){Pt.setOptional(P,F,"bindMatrix"),Pt.setOptional(P,F,"bindMatrixInverse");let zn=F.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Pt.setValue(P,"boneTexture",zn.boneTexture,A))}F.isBatchedMesh&&(Pt.setOptional(P,F,"batchingTexture"),Pt.setValue(P,"batchingTexture",F._matricesTexture,A),Pt.setOptional(P,F,"batchingIdTexture"),Pt.setValue(P,"batchingIdTexture",F._indirectTexture,A),Pt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Pt.setValue(P,"batchingColorTexture",F._colorsTexture,A));let cs=W.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&et.update(F,W,wn),(Jt||Ze.receiveShadow!==F.receiveShadow)&&(Ze.receiveShadow=F.receiveShadow,Pt.setValue(P,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Qn.envMap.value=Ye,Qn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Qn.envMapIntensity.value=B.environmentIntensity),Jt&&(Pt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&ho(Qn,Ui),be&&X.fog===!0&&Z.refreshFogUniforms(Qn,be),Z.refreshMaterialUniforms(Qn,X,K,he,p.state.transmissionRenderTarget[T.id]),Nr.upload(P,as(Ze),Qn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(P,as(Ze),Qn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(P,"center",F.center),Pt.setValue(P,"modelViewMatrix",F.modelViewMatrix),Pt.setValue(P,"normalMatrix",F.normalMatrix),Pt.setValue(P,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let zn=X.uniformsGroups;for(let ei=0,Fi=zn.length;ei<Fi;ei++){let or=zn[ei];H.update(or,wn),H.bind(or,wn)}}return wn}function ho(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Vt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,W){Ce.get(T.texture).__webglTexture=B,Ce.get(T.depthTexture).__webglTexture=W;let X=Ce.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let W=Ce.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,W=0){R=T,w=B,S=W;let X=!0,F=null,be=!1,Be=!1;if(T){let Ye=Ce.get(T);if(Ye.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Ye.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ye.__hasExternalTextures)A.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ye.__boundDepthTexture!==Fe){if(Fe!==null&&Ce.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let ct=T.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Be=!0);let ft=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ft[B])?F=ft[B][W]:F=ft[B],be=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?F=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(ft)?F=ft[W]:F=ft,L.copy(T.viewport),q.copy(T.scissor),D=T.scissorTest}else L.copy(Te).multiplyScalar(K).floor(),q.copy(We).multiplyScalar(K).floor(),D=lt;if(xe.bindFramebuffer(P.FRAMEBUFFER,F)&&X&&xe.drawBuffers(T,F),xe.viewport(L),xe.scissor(q),xe.setScissorTest(D),be){let Ye=Ce.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ye.__webglTexture,W)}else if(Be){let Ye=Ce.get(T.texture),ct=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ye.__webglTexture,W||0,ct)}_=-1},this.readRenderTargetPixels=function(T,B,W,X,F,be,Be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(qe=qe[Be]),qe){xe.bindFramebuffer(P.FRAMEBUFFER,qe);try{let Ye=T.texture,ct=Ye.format,ft=Ye.type;if(!Ie.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-X&&W>=0&&W<=T.height-F&&P.readPixels(B,W,X,F,nt.convert(ct),nt.convert(ft),be)}finally{let Ye=R!==null?Ce.get(R).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,X,F,be,Be){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(qe=qe[Be]),qe){let Ye=T.texture,ct=Ye.format,ft=Ye.type;if(!Ie.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-X&&W>=0&&W<=T.height-F){xe.bindFramebuffer(P.FRAMEBUFFER,qe);let Fe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(B,W,X,F,nt.convert(ct),nt.convert(ft),0);let gt=R!==null?Ce.get(R).__webglFramebuffer:null;xe.bindFramebuffer(P.FRAMEBUFFER,gt);let At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Vm(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Fe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.deleteBuffer(Fe),P.deleteSync(At),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,W=0){T.isTexture!==!0&&(Eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),F=Math.floor(T.image.width*X),be=Math.floor(T.image.height*X),Be=B!==null?B.x:0,qe=B!==null?B.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,Be,qe,F,be),xe.unbindTexture()},this.copyTextureToTexture=function(T,B,W=null,X=null,F=0){T.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],B=arguments[2],F=arguments[3]||0,W=null);let be,Be,qe,Ye,ct,ft,Fe,gt,At,Nt=T.isCompressedTexture?T.mipmaps[F]:T.image;W!==null?(be=W.max.x-W.min.x,Be=W.max.y-W.min.y,qe=W.isBox3?W.max.z-W.min.z:1,Ye=W.min.x,ct=W.min.y,ft=W.isBox3?W.min.z:0):(be=Nt.width,Be=Nt.height,qe=Nt.depth||1,Ye=0,ct=0,ft=0),X!==null?(Fe=X.x,gt=X.y,At=X.z):(Fe=0,gt=0,At=0);let yn=nt.convert(B.format),dt=nt.convert(B.type),Ze;B.isData3DTexture?(A.setTexture3D(B,0),Ze=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(A.setTexture2DArray(B,0),Ze=P.TEXTURE_2D_ARRAY):(A.setTexture2D(B,0),Ze=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let jn=P.getParameter(P.UNPACK_ROW_LENGTH),ot=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ci=P.getParameter(P.UNPACK_SKIP_ROWS),Jt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),P.pixelStorei(P.UNPACK_SKIP_ROWS,ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ft);let Ui=T.isDataArrayTexture||T.isData3DTexture,Pt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Qn=Ce.get(T),cs=Ce.get(B),zn=Ce.get(Qn.__renderTarget),ei=Ce.get(cs.__renderTarget);xe.bindFramebuffer(P.READ_FRAMEBUFFER,zn.__webglFramebuffer),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Fi=0;Fi<qe;Fi++)Ui&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,F,ft+Fi),T.isDepthTexture?(Pt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.get(B).__webglTexture,F,At+Fi),P.blitFramebuffer(Ye,ct,be,Be,Fe,gt,be,Be,P.DEPTH_BUFFER_BIT,P.NEAREST)):Pt?P.copyTexSubImage3D(Ze,F,Fe,gt,At+Fi,Ye,ct,be,Be):P.copyTexSubImage2D(Ze,F,Fe,gt,At+Fi,Ye,ct,be,Be);xe.bindFramebuffer(P.READ_FRAMEBUFFER,null),xe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ze,F,Fe,gt,At,be,Be,qe,yn,dt,Nt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,F,Fe,gt,At,be,Be,qe,yn,Nt.data):P.texSubImage3D(Ze,F,Fe,gt,At,be,Be,qe,yn,dt,Nt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,Fe,gt,be,Be,yn,dt,Nt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,Fe,gt,Nt.width,Nt.height,yn,Nt.data):P.texSubImage2D(P.TEXTURE_2D,F,Fe,gt,be,Be,yn,dt,Nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,jn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ot),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ci),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt),F===0&&B.generateMipmaps&&P.generateMipmap(Ze),xe.unbindTexture()},this.copyTextureToTexture3D=function(T,B,W=null,X=null,F=0){return T.isTexture!==!0&&(Eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],B=arguments[3],F=arguments[4]||0),Eo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,W,X,F)},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),xe.unbindTexture()},this.resetState=function(){w=0,S=0,R=null,xe.reset(),ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Yr=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=d0,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new I,Ks=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ai=class extends Mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,go=new I,wr=new I,Tr=new I,Sr=new ue,xo=new ue,gd=new tt,_a=new I,yo=new I,Ea=new I,Mu=new ue,Ml=new ue,_u=new ue,_i=class extends kt{constructor(e=new ai){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Ks(n,3,0,!1)),Er.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=Er,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;wa(_a.set(-.5,-.5,0),Tr,o,wr,s,r),wa(yo.set(.5,-.5,0),Tr,o,wr,s,r),wa(Ea.set(.5,.5,0),Tr,o,wr,s,r),Mu.set(0,0),Ml.set(1,0),_u.set(1,1);let a=e.ray.intersectTriangle(_a,yo,Ea,!1,go);if(a===null&&(wa(yo.set(-.5,.5,0),Tr,o,wr,s,r),Ml.set(0,1),a=e.ray.intersectTriangle(_a,Ea,yo,!1,go),a===null))return;let c=e.ray.origin.distanceTo(go);c<e.near||c>e.far||t.push({distance:c,point:go.clone(),uv:xs.getInterpolation(go,_a,yo,Ea,Mu,Ml,_u,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wa(i,e,t,n,s,r){Sr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xo.x=r*Sr.x-s*Sr.y,xo.y=s*Sr.x+r*Sr.y):xo.copy(Sr),i.copy(e),i.x+=xo.x,i.y+=xo.y,i.applyMatrix4(gd)}var Eu=new I,wu=new Ct,Tu=new Ct,B2=new I,Su=new tt,Ta=new I,_l=new bn,Ru=new tt,El=new Zs,$s=class extends ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rf,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),e.ray.intersectsSphere(_l)!==!1&&(Ru.copy(s).invert(),El.copy(e.ray).applyMatrix4(Ru),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,El)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wu.fromBufferAttribute(s.attributes.skinIndex,e),Tu.fromBufferAttribute(s.attributes.skinWeight,e),Eu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Tu.getComponent(r);if(o!==0){let a=wu.getComponent(r);Su.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(B2.copy(Eu).applyMatrix4(Su),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ji=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ji=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Rn,h=Rn,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new tt,O2=new tt,Js=class i{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:O2;Au.multiplyMatrices(a,t[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ji(t,e,e,ii,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ji),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ws=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new tt,Cu=new tt,Sa=[],Iu=new oi,z2=new tt,vo=new ie,bo=new bn,Uo=class extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Iu.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),bo.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Cu.multiplyMatrices(n,Rr),vo.matrixWorld=Cu,vo.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,Qr,ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var js=class extends Mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new I,$a=new I,Pu=new tt,Mo=new Zs,Ra=new bn,wl=new I,Lu=new I,Ts=class extends kt{constructor(e=new St,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ka.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ka.distanceTo($a);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Pu.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=h.getX(x),v=h.getX(x+1),b=Aa(this,e,Mo,c,p,v);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=Aa(this,e,Mo,c,x,g);p&&t.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=Aa(this,e,Mo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Aa(this,e,Mo,c,m-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),t.distanceSqToSegment(Ka,$a,wl,Lu)>n)return;wl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wl);if(!(c<e.near||c>e.far))return{distance:c,point:Lu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Du=new I,Hu=new I,Ja=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Du.fromBufferAttribute(t,s),Hu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Du.distanceTo(Hu);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends Mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new tt,I0=new Zs,Ca=new bn,Ia=new I,Li=class extends kt{constructor(e=new St,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;Nu.copy(s).invert(),I0.copy(e.ray).applyMatrix4(Nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let g=l.getX(m);Ia.fromBufferAttribute(f,g),Uu(Ia,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,x=u;m<x;m++)Ia.fromBufferAttribute(f,m),Uu(Ia,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uu(i,e,t,n,s,r,o){let a=I0.distanceSqToPoint(i);if(a<t){let c=new I;I0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ei=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],o=[],a=new I,c=new tt;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tn(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(tn(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fo=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},P0=class extends Fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Pa=new I,Tl=new lh,Sl=new lh,Rl=new lh,Nn=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),l=Pa);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Tl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,g),Sl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,g),Rl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Sl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Rl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Tl.calc(c),Sl.calc(c),Rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function G2(i,e){let t=1-i;return t*t*e}function V2(i,e){return 2*(1-i)*i*e}function k2(i,e){return i*i*e}function Co(i,e,t,n){return G2(i,e)+V2(i,t)+k2(i,n)}function W2(i,e){let t=1-i;return t*t*t*e}function X2(i,e){let t=1-i;return 3*t*t*i*e}function q2(i,e){return 3*(1-i)*i*i*e}function Y2(i,e){return i*i*i*e}function Io(i,e,t,n,s){return W2(i,e)+X2(i,t)+q2(i,n)+Y2(i,s)}var Qa=class extends ci{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends ci{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y),Io(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ec=class extends ci{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},L0=class extends ci{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends ci{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(e,s.x,r.x,o.x),Co(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends ci{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Co(e,s.x,r.x,o.x),Co(e,s.y,r.y,o.y),Co(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,c.x,l.x,h.x,f.x),Fu(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},ic=Object.freeze({__proto__:null,ArcCurve:P0,CatmullRomCurve3:Nn,CubicBezierCurve:Qa,CubicBezierCurve3:Bo,EllipseCurve:Fo,LineCurve:ec,LineCurve3:L0,QuadraticBezierCurve:tc,QuadraticBezierCurve3:Kr,SplineCurve:nc}),D0=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ic[s.type]().fromJSON(s))}return this}},er=class extends D0{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ec(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new tc(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qa(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new nc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Fo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class i extends St{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new I,d=new ue,u=new I,m=new I,x=new I,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let v=0;v<=t;v++){let b=n+v*h*s,y=Math.sin(b),C=Math.cos(b);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*C,o.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),a.push(d.x,d.y);let S=c[3*w+0]*y,R=c[3*w+1],_=c[3*w+0]*C;l.push(S,R,_)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let y=b+v*e.length,C=y,w=y+e.length,S=y+e.length+1,R=y+1;r.push(C,w,R),r.push(S,R,w)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},li=class i extends Qi{constructor(e=1,t=1,n=4,s=8){let r=new er;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},mn=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function v(){let y=new I,C=new I,w=0,S=(t-e)/n;for(let R=0;R<=r;R++){let _=[],M=R/r,L=M*(t-e)+e;for(let q=0;q<=s;q++){let D=q/s,U=D*c+a,Y=Math.sin(U),V=Math.cos(U);C.x=L*Y,C.y=-M*n+g,C.z=L*V,f.push(C.x,C.y,C.z),y.set(Y,S,V).normalize(),d.push(y.x,y.y,y.z),u.push(D,1-M),_.push(m++)}x.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let M=x[_][R],L=x[_+1][R],q=x[_+1][R+1],D=x[_][R+1];(e>0||_!==0)&&(h.push(M,L,D),w+=3),(t>0||_!==r-1)&&(h.push(L,q,D),w+=3)}l.addGroup(p,w,0),p+=w}function b(y){let C=m,w=new ue,S=new I,R=0,_=y===!0?e:t,M=y===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let L=m;for(let q=0;q<=s;q++){let U=q/s*c+a,Y=Math.cos(U),V=Math.sin(U);S.x=_*V,S.y=g*M,S.z=_*Y,f.push(S.x,S.y,S.z),d.push(0,M,0),w.x=Y*.5+.5,w.y=V*.5*M+.5,u.push(w.x,w.y),m++}for(let q=0;q<s;q++){let D=C+q,U=L+q;y===!0?h.push(U,U+1,D):h.push(U+1,U,D),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Un=class i extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _n=class extends er{constructor(e){super(e),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new er().fromJSON(s))}return this}},Z2={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=xd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=Q2(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)f=i[m],d=i[m+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Oo(r,o,t,a,c,u,0),o}};function xd(i,e,t,n,s){let r,o;if(s===hv(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bu(r,i[r],i[r+1],o);return o&&yc(o,o.next)&&(Go(o),o=o.next),o}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yc(t,t.next)||qt(t.prev,t,t.next)===0)){if(Go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?$2(i,n,s,r):K2(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Go(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=J2(tr(i),e,t),Oo(i,e,t,n,s,r,2)):o===2&&j2(i,e,t,n,s,r):Oo(tr(i),e,t,n,s,r,1);break}}}function K2(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&Lr(s,a,r,c,o,l,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $2(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,m=h<f?h<d?h:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,p=H0(u,m,e,t,n),v=H0(x,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=v;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Lr(a,h,c,f,l,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Lr(a,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Lr(a,h,c,f,l,d,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Lr(a,h,c,f,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function J2(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!yc(s,r)&&yd(s,n,n.next,r)&&zo(s,r)&&zo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Go(n),Go(n.next),n=i=r),n=n.next}while(n!==i);return tr(n)}function j2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&av(o,a)){let c=vd(o,a);o=tr(o,o.next),c=tr(c,c.next),Oo(o,e,t,n,s,r,0),Oo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Q2(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(ov(l));for(s.sort(ev),r=0;r<s.length;r++)t=tv(s[r],t);return t}function ev(i,e){return i.x-e.x}function tv(i,e){let t=nv(i,e);if(!t)return e;let n=vd(t,i);return tr(n,n.next),tr(t,t.next)}function nv(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Lr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),zo(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&iv(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function iv(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function sv(i,e,t,n){let s=i;do s.z===0&&(s.z=H0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rv(s)}function rv(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function H0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ov(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function av(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cv(i,e)&&(zo(i,e)&&zo(e,i)&&lv(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||yc(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yc(i,e){return i.x===e.x&&i.y===e.y}function yd(i,e,t,n){let s=Da(qt(i,e,t)),r=Da(qt(i,e,n)),o=Da(qt(t,n,i)),a=Da(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&La(i,t,e)||r===0&&La(i,n,e)||o===0&&La(t,i,n)||a===0&&La(t,e,n))}function La(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Da(i){return i>0?1:i<0?-1:0}function cv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function lv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vd(i,e){let t=new N0(i.i,i.x,i.y),n=new N0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){let s=new N0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function N0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ou(e),zu(n,e);let o=e.length;t.forEach(Ou);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zu(n,t[c]);let a=Z2.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends St{constructor(e=new _n([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:fv,b,y=!1,C,w,S,R;p&&(b=p.getSpacedPoints(h),y=!0,d=!1,C=p.computeFrenetFrames(h,!1),w=new I,S=new I,R=new I),d||(g=0,u=0,m=0,x=0);let _=a.extractPoints(l),M=_.shape,L=_.holes;if(!_s.isClockWise(M)){M=M.reverse();for(let fe=0,ge=L.length;fe<ge;fe++){let P=L[fe];_s.isClockWise(P)&&(L[fe]=P.reverse())}}let D=_s.triangulateShape(M,L),U=M;for(let fe=0,ge=L.length;fe<ge;fe++){let P=L[fe];M=M.concat(P)}function Y(fe,ge,P){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ge,P)}let V=M.length,he=D.length;function K(fe,ge,P){let Ue,me,Ie,xe=fe.x-ge.x,Qe=fe.y-ge.y,Ce=P.x-fe.x,A=P.y-fe.y,E=xe*xe+Qe*Qe,k=xe*A-Qe*Ce;if(Math.abs(k)>Number.EPSILON){let se=Math.sqrt(E),ae=Math.sqrt(Ce*Ce+A*A),Q=ge.x-Qe/se,O=ge.y+xe/se,Z=P.x-A/ae,re=P.y+Ce/ae,_e=((Z-Q)*A-(re-O)*Ce)/(xe*A-Qe*Ce);Ue=Q+xe*_e-fe.x,me=O+Qe*_e-fe.y;let ne=Ue*Ue+me*me;if(ne<=2)return new ue(Ue,me);Ie=Math.sqrt(ne/2)}else{let se=!1;xe>Number.EPSILON?Ce>Number.EPSILON&&(se=!0):xe<-Number.EPSILON?Ce<-Number.EPSILON&&(se=!0):Math.sign(Qe)===Math.sign(A)&&(se=!0),se?(Ue=-Qe,me=xe,Ie=Math.sqrt(E)):(Ue=xe,me=Qe,Ie=Math.sqrt(E/2))}return new ue(Ue/Ie,me/Ie)}let de=[];for(let fe=0,ge=U.length,P=ge-1,Ue=fe+1;fe<ge;fe++,P++,Ue++)P===ge&&(P=0),Ue===ge&&(Ue=0),de[fe]=K(U[fe],U[P],U[Ue]);let ve=[],Te,We=de.concat();for(let fe=0,ge=L.length;fe<ge;fe++){let P=L[fe];Te=[];for(let Ue=0,me=P.length,Ie=me-1,xe=Ue+1;Ue<me;Ue++,Ie++,xe++)Ie===me&&(Ie=0),xe===me&&(xe=0),Te[Ue]=K(P[Ue],P[Ie],P[xe]);ve.push(Te),We=We.concat(Te)}for(let fe=0;fe<g;fe++){let ge=fe/g,P=u*Math.cos(ge*Math.PI/2),Ue=m*Math.sin(ge*Math.PI/2)+x;for(let me=0,Ie=U.length;me<Ie;me++){let xe=Y(U[me],de[me],Ue);Me(xe.x,xe.y,-P)}for(let me=0,Ie=L.length;me<Ie;me++){let xe=L[me];Te=ve[me];for(let Qe=0,Ce=xe.length;Qe<Ce;Qe++){let A=Y(xe[Qe],Te[Qe],Ue);Me(A.x,A.y,-P)}}}let lt=m+x;for(let fe=0;fe<V;fe++){let ge=d?Y(M[fe],We[fe],lt):M[fe];y?(S.copy(C.normals[0]).multiplyScalar(ge.x),w.copy(C.binormals[0]).multiplyScalar(ge.y),R.copy(b[0]).add(S).add(w),Me(R.x,R.y,R.z)):Me(ge.x,ge.y,0)}for(let fe=1;fe<=h;fe++)for(let ge=0;ge<V;ge++){let P=d?Y(M[ge],We[ge],lt):M[ge];y?(S.copy(C.normals[fe]).multiplyScalar(P.x),w.copy(C.binormals[fe]).multiplyScalar(P.y),R.copy(b[fe]).add(S).add(w),Me(R.x,R.y,R.z)):Me(P.x,P.y,f/h*fe)}for(let fe=g-1;fe>=0;fe--){let ge=fe/g,P=u*Math.cos(ge*Math.PI/2),Ue=m*Math.sin(ge*Math.PI/2)+x;for(let me=0,Ie=U.length;me<Ie;me++){let xe=Y(U[me],de[me],Ue);Me(xe.x,xe.y,f+P)}for(let me=0,Ie=L.length;me<Ie;me++){let xe=L[me];Te=ve[me];for(let Qe=0,Ce=xe.length;Qe<Ce;Qe++){let A=Y(xe[Qe],Te[Qe],Ue);y?Me(A.x,A.y+b[h-1].y,b[h-1].x+P):Me(A.x,A.y,f+P)}}}oe(),pe();function oe(){let fe=s.length/3;if(d){let ge=0,P=V*ge;for(let Ue=0;Ue<he;Ue++){let me=D[Ue];Ge(me[2]+P,me[1]+P,me[0]+P)}ge=h+g*2,P=V*ge;for(let Ue=0;Ue<he;Ue++){let me=D[Ue];Ge(me[0]+P,me[1]+P,me[2]+P)}}else{for(let ge=0;ge<he;ge++){let P=D[ge];Ge(P[2],P[1],P[0])}for(let ge=0;ge<he;ge++){let P=D[ge];Ge(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(fe,s.length/3-fe,0)}function pe(){let fe=s.length/3,ge=0;Le(U,ge),ge+=U.length;for(let P=0,Ue=L.length;P<Ue;P++){let me=L[P];Le(me,ge),ge+=me.length}n.addGroup(fe,s.length/3-fe,1)}function Le(fe,ge){let P=fe.length;for(;--P>=0;){let Ue=P,me=P-1;me<0&&(me=fe.length-1);for(let Ie=0,xe=h+g*2;Ie<xe;Ie++){let Qe=V*Ie,Ce=V*(Ie+1),A=ge+Ue+Qe,E=ge+me+Qe,k=ge+me+Ce,se=ge+Ue+Ce;$e(A,E,k,se)}}}function Me(fe,ge,P){c.push(fe),c.push(ge),c.push(P)}function Ge(fe,ge,P){Xe(fe),Xe(ge),Xe(P);let Ue=s.length/3,me=v.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);mt(me[0]),mt(me[1]),mt(me[2])}function $e(fe,ge,P,Ue){Xe(fe),Xe(ge),Xe(Ue),Xe(ge),Xe(P),Xe(Ue);let me=s.length/3,Ie=v.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);mt(Ie[0]),mt(Ie[1]),mt(Ie[3]),mt(Ie[1]),mt(Ie[2]),mt(Ie[3])}function Xe(fe){s.push(c[fe*3+0]),s.push(c[fe*3+1]),s.push(c[fe*3+2])}function mt(fe){r.push(fe.x),r.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return uv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ic[s.type]().fromJSON(s)),new i(n,e.options)}},fv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-f),new ue(d,1-m),new ue(x,1-p)]:[new ue(a,1-c),new ue(h,1-f),new ue(u,1-m),new ue(g,1-p)]}};function uv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ss=class i extends St{constructor(e=new _n([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,m=d.holes;_s.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];_s.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=_s.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];u=u.concat(v)}for(let g=0,p=u.length;g<p;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],b=v[0]+f,y=v[1]+f,C=v[2]+f;n.push(b,y,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function dv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ke=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new I,d=new I,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let w=C/t;f.x=-e*Math.cos(s+w*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(s+w*r)*Math.sin(o+b*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(w+y,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let b=h[p][v+1],y=h[p][v],C=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&u.push(b,y,w),(p!==n-1||c<Math.PI)&&u.push(y,C,w)}this.setIndex(u),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*r,g=u/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,v=(s+1)*u+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wi=class i extends St{constructor(e=new Kr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ue,h=new I,f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),v(),p()}function g(b){h=e.getPointAt(b/t,h);let y=o.normals[b],C=o.binormals[b];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,R=Math.sin(S),_=-Math.cos(S);c.x=_*y.x+R*C.x,c.y=_*y.y+R*C.y,c.z=_*y.z+R*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),w=(s+1)*b+(y-1),S=(s+1)*b+y,R=(s+1)*(b-1)+y;m.push(C,w,R),m.push(w,S,R)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var $r=class extends Mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends $r{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rs=class extends Mn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function bd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var As=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},U0=class extends As{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cr,endingEnd:Cr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ir:r=e,a=2*t-n;break;case za:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ir:o=e,c=2*n-t;break;case za:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-u)*g+(1.5+u)*x+.5*m,y=u*g-u*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+v*o[l+C]+b*o[c+C]+y*o[f+C];return r}},sc=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},F0=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new F0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new U0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case Zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&pv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[u+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Vr;var Cs=class extends hi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Gr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends hi{};rc.prototype.ValueTypeName="color";var es=class extends hi{};es.prototype.ValueTypeName="number";var B0=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ts=class extends hi{InterpolantFactoryMethodLinear(e){return new B0(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends hi{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Gr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends hi{};ns.prototype.ValueTypeName="vector";var Jr=class{constructor(e="",t=-1,n=[],s=sh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=si(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(xv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(hi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=mv(c);c=Gu(c,1,h),l=Gu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new es(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],d=s[f];d||(s[f]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,d,u,m,x){if(u.length!==0){let g=[],p=[];bd(u,g,p,m),g.length!==0&&x.push(new f(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let d=l[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let u={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)u[d[m].morphTargets[x]]=-1;for(let x in u){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let b=d[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}s.push(new es(".morphTargetInfluence["+x+"]",g,p))}c=u.length*o}else{let u=".bones["+t[f].name+"]";n(ns,u+".position",d,"pos",s),n(ts,u+".quaternion",d,"rot",s),n(ns,u+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function gv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return rc;case"quaternion":return ts;case"bool":case"boolean":return Cs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gv(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ys={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},O0=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},yv=new O0,is=class{constructor(e){this.manager=e!==void 0?e:yv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},z0=class extends Error{constructor(e,t){super(e),this.response=t}},Vo=class extends is{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ys.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=ki[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,m=u!==0,x=0,g=new ReadableStream({start(p){v();function v(){f.read().then(({done:b,value:y})=>{if(b)p.close();else{x+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:u});for(let w=0,S=h.length;w<S;w++){let R=h[w];R.onProgress&&R.onProgress(C)}p.enqueue(y),v()}},b=>{p.error(b)})}}});return new Response(g)}else throw new z0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{ys.add(e,l);let h=ki[e];delete ki[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete ki[e];for(let f=0,d=h.length;f<d;f++){let u=h[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var G0=class extends is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ys.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Do("img");function c(){h(),ys.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var oc=class extends is{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new G0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},jr=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ac=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Al=new tt,Vu=new I,ku=new I,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},V0=class extends ko{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cc=class extends jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new V0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wu=new tt,_o=new I,Cl=new I,k0=class extends ko{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(e.matrixWorld),n.position.copy(_o),Cl.copy(n.position),Cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu)}},Ti=class extends jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new k0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},W0=class extends ko{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new W0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ls=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lc=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ys.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ys.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ys.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ys.add(e,c),r.manager.itemStart(e)}};var hc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Xu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Xu(){return performance.now()}var X0=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){dn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;dn.multiplyQuaternionsFlat(e,o,e,t,e,n),dn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},hh="\\[\\]\\.:\\/",vv=new RegExp("["+hh+"]","g"),fh="[^"+hh+"]",bv="[^"+hh.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",fh),_v=/(WCOD+)?/.source.replace("WCOD",bv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),Tv=new RegExp("^"+Mv+_v+Ev+wv+"$"),Sv=["material","materials","bones","map"],q0=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){let t=Tv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=q0;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y0=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Cr,endingEnd:Cr};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=um,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case pm:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case sh:default:for(let h=0,f=c.length;h!==f;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===dm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===fm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ir,s.endingEnd=Ir):(e?s.endingStart=this.zeroSlopeAtStart?Ir:Cr:s.endingStart=za,t?s.endingEnd=this.zeroSlopeAtEnd?Ir:Cr:s.endingEnd=za)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Rv=new Float32Array(1),fc=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let f=0;f!==r;++f){let d=s[f],u=d.name,m=h[u];if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,u));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;m=new X0(Ft.create(n,u,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,u),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete f[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new sc(new Float32Array(2),new Float32Array(2),1,Rv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Jr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=sh),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Y0(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Jr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var qu=new tt,uc=class{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new No,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return Z0(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Z0(e[s],this,n,t);return n.sort(Yu),n}};function Yu(i,e){return i.distance-e.distance}function Z0(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Z0(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function to(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new St,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Md(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let m=Md(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Md(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+f,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function uh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,b=a.length;v<b;v++){let y=a[v],C=i.attributes[y];c[y]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let w=i.morphAttributes[y];w&&(l[y]||(l[y]=[]),w.forEach((S,R)=>{let _=new S.array.constructor(S.count*S.itemSize);l[y][R]=new S.constructor(_,S.itemSize,S.normalized)}))}let u=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=u*x;for(let v=0;v<r;v++){let b=n?n.getX(v):v,y="";for(let C=0,w=a.length;C<w;C++){let S=a[C],R=i.getAttribute(S),_=R.itemSize;for(let M=0;M<_;M++)y+=`${~~(R[f[M]](b)*x+g)},`}if(y in t)h.push(t[y]);else{for(let C=0,w=a.length;C<w;C++){let S=a[C],R=i.getAttribute(S),_=i.morphAttributes[S],M=R.itemSize,L=c[S],q=l[S];for(let D=0;D<M;D++){let U=f[D],Y=d[D];if(L[Y](o,R[U](b)),_)for(let V=0,he=_.length;V<he;V++)q[V][Y](o,_[V][U](b))}}t[y]=o,h.push(o),o++}}let p=i.clone();for(let v in i.attributes){let b=c[v];if(p.setAttribute(v,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),v in l)for(let y=0;y<l[v].length;y++){let C=l[v][y];p.morphAttributes[v][y]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(h),p}function dh(i,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xo||e===mc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var io=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Hh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ls.extractUrlBase(e);o=Ls.resolveURL(l,this.path)}else o=Ls.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Sd){try{o[wt.KHR_BINARY_GLTF]=new Nh(e)}catch(f){s&&s(f);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Vh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(f){case wt.KHR_MATERIALS_UNLIT:o[f]=new yh;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[f]=new Uh(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[f]=new Fh;break;case wt.KHR_MESH_QUANTIZATION:o[f]=new Bh;break;default:d.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Av(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xh=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Cn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ps(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ti(h),l.distance=f;break;case"spot":l=new cc(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},yh=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_h=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Bt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Cn),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rh=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Bt)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ph=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lh=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Dh=class{constructor(e){this.name=wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,d,s.mode,s.filter).then(function(u){return u.buffer}):o.ready.then(function(){let u=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(u),h,f,d,s.mode,s.filter),u})})}else return null}},Hh=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==fi.TRIANGLES&&l.mode!==fi.TRIANGLE_STRIP&&l.mode!==fi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],d=l[0].count,u=[];for(let m of f){let x=new tt,g=new I,p=new dn,v=new I(1,1,1),b=new Uo(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,x.compose(g,p,v));for(let y in c)if(y==="_COLOR_0"){let C=c[y];b.instanceColor=new ws(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);kt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),u.push(b)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},Sd="glTF",qo=12,_d={JSON:1313821514,BIN:5130562},Nh=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-qo,r=new DataView(e,qo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===_d.JSON){let l=new Uint8Array(e,qo+o,a);this.content=n.decode(l)}else if(c===_d.BIN){let l=qo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=zh[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=zh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],u=no[d.componentType];l[f]=u.name,c[f]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,d){s.decodeDracoFile(h,function(u){for(let m in u.attributes){let x=u.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}f(u)},a,l,Cn,d)})})}},Fh=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bh=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},vc=class extends As{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(n-t)/h,d=f*f,u=d*f,m=e*l,x=m-l,g=-2*u+3*d,p=u-d,v=1-g,b=p-d+f;for(let y=0;y!==a;y++){let C=o[x+y+a],w=o[x+y+c]*h,S=o[m+y+a],R=o[m+y]*h;r[y]=v*C+b*w+g*S+p*R}return r}},Cv=new dn,Oh=class extends vc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Cv.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ed={9728:Rn,9729:un,9984:J0,9985:To,9986:Ar,9987:bi},wd={33071:qi,33648:Po,10497:An},ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Iv={CUBICSPLINE:void 0,LINEAR:Vr,STEP:Gr},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Pv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $r({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ss(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let d=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(d)}if(s){let d=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Dv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Hv(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gh(t.attributes):e=i.indices+":"+gh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gh(i.targets[n]);return e}function gh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Gh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uv=new tt,Vh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Av,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new oc(this.options.manager):this.textureLoader=new lc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return nr(r,a,s),ss(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ls.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ph[s.type],a=no[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ph[s.type],l=no[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,d=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(u&&u!==f){let p=Math.floor(d/u),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(v);b||(x=new l(a,p*u,s.count*u/h),b=new Zr(x,u/h),t.cache.add(v,b)),g=new Ks(b,c,d%u/h,m)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),g=new vt(x,c,m);if(s.sparse!==void 0){let p=ph.SCALAR,v=no[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,C=new v(o[1],b,s.sparse.count*p),w=new l(o[2],y,s.sparse.count*c);a!==null&&(g=new vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,R=C.length;S<R;S++){let _=C[S];if(g.setX(_,w[S*c]),c>=2&&g.setY(_,w[S*c+1]),c>=3&&g.setZ(_,w[S*c+2]),c>=4&&g.setW(_,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ed[d.magFilter]||un,h.minFilter=Ed[d.minFilter]||bi,h.wrapS=wd[d.wrapS]||An,h.wrapT=wd[d.wrapT]||An,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rn&&h.minFilter!==un,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(d,u){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new pn(x);g.needsUpdate=!0,d(g)}),t.load(Ls.resolveURL(f,r.path),m,void 0,u)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),ss(f,o),f.userData.mimeType=o.mimeType||Nv(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Qs,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new js,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $r}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[wt.KHR_MATERIALS_UNLIT]){let f=s[wt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let d=f.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Cn),a.opacity=d[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Bt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let h=r.alphaMode||mh.OPAQUE;if(h===mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===mh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){let f=r.emissiveFactor;a.emissive=new we().setRGB(f[0],f[1],f[2],Cn)}return r.emissiveTexture!==void 0&&o!==yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),ss(f,r),t.associations.set(f,{materials:e}),r.extensions&&nr(s,f,r),f})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Td(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Hv(l),f=s[h];if(f)o.push(f.promise);else{let d;l.extensions&&l.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Td(new St,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Pv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let u=0,m=h.length;u<m;u++){let x=h[u],g=o[u],p,v=l[u];if(g.mode===fi.TRIANGLES||g.mode===fi.TRIANGLE_STRIP||g.mode===fi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new $s(x,v):new ie(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===fi.TRIANGLE_STRIP?p.geometry=dh(p.geometry,mc):g.mode===fi.TRIANGLE_FAN&&(p.geometry=dh(p.geometry,Xo));else if(g.mode===fi.LINES)p=new Ja(x,v);else if(g.mode===fi.LINE_STRIP)p=new Ts(x,v);else if(g.mode===fi.LINE_LOOP)p=new ja(x,v);else if(g.mode===fi.POINTS)p=new Li(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Dv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ss(p,r),g.extensions&&nr(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let u=0,m=f.length;u<m;u++)t.associations.set(f[u],{meshes:e,primitives:u});if(f.length===1)return r.extensions&&nr(s,f[0],r),f[0];let d=new Re;r.extensions&&nr(s,d,r),t.associations.set(d,{meshes:e});for(let u=0,m=f.length;u<m;u++)d.add(f[u]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Hi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let d=new tt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Js(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,d=s.channels.length;f<d;f++){let u=s.channels[f],m=s.samplers[u.sampler],x=u.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let d=f[0],u=f[1],m=f[2],x=f[3],g=f[4],p=[];for(let v=0,b=d.length;v<b;v++){let y=d[v],C=u[v],w=m[v],S=x[v],R=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let _=n._createAnimationTracks(y,C,w,S,R);if(_)for(let M=0;M<_.length;M++)p.push(_[M])}return new Jr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],d=l[2];d!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(d,Uv)});for(let u=0,m=f.length;u<m;u++)h.add(f[u]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ji:l.length>1?h=new Re:l.length===1?h=l[0]:h=new kt,h!==l[0])for(let f=0,d=l.length;f<d;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),ss(h,r),r.extensions&&nr(n,h,r),r.matrix!==void 0){let f=new tt;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Re;n.name&&(r.name=s.createUniqueName(n.name)),ss(r,n),n.extensions&&nr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);let l=h=>{let f=new Map;for(let[d,u]of s.associations)(d instanceof Mn||d instanceof pn)&&f.set(d,u);return h.traverse(d=>{let u=s.associations.get(d);u!=null&&f.set(d,u)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ds[r.path]===Ds.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ds[r.path]){case Ds.weights:l=es;break;case Ds.rotation:l=ts;break;case Ds.position:case Ds.scale:l=ns;break;default:n.itemSize===1?l=es:l=ns;break}let h=s.interpolation!==void 0?Iv[s.interpolation]:Vr,f=this._getArrayFromAccessor(n);for(let d=0,u=c.length;d<u;d++){let m=new l(c[d]+"."+Ds[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ts?Oh:vc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fv(i,e,t){let n=e.attributes,s=new oi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=Gh(no[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let d=t.json.accessors[f.POSITION],u=d.min,m=d.max;if(u!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(u[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(u[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(u[2]),Math.abs(m[2]))),d.normalized){let x=Gh(no[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Td(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=zh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Tt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),ss(i,e),Fv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Lv(i,e.targets,t):i})}var kh={},Ad=new Set,Bv={kitten:.6,dino:.6},Rd=3.2;async function Cd(i=""){let e=new io;await Promise.all(["kitten","dino"].map(async t=>{let n=await e.loadAsync(`models/char_${t}.glb${i}`),s=null;if(n.scene.traverse(l=>{l.isSkinnedMesh&&!s&&(s=l)}),!s)throw new Error("no skin in char_"+t);n.scene.updateMatrixWorld(!0);let r=s.skeleton,o=new Map(r.bones.map((l,h)=>[l,h])),a=[],c=(l,h)=>{let f=o.has(l);f&&a.push({name:l.name,parent:h,i:o.get(l),inverse:r.boneInverses[o.get(l)].clone(),rest:l.matrixWorld.clone(),pos:l.position.clone(),quat:l.quaternion.clone(),scale:l.scale.clone()});for(let d of l.children)c(d,f?l.name:h)};c(n.scene,null);for(let l of n.animations)for(let h of l.tracks)h.name="cb_"+h.name;kh[t]={geo:s.geometry,bones:a,bind:s.bindMatrix.clone(),clips:Object.fromEntries(n.animations.map(l=>[l.name,l]))}}))}function bc(i,e,t=e){let n=i.clone();return n.wrapS=n.wrapT=An,n.repeat.set(e,t),n.needsUpdate=!0,n}var Mc=i=>!!kh[i];function _c(i,e,t,n={}){let{geo:s,bones:r,bind:o,clips:a}=kh[i],{body:c,head:l}=e,h={head:l,tail_1:e.tail};e.arms.forEach((R,_)=>{h["arm_"+_]=R}),e.ears.forEach((R,_)=>{h["ear_"+_]=R}),e.feet.forEach((R,_)=>{h["foot_"+_]=R});let f={},d={},u={},m=new tt,x=(R,_)=>(_.decompose(R.position,R.quaternion,R.scale),R),g=(R,_)=>x(new Re,m.copy(u[R]).invert().multiply(_)),p=new tt;for(let R of r){u[R.name]=R.rest;let _=f[R.name]=new Ji;_.name="cb_"+R.name,_.position.copy(R.pos),_.quaternion.copy(R.quat),_.scale.copy(R.scale),R.parent?d[R.parent].add(_):(x(_,R.rest),c.add(_)),d[R.name]=_;let M=h[R.name];if(!M)continue;let L=R.name.startsWith("ear"),q=L?new tt().compose(l.position,l.quaternion,l.scale):p,D=g(R.name,q);_.add(D),D.add(M),M.updateMatrix();let U=new tt().multiplyMatrices(q,M.matrix);M.add(d[R.name]=x(new Ji,U.invert().multiply(R.rest)))}let v={};for(let R of["hips","chest"]){d[R].add(v[R]=g(R,p));for(let _ of n[R]||[])v[R].add(_)}let b=[],y=[];for(let R of r)b[R.i]=d[R.name],y[R.i]=R.inverse;let C=new $s(s,t);C.name="skin",c.add(C),C.bind(new Js(b,y),o),C.boundingSphere=new bn(new I(0,.75,0),1.6);let w=new fc(c),S={};for(let R of["idle","walk"])S[R]=w.clipAction(a[R]),S[R].play(),S[R].setEffectiveWeight(R==="idle"?1:0);return e.neck=v.chest,e.rig={mixer:w,act:S,stride:Bv[i],phase:0,w:0,seed:i==="dino"?1.7:0,last:new I,parent:null,speed:0},Ad.add(e),e}function Ov(i,e,t,n){let s=i.rig;if(!s)return;let r=n>.12?1:0;s.w=t?s.w+(r-s.w)*(1-Math.exp(-t*10)):r,s.w<.001&&(s.w=0),s.phase=t?(s.phase+t*Math.min(Rd,n/s.stride))%1:e*Math.min(Rd,n/s.stride)%1;let{idle:o,walk:a}=s.act;o.time=(e+s.seed)%o.getClip().duration,a.time=s.phase*a.getClip().duration,o.setEffectiveWeight(1-s.w),a.setEffectiveWeight(s.w),s.mixer.update(0)}function Id(i,e){if(e>0)for(let t of Ad){let n=t.rig,s=t.root.parent;if(!s){n.parent=null;continue}let r=0;if(s===n.parent){let a=t.root.position.x-n.last.x,c=t.root.position.z-n.last.z;r=Math.hypot(a,c)/e/t.root.scale.x,r>12&&(r=0)}n.parent=s,n.last.copy(t.root.position),n.speed+=(r-n.speed)*(1-Math.exp(-e*14));let o=!0;for(let a=t.root;a&&o;a=a.parent)o=a.visible;o&&Ov(t,i,e,n.speed)}}var Yn={fur:16772562,belly:16776435,back:16173463,stripe:15312493,inner:16749732,nose:15561091,bow:16746164,bowDark:15754394,collar:16751814,bell:16765527};var Ec=null;function zv(){if(Ec)return Ec;let i=(a,c,l,h=1,f=1,d=!0)=>{let u=document.createElement("canvas");u.width=a,u.height=c,l(u.getContext("2d"),a,c);let m=new Ei(u);return d&&(m.wrapS=m.wrapT=An,m.repeat.set(h,f)),m.colorSpace=Bt,m},e=11,t=()=>(e=e*16807%2147483647)/2147483647,n=(a,c,l)=>{a.fillStyle="#f7f7f7",a.fillRect(0,0,c,l),a.lineCap="round";for(let h=0;h<2200;h++){let f=t()*c,d=t()*l,u=Math.PI/2+(t()-.5)*.9,m=3+t()*5,x=232+t()*23|0;a.strokeStyle=`rgb(${x},${x},${x})`,a.lineWidth=1+t()*1.4,a.beginPath(),a.moveTo(f,d),a.lineTo(f+Math.cos(u)*m,d+Math.sin(u)*m),a.stroke()}},s=(a,c,l)=>(h,f)=>{let d=f/2,u=(v,b,y,C,w=0)=>{h.beginPath(),h.ellipse(v,b,y,C,w,0,Math.PI*2),h.fill()};h.fillStyle=l,u(d,d,d-2,d-2);let m=h.createLinearGradient(0,f*.18,0,f*.95);m.addColorStop(0,a),m.addColorStop(1,c),h.fillStyle=m,u(d,d+f*.07,f*.37,f*.38),h.fillStyle=l,u(d,d+f*.02,f*.19,f*.22),h.fillStyle="rgba(255,255,255,0.45)",u(d,f*.8,f*.2,f*.07),h.fillStyle="#ffffff",u(f*.67,f*.32,f*.15,f*.17,-.5),u(f*.33,f*.72,f*.07,f*.07);let x=f*.3,g=f*.34,p=f*.085;h.beginPath();for(let v=0;v<8;v++){let b=v/8*Math.PI*2,y=v%2?p*.28:p;h.lineTo(x+Math.cos(b)*y,g+Math.sin(b)*y)}h.closePath(),h.fill()},r=a=>{let c=(h,f,d,u,m)=>{a.fillStyle=h,a.beginPath(),a.ellipse(f,d,u,m,0,0,Math.PI*2),a.fill()},l=a.createLinearGradient(0,24,0,118);l.addColorStop(0,"#342755"),l.addColorStop(.46,"#627ac2"),l.addColorStop(1,"#8ae5ef"),c("#35233b",64,64,63,63),c(l,64,69,55,51),a.fillStyle="#1e1937",a.beginPath(),a.moveTo(64,12),a.bezierCurveTo(32,21,29,96,64,108),a.bezierCurveTo(99,96,96,21,64,12),a.fill(),c("rgba(255,255,255,0.42)",65,110,13,4),c("#ffffff",42,39,17,18),c("#ffffff",97,88,8,8),a.beginPath();for(let h=0;h<8;h++){let f=h*Math.PI/4,d=h%2?3:10;a.lineTo(87+d*Math.cos(f),34+d*Math.sin(f))}a.fill()},o=(a,c,l)=>{a.fillStyle="#ffffff",a.fillRect(0,0,c,l);let h=a.createLinearGradient(0,10,0,110);h.addColorStop(0,"#ffffff"),h.addColorStop(.48,"#f4c69c"),h.addColorStop(1,"#ffe7ca"),a.fillStyle=h;for(let f of[-1,0,1])for(let d of[c/4,3*c/4]){let u=f?78:94;a.beginPath(),a.moveTo(d+f*24-9,0),a.bezierCurveTo(d+f*20-6,39,d+f*11-3,u,d+f*11,u),a.bezierCurveTo(d+f*11+3,u,d+f*20+6,39,d+f*24+9,0),a.fill()}};return Ec={fur:i(256,256,n,6,3),furFine:i(256,256,n,3,1.5),kittenEye:i(128,128,r,1,1,!1),tabby:i(256,256,o,1,1,!1),blush:i(64,64,a=>{let c=a.createRadialGradient(32,32,6,32,32,32);c.addColorStop(0,"#ffffff"),c.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=c,a.fillRect(0,0,64,64)},1,1,!1),ponyEye:i(128,128,s("#4a2f7a","#d6a8ff","#251a3a"),1,1,!1)},Ec}var Pd=(i,e,t,n)=>i.z+e.z*Math.sqrt(Math.max(0,1-((t-i.x)/e.x)**2-((n-i.y)/e.y)**2)),Gv=(i,e,t)=>new I((t.x-i.x)/e.x**2,(t.y-i.y)/e.y**2,(t.z-i.z)/e.z**2).normalize(),Vv=new I(0,0,1);function wc(i,e,t,n,s,r=.01){let o=new I(n,s,Pd(e,t,n,s)),a=Gv(e,t,o);return i.position.copy(o).addScaledVector(a,r),i.quaternion.setFromUnitVectors(Vv,a),i}function Zn(i,e){let t=new Re;e(t),t.updateMatrixWorld(!0);let n=[];return t.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(s.matrixWorld);for(let o of Object.keys(r.attributes))["position","normal","uv","color"].includes(o)||r.deleteAttribute(o);n.push(r)}),new ie(to(n,!1),i)}function Xh(i,e,t=.5,n=28){let s=new mn(1,n),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*i,c=r.getY(o)*e;r.setXYZ(o,a,c,-(a*a+c*c)/(2*t))}return s}function Hs(i,e){let t=i.attributes.position,n=new we,s=new Float32Array(t.count*3);for(let r=0;r<t.count;r++)e(n,t.getX(r),t.getY(r),t.getZ(r)),n.toArray(s,r*3);return i.setAttribute("color",new vt(s,3)),i}function Wh(i,e,t,n,s,r,o=0){let a=new wi(i,e,t,n,!1),c=a.attributes.position,l=new I,h=new I,f=r?new Float32Array(c.count*3):null,d=new we,u=e-o;for(let m=0;m<=e;m++){let x=Math.min(m,u),g=x/e,p=t*s(g),v=m>u?(m-u)/o*Math.PI/2:0;i.getPointAt(g,h),h.addScaledVector(a.tangents[x],p*Math.sin(v)),r&&r(g,d);for(let b=0;b<=n;b++){let y=m*(n+1)+b;l.fromBufferAttribute(a.attributes.normal,x*(n+1)+b),l.multiplyScalar(p*Math.cos(v)).add(h),c.setXYZ(y,l.x,l.y,l.z),f&&d.toArray(f,y*3)}}return f&&a.setAttribute("color",new vt(f,3)),a.computeVertexNormals(),a}function kv(i,e,t,{x:n,y:s,rx:r,ry:o,tex:a,lash:c=!0,line:l=2760499,disc:h=Xh(r,o,t.x)}){let f=new yt({color:l}),d=new yt({map:a,transparent:!0,alphaTest:.5,side:Ot}),u=c&&new Yt(1,.13,5,18,Math.PI*.86),m=new Yt(r*.8,r*.17,6,16,Math.PI),x=c&&new Un(r*.16,r*.5,5);return[-1,1].map(g=>{let p=new Re;wc(p,e,t,g*n,s,.006);let v=new Re,b=new ie(h,d);v.add(b),c&&v.add(Zn(f,w=>{let S=new ie(u,f);S.scale.set(r*1.02,o*1.02,r*.5),S.rotation.z=Math.PI*.07,S.position.z=.004,w.add(S);for(let[R,_]of[[.42,1],[.2,.8]]){let M=new ie(x,f);M.scale.setScalar(_);let L=R*Math.PI;M.position.set(g*Math.cos(L)*r*1.08,Math.sin(L)*o*1.05,.004),M.rotation.z=-g*(Math.PI/2-L)-g*.5,w.add(M)}}));let y=new ie(m,f);y.position.y=-o*.25,y.scale.set(1,.9,.4);let C=new ie(m,f);return C.rotation.z=Math.PI,C.position.y=o*.2,C.scale.set(1,.7,.4),p.add(v,y,C),i.add(p),{g:p,open:v,happy:y,sleep:C}})}function Wv(i){return e=>{for(let t of i){t.open.visible=e==="open"||e==="half"||e==="wide",t.happy.visible=e==="happy",t.sleep.visible=e==="sleep";let n=e==="wide"?1.18:1;t.open.scale.set(n,e==="half"?.5:n,1),t.open.position.y=e==="half"?-.02:0}}}function Ld({toon:i,outlined:e}){let t=zv(),n=Mc("kitten"),{smoothstep:s}=Hi,r=new we(Yn.fur),o=new we(Yn.belly),a=new we(Yn.back),c=i(16777215,{vertexColors:!0,map:t.furFine,bumpMap:t.furFine,bumpScale:.16}),l=i(Yn.fur,{map:t.furFine}),h=i(Yn.belly,{map:t.furFine}),f=(te,ye,Pe=.022)=>e(new ie(te,ye),Pe),d=new Re,u=new Re;d.add(u);let m=Hs(new Ke(1,28,18),(te,ye,Pe,Oe)=>{let ke=Oe-.38*Math.abs(ye)+.18*Pe*Pe;te.copy(a).lerp(r,s(Oe,-.85,.62)).lerp(o,s(ke,.37,.65))}),x=m.attributes.position;for(let te=0;te<x.count;te++){let ye=x.getY(te);x.setX(te,x.getX(te)*(1-.17*ye)),x.setZ(te,x.getZ(te)*(1-.1*ye)+.09*ye)}m.computeVertexNormals();let g=f(m,c,.026);g.scale.set(.392,.39,.413),g.position.set(0,.402,0),n||u.add(g);let p=(te,ye,Pe,Oe)=>te.copy(a).lerp(r,s(Oe-Pe*.4,-.7,.5)),v=Hs(new Ke(1,14,10),p),b=Hs(new Ke(1,10,7),p);n||u.add(e(Zn(c,te=>{for(let ye of[-1,1]){let Pe=new ie(v);Pe.scale.set(.173,.201,.225),Pe.position.set(ye*.268,.219,-.069),Pe.rotation.z=-ye*.22,te.add(Pe);let Oe=new ie(b);Oe.scale.set(.112,.119,.117),Oe.position.set(ye*.33,.517,.114),te.add(Oe)}}),.007));let y=Hs(new Ke(1,14,8),(te,ye,Pe,Oe)=>te.copy(r).lerp(o,s(Oe,-.55,.7))),C=new Ke(1,8,5),w=new li(.085,.14,3,10),S=[-1,1].map(te=>{let ye=new Re;ye.position.set(te*.2,.06,.17);let Pe=f(y,c,.025);Pe.scale.set(.145,.097,.168),Pe.position.set(te*.015,.037,.045),n||ye.add(Pe),n||ye.add(e(Zn(h,ke=>{for(let He of[-1,0,1]){let On=new ie(C);On.scale.set(.058,.064,.071),On.position.set(te*.015+He*.073,.012,.17-Math.abs(He)*.022),ke.add(On)}}),.003));let Oe=n?new Re:f(w,l,.018);return Oe.position.set(0,.13,-.06),Oe.rotation.x=.35,Oe.visible=!1,ye.add(Oe),ye.userData={leg:Oe,rest:ye.position.clone()},u.add(ye),ye}),R=Hs(new Ke(1,14,10),(te,ye,Pe)=>te.copy(r).lerp(o,1-s(Pe,-.44,.16))),_=i(Yn.inner),M=Zn(_,te=>{let ye=new ie(C);ye.scale.set(.047,.037,.02),ye.position.set(0,-.033,.106),te.add(ye);let Pe=new Ke(1,7,4);for(let Oe of[-1,0,1]){let ke=new ie(Pe);ke.scale.set(.018,.023,.016),ke.position.set(Oe*.047,.044-Math.abs(Oe)*.015,.107-Math.abs(Oe)*.009),ke.rotation.z=-Oe*.35,te.add(ke)}}),L=[-1,1].map(te=>{let ye=new Re;ye.position.set(te*.37,.56,.12);let Pe=f(R,c,.03);Pe.scale.set(.111,.155,.112),Pe.position.set(te*.009,-.118,.066);let Oe=M.clone();return Oe.position.copy(Pe.position),n||ye.add(Pe,Oe),ye.rotation.z=te*.3,u.add(ye),ye}),q=L[1],D=f(new Yt(.35,.04,6,28),i(Yn.collar),.01);D.rotation.x=Math.PI/2+.12,D.scale.set(1.04,1,1),D.position.set(0,.68,.02),u.add(D);let U=new Re;U.position.set(0,.665,.39);let Y=i(Yn.bell,{emissive:3811840}),V=f(new Ke(.062,12,8),Y,.006);V.position.y=-.065;let he=new ie(new Yt(.022,.009,5,10),Y);he.position.y=-.002;let K=new ie(new rn(.075,.01,.02),new yt({color:7031312}));K.position.set(0,-.085,.05),K.rotation.x=-.6;let de=new ie(new Ke(.012,6,4),K.material);de.position.set(0,-.1,.045),U.add(V,he,K,de),u.add(U);let ve=new Re;ve.position.set(0,.24,-.34);let Te=new Nn([new I(0,.035,.105),new I(.095,-.003,-.126),new I(.37,-.035,-.265),new I(.63,.03,-.292),new I(.753,.23,-.222),new I(.75,.43,-.108),new I(.68,.61,-.095),new I(.718,.75,-.173),new I(.842,.82,-.315)]),We=new we(Yn.stripe),oe=Wh(Te,44,.12,12,te=>.84+.24*Math.sin(Math.PI*te)-.23*te,(te,ye)=>{let Pe=Math.min(Math.abs(te-.4),Math.abs(te-.59),Math.abs(te-.77));ye.copy(a).lerp(r,.45).lerp(We,1-s(Pe,.022,.062)),ye.lerp(o,s(te,.82,.895))},4);n||ve.add(f(oe,c,.008)),u.add(ve);let pe=new Re;pe.position.y=.98,u.add(pe);let Le=new I(0,0,0),Me=new I(.56,.48,.5),Ge=(te,ye)=>1+.145*s(Math.abs(te),.38,.96)*s(-ye,-.1,.45),$e=Hs(new Ke(1,36,24),(te,ye,Pe,Oe)=>{let ke=Oe-.52*Pe-.36*Math.abs(ye);te.copy(a).lerp(r,s(ke,-.81,.69)).lerp(o,s(ke,.83,1.14))}),Xe=$e.attributes.position;for(let te=0;te<Xe.count;te++)Xe.setX(te,Xe.getX(te)*Ge(Xe.getX(te),Xe.getY(te)));$e.computeVertexNormals();let mt=i(16777215,{vertexColors:!0,map:t.tabby,bumpMap:t.fur,bumpScale:.16}),fe=f($e,mt,.024);fe.scale.copy(Me),n||pe.add(fe);let ge=(te,ye)=>{let Pe=new Ke(1,te,ye),Oe=Pe.attributes.position;for(let ke=0;ke<Oe.count;ke++){let He=.92-.57*Oe.getY(ke);Oe.setXYZ(ke,Oe.getX(ke)*He,Oe.getY(ke),Oe.getZ(ke)*He)}return Pe.computeVertexNormals(),Pe},P=ge(7,5),Ue=(te,ye,Pe,Oe,ke,He,On)=>{let Ai=new ie(P);Ai.position.set(ye,Pe,Oe),Ai.scale.set(ke,He,ke*.75),Ai.rotation.z=On,te.add(Ai)};n||pe.add(e(Zn(l,te=>{for(let ye of[-1,1])Ue(te,ye*.529,-.124,.137,.086,.119,-ye*1.48),Ue(te,ye*.482,-.206,.121,.08,.124,-ye*2.09);Ue(te,-.047,.462,.04,.042,.074,-.54),Ue(te,.008,.464,.044,.038,.056,-.91)}),.005));let me=Hs(ge(14,10),(te,ye,Pe,Oe)=>te.copy(r).lerp(a,s(Pe-.36*Oe,-.45,.86))),Ie=new we(Yn.inner),xe=new we(16767693),Qe=Hs(ge(12,8),(te,ye,Pe)=>te.copy(xe).lerp(Ie,s(Pe,-.86,.35))),Ce=[-1,1].map(te=>{let ye=new Re;ye.position.set(te*.3,.33,0),ye.rotation.z=-te*.3;let Pe=f(me,c,.045);Pe.scale.set(.192,.224,.132),Pe.position.set(te*.065,.072,.023);let Oe=new ie(Qe,c);Oe.scale.set(.134,.161,.065),Oe.position.set(te*.065,.066,.096),Oe.rotation.x=-.14;let ke=Zn(h,He=>{Ue(He,te*.098,-.007,.168,.038,.09,-te*.15),Ue(He,te*.058,-.006,.177,.036,.063,te*.38)});return n||ye.add(Pe,Oe,ke),pe.add(ye),ye}),A=new Re;A.position.set(.02,.05,.075),A.rotation.set(-.15,.1,.35),Ce[0].add(A);let E=new Re;E.position.set(-.085,.035,.226),E.rotation.set(-.525,-.32,.08),Ce[0].add(E),A.attach(E);let k=i(Yn.bow),se=i(Yn.bowDark),ae=new Ke(1,12,8);E.add(e(Zn(k,te=>{for(let ye of[-1,1]){let Pe=new ie(ae);Pe.scale.set(.1,.07,.045),Pe.position.set(ye*.085,.012,0),Pe.rotation.z=ye*.28;let Oe=new ie(new Ke(1,8,6));Oe.scale.set(.022,.055,.012),Oe.position.set(ye*.035,-.06,-.005),Oe.rotation.z=ye*.35,te.add(Pe,Oe)}}),.014)),E.add(e(Zn(se,te=>{for(let Pe of[-1,1]){let Oe=new ie(C);Oe.scale.set(.04,.03,.02),Oe.position.set(Pe*.05,.004,.035),te.add(Oe)}let ye=new ie(new Ke(1,10,8));ye.scale.set(.044,.044,.078),ye.position.z=-.013,te.add(ye)}),.012)),E.add(Zn(i(16777215),te=>{for(let[ye,Pe]of[[-.11,.03],[-.07,-.02],[.08,.035],[.12,-.01]]){let Oe=new ie(new mn(.011,8));Oe.position.set(ye,Pe,.046),te.add(Oe)}}));let Q=.117,O=.123,Z=Xh(Q,O,Me.x,36),re=Z.attributes.position;for(let te=0;te<re.count;te++)re.setZ(te,re.getZ(te)+re.getY(te)**2*.6);let _e=kv(pe,Le,Me,{x:.205,y:-.035,rx:Q,ry:O,tex:t.kittenEye,lash:!1,disc:Z});_e.forEach((te,ye)=>{te.open.rotation.z=ye?.12:-.12});let ne=new yt({map:t.blush,color:16741774,transparent:!0,opacity:.55,depthWrite:!1}),$=Xh(.119,.071,.5,20),J=[-1,1].map(te=>{let ye=new ie($,ne);return wc(ye,Le,Me,te*.34,-.15,.016),ye.position.x*=Ge(ye.position.x/Me.x,ye.position.y/Me.y),pe.add(ye),ye}),et=new yt({color:12224624});pe.add(Zn(et,te=>{for(let ye of[-1,1])for(let Pe of[-1,0,1]){let Oe=new Kr(new I(ye*.39,-.149+Pe*.037,.31),new I(ye*.55,-.113+Pe*.073,.32),new I(ye*(.723-Pe*Pe*.029),-.152+Pe*.116,.194));te.add(new ie(Wh(Oe,7,.0052,4,ke=>1-.72*ke*ke)))}}));let Ee=new Re;wc(Ee,Le,Me,0,-.15,.006),pe.add(Ee);let rt=new I(.048,-.007,-.01),nt=new I(.083,.065,.054);Ee.add(Zn(h,te=>{let ye=new Ke(1,12,8);for(let Pe of[-1,1]){let Oe=new ie(ye);Oe.scale.copy(nt),Oe.position.copy(rt),Oe.position.x*=Pe,te.add(Oe)}})),Ee.add(Zn(et,te=>{let ye=new Ke(.006,5,4);for(let Pe of[-1,1])for(let[Oe,ke]of[[.07,.017],[.1,.006],[.083,-.009]]){let He=new ie(ye);He.position.set(Pe*Oe,ke,Pd(rt,nt,Oe,ke)),te.add(He)}}));let ht=new ie(ge(12,8),i(Yn.nose));ht.rotation.z=Math.PI,ht.scale.set(.036,.025,.023),ht.position.set(0,.044,.04),Ee.add(ht);let H=new yt({color:6502213});Ee.add(Zn(H,te=>{let ye=new ie(new cn(.006,.007,.033,6));ye.position.set(0,.014,.041),te.add(ye);for(let Pe of[-1,1]){let Oe=new Bo(new I(0,0,.04),new I(Pe*.013,-.029,.046),new I(Pe*.055,-.04,.046),new I(Pe*.071,-.01,.044));te.add(new ie(Wh(Oe,9,.008,5,ke=>1-.44*ke**4)))}}));let Ae=new Ke(.05,10,8);Ae.scale(1,1.15,.35);let j=new ie(Ae,new yt({color:10108498}));j.position.set(0,-.056,.042),j.visible=!1,Ee.add(j);let ee=new Re,Se=f(new Un(.28,.56,14),i(12166911),.025);Se.position.y=.26;let De=f(new Ke(.08,10,8),i(16777215),.02);De.position.set(0,.56,0);let at=f(new Yt(.27,.05,6,18),i(16777215),.02);at.rotation.x=Math.PI/2,ee.add(Se,De,at),ee.position.set(.06,.36,-.06),ee.rotation.z=-.4,ee.visible=!1,pe.add(ee);let Dt=new ie(new Ke(.09,14,10),new Rs({color:12576511,transparent:!0,opacity:.7}));wc(Dt,Le,Me,.1,-.12,.09),Dt.visible=!1,pe.add(Dt);let Xt=new Re,Et=new ie(new Ke(.05,10,8),i(10475775)),ln=new ie(new Un(.05,.08,10),i(10475775));ln.position.y=.05,Xt.add(Et,ln),Xt.position.set(.44,.2,.22),Xt.visible=!1,pe.add(Xt);let Ln=Wv(_e);Ln("open");let hn={root:d,body:u,head:pe,eyes:_e,arms:L,ears:Ce,tail:ve,feet:S,blush:J,blushMat:ne,mouth:Ee,yawn:j,cap:ee,bubble:Dt,sweat:Xt,setEyes:Ln,height:1.5,bow:A,bell:U,paw:q};if(n){let te=bc(t.furFine,.69);_c("kitten",hn,i(16777215,{vertexColors:!0,map:te,bumpMap:te,bumpScale:.16}),{chest:[D,U]})}return d.traverse(te=>{te.userData.what="pet"}),hn}var Rc=Math.PI*2,so={back:new we(11783039),front:new we(14215583),belly:16776174,spine:5274947,seam:6322240,nostril:7440716},Tc;function Xv(){if(Tc)return Tc;let i=(u,m,x,g=1)=>{let p=document.createElement("canvas");p.width=u,p.height=m,x(p.getContext("2d"),u,m);let v=new Ei(p);return v.colorSpace=Bt,g>1&&(v.wrapS=An,v.repeat.x=g),v},e=7,t=()=>(e=e*16807%2147483647)/2147483647,s=i(256,128,(u,m,x)=>{u.fillStyle="#f6f6f6",u.fillRect(0,0,m,x);for(let g=0;g<m*x/8;g++){let p=t()*m,v=t()*x;u.strokeStyle=t()<.5?"rgba(94,87,55,.085)":"rgba(255,255,255,.8)",u.lineWidth=.65+t(),u.beginPath(),u.moveTo(p,v),u.lineTo(p+t()*3-1,v+1+t()*3),u.stroke()}}),r=(u,m,x,g=!1)=>{u.fillStyle=g?"#f6f6f6":"#eeeeee",u.fillRect(0,0,m,x),u.lineCap="round";let p=12;for(let v=0;v<m*x/(g?10:7);v++){let b=t()*m-p,y=t()*x-p,C=g?2.4+t()*2.5:4+t()*5,w=g?t()*Rc:(t()-.5)*1.6+(t()<.5?0:Math.PI),S=g?.6+t()*.8:.22+t()*.41,R=t()<(g?.65:.5);u.strokeStyle=R?"rgba(255,255,255,.68)":"rgba(210,210,210,.48)",u.lineWidth=(g?1.7:1)+t()*1.5;for(let _=b;_<m+p;_+=m)for(let M=y;M<x+p;M+=x)u.beginPath(),u.arc(_,M,C,w-S,w+S),u.stroke()}},o=i(256,128,r),a=i(1024,512,(u,m,x)=>{u.fillStyle=u.createPattern(o.image,"repeat"),u.fillRect(0,0,m,x);for(let g of[.06,.44,.75]){u.save(),u.translate(m*g,0),u.fillStyle="rgba(91,85,48,.08)",u.fillRect(-2,0,4,x),u.fillStyle="rgba(91,85,48,.18)",u.fillRect(-.75,0,1.5,x),u.fillStyle="#fff";for(let p=0;p<x;p+=8)u.fillRect(2,p,1.6,5);u.restore()}}),c=i(256,256,(u,m,x)=>{r(u,m,x,!0),u.translate(128,128);let g=u.createRadialGradient(0,0,91,0,0,128);g.addColorStop(0,"rgba(164,128,69,0)"),g.addColorStop(1,"rgba(164,128,69,.26)"),u.fillStyle=g,u.fillRect(-128,-128,m,x);let p=u.createLinearGradient(0,-88,0,-20);p.addColorStop(0,"rgba(158,98,33,.46)"),p.addColorStop(1,"rgba(158,98,33,0)"),u.fillStyle=p,u.fillRect(-128,-128,m,x),u.setLineDash([7,5]),u.lineCap="round";for(let[v,b]of[[117,"rgba(147,112,61,.48)"],[115,"#fff"]])u.beginPath(),u.arc(0,0,v,0,Rc),u.lineWidth=2,u.strokeStyle=b,u.stroke()}),l=i(128,128,(u,m,x)=>{let g=u.createLinearGradient(0,0,0,x);for(let[p,v]of[[0,"#f1ba26"],[.12,"#ffda4b"],[.155,"#ffe575"],[.21,"#f6c736"],[.4,"#cb891d"],[.7,"#ce8816"],[.83,"#e39c14"],[1,"#f1ba26"]])g.addColorStop(p,v);u.fillStyle=g,u.fillRect(0,0,m,x);for(let[p,v,b]of[[0,5,"rgba(164,90,0,.20)"],[4,3,"rgba(255,254,210,.29)"]]){u.beginPath();for(let y=p-48;y<=m+16;y+=16)u.moveTo(y,0),u.lineTo(y+32,x);u.lineWidth=v,u.strokeStyle=b,u.stroke()}},13),h=i(64,64,u=>{let m=u.createRadialGradient(32,32,6,32,32,32);m.addColorStop(0,"#fff"),m.addColorStop(.65,"#ffffffe6"),m.addColorStop(1,"#ffffff00"),u.fillStyle=m,u.fillRect(0,0,64,64)}),f=(u,m,x,g=0)=>i(256,208,(p,v,b)=>{let y=(S,R,_,M,L)=>{p.fillStyle=L,p.beginPath(),p.ellipse(S,R,_,M,0,0,Rc),p.fill()},C=(S,R)=>{p.strokeStyle=S,p.lineWidth=R,p.stroke()};p.fillStyle="#3e682e",p.fillRect(0,0,v,b),y(128,103,120,96,"#5a813f"),y(128,105,116,92,"#365929"),p.save();let w=p.createLinearGradient(0,10,0,200);if(w.addColorStop(0,"#80a64e"),w.addColorStop(.38,"#95b95d"),w.addColorStop(1,"#739747"),y(128,104,111,87,w),p.clip(),p.lineCap="round",g)p.beginPath(),p.moveTo(60,104+g*21),p.quadraticCurveTo(128,104-g*64,196,104+g*21),C("#3b5c2c",15),C("#293e23",9);else{let S=(_,M)=>{p.moveTo(8,_+M),p.quadraticCurveTo(128,_-M,248,_+M)};p.save(),p.beginPath(),S(u,10),p.lineTo(248,m+12),p.quadraticCurveTo(128,m-12,8,m+12),p.closePath(),p.fillStyle="#fffef5",p.fill(),p.clip();let R=(u+m)/2;y(102,R,x,x*1.09,"#282926"),y(102,R+x*.61,x*.55,x*.23,"#464237"),y(102-x*.29,R-x*.35,x*.27,x*.27,"#fff"),p.restore(),p.beginPath(),S(u,10),S(m,12),C("#55793c",4),p.setLineDash([5,5]),p.beginPath(),S(u-7,10),S(m+7,12),C("#b1c87b",2)}p.restore(),p.globalCompositeOperation="multiply",p.drawImage(s.image,0,0,v,b)}),d={open:f(94,138,20),half:f(114,142,17),wide:f(38,170,31),happy:f(0,0,0,1),sleep:f(0,0,0,-1)};return Tc={felt:s,fur:o,panels:a,patch:c,rib:l,cheek:h,eyes:d},Tc}function Yo(i,e,t){let n=new Ke(1,i,e),s=n.attributes.position,r=new I,o=new I,a=new we,c=new vt(new Float32Array(s.count*3),3);for(let l=0;l<s.count;l++)r.fromBufferAttribute(s,l),a.lerpColors(so.back,so.front,(r.z+1)/2),t(r,a,o.copy(r)),o.normalize(),n.attributes.normal.setXYZ(l,o.x,o.y,o.z),s.setXYZ(l,r.x,r.y,r.z),c.setXYZ(l,a.r,a.g,a.b);return n.setAttribute("color",c),n}function Dd(i,e,t){let n=[],s=[],r=[],o=(c,l,h)=>{let f=t(c,l,h);n.push(f.x,f.y,f.z),s.push((c+1)/2,(l+1)/2)};o(0,0,e[0][1]);for(let c=1;c<e.length;c++){let[l,h]=e[c],f=1+(c-1)*i;for(let d=0;d<i;d++){let u=Rc*d/i;o(l*Math.cos(u),l*Math.sin(u),h);let m=f+d,x=f+(d+1)%i;c===1?r.push(0,m,x):r.push(m-i,m,x,m-i,x,x-i)}}let a=new St;return a.setIndex(r),a.setAttribute("position",new st(n,3)),a.setAttribute("uv",new st(s,2)),a.computeVertexNormals(),a}var Hd=(i,e,t,n)=>i.z+e.z*Math.sqrt(Math.max(0,1-((t-i.x)/e.x)**2-((n-i.y)/e.y)**2)),Nd=(i,e,t)=>new I((t.x-i.x)/e.x**2,(t.y-i.y)/e.y**2,(t.z-i.z)/e.z**2).normalize(),qv=new I(0,0,1);function Sc(i,e,t,n,s,r=.03){let o=new I(n,s,Hd(e,t,n,s)),a=Nd(e,t,o);return i.position.copy(o).addScaledVector(a,r),i.quaternion.setFromUnitVectors(qv,a),i}function Ud({toon:i,outlined:e}){let t=Xv(),n=Mc("dino"),s=i(16777215,{map:t.felt,vertexColors:!0}),r=(O,Z,re=!1)=>i(O,{map:Z,vertexColors:re,bumpMap:Z,bumpScale:.24}),o=r(16777215,t.fur,!0),a=r(16777215,t.panels,!0),c=(O,Z=o,re=.018)=>e(new ie(O,Z),re),l=O=>new yt({color:O}),h=new Re,f=new Re;h.add(f);let d=new I(0,.436,0),u=new I(.544,.414,.492),m=new I(0,.05,.01),x=new I(.5,.47,.47),g=O=>1-.085*O-.032*O*O,p=(O,Z,re,_e)=>{if(n)return;let ne=Yo(44,28,(J,et,Ee)=>{let rt=_e?Hi.smoothstep(-J.y,.28,.72):Hi.smoothstep(J.y,-.05,.31);if(et.multiplyScalar(1-.36*rt),_e&&J.z>0){let Ae=((Math.abs(J.x)-.26)/.31)**2+((J.y-.44)/.24)**2;et.multiplyScalar(.78+.22*Hi.smoothstep(Ae,.45,1.7))}let nt=g(J.y);Ee.y=J.y*nt+(1-J.y*J.y)*(.085+.064*J.y),J.x*=nt,J.z*=nt;let ht=1-Hi.smoothstep(J.z,.1,.46),H=.006*Math.sin(9*J.x+9*J.y+6*J.z+(_e?0:2))+.004*Math.sin(11*J.x-14*J.y+16*J.z)+.003*Math.sin(21*J.x+24*J.y-11*J.z);J.addScaledVector(Ee,ht*H)}),$=c(ne,a,.02);$.scale.copy(re),$.position.copy(Z),O.add($)};p(f,d,u,!1);let v=new Re;v.position.y=.95,f.add(v),p(v,m,x,!0);let b=(O,Z,re,_e)=>{let ne=(_e-O.y)/Z.y,$=g(ne);return O.z+Z.z*Math.sqrt(Math.max(0,$*$*(1-ne*ne)-(re/Z.x)**2))},y=Dd(36,[[0,.034],[.28,.033],[.55,.028],[.78,.02],[.91,.014],[.975,.009],[1,-.005]],(O,Z,re)=>{let _e=O*(.324-.015*Z),ne=.352+Z*.279;return new I(_e,ne,b(d,u,_e,ne)+re)}),C=new ie(y,r(so.belly,t.patch));f.add(C);let w=c(new Yt(.504,.11,16,56),i(16777215,{map:t.rib}),.01);w.rotation.set(Math.PI/2+.062,.04,0),w.scale.set(1.025,.976,.97),w.position.set(0,.64,0),f.add(w);let S=Yo(20,12,(O,Z)=>{O.y<-.85?(O.x*=1.23,O.z*=1.23,Z.setHex(16772540)):O.y<-.65?(O.x*=1.09,O.z*=1.09,O.y=-.59,Z.setHex(15385987)):O.y<-.48&&(O.x*=.92,O.z*=.92,Z.setHex(10925674)),O.y<0?O.y*=.5:Z.multiplyScalar(1-.18*O.y),O.z+=.2}),R=[-1,1].map(O=>{let Z=n?new Re:c(S);return n||Z.scale.set(.17,.14,.211),Z.position.set(O*.22,.07,.24),n||(Z.rotation.y=O*.12),f.add(Z),Z}),_=new Ke(1,10,6),M=r(13755803,t.fur),L=[-1,1].map(O=>{let Z=new Re;Z.position.set(O*.44,.5,.1);let re=c(Yo(16,12,(ne,$)=>{let J=1-.24*ne.y-.15*Math.exp(-((ne.y-.24)**2)*14);ne.x=ne.x*J+O*(.1*(1-ne.y*ne.y)+.23*ne.y),ne.z*=J,$.multiplyScalar(1-.3*Hi.smoothstep(ne.y,-.3,.75))}));re.scale.set(.122,.18,.125),re.position.set(O*.017,-.124,.133),re.rotation.x=-.54;let _e=c(_,M);return _e.scale.set(.058,.068,.062),_e.position.set(-O*.051,-.155,.249),n||Z.add(re,_e),Z.rotation.z=O*.35,f.add(Z),Z}),q=Yo(16,6,(O,Z)=>{Z.setHex(so.spine).multiplyScalar(.7+.42*Math.abs(O.y)),O.y*=1.26-.26*O.y*O.y}).rotateZ(Math.PI/2),D=(O,Z,re,_e)=>{if(n)return;let ne=c(q,s,.024);ne.scale.set(_e*.48,_e,_e),ne.position.set(0,Z,re),O.add(ne)};for(let[O,Z]of[[-.09,.064],[.22,.076],[.56,.081],[.9,.081],[1.23,.078],[1.54,.074],[1.82,.068]]){let re=Math.cos(O);D(v,m.y+(x.y+.009)*re,m.z-(x.z*g(re)+.009)*Math.sin(O),Z)}for(let[O,Z]of[[.492,.065],[.369,.06]])D(f,O,-b(d,u,0,O)-.008,Z);let U=new Re;U.position.set(0,.2,-.36);let Y=O=>.94-.5*O,V=O=>-.042-.059*O+.064*O*O,he=c(Yo(18,12,(O,Z,re)=>{let _e=O.y;re.y=_e*Y(_e)+.5*(1-_e*_e)-O.z*(.128*_e-.059)/.154,O.x*=Y(_e),O.z=O.z*Y(_e)+V(_e)/.154,Z.setHex(12505986).multiplyScalar(.78+.28*_e)}));he.scale.set(.17,.277,.154),he.position.z=-.166,he.rotation.x=-Math.PI/2,n||U.add(he);for(let[O,Z]of[[.12,.052],[.46,.044],[.76,.035]])D(U,V(O)+.154*Y(O)*Math.sqrt(1-O*O)+.005,-.166-O*.277,Z);f.add(U);let K=(O,Z,re,_e,ne,$=!1)=>{let J=O.quaternion.clone().invert(),et=Dd(_e,ne,(Ee,rt,nt)=>{let ht=new I(Ee*Z,rt*re,0).applyQuaternion(O.quaternion).add(O.position);ht.sub(m).divide(x).normalize();let H=g(ht.y);return ht.x*=H,ht.z*=H,ht.multiply(x).add(m),ht.addScaledVector(Nd(m,x,ht),nt),ht.sub(O.position).applyQuaternion(J)});if($){let Ee=et.attributes.uv;for(let rt=0;rt<Ee.count;rt++)Ee.setX(rt,1-Ee.getX(rt))}return et},de=O=>i(16777215,{map:t.eyes[O]}),ve=de("open"),Te=de("happy"),We=de("sleep"),lt=[-1,1].map(O=>{let Z=Sc(new Re,m,x,O*.13,.27,.035);Z.rotateZ(O*-.06);let re=K(Z,.152,.121,28,[[0,.024],[.48,.022],[.78,.015],[.88,.012],[.95,.014],[1,-.004]],O<0),_e=new ie(re,ve),ne=new ie(re,Te),$=new ie(re,We);return Z.add(_e,ne,$),v.add(Z),{g:Z,open:_e,happy:ne,sleep:$}}),oe=new Ke(1,8,5),pe=l(so.nostril),Le=new yt({map:t.cheek,color:16746387,transparent:!0,opacity:.55,depthWrite:!1}),Me=[-1,1].map(O=>{let Z=Sc(new ie(oe,pe),m,x,O*.053,.008,.005);Z.scale.set(.011,.017,.007),Z.rotateZ(-O*.37),v.add(Z);let re=Sc(new ie(void 0,Le),m,x,O*.31,.02,.045);return re.geometry=K(re,.104,.065,20,[[0,.005],[.6,.005],[1,.003]]),v.add(re),re}),Ge=-.1,$e=new Re,Xe=new I(0,Ge,Hd(m,x,0,Ge)+.03);$e.position.copy(Xe),v.add($e);let mt=O=>Ge+.046*(O/.303)**2+.003*Math.cos(O*22),fe=Array.from({length:17},(O,Z)=>{let re=.306*Math.sin((Z/16-.5)*Math.PI),_e=mt(re),ne=Z===0||Z===16?-.008:.008;return new I(re,_e,b(m,x,re,_e)+ne).sub(Xe)});$e.add(new ie(new wi(new Nn(fe),32,.0085,6,!1),l(so.seam)));let ge=(O,Z,re)=>{let _e=new _n,ne=O-Z/2,$=O+Z/2,J=O*.96;return _e.moveTo(ne+.006,0),_e.quadraticCurveTo(ne,0,ne+.003,-.006),_e.lineTo(J-.006,-re+.004),_e.quadraticCurveTo(J,-re-.004,J+.006,-re+.004),_e.lineTo($-.003,-.006),_e.quadraticCurveTo($,0,$-.006,0),_e.closePath(),_e},P=new Di([ge(-.226,.106,.084),ge(-.111,.08,.058),ge(0,.074,.05),ge(.111,.08,.058),ge(.226,.106,.084)],{depth:.005,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:2}),Ue=P.attributes.position;for(let O=0;O<Ue.count;O++){let Z=Ue.getX(O),re=Ue.getY(O),_e=mt(Z)+re;Ue.setXYZ(O,Z,_e-Ge,b(m,x,Z,_e)+.003+re*re+Ue.getZ(O)-Xe.z)}P.computeVertexNormals(),$e.add(new ie(P,i(16776950)));let me=new ie(new Ke(.06,10,8),new yt({color:7024431}));me.scale.set(1.3,1,.3),me.position.set(0,-.035,0),me.visible=!1,$e.add(me);let Ie=new Re,xe=e(new ie(new Un(.32,.6,14),i(8162544)),.025);xe.position.y=.28;let Qe=e(new ie(new Ke(.08,10,8),i(16777215)),.02);Qe.position.set(0,.6,0);let Ce=e(new ie(new Yt(.31,.055,6,18),i(16777215)),.02);Ce.rotation.x=Math.PI/2,Ie.add(xe,Qe,Ce),Ie.position.set(.08,.46,-.04),Ie.rotation.z=-.4,Ie.visible=!1,v.add(Ie);let A=new ie(new Ke(.09,14,10),new Rs({color:12576511,transparent:!0,opacity:.7}));Sc(A,m,x,.08,-.04,.09),A.visible=!1,v.add(A);let E=new Re,k=new ie(new Ke(.05,10,8),i(10475775)),se=new ie(new Un(.05,.08,10),i(10475775));se.position.y=.05,E.add(k,se),E.position.set(.42,.2,.22),E.visible=!1,v.add(E);function ae(O){let Z=O==="open"||O==="half"||O==="wide";Z&&(ve.map=t.eyes[O]);for(let re of lt)re.open.visible=Z,re.happy.visible=O==="happy",re.sleep.visible=O==="sleep"}ae("open");let Q={root:h,body:f,head:v,eyes:lt,arms:L,ears:[],tail:U,feet:R,blush:Me,blushMat:Le,mouth:$e,yawn:me,cap:Ie,bubble:A,sweat:E,setEyes:ae,height:1.5};if(n){let O=bc(t.fur,.45,.9);_c("dino",Q,i(16777215,{vertexColors:!0,map:O,bumpMap:O,bumpScale:.24}),{hips:[C],chest:[w]})}return h.traverse(O=>{O.userData.what="pet"}),Q}var Yv={santa_hat:{name:"圣诞帽",emoji:"🎅",slot:"head"},beanie:{name:"毛线帽",emoji:"🧶",slot:"head"},flower_crown:{name:"花环",emoji:"🌸",slot:"head"},beret:{name:"贝雷帽",emoji:"🎨",slot:"head"},witch_hat:{name:"小巫师帽",emoji:"🧙",slot:"head"},crown:{name:"小王冠",emoji:"👑",slot:"head"},bunny_ears:{name:"兔耳发箍",emoji:"🐰",slot:"head"},round_glasses:{name:"圆眼镜",emoji:"👓",slot:"face"},heart_sunglasses:{name:"爱心墨镜",emoji:"😎",slot:"face"},red_scarf:{name:"红围巾",emoji:"🧣",slot:"neck"},knit_scarf:{name:"条纹毛线围巾",emoji:"🧶",slot:"neck"},bow_tie:{name:"领结",emoji:"🎀",slot:"neck"}},_t=I,os=new _t(.56,.48,.5),Zv=new _t(0,0,1),Kv=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Cc=i=>i*i*(3-2*i);function Fd(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),o=Cc(i-n),a=Cc(e-s),c=Cc(t-r),l=(f,d,u)=>f+(d-f)*u,h=(f,d,u)=>Kv(n+f,s+d,r+u);return 2*l(l(l(h(0,0,0),h(1,0,0),o),l(h(0,1,0),h(1,1,0),o),a),l(l(h(0,0,1),h(1,0,1),o),l(h(0,1,1),h(1,1,1),o),a),c)-1}function qh(i,e,t=7,n=0){i=$v(i);let s=i.attributes.position,r=i.attributes.normal,o=new _t,a=new _t;for(let c=0;c<s.count;c++){o.fromBufferAttribute(s,c),a.fromBufferAttribute(r,c);let l=.6*Fd(o.x*t+n,o.y*t,o.z*t)+.4*Fd(o.x*t*2.3,o.y*t*2.3+n,o.z*t*2.3);o.addScaledVector(a,e*l),s.setXYZ(c,o.x,o.y,o.z)}return i.computeVertexNormals(),i}function $v(i){let e=i.attributes.position,t=i.attributes.normal,n=new Map,s=new _t;for(let r=0;r<e.count;r++){let o=`${e.getX(r).toFixed(4)},${e.getY(r).toFixed(4)},${e.getZ(r).toFixed(4)}`,a=n.get(o);a||n.set(o,a={n:new _t,idx:[]}),a.n.add(s.fromBufferAttribute(t,r)),a.idx.push(r)}for(let r of n.values()){r.n.normalize();for(let o of r.idx)t.setXYZ(o,r.n.x,r.n.y,r.n.z)}return i}function Kn(i,e){let t=new Re;e(t),t.updateMatrixWorld(!0);let n=[],s=[];t.traverse(o=>{o.isMesh&&s.push(o.userData.color!=null)});let r=s.some(Boolean);return t.traverse(o=>{var c;if(!o.isMesh)return;let a=o.geometry.clone().applyMatrix4(o.matrixWorld);for(let l of Object.keys(a.attributes))["position","normal","uv"].includes(l)||a.deleteAttribute(l);if(a.attributes.uv||a.setAttribute("uv",new vt(new Float32Array(a.attributes.position.count*2),2)),r){let l=new we((c=o.userData.color)!=null?c:16777215),h=a.attributes.position.count,f=new Float32Array(h*3);for(let d=0;d<h;d++)f.set([l.r,l.g,l.b],d*3);a.setAttribute("color",new vt(f,3))}n.push(a)}),n.some(o=>!o.index)&&(n=n.map(o=>o.index?o.toNonIndexed():o)),new ie(to(n,!1),i)}var Ac=(i,e)=>{let t=new ie(i);return e!=null&&(t.userData.color=e),t};function rs(i,e,t,n,{closed:s=!1,flatZ:r=1}={}){let o=new Nn(i,s,"catmullrom",.5),a=new wi(o,e,1,t,s),c=a.attributes.position,l=new _t,h=new _t;for(let f=0;f<=e;f++){let d=f/e;o.getPointAt(s&&f===e?0:d,l);let u=n(d);for(let m=0;m<=t;m++){let x=f*(t+1)+m;h.fromBufferAttribute(c,x).sub(l).multiplyScalar(u),h.z*=r,c.setXYZ(x,l.x+h.x,l.y+h.y,l.z+h.z)}}return a.computeVertexNormals(),a}function Zo(i,e,t=0){let n=Math.sqrt(Math.max(0,1-(e/os.y)**2)),s=new _t(os.x*n*Math.sin(i),e,os.z*n*Math.cos(i)),r=new _t(s.x/os.x**2,s.y/os.y**2,s.z/os.z**2).normalize();return{p:s.addScaledVector(r,t),n:r}}function Bd(i,e,t,n,s){let r=Math.atan2(e,t),o=[new _t(i*e,n,t)];for(let a=1;a<=6;a++){let c=r+(1.4-r)*(a/6),l=Zo(c,n,.018).p;o.push(new _t(i*l.x,n,l.z))}return rs(o,24,6,()=>s)}var Yh=(i,e)=>(i.quaternion.setFromUnitVectors(Zv,e),i);function Od(i,e,t=1,n=0){let s=[];for(let r=0;r<64;r++){let o=r/64*Math.PI*2,a=16*Math.sin(o)**3,c=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);s.push(new ue(a/32*i*t,(c+2.5)/29*e*t+n))}return s}var Jv={santa_hat({toon:i,mk:e}){let t=new Re,n=.19,s=e(rs([new _t(0,0,0),new _t(.005,.16,0),new _t(.06,.31,0),new _t(.19,.38,.01),new _t(.3,.3,.02)],40,16,a=>n*Math.max(.12,1-a)**.85+.008),i(15751779),.018),r=e(qh(new Yt(n+.005,.068,10,36).rotateX(Math.PI/2),.018,9),i(16777215),.018);r.position.y=.02;let o=e(qh(new Ke(.075,14,10),.015,12,3),i(16777215),.016);return o.position.set(.31,.27,.02),t.add(s,r,o),t.position.set(0,.415,-.01),t.rotation.set(-.12,0,-.1),{root:t}},beanie({toon:i,mk:e}){let t=new Re,n=.4*Math.PI,s=new Ke(1,40,14,0,Math.PI*2,0,n),r=s.attributes.position,o=new _t;for(let d=0;d<r.count;d++){o.fromBufferAttribute(r,d);let u=Math.atan2(o.x,o.z),m=1+.022*Math.cos(u*22)*Math.min(1,Math.hypot(o.x,o.z)*2.5);r.setXYZ(d,o.x*.565*m,o.y*.5,o.z*.525*m)}s.computeVertexNormals(),t.add(e(s,i(16756932),.02));let a=.5*Math.cos(n)+.01,c=Math.sin(n)*.985,l=[];for(let d=0;d<48;d++){let u=d/48*Math.PI*2;l.push(new _t(.565*c*Math.sin(u),a,.525*c*Math.cos(u)))}let h=e(rs(l,96,10,d=>.058*(1+.1*Math.cos(d*Math.PI*2*30)),{closed:!0}),i(16773364),.016);t.add(h);let f=e(qh(new Ke(.11,16,12),.022,10,5),i(16777215),.018);return f.position.set(0,.54,-.01),t.add(f),t.position.set(0,.02,0),t.rotation.set(-.16,0,0),{root:t,hide:["bow"]}},flower_crown({toon:i,mk:e}){let t=new Re,n=l=>.29-.18*Math.sin(l)**2+.035*(1-Math.cos(l))/2,s=[];for(let l=0;l<40;l++){let h=l/40*Math.PI*2;s.push(Zo(h,n(h),.012).p)}t.add(e(rs(s,120,6,()=>.022,{closed:!0}),i(8177290),.012));let r=[16754377,16774134,16763038,13219583,16754377,16774134],o=[],a=11;for(let l=0;l<a;l++){let h=(l+.5)/a*Math.PI*2-Math.PI/a+1e-4,f=Math.cos(h),d=.06+.022*Math.max(0,f);o.push({az:h,size:d,col:r[l%r.length]})}let c=new Ke(1,10,7);return t.add(e(Kn(i(16777215,{vertexColors:!0}),l=>{for(let h of o){let{p:f,n:d}=Zo(h.az,n(h.az),.03),u=Yh(new Re,d);u.position.copy(f),u.rotateZ(h.az*2.3);for(let m=0;m<5;m++){let x=m/5*Math.PI*2,g=Ac(c,h.col);g.scale.set(h.size*.62,h.size*.48,h.size*.3),g.position.set(Math.cos(x)*h.size*.62,Math.sin(x)*h.size*.62,0),g.rotation.z=x,u.add(g)}l.add(u)}}),.01)),t.add(Kn(i(16777215,{vertexColors:!0}),l=>{for(let h of o){let{p:f,n:d}=Zo(h.az,n(h.az),.03+h.size*.25),u=Yh(Ac(new Ke(h.size*.36,10,7),16766814),d);u.position.copy(f),u.scale.z=.6,l.add(u)}for(let h=0;h<o.length;h++){let f=o[h].az+Math.PI/o.length,{p:d,n:u}=Zo(f,n(f),.02);for(let m of[-1,1]){let x=Yh(new Re,u);x.position.copy(d);let g=Ac(new Ke(1,8,6),9426580);g.scale.set(.05,.022,.012),g.position.x=m*.04,g.rotation.z=m*.4,x.add(g),l.add(x)}}})),{root:t}},beret({toon:i,mk:e}){let t=new Re,n=new Ke(1,36,18),s=n.attributes.position,r=new _t;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c);let l=Math.hypot(r.x,r.z),h=r.y>0?r.y*(.09+.07*(1-l)):r.y*.04;s.setXYZ(c,r.x*.335,h,r.z*.32)}n.computeVertexNormals(),t.add(e(n,i(8366316),.018));let o=e(new Yt(.27,.022,8,40).rotateX(Math.PI/2),i(6984408),.012);o.position.y=-.02;let a=e(new cn(.012,.022,.07,8),i(6984408),.01);return a.position.set(0,.16,0),a.rotation.z=-.5,t.add(o,a),t.position.set(.07,.43,0),t.rotation.set(-.15,0,-.38),{root:t}},witch_hat({toon:i,mk:e}){let t=new Re,n=new cn(1,1,.03,36);n.scale(.24,1,.33);let s=e(n,i(10192864),.014),r=e(rs([new _t(0,0,0),new _t(0,.18,0),new _t(-.02,.36,0),new _t(.06,.5,0),new _t(.17,.53,0)],40,16,l=>.165*Math.max(.06,1-l)**1.05+.006),i(10192864),.016),o=e(new cn(.162,.168,.05,24,1,!0),i(16754377,{side:Ot}),.01);o.position.y=.04;let a=new _n;for(let l=0;l<10;l++){let h=l/10*Math.PI*2,f=l%2?.022:.05;l?a.lineTo(Math.sin(h)*f,Math.cos(h)*f):a.moveTo(0,f)}let c=e(new Di(a,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),i(16766814,{emissive:3811840}),.008);return c.position.set(0,.2,.135),c.rotation.x=-.12,t.add(s,r,o,c),t.position.set(0,.445,-.01),t.rotation.set(-.14,0,-.06),{root:t}},crown({toon:i,mk:e}){let t=new Re,n=i(16765286,{emissive:3810304});return t.add(e(Kn(n,s=>{s.add(new ie(new Qi([new ue(.15,0),new ue(.172,0),new ue(.178,.02),new ue(.172,.085),new ue(.15,.085),new ue(.15,0)],28)));for(let r=0;r<5;r++){let o=r/5*Math.PI*2,a=new ie(new Un(.045,.12,4));a.position.set(Math.sin(o)*.162,.14,Math.cos(o)*.162),a.rotation.y=o,a.scale.z=.5;let c=new ie(new Ke(.02,8,6));c.position.set(Math.sin(o)*.162,.205,Math.cos(o)*.162),s.add(a,c)}}),.012)),t.add(Kn(i(16777215,{vertexColors:!0,emissive:2236962}),s=>{let r=[16739227,8308991,9167012,13215487,16752491];for(let o=0;o<5;o++){let a=o/5*Math.PI*2,c=Ac(new Ke(.024,10,8),r[o]);c.position.set(Math.sin(a)*.178,.045,Math.cos(a)*.178),c.scale.set(1,1.1,.6),c.rotation.y=a,s.add(c)}})),t.position.set(.02,.42,0),t.rotation.set(-.1,0,-.14),t.scale.setScalar(1.2),{root:t}},bunny_ears({toon:i,mk:e}){let t=new Re,n=.17,s=[];for(let a=0;a<=20;a++){let c=-.49+a/20*.98,l=1-(c/os.x)**2-(n/os.z)**2,h=os.y*Math.sqrt(Math.max(0,l))+.02;s.push(new _t(c,h,n+.012*(1-Math.abs(c)*2)))}t.add(e(rs(s,60,8,()=>.026),i(16751814),.012));let r=a=>a?[new _t(0,0,0),new _t(.01,.16,0),new _t(.03,.29,0),new _t(.12,.37,0),new _t(.24,.33,0)]:[new _t(0,0,0),new _t(0,.14,0),new _t(-.01,.28,0),new _t(0,.42,0)],o=a=>c=>a*(c<.15?.55+.45*Cc(c/.15):c>.78?Math.sqrt(Math.max(1e-4,1-((c-.78)/.22)**2)):1);for(let a of[-1,1]){let c=a>0,l=new Re,h=r(c);l.add(e(rs(h,30,12,o(.074),{flatZ:.42}),i(16777215),.016));let f=new ie(rs(h.map(d=>d.clone()),30,10,o(.042),{flatZ:.3}),i(16757711));f.position.z=.016,l.add(f),l.position.set(a*.115,.42,n+.005),l.rotation.set(-.1,0,-a*.18+(c?-.08:0)),t.add(l)}return{root:t}},round_glasses({toon:i,mk:e}){let t=new Re,n=.135,s=.5,r=.32,o=.205,a=-.035,c=i(9067076);t.add(e(Kn(c,u=>{for(let x of[-1,1]){let g=new ie(new Yt(n,.016,8,32));g.position.set(x*o,a,s),g.rotation.y=x*r,u.add(g),u.add(new ie(Bd(x,o+n*Math.cos(r),s-n*Math.sin(r),a+.01,.012)))}let m=new ie(new Yt(.06,.013,6,14,Math.PI));m.position.set(0,a+.015,s+.03),m.scale.y=.6,u.add(m)}),.01));let l=new yt({color:14676479,transparent:!0,opacity:.18,depthWrite:!1}),h=new yt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}),f=Kn(l,u=>{for(let m of[-1,1]){let x=new ie(new mn(n,28));x.position.set(m*o,a,s+.002),x.rotation.y=m*r,u.add(x)}}),d=Kn(h,u=>{for(let m of[-1,1]){let x=new Re;x.position.set(m*o,a,s+.006),x.rotation.y=m*r;for(let[g,p,v]of[[-.045,.05,.022],[-.008,.075,.012]]){let b=new ie(new li(v*.5,.05,2,6));b.scale.z=.05,b.position.set(g,p,0),b.rotation.z=-.75,x.add(b)}u.add(x)}});return f.renderOrder=2,d.renderOrder=3,t.add(f,d),{root:t}},heart_sunglasses({toon:i,mk:e}){let t=new Re,n=.3,s=.27,r=.505,o=.32,a=.205,c=-.03,l=Od(n,s),h=Od(n,s,.74,s*.03),f=new _n(l);f.holes.push(new er(h.slice().reverse()));let d=new Di(f,{depth:.022,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:4});d.translate(0,0,-.011),t.add(e(Kn(i(16740270),g=>{for(let v of[-1,1]){let b=new ie(d);b.position.set(v*a,c,r),b.rotation.y=v*o,g.add(b),g.add(new ie(Bd(v,a+n*.47*Math.cos(o),r-n*.47*Math.sin(o),c+.05,.013)))}let p=new ie(new Yt(.05,.014,6,14,Math.PI));p.position.set(0,c+.04,r+.02),p.scale.y=.55,g.add(p)}),.01));let u=new yt({color:12729466,transparent:!0,opacity:.82,depthWrite:!1}),m=Kn(u,g=>{for(let p of[-1,1]){let v=new ie(new Ss(new _n(h),6));v.position.set(p*a,c,r),v.rotation.y=p*o,g.add(v)}}),x=Kn(new yt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1}),g=>{for(let p of[-1,1]){let v=new Re;v.position.set(p*a,c,r+.006),v.rotation.y=p*o;let b=new ie(new li(.012,.05,2,6));b.scale.z=.05,b.position.set(-.05,.04,0),b.rotation.z=-.7;let y=new ie(new mn(.012,8));y.position.set(-.012,.075,0),v.add(b,y),g.add(v)}});return m.renderOrder=2,x.renderOrder=3,t.add(m,x),{root:t}},red_scarf(i){return zd(i,!1)},knit_scarf(i){return zd(i,!0)},bow_tie({toon:i,mk:e}){let t=new Re,n=new Ke(1,16,12),s=n.attributes.position,r=new _t;for(let c=0;c<s.count;c++){r.fromBufferAttribute(s,c);let l=(r.x+1)/2,h=.35+.65*Math.sqrt(l);s.setXYZ(c,l*.105,r.y*.065*h,r.z*.028*(.6+.4*h))}n.computeVertexNormals(),t.add(e(Kn(i(8173823),c=>{for(let l of[-1,1]){let h=new ie(n);h.scale.x=l,h.rotation.z=l*.06,c.add(h)}}),.012));let a=e(new Ke(.034,12,10),i(6135792),.01);return a.scale.set(.95,1.1,.75),a.position.z=.012,t.add(a),t.add(Kn(new yt({color:16777215}),c=>{for(let[l,h]of[[-.075,.018],[-.05,-.025],[.06,.02],[.085,-.018]]){let f=new ie(new mn(.009,8));f.position.set(l,h,.03),c.add(f)}})),t.position.set(0,.565,.4),t.rotation.set(-.22,0,0),t.scale.setScalar(1.35),{root:t,hide:["bell"]}}};function zd({toon:i,mk:e},t){let n=new Re,s=[16752568,16774374,9427140,16774374],r=15882334,o=14239824,a=t?i(16777215,{vertexColors:!0}):i(r),c=(v,b)=>{if(!t)return v;let y=v.attributes.position,C=new Float32Array(y.count*3),w=new we;for(let S=0;S<y.count;S++)w.setHex(b(S,y)),C.set([w.r,w.g,w.b],S*3);return v.setAttribute("color",new vt(C,3)),v},l=[],h=40;for(let v=0;v<h;v++){let b=v/h*Math.PI*2;l.push(new _t(.392*Math.sin(b),.625-.035*Math.cos(b),.36*Math.cos(b)+.015))}let f=120,d=12,u=rs(l,f,d,v=>.085*(1+.1*Math.sin(v*Math.PI*2*3+.5))*(t?1+.05*Math.cos(v*Math.PI*2*40):1),{closed:!0});c(u,v=>s[Math.floor(Math.floor(v/(d+1))/f*24)%4]),n.add(e(u,a,.018));let m=new Re;m.position.set(.17,.585,.4);let x=e(t?c(new Ke(.075,14,10),()=>s[0]):new Ke(.075,14,10),a,.016);x.scale.set(1,.9,.7),m.add(x);let g=(v,b)=>{let y=new rn(b,v,.04,2,12,1);y.translate(0,-v/2,0);let C=y.attributes.position,w=new _t;for(let S=0;S<C.count;S++){w.fromBufferAttribute(C,S);let R=-w.y/v;w.x*=1+.25*R,w.z+=-.06*R*R*0+.035*Math.sin(R*Math.PI),C.setXYZ(S,w.x,w.y,w.z)}return y.computeVertexNormals(),c(y,(S,R)=>s[Math.floor(-R.getY(S)/v*6)%4]),y},p=t?[.32,.27]:[.28,.23];for(let[v,b]of[[0,-1],[1,1]]){let y=e(g(p[v],.1),a,.014);y.position.set(b*.025,-.02,-.005+v*.012),y.rotation.set(-.12,0,b*.2+.05),m.add(y);let C=Kn(i(t?s[2]:o),w=>{for(let S=0;S<4;S++){let R=new ie(new cn(.008,.006,.05,5));R.position.set(-.047+S*.031,-p[v]-.02,0),w.add(R)}});C.position.copy(y.position),C.rotation.copy(y.rotation),m.add(C)}return m.rotation.set(0,.35,0),n.add(m),{root:n,hide:["bell"]}}function jv(i,e){let t=i[e];if(!t)return()=>{};let n=t.userData;return n.outfitHide||(n.outfitHide=0,n.outfitWasVisible=t.visible),n.outfitHide++,t.visible=!1,()=>{n.outfitHide=Math.max(0,n.outfitHide-1),n.outfitHide||(t.visible=n.outfitWasVisible)}}function Gd(i,e,{toon:t,outlined:n}){var d,u;let s=Yv[e];if(!s)throw new Error(`unknown outfit: ${e}`);let r=(m,x,g=.016)=>m.isMesh?n(m,typeof x=="number"?x:.016):n(new ie(m,x),g),{root:o,hide:a=[]}=Jv[e]({toon:t,outlined:n,mk:r});o.name=`outfit:${e}`,o.userData.outfit=e;let c=(u=(d=i.root)==null?void 0:d.userData)==null?void 0:u.what;o.traverse(m=>{var x,g;m.castShadow=m.isMesh&&!((x=m.material)!=null&&x.transparent)&&((g=m.material)==null?void 0:g.side)!==sn,c&&(m.userData.what=c)}),(s.slot==="neck"?i.neck||i.body:i.head).add(o);let h=a.map(m=>jv(i,m)),f=!1;return{root:o,id:e,slot:s.slot,remove(){var m;f||(f=!0,(m=o.parent)==null||m.remove(o),h.forEach(x=>x()),o.traverse(x=>{if(x.isMesh){x.geometry.dispose();for(let g of[].concat(x.material))g.dispose()}}))}}}async function Vd(i,e=""){let t=new io,n={};return await Promise.all(i.map(async s=>{let r=await t.loadAsync(`models/${s}.glb${e}`),o=null;if(r.scene.traverse(a=>{a.isMesh&&!o&&(a.updateWorldMatrix(!0,!1),o=a.geometry.clone(),o.userData.m=a.matrixWorld.clone())}),!o)throw new Error("no mesh in "+s);for(let a of Object.keys(o.attributes))["position","normal","color"].includes(a)||o.deleteAttribute(a);for(let a of["position","normal","color"]){let c=o.attributes[a];if(!c)continue;let l=new Float32Array(c.count*3);for(let h=0;h<c.count;h++)l[h*3]=c.getX(h),l[h*3+1]=c.getY(h),l[h*3+2]=c.getZ(h);o.setAttribute(a,new vt(l,3))}o.applyMatrix4(o.userData.m),delete o.userData.m,o.attributes.normal&&(o.attributes.normal.needsUpdate=!0),o.computeBoundingSphere(),n[s]=o})),n}var Wt=1.55,Kh=Wt/1.25,ir=i=>i.map(([e,t])=>[e*Wt,t*Wt]),Qv=ir([[.3,5.4],[2,5.1],[3.7,4],[5,2.4],[5.4,.6],[5.3,-1.1],[5,-2.7],[4.55,-4.3],[4.05,-5.75],[2.95,-6.95],[.8,-7.55],[-1.5,-7.45],[-3.6,-6.6],[-5,-4.9],[-5.5,-3.1],[-5.55,-1.2],[-5.3,.6],[-4.7,2.1],[-3.8,3.3],[-2.5,4.3],[-1,5.1]]),eb=ir([[0,3.75],[1.3,3.65],[2.5,3.1],[3.5,2.15],[4.05,.95],[4.15,-.4],[3.95,-1.6],[3.5,-2.55],[2.5,-3.35],[1,-3.75],[-.6,-3.85],[-2.1,-3.55],[-3.3,-2.75],[-4,-1.5],[-4.1,-.2],[-3.7,.75],[-2.85,1.15],[-2.55,2.2],[-1.7,3.15]]),tb=ir([[-3,-3.3],[-1.8,-3.35],[-.6,-3.65],[.6,-3.8],[1.55,-3.6],[2.3,-3.75],[3.3,-4.4],[3.5,-5.8],[2.45,-6.7],[.7,-7.05],[-1.4,-6.95],[-3.3,-6.1],[-4.5,-4.5]]),Ko={x:-1.25*Wt,z:-3.54*Wt},Zh={x:Ko.x,z:Ko.z+.59,r:.55},lM={x:-1.95*Wt,z:-5.45*Wt,r:.42},nb=[[Zh.x,Zh.z],...ir([[-1.95,-2.75],[-2.6,-2.35],[-3.1,-1.75],[-3.55,-1.1],[-4.1,-.7],[-4.8,-.45],[-5.6,-.3],[-6.3,-.2]])],ib=[...ir([[-1.85,-5.05],[-1.6,-4.5],[-1.4,-4.05]]),[Ko.x,Ko.z-.14]],hM={x:-3.1*Wt,z:-1.75*Wt},sb={x:1.3*Wt,z:-5*Wt},rb={x:2.55*Wt,z:-4.97*Wt,half:.86};var ob=[[[.35,.75],[.5,1.6],[.6,2.45],[.75,3.4]],[[.35,.75],[-.4,.15],[-1.1,-.35],[-2,-.95],[-2.65,-1.35]],[[.35,.75],[1.2,.2],[2,-.2]]].map(ir);function ro(i,e=!0,t=200){return new Nn(i.map(([s,r])=>new I(s,0,r)),e,"centripetal").getSpacedPoints(t).map(s=>[s.x,s.z])}function kd(i,e,t,n,s,r){let o=s-t,a=r-n,c=o*o+a*a||1,l=((i-t)*o+(e-n)*a)/c;l=l<0?0:l>1?1:l;let h=i-t-o*l,f=e-n-a*l;return h*h+f*f}function $h(i){let e=i.length,t=Float64Array.from(i,s=>s[0]),n=Float64Array.from(i,s=>s[1]);return(s,r)=>{let o=1/0,a=!1;for(let c=0,l=e-1;c<e;l=c++){let h=t[l],f=n[l],d=t[c],u=n[c],m=kd(s,r,h,f,d,u);m<o&&(o=m),f>r!=u>r&&s<(d-h)*(r-f)/(u-f)+h&&(a=!a)}return o=Math.sqrt(o),a?-o:o}}function Jh(i){let e=i.length,t=Float64Array.from(i,s=>s[0]),n=Float64Array.from(i,s=>s[1]);return(s,r)=>{let o=1/0;for(let a=1;a<e;a++){let c=kd(s,r,t[a-1],n[a-1],t[a],n[a]);c<o&&(o=c)}return Math.sqrt(o)}}var fM=$h(ro(Qv)),uM=$h(ro(eb)),dM=$h(ro(tb)),ab=ro(nb,!1,80),cb=ro(ib,!1,20),pM=Jh(ab),mM=Jh(cb);function Wd(i,e){let t=i.map(l=>l[0]),n=i.map(l=>l[1]),s=Math.min(...t)-e,r=Math.max(...t)+e,o=Math.min(...n)-e,a=Math.max(...n)+e,c=Jh(i);return(l,h)=>l<s||l>r||h<o||h>a?1/0:c(l,h)}var gM=ob.map(i=>Wd(ro(i,!1,30),.56)),xM=Wd(ir([[.35,.75],[.12,-.35],[.15,-1.45],[-.15,-2.45],[-.3,-3.05],[-.3,-3.7],[-.64,-4.25]]),.4);var En=i=>new we(i),yM={grassShade:En(7321968),grassSun:En(11525996),grassTop:En(11459718),grassEdge:En(6663511),grassDamp:En(5283449),grassWorn:En(13151602),clover:En(14544536),path:En(15389344),rock:[En(13081202),En(14464134),En(11569774),En(13739130),En(11048070)],sand:En(16179371),wet:En(14467980),shallow:En(12570526),deep:En(7777958)};var Pc=(()=>{let i=new URLSearchParams(location.search).get("look");try{return i==="classic"?localStorage.setItem("nest.look","classic"):i&&localStorage.removeItem("nest.look"),(i||localStorage.getItem("nest.look"))==="classic"}catch{return i==="classic"}})(),jh=i=>Uint8Array.from({length:32},(e,t)=>{let n=t/31,s=n*n*(3-2*n);return Math.round(i+(255-i)*s)}),bM=jh(120),MM=jh(36);function Xd(){let i=new ji(jh(Pc?120:36),32,1,Qr);return i.minFilter=i.magFilter=un,i.needsUpdate=!0,i}function qd(i){if(Pc){i.toneMapping=dc;return}let e=pt.tonemapping_pars_fragment,t="vec3 CustomToneMapping( vec3 color ) { return color; }";if(!e.includes(t)){i.toneMapping=dc;return}pt.tonemapping_pars_fragment=e.replace(t,`vec3 CustomToneMapping( vec3 color ) {
	if ( toneMappingExposure < 0.0 ) return NeutralToneMapping( - color );
	color *= toneMappingExposure;
	color = clamp( ( color * ( 2.51 * color + 0.03 ) ) / ( color * ( 2.43 * color + 0.59 ) + 0.14 ), 0.0, 1.0 );
	float l = dot( color, vec3( 0.3, 0.6, 0.1 ) );
	return color * mix( vec3( 0.86, 0.94, 1.14 ), vec3( 1.07, 1.01, 0.89 ), smoothstep( 0.03, 0.5, l ) );
}`),i.toneMapping=$0}var _M=Mn.prototype.onBeforeCompile;var lb="varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",Ic=(i,e)=>new zt({vertexShader:lb,fragmentShader:`varying vec2 v; uniform sampler2D t; uniform vec2 px;
`+i,uniforms:{t:{value:null},px:{value:new ue},...e},depthTest:!1,depthWrite:!1,toneMapped:!1});function Yd(i){let e=new ue,t=[],n=null,s=new Es(-1,1,1,-1,0,1),r=new ie(new Mi(2,2)),o=new Yr;r.frustumCulled=!1,o.add(r),o.matrixWorldAutoUpdate=!1;let a="vec3 c = ( texture2D( t, v + px * vec2( -1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb + texture2D( t, v + px * vec2( 1.0, 1.0 ) ).rgb ) * 0.25;",c=Ic(`uniform float th; void main(){ ${a} float l = max( c.r, max( c.g, c.b ) ); gl_FragColor = vec4( c * smoothstep( th, min( th + 0.3, 1.0 ), l ), 1.0 ); }`,{th:{value:.8}}),l=Ic(`void main(){ ${a} gl_FragColor = vec4( c, 1.0 ); }`),h=Ic(`void main(){ vec3 c = texture2D( t, v ).rgb * 4.0;
    c += ( texture2D( t, v + px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v - px * vec2( 1.0, 0.0 ) ).rgb + texture2D( t, v + px * vec2( 0.0, 1.0 ) ).rgb + texture2D( t, v - px * vec2( 0.0, 1.0 ) ).rgb ) * 2.0;
    c += texture2D( t, v + px ).rgb + texture2D( t, v - px ).rgb + texture2D( t, v + px * vec2( 1.0, -1.0 ) ).rgb + texture2D( t, v + px * vec2( -1.0, 1.0 ) ).rgb;
    gl_FragColor = vec4( c / 16.0, 1.0 ); }`);h.blending=Wn,h.transparent=!0;let f=Ic("uniform sampler2D b; uniform float k; const vec3 tint = vec3( 1.12, 0.92, 0.7 ); void main(){ vec3 c = texture2D( t, v ).rgb, g = texture2D( b, v ).rgb * k; gl_FragColor = vec4( c + g * tint * ( 1.0 - c * 0.75 ), 1.0 ); }",{b:{value:null},k:{value:.5}});function d(){n&&n.dispose();for(let x of t)x.dispose();n=null,t.length=0}function u(x,g){d(),n=new ri(x,g,{samples:4,stencilBuffer:!0,generateMipmaps:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),n.isXRRenderTarget=!0,n.texture.colorSpace=Bt,n.texture.internalFormat="RGBA8";for(let p=0,v=4;p<4;p++,v*=2)t.push(new ri(Math.max(1,Math.round(x/v)),Math.max(1,Math.round(g/v)),{depthBuffer:!1,generateMipmaps:!1}))}function m(x,g,p,v=1){x.uniforms.t.value=g.texture,x.uniforms.px.value.set(v/g.width,v/g.height),r.material=x,i.setRenderTarget(p),i.render(o,s)}return{dispose:d,render(x,g,p,v){i.getDrawingBufferSize(e),(!n||n.width!==e.x||n.height!==e.y)&&u(e.x,e.y);let b=i.info,y=b.autoReset,C=i.autoClear;b.reset(),b.autoReset=!1,i.setRenderTarget(n),i.render(x,g),c.uniforms.th.value=v,m(c,n,t[0]);for(let w=1;w<t.length;w++)m(l,t[w-1],t[w]);i.autoClear=!1;for(let w=t.length-1;w>0;w--)m(h,t[w],t[w-1]);i.autoClear=C,f.uniforms.b.value=t[0].texture,f.uniforms.k.value=p,m(f,n,null),b.autoReset=y}}}var hb={x:-.6*Wt,z:-4.65*Wt,rotY:.15,s:.85},fb={x:-.3*Wt},ub=[[.35,.75],[.12,-.35],[.15,-1.45],[-.15,-2.45],[-.3,-3.05]].map(([i,e])=>[i*Wt,e*Wt]);function Zd(i=new Date){let e=new URLSearchParams(location.search).get("season");if(e&&["spring","summer","autumn","winter"].includes(e))return e;let t=i.getMonth()+1;return t>=3&&t<=5?"spring":t>=6&&t<=8?"summer":t>=9&&t<=11?"autumn":"winter"}var Kt=-.85,jM=3.25*Wt,Kd=Math.atan2(3.05,.75),Lc=new I(Math.cos(Kd),0,Math.sin(Kd)),QM={dir:Lc,base:Lc.clone().multiplyScalar(2.45*Wt),tip:Lc.clone().multiplyScalar(6.2*Wt),bobber:Lc.clone().multiplyScalar(6.2*Wt+1.7).setY(Kt)},e_={x:-.85*Kh,z:3.9*Kh,w:1.4,d:.8};var $d=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)};function Qh(i,e=0){let t=0,n=1,s=0;for(let r of[3,7,13]){let o=i/(Math.PI*2)*r,a=Math.floor(o),c=o-a,l=c*c*(3-2*c);t+=n*($d(a%r+e*31+r)*(1-l)+$d((a+1)%r+e*31+r)*l),s+=n,n*=.5}return t/s}var ui=i=>new we(i),di={grass:[ui(10148216),ui(9228140),ui(10936452)],grassDark:ui(7650655),strata:[ui(13605482),ui(15121800),ui(11967110),ui(14264439)],sand:ui(16245422),wet:ui(14928271),shallow:ui(12570526),deep:ui(7317664)};function Jd({R0:i,H:e=0,seed:t=1,cliff:n=()=>0,wob:s=.14,slope:r=[1.35,.32],beach:o=[.75,.12],rMax:a=9,segs:c=160,grassy:l=1}){let h=Kt+.1,f=w=>i*(1+s*Qh(w+Math.PI,t));function d(w,S){let R=f(S),_=n(S);if(w<=R)return e;let M=r[0]+(r[1]-r[0])*_,L=(w-R)/M;if(L<1){let Y=_>.5?Math.pow(L,.75+.5*(1-_))*(1.1-.1*L):L*L*(3-2*L),V=_*.05*Math.sin(S*37+w*9)*Math.sin(L*Math.PI);return e+(h-e)*Math.min(1,Y)+V}let q=o[0]+(o[1]-o[0])*_,D=w-R-M;if(D<q)return h-D*.14;let U=D-q;return Math.max(Kt-1.4,h-q*.14-U*.5-U*U*.12)}let u=[];for(let w=0;w<i*.8;w+=.45)u.push(w);for(let w=i*.8;w<i*(1+s)+r[0]+o[0]+1.2;w+=.07)u.push(w);for(let w=u[u.length-1]+.3;w<=a;w+=.5)u.push(w);let m=[],x=[],g=[],p=[],v=new we;for(let w=0;w<u.length;w++){let S=u[w],R=w===0?1:c;for(let _=0;_<R;_++){let M=_/c*Math.PI*2,L=Math.cos(M)*S,q=Math.sin(M)*S,D=d(S,M);m.push(L,D,q);let U=f(M),Y=n(M),V=0;if(D>=e-.02&&S<=U+.05){let he=Qh(M*3+S*.7,t+7);v.copy(di.grass[Math.floor(he*2.99)]),l<1&&v.lerp(di.sand,1-l),V=1}else if(D>h+.04){let he=(e-D)/Math.max(.01,e-h);if(Y>.45){let K=Math.floor((e-D)/.2+Qh(M*4,t+3)*.8);v.copy(di.strata[(K%4+4)%4]),he<.08&&v.copy(di.grassDark)}else v.copy(di.grassDark).lerp(di.grass[0],.4),v.lerp(di.sand,Math.max(0,(he-.6)/.4)),V=1-he;l<1&&Y<=.45&&v.lerp(di.sand,1-l)}else if(D>Kt-.02)v.copy(di.sand);else{let he=Math.min(1,(Kt-D)/1);v.copy(di.wet).lerp(di.shallow,Math.min(1,he*1.6)).lerp(di.deep,Math.max(0,he-.4))}x.push(v.r,v.g,v.b),g.push(V)}}let b=w=>w===0?0:1+(w-1)*c;for(let w=0;w<c;w++)p.push(0,b(1)+(w+1)%c,b(1)+w);for(let w=1;w<u.length-1;w++){let S=b(w),R=b(w+1);for(let _=0;_<c;_++){let M=(_+1)%c;p.push(S+_,S+M,R+_,S+M,R+M,R+_)}}let y=new St;y.setAttribute("position",new st(m,3)),y.setAttribute("color",new st(x,3)),y.setAttribute("snowable",new st(g,1)),y.setIndex(p),y.computeVertexNormals();function C(w){let S=0,R=a;for(let _=0;_<24;_++){let M=(S+R)/2;d(M,w)>Kt?S=M:R=M}return S}return{geo:y,height:d,edge:f,shoreR:C}}var t_=[13081202,14464134,11569774,13739130,11048070].map(i=>new we(i));var n_=Zd();var Qt=(i=0,e=0,t=0)=>new I(i,e,t),Nc=i=>i<0?0:i>1?1:i;var Ns=Math.PI*2;var pb=new we,mb=new we,gb=(i,e,t)=>pb.setHex(i).lerp(mb.setHex(e),Nc(t)),xb=(i,e,t)=>gb(i,e,t).getHex();function sr(i=[0,0,0],e=[0,0,0],t=1){let n=typeof t=="number"?[t,t,t]:t;return new tt().compose(Qt(i[0],i[1],i[2]),new dn().setFromEuler(new Xn(e[0]||0,e[1]||0,e[2]||0)),Qt(n[0],n[1],n[2]))}function jd(i){for(let t of Object.keys(i.attributes))t!=="position"&&i.deleteAttribute(t);let e=uh(i,1e-5);return e.computeVertexNormals(),e}var yb=i=>{for(let e of Object.keys(i.attributes))e!=="position"&&i.deleteAttribute(e);return i.index||i.setIndex([...Array(i.attributes.position.count).keys()]),i};var tp=i=>yb(new Ss(new _n(i.map(([e,t])=>new ue(e,t)))));function vb(i,e=0,t=0){let n=[];for(let s=0;s<28;s++){let r=s/28*Ns;n.push([e+i*16*Math.sin(r)**3/17,t+i*(13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))/17+i*.1])}return tp(n)}var Qd=new WeakMap;function np(i,e,t){let n=Qd.get(i);return n||Qd.set(i,n=new Map),n.has(e)||n.set(e,t()),n.get(e)}var bb=(i,e="vc",t={})=>np(i,e,()=>i(16777215,{vertexColors:!0,...t}));function Mb(i,e){return np(i,"line"+e,()=>{let t=new ie(new rn(.01,.01,.01),new yt);i(t,e);let n=t.children[0];return n&&n.material?n.material:null})}var ef=Qt(),ep=Qt(),oo=new we,ao=class{constructor(){this.bones=[],this.idx={},this.parts=[]}bone(e,t,n){return this.idx[e]=this.bones.length,this.bones.push({name:e,parent:t==null?-1:this.idx[t],p:n.slice()}),this}add(e,t={}){var u,m;let n=e;for(let x of Object.keys(n.attributes))x!=="position"&&x!=="normal"&&n.deleteAttribute(x);n.index||n.setIndex([...Array(n.attributes.position.count).keys()]),n.attributes.normal||n.computeVertexNormals(),t.m&&n.applyMatrix4(t.m);let s=n.attributes.position,r=n.attributes.normal,o=s.count,a=new Float32Array(o*3),c=new Uint16Array(o*4),l=new Float32Array(o*4),h=(u=this.idx[t.bone||"body"])!=null?u:0,f=typeof t.color=="function"?t.color:null;f||oo.setHex((m=t.color)!=null?m:16711935);for(let x=0;x<o;x++){if(ef.fromBufferAttribute(s,x),ep.fromBufferAttribute(r,x),f){let g=f(ef,ep);typeof g=="number"?oo.setHex(g):oo.copy(g)}if(a[x*3]=oo.r,a[x*3+1]=oo.g,a[x*3+2]=oo.b,t.skin){let g=t.skin(ef);c[x*4]=g[0],c[x*4+1]=g[1],l[x*4]=1-g[2],l[x*4+1]=g[2]}else c[x*4]=h,l[x*4]=1}n.setAttribute("color",new vt(a,3)),n.setAttribute("skinIndex",new Wr(c,4)),n.setAttribute("skinWeight",new vt(l,4));let d=t.layer||"main";return this.parts.push({g:n,layer:d,out:d==="main"&&t.out!==!1}),this}ball(e,t,n,s,r={}){let o=new Ke(1,r.ws||18,r.hs||12,...r.part||[]);return this.add(o,{...r,color:n,bone:s,m:sr(e,r.rot,t)})}cone(e,t,n,s,r,o={}){return this.add(new Un(t,n,o.seg||12),{...o,color:s,bone:r,m:sr(e,o.rot,o.scl||1)})}cyl(e,t,n,s,r,o,a={}){return this.add(new cn(t,n,s,a.seg||16,1,!!a.open,...a.theta||[]),{...a,color:r,bone:o,m:sr(e,a.rot,a.scl||1)})}torus(e,t,n,s,r,o={}){return this.add(new Yt(t,n,o.rs||6,o.ts||22,o.arc||Ns),{...o,color:s,bone:r,m:sr(e,o.rot,o.scl||1)})}box(e,t,n,s,r={}){return this.add(new rn(t[0],t[1],t[2]),{...r,color:n,bone:s,m:sr(e,r.rot,1)})}stick(e,t,n,s,r,o={}){let a=Qt(...e),c=Qt(...t),l=c.clone().sub(a),h=l.length(),f=new li(n,Math.max(.001,h),3,o.seg||8),d=new tt().compose(a.clone().add(c).multiplyScalar(.5),new dn().setFromUnitVectors(Qt(0,1,0),l.normalize()),Qt(1,1,1));return this.add(f,{...o,color:s,bone:r,m:d})}decal(e,t,n,s,r,o={}){var w;let a=Qt(...e.c),c=Qt(...e.r),l=Qt(...t).normalize(),h=1/Math.sqrt((l.x/c.x)**2+(l.y/c.y)**2+(l.z/c.z)**2),f=a.clone().addScaledVector(l,h),d=(S,R)=>R.set((S.x-a.x)/c.x**2,(S.y-a.y)/c.y**2,(S.z-a.z)/c.z**2).normalize(),u=d(f,Qt()),m=Qt().crossVectors(Qt(0,1,0),u);m.lengthSq()<1e-6&&m.set(1,0,0),m.normalize();let x=Qt().crossVectors(u,m);o.spin&&(m.applyAxisAngle(u,o.spin),x.applyAxisAngle(u,o.spin));let g=n.clone?n.clone():n,p=g.attributes.position,v=new Float32Array(p.count*3),b=(w=o.lift)!=null?w:.006,y=Qt(),C=Qt();for(let S=0;S<p.count;S++){y.copy(f).addScaledVector(m,p.getX(S)).addScaledVector(x,p.getY(S)).sub(a);let R=1/Math.sqrt((y.x/c.x)**2+(y.y/c.y)**2+(y.z/c.z)**2);y.multiplyScalar(R).add(a),d(y,C),y.addScaledVector(C,b),p.setXYZ(S,y.x,y.y,y.z),v.set([C.x,C.y,C.z],S*3)}return g.setAttribute("normal",new vt(v,3)),this.add(g,{layer:"face",out:!1,...o,color:s,bone:r})}};function Dc(i,e){let t=new tt().makeScale(e,e,e),n=c=>{let l=i.parts.filter(c).map(f=>f.g);if(!l.length)return null;let h=l.length===1?l[0].clone():to(l,!1);return h.applyMatrix4(t),h},s=n(c=>c.layer==="main"),r=n(c=>c.layer==="face"),o=n(c=>c.layer==="main"&&c.out);if(o){for(let c of Object.keys(o.attributes))["position","skinIndex","skinWeight"].includes(c)||o.deleteAttribute(c);o=uh(o,1e-4),o.computeVertexNormals()}s.computeBoundingSphere();let a=s.boundingSphere.clone();return a.radius*=1.35,{main:s,face:r,line:o,sphere:a,S:e,bones:i.bones.map(c=>({name:c.name,parent:c.parent,p:c.p.map(l=>l*e)}))}}function _b(i,e,t){i.userData.dynamic=!0,i.traverse(n=>{n.userData.what=e,n.userData.id=t})}var Eb=["idle","walk","hop","sleep","eat","happy","wave","talk"],Ri=Object.fromEntries(Eb.map((i,e)=>[i,e]));var r_=[Ri.idle,Ri.walk,Ri.hop,Ri.sleep,Ri.eat,Ri.happy];var o_=[Ri.idle,Ri.walk,Ri.wave,Ri.happy,Ri.talk];var wb={cream:16774884,pink:16748465,deck:14461820,wood:11566674,sail:16775920,heart:16740250,flag:16748465,glass:9425906},Hc=null,Tb=i=>.12+.08*Math.max(0,i)**2+.025*Math.max(0,-i)**2;function $o(i,e,t,n,s=0){let r=i,o=i*.45,a=t*.2*(1-.6*Math.max(0,r)**2)*(1-.1*Math.max(0,-r)**2),c=Tb(r),l=c+e*(c+.1);return n.set(o*(1+s),l,a*(1+s*2))}function Sb(){if(Hc)return Hc;let i=new ao;i.bone("b",null,[0,0,0]);let e=wb,t=new Ke(1,40,14,0,Ns,Math.PI/2,Math.PI/2),n=t.attributes.position,s=Qt();for(let D=0;D<n.count;D++)$o(n.getX(D),n.getY(D),n.getZ(D),s),n.setXYZ(D,s.x,s.y,s.z);i.add(jd(t),{color:D=>D.y<.005?10475246:e.cream,bone:"b"});let r=new Ke(1,48,2,0,Ns,Math.PI/2+.22,.2),o=r.attributes.position;for(let D=0;D<o.count;D++)$o(o.getX(D),o.getY(D),o.getZ(D),s,.012),o.setXYZ(D,s.x,s.y,s.z);i.add(jd(r),{color:e.pink,bone:"b",out:!1});let a=[];for(let D=0;D<64;D++){let U=D/64*Ns;$o(Math.cos(U),0,Math.sin(U),s),a.push(s.clone())}i.add(new wi(new Nn(a,!0),80,.018,6,!0),{color:e.pink,bone:"b"});let c=new _n;a.forEach((D,U)=>U?c.lineTo(D.x*.97,-D.z*.94):c.moveTo(D.x*.97,-D.z*.94));let l=new Ss(c,4);l.rotateX(-Math.PI/2),l.translate(0,.1,0),i.add(l,{color:D=>Math.abs((D.z*40%1+1)%1-.5)<.06?xb(e.deck,9067066,.35):e.deck,bone:"b",out:!1});for(let D of[-1,1])for(let U of[.12,.24]){let Y=$o(U/.45,-.25,D*Math.sqrt(Math.max(0,1-(U/.45)**2-.0625)),Qt(),.02);i.torus([Y.x,Y.y,Y.z],.022,.007,e.wood,"b",{rot:[0,D<0?Math.PI:0,0],out:!1,rs:4,ts:12}),i.add(new mn(.02,12).rotateY(D<0?Math.PI:0).translate(Y.x,Y.y,Y.z+D*.002),{color:e.glass,bone:"b",out:!1})}let h=$o(-.72,-.15,Math.sqrt(1-.72**2-.15**2),Qt(),.03);i.add(new Yt(.045,.014,6,16),{color:D=>Math.floor((Math.atan2(D.y-h.y,D.x-h.x)+Ns)%Ns/(Ns/8))%2?e.pink:16777215,bone:"b",m:sr([h.x,h.y,h.z+.012],[0,0,0])}),i.cyl([.08,.5,0],.016,.021,.8,e.wood,"b",{seg:10}),i.ball([.08,.91,0],.024,16766282,"b",{ws:10,hs:8}),i.cyl([-.11,.21,0],.013,.013,.42,e.wood,"b",{rot:[0,0,Math.PI/2],seg:8}),i.stick([.08,.86,0],[.4,.21,0],.004,9072736,"b",{out:!1,seg:4});let f=Dc(i,1),d=new ao;d.bone("b",null,[0,0,0]);let u=.065,m=.38,x=.6,g=.045,p=12,v=10,b=(D,U)=>u-m*(1-D/p)*(U/v),y=D=>.02+x*(D/p),C=(D,U)=>{let Y=Nc((U-.02)/x),V=(u-D)/Math.max(.001,m*(1-Y));return Math.sin(Math.PI*Nc(V))*Math.sin(Math.PI*(.12+.88*Y))*(1-Y)**.3},w=(D,U)=>g*C(D,U),S=.007;for(let D of[1,-1]){let U=[],Y=[];for(let de=0;de<=p;de++)for(let ve=0;ve<=v;ve++){let Te=b(de,ve),We=y(de),lt=C(Te,We);U.push(Te,We,g*lt+D*S*lt)}for(let de=0;de<p;de++)for(let ve=0;ve<v;ve++){let Te=de*(v+1)+ve,We=Te+1,lt=Te+v+1,oe=lt+1;D<0?Y.push(Te,We,lt,We,oe,lt):Y.push(Te,lt,We,We,lt,oe)}let V=new St;V.setAttribute("position",new st(U,3)),V.setIndex(Y),V.computeVertexNormals(),d.add(V,{color:de=>de.y>.045&&de.y<.075?16767462:e.sail,bone:"b"});let he=vb(.062,-.075,.17),K=he.attributes.position;for(let de=0;de<K.count;de++){let ve=K.getX(de),Te=K.getY(de),We=C(ve,Te);K.setXYZ(de,ve,Te,g*We+D*(S*We+.003))}if(D<0){let de=he.index.array;for(let ve=0;ve<de.length;ve+=3){let Te=de[ve];de[ve]=de[ve+1],de[ve+1]=Te}}he.computeVertexNormals(),d.add(he,{color:e.heart,bone:"b",out:!1})}let R=Dc(d,1),_=new ao;_.bone("b",null,[0,0,0]),_.add(new li(.028,.32,3,8),{color:e.sail,bone:"b",m:sr([-.105,0,0],[0,0,Math.PI/2],[1,1,1])});for(let D of[-.2,-.05])_.torus([D,0,0],.03,.006,e.pink,"b",{rot:[0,Math.PI/2,0],out:!1,ts:12,rs:4});let M=Dc(_,1),L=tp([[0,0],[.12,-.025],[0,-.06]]),q=new ao;return q.bone("b",null,[0,0,0]),q.add(L,{color:e.flag,bone:"b"}),Hc={hull:f,sail:R,furl:M,flag:Dc(q,1)},Hc}function ip({toon:i,outlined:e}){let t=Sb(),n=bb(i,"vcDS",{side:Ot}),s=(f,d)=>{let u=new ie(f.main,n);if(d){let m=Mb(e,d);if(m&&f.line){let x=new ie(f.line,m);x.raycast=()=>{},u.add(x)}}return u},r=new Re,o=new Re;r.add(o),o.add(s(t.hull,.012));let a=new Re;a.position.set(0,.21,0);let c=s(t.sail,.009);a.add(c),o.add(a);let l=s(t.furl,.008);l.position.set(0,.235,0),o.add(l);let h=s(t.flag,0);return h.position.set(.09,.9,0),o.add(h),_b(r,"boat","boat"),{root:r,length:.9,update(f,d,{sail:u=0}={}){let m=Nc(u);o.position.y=.012*Math.sin(f*1.6),o.rotation.x=.05*Math.sin(f*1.1),o.rotation.z=.03*Math.sin(f*1.3+1),a.scale.set(.35+.65*m,Math.max(.02,m),1+(.15*Math.sin(f*2.3)-.6+.6*m)*m),c.visible=m>.03,l.visible=m<.97,l.scale.set(1,1-.7*m,1-.7*m),h.rotation.y=.35*Math.sin(f*5)-.2}}}var $n=Math.PI*2,bt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i);var sp=`float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }`,Uc=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Ei(n);return s.colorSpace=Bt,s},tf=Uc(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.3,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),Jo=Uc(96,96,i=>{i.translate(48,52),i.scale(2.5,2.5),i.fillStyle="#ff6f91",i.beginPath(),i.moveTo(0,12),i.bezierCurveTo(-24,-4,-11,-21,0,-9),i.bezierCurveTo(11,-21,24,-4,0,12),i.fill(),i.fillStyle="rgba(255,255,255,.55)",i.beginPath(),i.ellipse(-7,-7,3,2,-.7,0,7),i.fill()}),rp=Uc(64,64,i=>{i.font="800 52px ui-rounded, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#dfe6ff",i.fillText("z",32,30)}),c_=Uc(96,96,i=>{i.fillStyle="#fff";let e=(t,n,s,r,o)=>{i.beginPath(),i.ellipse(t,n,s,r,o,0,7),i.fill()};e(48,62,20,16,0),e(22,42,8,11,-.4),e(39,27,8,12,-.1),e(58,27,8,12,.1),e(75,42,8,11,.4)}),Ni=(i,e,t=.6)=>{let n=new _i(new ai({map:tf,color:i,transparent:!0,opacity:t,depthWrite:!1,blending:Wn}));return n.scale.setScalar(e),n};function op(){let i=new Re,e={uT:{value:0},uRoom:{value:0},uFlash:{value:new we(0)}},t=new ie(new Ke(70,32,20),new zt({uniforms:e,side:sn,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:sp+`varying vec3 d; uniform float uT, uRoom; uniform vec3 uFlash;
void main(){ vec3 n = normalize(d); float y = n.y;
  vec3 c = mix(vec3(.50,.30,.47), vec3(.27,.20,.44), smoothstep(-.02,.14,y));
  c = mix(c, vec3(.10,.11,.32), smoothstep(.1,.42,y)); c = mix(c, vec3(.045,.06,.2), smoothstep(.4,.95,y));
  c += vec3(.42,.17,.10) * exp(-pow(abs(y-.01)*11.,1.3)) * .55;
  float a = atan(n.x, -n.z);
  float band = ns(vec2(a*3.+uT*.03, 1.)) * .22 + .34, cur = exp(-pow((y-band)*7.,2.)) * (.35+.65*ns(vec2(a*16.+uT*.12, y*2.)));
  c += mix(vec3(.05,.34,.34), vec3(.30,.16,.46), smoothstep(.2,.55,y)) * cur * .55 * smoothstep(1.9,.4,abs(a));
  c += uFlash * smoothstep(-.1,.5,y) * .22;
  vec3 room = mix(vec3(.17,.085,.10), vec3(.085,.05,.10), smoothstep(-.35,.5,y));
  for (int i=0;i<16;i++){ float f=float(i); vec2 p = vec2(h1(vec2(f,3.))*3.-1.5, h1(vec2(f,7.))*1.1-.3); float r=.05+.07*h1(vec2(f,9.));
    float q = length(vec2(a,y)-p); vec3 w = mix(vec3(1.,.66,.34), vec3(1.,.42,.5), h1(vec2(f,5.))); room += w * smoothstep(r,r*.72,q) * (.13+.07*sin(uT*.6+f*2.)); }
  gl_FragColor = vec4(mix(c, room, uRoom) + (h1(gl_FragCoord.xy)-.5)/255.*1.5, 1.); }`}));t.renderOrder=-10,i.add(t);let n=520,s=[],r=[];for(let d=0;d<n;d++){let u=bt($n),m=Math.pow(Math.random(),.8)*.95+.05,x=Math.sqrt(1-m*m);s.push(Math.cos(u)*x*66,m*66,Math.sin(u)*x*66),r.push(bt(),Math.pow(Math.random(),4)*2.4+.9)}let o=new St;o.setAttribute("position",new st(s,3)),o.setAttribute("k",new st(r,2));let a={uT:e.uT,uRoom:e.uRoom,uP:{value:1}},c=new Li(o,new zt({uniforms:a,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Wn,vertexShader:"attribute vec2 k; uniform float uT, uP; varying float a; void main(){ a = .45 + .55*sin(uT*(.6+k.x*2.)+k.x*40.); gl_PointSize = k.y*uP*1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying float a; uniform float uRoom; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(vec3(1.,.95,.88), smoothstep(1.,.1,d)*a*(1.-uRoom)); }"}));c.renderOrder=-9,c.frustumCulled=!1,i.add(c);let l=new Re,h=new ie(new mn(2.1,40),new yt({color:16774102,toneMapped:!1,transparent:!0,depthWrite:!1})),f=Ni(16769712,15,.42);return h.renderOrder=-8,f.renderOrder=-8,l.add(f,h),l.position.set(-17,27,-52),l.lookAt(0,0,0),i.add(l),{g:i,u:e,su:a,moon:l,update(d){e.uT.value=d;let u=1-e.uRoom.value;h.material.opacity=u,f.material.opacity=.42*u,e.uFlash.value.multiplyScalar(.94)}}}function ap(i,e){let n=new Uint8Array(1024*e.length);e.forEach((a,c)=>{for(let l=0;l<256;l++){let h=Math.round(a.shoreR(l/256*$n)/8*255);n.set([h,h,h,255],(c*256+l)*4)}});let s=new ji(n,256,e.length);s.wrapS=An,s.magFilter=s.minFilter=un,s.needsUpdate=!0;let r={uT:{value:0},uR:{value:200},tS:{value:s},uF:{value:new we(0)}},o=new ie(new mn(68,64),new zt({uniforms:r,toneMapped:!1,transparent:!0,vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:sp+`varying vec3 w; uniform float uT, uR; uniform sampler2D tS; uniform vec3 uF;
float foam(vec2 c, float row){ vec2 d = w.xz - c; float r = length(d); if (r > 9.) return 0.; float a = atan(d.y, d.x) / ${$n.toFixed(5)};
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
  c += uF * (.10+.35*sp);
  float fo = ${e.map((a,c)=>`foam(vec2(${a.x.toFixed(2)},${a.z.toFixed(2)}), ${((c+.5)/e.length).toFixed(3)})`).reduce((a,c)=>`max(${a}, ${c})`)};
  c = mix(c, vec3(.72,.80,.97), clamp(fo,0.,1.)*.75);
  c = mix(c, vec3(.46,.28,.45), smoothstep(30.,66.,far) * step(60., uR));
  gl_FragColor = vec4(c, 1.); }`}));return o.rotation.x=-Math.PI/2,o.position.y=i,o.renderOrder=-5,{m:o,u:r,update(a){r.uT.value=a,r.uF.value.multiplyScalar(.94)}}}function cp(i=420){let e=[],t=[];for(let o=0;o<i;o++)e.push(bt(),bt(),bt()),t.push(bt(.5,1),bt());let n=new St;n.setAttribute("position",new st(e,3)),n.setAttribute("k",new st(t,2));let s={uT:{value:0},uP:{value:1},uC:{value:new I},uBall:{value:0},uA:{value:.8}},r=new Li(n,new zt({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`attribute vec2 k; uniform float uT, uP, uBall; uniform vec3 uC; varying float a;
void main(){ vec3 p = position; float s = uT*.045*k.x; 
  vec3 q = fract(vec3(p.x + sin(uT*.35+k.y*40.)*.014, p.y - s*1.2, p.z)) - .5; vec3 w = uC + q * vec3(20.,13.,20.);
  if (uBall > 0.) { float h = fract(p.y - uT*.05*k.x), ang = p.x*6.283 + uT*.25*(k.y-.3); float y = (1.-h*2.); float r = sqrt(max(0.,1.-y*y))*sqrt(p.z); vec3 b = vec3(cos(ang)*r, -y, sin(ang)*r)*uBall + vec3(0.,1.1,0.); w = b; if (b.y < -.8) w.y = -99.; }
  vec4 mv = viewMatrix * vec4(w,1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(uP*k.x*34./-mv.z, 9.*uP); a = smoothstep(.6,3.,-mv.z); }`,fragmentShader:"varying float a; uniform float uA; void main(){ float d = length(gl_PointCoord-.5)*2.; gl_FragColor = vec4(.95,.97,1., smoothstep(1.,.25,d)*a*uA); }"}));return r.frustumCulled=!1,r.renderOrder=6,{m:r,u:s}}function lp(i=9e3){let e=u=>new vt(new Float32Array(i*u),u),t=new St,n={position:e(3),vel:e(3),col:e(3),k:e(4)};for(let u in n)n[u].setUsage(oh),t.setAttribute(u,n[u]);let s={uT:{value:0},uP:{value:1}},r=new Li(t,new zt({uniforms:s,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Wn,vertexShader:`attribute vec3 vel, col; attribute vec4 k; uniform float uT, uP; varying vec3 c; varying float a;
void main(){ float t = uT - k.x, q = t / k.y; if (t < 0. || q > 1.) { gl_Position = vec4(9.,9.,9.,1.); gl_PointSize = 0.; return; }
  vec3 p = position + vel * (1.-exp(-2.4*t))/2.4; p.y -= k.w*t*t;
  float tw = q > .55 ? .55+.45*sin(t*34.+k.z*90.) : 1.; a = (1.-smoothstep(.5,1.,q)) * tw; c = mix(vec3(1.,.97,.88), col, smoothstep(0.,.22,q));
  vec4 mv = viewMatrix * vec4(p,1.); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uP*k.z*150./-mv.z*(1.-.4*q), 2., 34.); }`,fragmentShader:"varying vec3 c; varying float a; void main(){ float d = length(gl_PointCoord-.5)*2.; float g = smoothstep(1.,0.,d); gl_FragColor = vec4(c*(g*g*1.2+smoothstep(.45,.0,d)), min(1.,a*g*1.5)); }"}));r.frustumCulled=!1,r.renderOrder=5;let o=0,a=new we,c=new Set,l=[[16765562,16751964],[16748465,16765148],[9425919,14283263],[13215743,16757740],[10350792,16773800]],h=(u,m,x,g,p,v,b)=>{let y=o;o=(o+1)%i,a.set(x),n.position.setXYZ(y,u.x,u.y,u.z),n.vel.setXYZ(y,m[0],m[1],m[2]),n.col.setXYZ(y,a.r,a.g,a.b),n.k.setXYZW(y,g,p,v,b)},f=()=>{for(let u in n)n[u].needsUpdate=!0};function d(u,m,x){for(let g=0;g<18;g++){let p=g/18,v=x.x+(u.x-x.x)*p,b=x.z+(u.z-x.z)*p,y=x.y+(u.y-x.y)*(1-(1-p)**2);h({x:v+bt(-.03,.03),y,z:b},[0,-.2,0],16767392,m+p*.75,.5,.9,.05)}return m+.75}return{m:r,u:s,lit:c,PALS:l,burst(u,m,{n:x=130,r:g=3,pal:p=l[Math.floor(bt(l.length))],from:v=null,size:b=1.5}={}){let y=v?d(u,m,v):m,C=Math.random()<.22,w=bt(-.9,.9);for(let S=0;S<x;S++){let R=C?bt(-.12,.12):bt(-1,1),_=bt($n),M=Math.sqrt(1-R*R),L=g*2.4*(C?1:Math.random()<.3?bt(.3,.7):bt(.88,1.02)),q=[Math.cos(_)*M*L,R*L+(C?Math.sin(_)*M*L*.75+Math.cos(_)*w*L*.5:0),Math.sin(_)*M*L],D=bt(1.5,2.4),U=b*bt(.85,1.2),Y=p[S%4?0:1];for(let V=0;V<4;V++)h(u,q,Y,y+V*.055,D-V*.1,U*(1-V*.2),.3)}c.add({t:y,c:p[0]}),f()},shape(u,m,x,{hex:g=16765562,hex2:p=16756936,life:v=3.6,size:b=1.25,from:y=null}={}){let C=y?d(u,x,y):x;for(let w of m)h(u,[w[0]*2.4,w[1]*2.4+.05,(w[2]||0)*2.4],Math.random()<.72?g:p,C+bt(.08),v*bt(.85,1.05),b*bt(.85,1.25),.02);c.add({t:C,c:g}),f()},update(u,m){s.uT.value=u;for(let x of c)u>=x.t&&(c.delete(x),m(a.set(x.c)))}}}function hp(i,e,t=900){let n=document.createElement("canvas");n.width=420,n.height=130;let s=n.getContext("2d",{willReadFrequently:!0});s.font="800 128px ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,210,70,400);let r=s.getImageData(0,0,420,130).data,o=[];for(let a=0;a<130;a+=3)for(let c=0;c<420;c+=3)r[(a*420+c)*4+3]>120&&o.push([(c-210)/420*e,(65-a)/420*e,bt(-.1,.1)]);for(let a=o.length-1;a>0;a--){let c=Math.floor(bt(a+1));[o[a],o[c]]=[o[c],o[a]]}return o.slice(0,t)}var fp=(i,e=260)=>Array.from({length:e},(t,n)=>{let s=n/e*$n,r=i/34*(n%5?1:bt(.3,.9));return[16*Math.sin(s)**3*r,(13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s))*r+.1*i,0]});function up(i,e=26){let t=[[.001,.52],[.13,.5],[.21,.42],[.225,.3],[.19,.14],[.145,0]].map(([f,d])=>new ue(f,d)),n=new Qi(t,14),s=n.attributes.position,r=[],o=new we(16762222),a=new we(15225903),c=new we;for(let f=0;f<s.count;f++)c.copy(o).lerp(a,Math.min(1,s.getY(f)/.5)),r.push(c.r,c.g,c.b);n.setAttribute("color",new st(r,3));let l=new yt({vertexColors:!0,side:Ot,toneMapped:!1}),h=[];return{list:h,launch(f,d,u=!1,m=null){if(h.length>=e){let b=h.shift();i.remove(b.g)}let x=new Re,g=Ni(16751178,1.7,.5);g.position.y=.2,x.add(new ie(n,l),g),i.add(x);let p=h.length,v=m||new I((p*.618%1-.5)*9+bt(-.4,.4),4.6+p*.37%1*4.6,-4.5-p*.53%1*7);h.push({g:x,from:f.clone(),to:v,t:u?d-99:d,ph:bt(9),rise:bt(7,9)})},update(f){for(let d of h){let u=Math.min(1,(f-d.t)/d.rise),m=1-(1-u)**2.2,x=Math.min(1,(f-d.t)*1.6);d.g.scale.setScalar(x*.95),d.g.position.set(d.from.x+(d.to.x-d.from.x)*m*m+Math.sin(f*.35+d.ph)*.35*m,d.from.y+(d.to.y-d.from.y)*m+Math.sin(f*.5+d.ph)*.12,d.from.z+(d.to.z-d.from.z)*m*m),d.g.rotation.z=Math.sin(f*.7+d.ph)*.07}}}}var nf=(i=1)=>new zt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uA:{value:i}},vertexShader:"varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n, v; uniform float uA; void main(){ vec3 N = normalize(n); float f = pow(1.-abs(dot(N,normalize(v))), 2.6);
  float s = smoothstep(.965,.99,dot(N, normalize(vec3(-.55,.62,.56)))) + .5*smoothstep(.982,.995,dot(N, normalize(vec3(-.33,.79,.52)))) + .35*smoothstep(.05,.0,abs(length(N.xy-vec2(.1,-.05))-.86))*smoothstep(.1,.7,N.x-N.y*.3);
  gl_FragColor = vec4(mix(vec3(.62,.74,1.), vec3(1.), clamp(s,0.,1.)), clamp(f*.62+s*.6+.02,0.,1.)*uA); }`});var je=(i=0,e=0,t=0)=>new I(i,e,t),gn=(i,e,t)=>i+(e-i)*t,co=i=>Math.min(1,Math.max(0,i)),Jn=i=>(i=co(i),i*i*(3-2*i)),sf=(i,e,t)=>{let n=(e-i)%$n;return n>Math.PI&&(n-=$n),n<-Math.PI&&(n+=$n),i+n*t};async function dp(i,{reduced:e=!1,ver:t=""}={}){var Ef;let n=new Za({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!0});n.debug.checkShaderErrors=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),qd(n),n.toneMappingExposure=.86,n.shadowMap.enabled=!0,n.shadowMap.type=K0;let s=Math.min(devicePixelRatio||1,2),r=Yd(n),o=new Yr,a=new nn(30,1,.1,160),c=Xd();c.image.data.forEach((N,le,z)=>{z[le]=Math.round(70+N*185/255)});let l=(N,le={})=>new Rs({color:N,gradientMap:c,...le}),h=N=>N,f={toon:l,outlined:h},d=new ac(6254808,3812444,.72),u=new Ps(9677055,1.15),m=new Ps(16759178,.62),x=new Ps(16777215,0);u.position.set(-7,11,4),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.normalBias=.03,u.shadow.radius=5,Object.assign(u.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:30}),m.position.set(4,3.2,8),x.position.set(0,9,3),o.add(d,u,m,x);let g=op(),p=cp(e?160:420),v=lp();o.add(g.g,p.m,v.m);let b=new Re;o.add(b);let y=(N,le=1)=>(N.onBeforeCompile=z=>{z.vertexShader=`varying vec3 vWN; varying vec3 vWP;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWN = normalize(mat3(modelMatrix) * objectNormal); vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`),z.fragmentShader=`varying vec3 vWN; varying vec3 vWP;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{ float n = sin(vWP.x*9.+vWP.y*5.)*sin(vWP.z*8.-vWP.x*3.)*.10; float s = smoothstep(.42,.66,normalize(vWN).y+n) * ${le.toFixed(2)}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.60,.67,.90), s); }`)},N.customProgramCacheKey=()=>"snowy"+le,N),C=je(10.5,0,-19),w={value:99},S=N=>{let le=Jd(N),z=le.geo.attributes.color,Ve=le.geo.attributes.snowable,ze=le.geo.attributes.position,it=new we(12174566),ut=new we;for(let Je=0;Je<z.count;Je++){ut.fromBufferAttribute(z,Je);let Ut=ze.getY(Je);ut.lerp(it,Math.max(Ve.getX(Je)*.94,Ut>Kt+.12?.72:0)),z.setXYZ(Je,ut.r,ut.g,ut.b)}let ce=l(16777215,{vertexColors:!0});ce.onBeforeCompile=Je=>{Je.uniforms.uCut=w,Je.vertexShader=`varying float vR;
`+Je.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR = length(transformed.xz);`),Je.fragmentShader=`varying float vR; uniform float uCut;
`+Je.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (vR > uCut) discard;`)};let G=new ie(le.geo,ce);return G.receiveShadow=!0,le.m=G,le},R=S({R0:3.3,seed:3,wob:.1,slope:[1.1,.4],beach:[.6,.2],rMax:7,segs:120}),_=S({R0:1.7,seed:8,wob:.12,slope:[.9,.4],beach:[.5,.2],rMax:5,segs:80});_.m.position.copy(C),b.add(R.m,_.m);let M=ap(Kt,[{x:0,z:0,shoreR:R.shoreR},{x:C.x,z:C.z,shoreR:_.shoreR}]);b.add(M.m);let L=(N,le)=>R.height(Math.hypot(N,le),Math.atan2(le,N)),[q]=await Promise.all([Vd(["cabin","pine","bush_a","rock_a","stump"],t),Cd(t)]),D=y(l(16777215,{vertexColors:!0})),U=new Re;U.position.copy(C),b.add(U);let Y=(N,le,z,Ve,ze=0,it=b,ut=null)=>{let ce=new ie(q[N],D);return ce.position.set(le,ut!=null?ut:(it===b?L(le,z):0)-.02,z),ce.scale.setScalar(Ve),ce.rotation.y=ze,ce.castShadow=ce.receiveShadow=!0,it.add(ce),ce},V=new Re;V.position.set(-1.45,-.02,-1.35),V.rotation.y=.32,V.scale.setScalar(1.5),b.add(V),Y("cabin",0,0,1,0,V,.02);let he=new yt({color:16757854}),K=[];for(let[N,le,z,Ve]of[[.22,.48,.42,0],[.51,.48,0,Math.PI/2]]){let ze=new ie(new rn(.18,.18,.04),he),it=Ni(16754768,.95,.55);ze.position.set(N,le,z),ze.rotation.y=Ve,it.position.set(N+(Ve?.1:0),le,z+(Ve?0:.1)),V.add(ze,it),K.push(it)}let de=new Ti(16748608,3,4.6,1.6);de.position.set(-.15,.7,1.05),V.add(de);for(let[N,le,z]of[[-2.95,-.7,1],[-2.5,-2.1,1.35],[.15,-2.75,1.5],[1.15,-2.35,1.15],[2.65,-1.4,.95]])Y("pine",N,le,z,N*7);Y("bush_a",-2.75,.45,.8,1),Y("bush_a",.35,-1.55,.75,2),Y("rock_a",3,.3,.26,1),Y("rock_a",-3.1,1.3,.3,2),Y("rock_a",-2.2,2.9,.22,4);let ve=Y("pine",1.85,-1.15,1.65,.6),Te=[],We=46,lt=[16761933,16740238,8376575,10350760,16753500];for(let N=0;N<We;N++){let le=N/We,z=le*5.2*$n,Ve=.5+le*1.1,ze=(1.68-Ve)*.43+.05,it=new ie(Te.geo||(Te.geo=new Ke(.026,8,6)),new yt({color:lt[N%5]}));it.position.set(Math.cos(z)*ze,Ve,Math.sin(z)*ze),it.userData.c=new we(lt[N%5]),ve.add(it),Te.push(it)}let oe=new ie((()=>{let N=new _n;for(let le=0;le<10;le++){let z=le/10*$n+Math.PI/2,Ve=le%2?.055:.125;N[le?"lineTo":"moveTo"](Math.cos(z)*Ve,Math.sin(z)*Ve)}return new Di(N,{depth:.03,bevelSize:.012,bevelThickness:.012,bevelSegments:2})})(),new yt({color:16766826}));oe.position.y=1.76,ve.add(oe);let pe=Ni(16762976,.9,.5);pe.position.y=1.76,ve.add(pe);let Le=.35,Me=.35;Y("pine",-.75,-.7,1.1,1,U),Y("pine",.7,-.95,.85,3,U),Y("rock_a",1.25,.2,.25,1,U),Y("stump",.16,.66,1.25,0,U);let Ge=new Re;Ge.add(new ie(new rn(.44,.025,.3),l(13225694)));let $e=new ie(new rn(.44,.3,.02),l(14672880));$e.position.set(0,.14,.18),$e.rotation.x=.3,Ge.add($e);let Xe=new _i(new ai({map:Jo,transparent:!0}));Xe.scale.setScalar(.13),Xe.position.set(0,.15,.24),Ge.add(Xe),Ge.position.set(.16,.3,.72),U.add(Ge);let mt=new Ti(9422079,.7,2.2,1.4);mt.position.set(.16,.62,.62),U.add(mt);let fe=Ni(16756832,1.6,.5);fe.position.set(-.55,.95,.35);let ge=new Ti(16750664,1.5,4,1.5);ge.position.set(-.55,1.1,.7),U.add(fe,ge);let P=new ie(new cn(.025,.03,.95,8),l(7031354));P.position.set(-.55,.47,.35);let Ue=new ie(new Ke(.085,14,10),he);Ue.position.set(-.55,.95,.35),U.add(P,Ue);let me=Array.from({length:5},(N,le)=>{let z=Ni(12567782,.3,.2);return z.material.blending=bs,z.userData.p=le/5,b.add(z),z}),Ie=je(.28,1.56,-.12).multiplyScalar(1.5).applyAxisAngle(je(0,1,0),.32).add(V.position),xe=new Re,Qe=l(15224938),Ce=l(16765565),A=new Re,E=(N,le,z,Ve,ze=0,it=0,ut=0)=>{let ce=new ie(new rn(N,le,z),Ve);return ce.position.set(it,ze,ut),ce.castShadow=ce.receiveShadow=!0,ce};xe.add(E(.62,.48,.62,Qe,.24),E(.13,.485,.635,Ce,.243),E(.635,.485,.13,Ce,.243)),A.add(E(.7,.13,.7,Qe,.065),E(.135,.136,.712,Ce,.068),E(.712,.136,.135,Ce,.068));for(let N of[-1,1]){let le=new ie(new Yt(.1,.034,10,22),Ce);le.scale.set(1.25,.9,1),le.position.set(N*.115,.2,0),le.rotation.set(0,N*.35,N*.55),le.castShadow=!0,A.add(le)}A.add(E(.09,.09,.09,Ce,.16)),A.position.y=.47,xe.add(A),xe.position.set(.72,0,1.5),xe.rotation.y=-.3,b.add(xe);let k=new ie(new cn(.5,.25,1.9,24,1,!0),new zt({transparent:!0,depthWrite:!1,side:Ot,blending:Wn,toneMapped:!1,uniforms:{a:{value:0}},vertexShader:"varying float y; void main(){ y = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying float y; uniform float a; void main(){ gl_FragColor = vec4(1.,.82,.5, a*(1.-y)*(1.-y)*(1.-y)*.5); }"}));k.position.y=1.4,xe.add(k);let se=new Ti(16760944,0,4,1.4);se.position.y=.9,xe.add(se);let ae=new Re;{let N=l(16774114,{side:Ot,emissive:7031344});ae.add(new ie(new Mi(.5,.34),N));let le=new ie(new St().setFromPoints([je(-.25,.17,.006),je(0,-.03,.012),je(.25,.17,.006)]).setIndex([0,1,2]),new yt({color:15646106}));ae.add(le);let z=new _i(new ai({map:Jo}));z.scale.setScalar(.13),z.position.set(0,-.02,.03),ae.add(z),ae.visible=!1,b.add(ae)}let Q=new Re;Q.position.set(1.72,0,1.28);{let N=new ie(new cn(.2,.25,.13,24),l(9067068));N.position.y=.065;let le=new ie(new Ke(.115,16,8,0,$n,0,1.5),l(15857151));le.position.y=.11,le.scale.y=.5;let z=new ie(q.pine,D);z.scale.setScalar(.125),z.position.set(.02,.15,0);let Ve=new ie(new Ke(.235,28,20),nf());Ve.position.y=.31,Ve.renderOrder=7,N.castShadow=!0;let ze=Ni(11065599,1.3,0);ze.position.y=.32,Q.add(N,le,z,Ve,ze),Q.userData={gl:ze}}b.add(Q);let O=!1,Z=!1,re=6.1,_e=new Re;{let N=new ie(new Ke(re,64,48),nf());N.position.y=1.1,N.renderOrder=8;let le=l(10115636,{emissive:4857874}),z=[[0,-3.2],[6.15,-3.2],[6.3,-3.05],[6.22,-2.75],[5.8,-2.5],[5.72,-1.45],[5.9,-1.2],[5.86,-.98],[5.62,-.86]].map(([G,Je])=>new ue(G,Je)),Ve=new ie(new Qi(z,72),le);Ve.material.side=Ot;let ze=new ie(new Yt(5.72,.09,10,80),l(16765565,{emissive:6964248}));ze.rotation.x=Math.PI/2,ze.position.y=-.88;let it=new Re,ut=new _i(new ai({map:Jo}));ut.scale.setScalar(.85),ut.position.set(0,-1.95,6.1),it.add(ut);let ce=new ie(new mn(26,48),new zt({transparent:!0,toneMapped:!1,uniforms:{uA:{value:1}},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 p; uniform float uA; void main(){ float r = length(p); vec3 c = mix(vec3(.34,.17,.13), vec3(.15,.075,.095), smoothstep(4.,19.,r)); c *= 1.-.55*smoothstep(7.5,4.4,r); c *= .94+.06*sin(p.y*5.+sin(p.x*.6)*1.5); gl_FragColor = vec4(c, smoothstep(26.,15.,r)*uA); }"}));ce.rotation.x=-Math.PI/2,ce.position.y=-3.2,ce.renderOrder=-6,_e.add(ce,Ve,ze,it,N),_e.visible=!1,b.add(_e)}let ne=(N,le)=>(N.root.scale.setScalar(le),N.root.traverse(z=>{z.isMesh&&!z.material.transparent&&(z.castShadow=!0)}),{m:N,s:le,to:null,speed:1.5,face:0,act:"idle",t0:0,look:null,hopY:0,blink:2,seat:null,done:null}),$=ne(Ld(f),.7),J=ne(Ud(f),.86),et=Gd($.m,"crown",f);b.add($.m.root,J.m.root);let Ee={root:new Re};{let N=ip(f).root.children[0].children[0],le=N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone(),z=le.attributes.position,Ve=z.count,ze=new Map,it=[],ut=[],ce=Rt=>{for(;it[Rt]!==Rt;)Rt=it[Rt]=it[it[Rt]];return Rt},G=[];for(let Rt=0;Rt<Ve;Rt++){let cr=[z.getX(Rt),z.getY(Rt),z.getZ(Rt)].map(Up=>Math.round(Up*2e3)).join();ze.has(cr)||(ze.set(cr,it.length),it.push(it.length)),G.push(ze.get(cr))}for(let Rt=0;Rt<Ve;Rt+=3)it[ce(G[Rt])]=ce(G[Rt+1]),it[ce(G[Rt+1])]=ce(G[Rt+2]);for(let Rt=0;Rt<Ve;Rt++){let cr=ce(G[Rt]);ut[cr]=Math.max((Ef=ut[cr])!=null?Ef:-9,z.getY(Rt))}let Je=[];for(let Rt=0;Rt<Ve;Rt+=3)ut[ce(G[Rt])]<.3&&Je.push(Rt,Rt+1,Rt+2);le.setIndex(Je);let Ut=new ie(le,N.material);Ut.scale.set(2.5,2.3,3.3),Ut.castShadow=!0,Ee.root.add(Ut);let ar=new ie(new cn(.02,.026,.72,8),l(8015157));ar.position.set(-.98,.76,0);let vn=new ie(new Ke(.085,14,10),new yt({color:16761962})),ls=Ni(16754768,1.2,.5),Fs=new Ti(16752720,.9,3,1.5);for(let Rt of[vn,ls,Fs])Rt.position.set(-.98,1.16,0);Ee.root.add(ar,vn,ls,Fs),b.add(Ee.root)}let rt=.52,nt=je(Math.cos(rt),0,Math.sin(rt)),ht=R.shoreR(rt),H=nt.clone().multiplyScalar(ht+.98).setY(Kt+.03),Ae=nt.clone().multiplyScalar(ht-.62),j=new Nn([je(C.x-2.9,Kt+.03,C.z+3),je(6.6,Kt+.03,-11.5),je(8.6,Kt+.03,-5),je(8.9,Kt+.03,1.2),nt.clone().multiplyScalar(ht+2.6).setY(Kt+.03),H],!1,"centripetal"),ee={q:0,on:!1,t0:0},Se=je(1.2,0,1.95),De=je(-.2,0,1.62),at=je(C.x+.16,0,C.z+.02),Dt=je(2.1,0,1.2),Xt=je(.62,0,1.5),Et=[],ln=(N,le,z={})=>{let Ve=Et.find(ze=>!ze.visible);if(!Ve){if(Et.length>90)return;Ve=new _i(new ai({transparent:!0,depthWrite:!1})),Ve.renderOrder=7,Et.push(Ve),b.add(Ve)}Ve.material.map=N,Ve.material.needsUpdate=!0,Ve.visible=!0,Ve.userData={t0:te,at:le.clone(),dx:bt(-.3,.3),dz:bt(-.1,.25),life:1.5,size:.2,up:.8,...z}},Ln=N=>N.m.head.getWorldPosition(je()).add(je(0,.34,0)),hn=(N,le=6)=>{for(let z=0;z<le;z++)ke(z*.13,()=>ln(Jo,Ln(N).add(je(bt(-.25,.25),0,.15)),{size:bt(.14,.26)}))},te=0,ye=0,Pe=[],Oe=[],ke=(N,le)=>Pe.push({t:te+N,fn:le,seq:ye}),He=(N,le,z)=>{N.act!==le&&(N.act=le,N.t0=te),z!==void 0&&(N.face=z)},On=(N,le,z=1.6,Ve=null)=>{N.to=le.clone(),N.speed=z,N.done=Ve},Ai=(N,le)=>Math.atan2(le.x-N.m.root.position.x,le.z-N.m.root.position.z),as={open:{at:je(.18,.95,1),w:3.1,h:2.5,az:.12,el:.1},cat:{at:je(0,.85,1.2),w:3,h:2.35,az:-.12,el:.12},sky:{at:je(.1,2.75,0),w:6.2,h:6.2,az:.03,el:-.02},his:{at:je(C.x+.1,.85,C.z+.2),w:3.2,h:2.5,az:-.32,el:.13},nap:{at:je(-.25,.5,1.5),w:2.4,h:1.75,az:.08,el:.24},both:{at:je(.25,.8,1.45),w:2.9,h:2.2,az:.06,el:.11},near:{at:je(.2,.78,1.5),w:2.3,h:1.85,az:-.14,el:.08},home:{at:je(.1,1.15,.1),w:5.2,h:3.7,az:.2,el:.17},wide:{at:je(.3,1.7,0),w:8.2,h:6.4,az:.12,el:.16},list:{at:je(.15,3.2,0),w:6.4,h:7.4,az:-.05,el:.03},globe:{at:je(0,.1,0),w:13.4,h:12.8,az:.16,el:.15}},en={at:as.open.at.clone(),w:5.5,h:5,az:.5,el:.3},$t={...as.open},ho=1.6,Vt=(N,le=1.6,z={})=>{$t={...as[N],...z},ho=le,B=null},T=()=>{en.at.copy($t.at);for(let N of["w","h","az","el"])en[N]=$t[N]},B=null,W=1,X=1,F={l:0,r:0,t:0,b:0},be={l:0,r:0,t:0,b:0};function Be(N){let le=1-Math.exp(-N*ho),z=1-Math.exp(-N*3.2);B&&B(),en.at.lerp($t.at,le);for(let Je of["w","h","az","el"])en[Je]=gn(en[Je],$t[Je],le);for(let Je in be)be[Je]=gn(be[Je],F[Je],z);let Ve=Math.max(.2,1-be.l-be.r),ze=Math.max(.2,1-be.t-be.b),it=Math.tan(a.fov*Math.PI/360),ut=Math.max(en.h/ze/(2*it),en.w/Ve/(2*it*a.aspect)),ce=en.az+(e?0:Math.sin(te*.13)*.05),G=en.el+(e?0:Math.sin(te*.17)*.012);a.position.set(en.at.x+Math.sin(ce)*Math.cos(G)*ut,en.at.y+Math.sin(G)*ut,en.at.z+Math.cos(ce)*Math.cos(G)*ut),a.position.y=Math.max(a.position.y,.25),a.lookAt(en.at),a.setViewOffset(W,X,W*(be.r-be.l)/2,X*(be.b-be.t)/2,W,X),p.u.uC.value.copy(en.at).lerp(a.position,.45)}function qe(N,le,z,Ve){let ze=N.m,it=z-N.t0,ut=N===$,ce=1-Math.exp(-Ve*9),G={y:0,rx:0,ry:0,rz:Math.sin(z*1.7+(ut?0:2))*.035,sy:1+Math.sin(z*3.2)*.012,arms:[[.25,0],[.25,0]],hx:0,hz:Math.sin(z*.8)*.05,hy:Math.sin(z*.45+(ut?0:1))*.18,eyes:"open",blush:.5,tail:2},Je=(vn,ls)=>{let Fs=it%vn/.45;return Fs<1?Math.sin(Fs*Math.PI)*ls:0};switch(N.act){case"wait":G.y=Je(2.6,.14),G.hy=.35+Math.sin(z)*.15,G.arms=[[.5,-.5],[.5,-.5]],G.tail=5;break;case"cheer":G.y=Je(.62,.3),G.arms=[[2.5+Math.sin(z*12)*.2,0],[2.5-Math.sin(z*12)*.2,0]],G.eyes="happy",G.blush=.9,G.hx=-.12,G.tail=8;break;case"up":G.hx=-.34,G.eyes="wide",G.arms=[[.5,-.7],[.5,-.7]],G.blush=.8;break;case"wave":G.arms[1]=[2.45+Math.sin(z*9)*.35,0],G.eyes="happy",G.hz=.1,G.tail=6;break;case"type":{G.rx=.1,G.hx=.12+Math.sin(z*2)*.03;let vn=z*15;G.arms=[[.35,-1.25+Math.sin(vn)*.16],[.35,-1.25-Math.sin(vn)*.16]],G.hy=Math.sin(z*.9)*.12;break}case"nap":G.rz=Math.PI/2-.06,G.y=.43+Math.sin(z*1.5)*.012,G.sy=1+Math.sin(z*1.5)*.018,G.arms=[[.4,-1.1],[.5,-.9]],G.hz=.05,G.hy=0,G.eyes="sleep",G.blush=.75,G.tail=.6;break;case"miss":G.arms=[[.7,-1],[.7,-1]],G.eyes="wide",G.y=Je(1.3,.12),G.tail=6;break;case"hug":G.rx=.14,G.arms=[[1.25,-1],[1.25,-1]],G.eyes="happy",G.blush=1,G.sy=1+Math.sin(z*5)*.012,G.hy=0;break;case"posA":G.arms=ut?[[.3,0],[2.5,0]]:[[2.5,0],[.3,0]],G.hz=ut?.16:-.16,G.eyes="happy",G.rz=ut?.07:-.07,G.hy=0,G.blush=.9;break;case"posB":G.y=Je(.9,.24),G.arms=[[2.4,0],[2.4,0]],G.eyes="happy",G.hy=0;break;case"pat":G.arms[ut?1:0]=[1.95,-.75+Math.sin(z*7)*.2],G.rx=.06,G.eyes="happy",G.hx=.12,G.hy=0;break;case"petted":G.hx=.14,G.hz=Math.sin(z*7)*.05,G.eyes="happy",G.blush=1,G.sy=.97+Math.sin(z*7)*.012,G.hy=0,G.tail=4;break;case"lean":G.rz=(ut?-1:1)*(.13+Math.sin(z*1.1)*.012),G.hz=(ut?-1:1)*.2,G.eyes="sleep",G.blush=.95,G.hy=0,G.arms=[[.3,-.35],[.3,-.35]],G.sy=1+Math.sin(z*1.5)*.014;break;case"kiss":{let vn=co(it/.5);G.rx=.2*vn,G.eyes="happy",G.blush=1,G.arms=[[.7,-.9],[.7,-.9]],G.hy=0;break}case"leap":G.arms=[[2.3,0],[2.3,0]],G.eyes="happy",G.hx=-.1;break;case"run":G.arms=[[1.3,-.9],[1.3,-.9]],G.eyes="happy",G.hx=-.05,G.hy=0;break;case"row":G.arms=[[.5,-.9],[.5,-.9]],G.eyes="happy",G.hx=-.05;break}if(N.look){let vn=ze.body.worldToLocal(N.look.clone());G.hy=Math.max(-.8,Math.min(.8,Math.atan2(vn.x,vn.z)))}let Ut=ze.body;Ut.position.y=gn(Ut.position.y,G.y,N.act==="cheer"||N.act==="posB"?1:ce),Ut.rotation.x=gn(Ut.rotation.x,G.rx,ce),Ut.rotation.z=gn(Ut.rotation.z,G.rz,ce),Ut.scale.y=gn(Ut.scale.y,G.sy,ce),ze.arms.forEach((vn,ls)=>{let Fs=ls?1:-1;vn.rotation.z=gn(vn.rotation.z,Fs*G.arms[ls][0],ce),vn.rotation.x=gn(vn.rotation.x,G.arms[ls][1],ce)}),ze.head.rotation.y=gn(ze.head.rotation.y,G.hy,ce*.6),ze.head.rotation.x=gn(ze.head.rotation.x,G.hx,ce),ze.head.rotation.z=gn(ze.head.rotation.z,G.hz,ce);let ar=G.eyes;ar==="open"&&z>N.blink&&(ar="sleep",z>N.blink+.13&&(N.blink=z+bt(2,5))),ze.setEyes(ar),ze.blushMat&&(ze.blushMat.opacity=gn(ze.blushMat.opacity,G.blush,ce)),ze.tail&&(ze.tail.rotation.y=Math.sin(z*G.tail)*.3),ut&&(ze.cap.visible=N.act==="nap",et.root.visible=N.act!=="nap"&&Ye,ze.bubble.visible=N.act==="nap",ze.bubble.visible&&ze.bubble.scale.setScalar(.4+Math.sin(z*.45%1*Math.PI)*1.1))}let Ye=!1;function ct(N,le){let z=N.m.root;if(N.seat){N.seat(z);return}if(N.to){let ze=N.to.x-z.position.x,it=N.to.z-z.position.z,ut=Math.hypot(ze,it),ce=Math.min(ut,N.speed*le);if(ut<.02){N.to=null;let G=N.done;N.done=null,G&&G()}else z.position.x+=ze/ut*ce,z.position.z+=it/ut*ce,z.rotation.y=sf(z.rotation.y,Math.atan2(ze,it),1-Math.exp(-le*9))}else z.rotation.y=sf(z.rotation.y,N.face,1-Math.exp(-le*7));let Ve=z.position.z<-12;z.position.y=Ve?0:L(z.position.x,z.position.z)}let ft=(N,le,z=0)=>{N.seat=null,N.to=null,N.done=null,N.m.root.position.copy(le),N.face=z,N.m.root.rotation.y=z};function Fe(N=.47,le=.16,z=1.5){N=Math.max(N,.43),ee.done||(ee={q:1,on:!1,done:!0},ft(J,je(le+N,0,z))),J.seat=null,xe.visible=!1,$.look=J.look=null,On($,je(le-N,0,z),2.4),On(J,je(le+N,0,z),2.4),$.face=J.face=0}function gt(N=5,le={}){for(let z=0;z<N;z++)ke(z*bt(.35,.6),()=>{let Ve=Math.min(5.5,2.2+2.6*(W/X)),ze=bt(-12,-7),it=(z%2?1:-1)*bt(.3,Ve);v.burst(je(it,bt(5.2,8.6),ze),te,{from:je(it*.8,Kt,ze),r:bt(2,3.1),...le}),dt("fw")})}let At=(N,le=9)=>je($t.at.x-Math.sin($t.az)*le,N,$t.at.z-Math.cos($t.az)*le),Nt=hp("2027",7.4),yn=fp(4.4),dt=()=>{},Ze={open(){Vt("open",1.3),ft($,De,.3),He($,"wait",.3),ft(J,at,0),He(J,"type")},unwrap(){Vt("open",2,{w:3,h:2.6}),He($,"up",.35),xe.userData.open=te,dt("open"),ke(.35,()=>v.burst(je(.72,1,1.5),te,{n:120,r:1.3,size:.55,pal:[16765562,16756936]})),ke(.3,()=>{ae.visible=!0,ae.userData.t0=te}),ke(1.2,()=>gt(2))},hello(){ae.visible=!1,Vt("cat"),Ye=!0,dt("pop"),He($,"wave",0),Et.length<30&&hn($,3),xe.userData.gone=te},cheer(){Vt("sky",1.4),He($,"cheer",0),gt(8),ke(5,()=>He($,"up"))},made(){Vt("his",.95),He(J,"type",0),ke(3.2,()=>{He(J,"wave"),hn(J,4)}),ke(7.5,()=>He(J,"type")),He($,"idle",0)},nap(){Vt("nap",1.5),He($,"nap",0),$.to=null,ee.done||(ft(J,at,0),He(J,"type"))},sail(){if(ee.done)return Ze.near();ee={q:0,on:!0,t0:te,dur:10.5},J.to=null,J.seat=le=>{let z=Ee.root.position,Ve=Math.cos(Ee.root.rotation.y),ze=Math.sin(Ee.root.rotation.y);le.position.set(z.x-Ve*.16,z.y+.2,z.z+ze*.16),le.rotation.y=Ee.root.rotation.y+Math.PI/2},He(J,"row"),He($,"miss"),On($,je(Se.x-.25,0,Se.z),1.4),$.face=1,dt("sail"),$t={...as.his},ho=5;let N=!0;B=()=>{let le=ee.q,z=Ee.root.position,Ve=Jn((le-.55)/.4);$t.at=je(z.x,.35,z.z).lerp(je(3.5,.5,1.75),Ve),$t.w=gn(3.7,6,Ve),$t.at.x=Math.max($t.at.x,z.x-$t.w*.25),$t.h=gn(2.9,3.3,Ve),$t.el=gn(.17,.2,Ve),$t.az=gn(.5,.06,Jn((le-.35)/.55)),N&&(N=!1,T())},ke(10.5,()=>{let le=J.m.root,z=le.position.clone(),Ve=Ae.clone().setY(L(Ae.x,Ae.z)),ze=te;ee.on=!1,ee.done=!0,He(J,"leap"),dt("pop"),$.look=null,J.seat=it=>{let ut=co((te-ze)/.75);it.position.lerpVectors(z,Ve,ut),it.position.y+=Math.sin(ut*Math.PI)*.75,it.rotation.y=sf(it.rotation.y,Math.atan2(Se.x-Ve.x,Se.z-Ve.z),.15),ut>=1&&(J.seat=null,B=null,Vt("near",1.1,{at:je(Se.x,.8,Se.z),w:2.9,h:2.1,az:.02}),He(J,"run"),On(J,je(Se.x+.45,0,Se.z+.02),2.3,()=>{He($,"hug",1.25),He(J,"hug",-1.35),dt("pop"),hn($,7),hn(J,5),gt(3)}),On($,je(Se.x-.43,0,Se.z),1.5),$.face=1.25)}})},near(){Fe(),Vt("near"),He($,"hug",1.3),He(J,"hug",-1.3),hn($,5)},photo(){Fe(.45),Vt("both",1.8),He($,"posA",.06),He(J,"posA",-.06),ke(2.3,()=>vf()),ke(3.6,()=>{He($,"posB"),He(J,"posB")}),ke(4.75,()=>vf()),ke(6,()=>{He($,"idle"),He(J,"idle")})},home(){Fe(.5,.15,1.2),Vt("home",1.1),Me=1,He($,"idle",-2.5),He(J,"idle",2.7),dt("glow"),ke(4.2,()=>{$.face=.9,J.face=-.9,He($,"hug"),He(J,"idle"),hn(J,4)})},stars(){Fe(.46,.15,1.4),Vt("sky",1,{h:7,at:je(0,3.1,0)}),He($,"up",-2.9),He(J,"up",2.9),Ci=te+.9,ke(.8,()=>Jt.position.copy(At(6.1)));for(let N=0;N<5;N++)ke(.6+N*1.3,()=>zn())},pat(){Fe(.43,.2,1.55),Vt("near",1.5),He($,"petted",.35),He(J,"pat",-.75),hn($,9),ke(2.4,()=>hn($,6))},quiet(){Fe(.34,.15,1.5),Vt("both",.8),He($,"idle",.12),He(J,"idle",-.12),dt("soft")},together(){Fe(.31,.15,1.5),Vt("home",.35,{w:4.4,h:3}),He($,"lean",0),He(J,"lean",0)},year(){Fe(.42),Vt("sky",1.5,{at:je(0,3.2,0),w:7.6,h:7}),He($,"cheer",0),He(J,"cheer",0),ke(.5,()=>jn()),ke(3.4,()=>gt(6,{r:2}))},love(){Fe(.33,.15,1.55),Vt("near",1.6),He($,"kiss",.8),He(J,"petted",-1.1),hn($,9),hn(J,9),ke(.9,()=>{v.shape(At(6.4),yn,te,{hex:16740241,hex2:16761556,from:je(0,Kt,-9)}),dt("fw")}),ke(4,()=>{He($,"idle",.1),He(J,"idle",-.1)})},list(){Fe(.42,.15,1.5),Vt("list",1.1),He($,"idle",0),He(J,"idle",0),Me=1,O=!0},end(){Fe(.52,.15,1.5),Vt("both",1.2,{w:3.5,h:2.7}),He($,"petted",.7),He(J,"wave",-.5),O=!0,Me=1},yes(){Fe(.42),Vt("sky",1.3,{at:je(0,3.1,0),w:7.6,h:6.9}),He($,"cheer",0),He(J,"cheer",0),ke(.3,()=>jn()),ke(3.2,()=>gt(4)),ke(6.4,()=>gt(8)),hn($,9),ke(4.9,()=>{v.shape(At(6.2),yn,te,{hex:16740241,hex2:16761556,from:je(0,Kt,-9)})}),ke(9,()=>{Vt("home",.5,{w:4.6,h:3.4}),He($,"lean",0),He(J,"lean",0),Fe(.31,.15,1.5),Z=!0})},cozy(){Fe(.31,.15,1.5),Vt("home",.8,{w:4.6,h:3.4}),He($,"lean",0),He(J,"lean",0),gt(3)},egg(){Vt("globe",.85),wn=1,He($,"wave",0),He(J,"wave",0),dt("soft")},eggOut(){wn=0}};function jn(){v.shape(At(6.5),Nt,te,{life:4.6,size:1.05,from:je(0,Kt,-9)}),dt("fw")}let ot=0,wn=0,Ci=-99,Jt=new Re,Ui=Array.from({length:11},(N,le)=>{let z=le/11*$n;return je(16*Math.sin(z)**3*.1,(13*Math.cos(z)-5*Math.cos(2*z)-2*Math.cos(3*z)-Math.cos(4*z))*.1,0)}),Pt=new Ts(new St().setFromPoints([...Ui,Ui[0]]),new js({color:13623551,transparent:!0,opacity:0,toneMapped:!1})),Qn=Ui.map(N=>{let le=Ni(15397631,.6,0);return le.position.copy(N),Jt.add(le),le});Jt.add(Pt),Jt.position.set(0,6.1,-9),o.add(Jt);let cs=Array.from({length:4},()=>{let N=new ie(new Mi(3.4,.05),new zt({transparent:!0,depthWrite:!1,blending:Wn,toneMapped:!1,uniforms:{a:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform float a; void main(){ gl_FragColor=vec4(1.,.96,.88, a*v.x*v.x*smoothstep(1.,.0,abs(v.y-.5)*2.)); }"}));return N.visible=!1,o.add(N),N});function zn(){let N=cs.find(Ve=>!Ve.visible);if(!N)return;N.visible=!0;let le=bt(-9,-1),z=bt(8,12.5);N.userData={t0:te,x:le,y:z},N.rotation.z=-.5}let ei=up(b),Fi=null,or=null,Xc=0;function vf(){dt("snap"),Xc=1}let bf=new hc,Hp=!0,ta=0,qc=0;function Mf(N,le=!1){te+=N,qc++;for(let ce=Pe.length-1;ce>=0;ce--)Pe[ce].seq!==ye&&Pe.splice(ce,1);for(let ce of Pe.filter(G=>te>=G.t))Pe.splice(Pe.indexOf(ce),1),ce.fn();let z=te;g.update(z),M.update(z),p.u.uT.value=z,v.update(z,ce=>{x.color.copy(ce),x.intensity=1.1,g.u.uFlash.value.copy(ce),M.u.uF.value.copy(ce)}),x.intensity*=Math.exp(-N*3.2);{let ce=ee.on?Jn(ee.q=co((z-ee.t0)/ee.dur))*.999:ee.done?.999:0,G=j.getTangentAt(ce),Je=Ee.root;if(Je.position.copy(j.getPointAt(ce)),Je.position.y+=Math.sin(z*1.6)*.025,Je.rotation.order="YXZ",Je.rotation.set(Math.sin(z*1.1)*.035,-Math.atan2(G.z,G.x),Math.sin(z*1.4)*.03+(ee.done?.05:0)),ee.on&&ee.q>.04&&ee.q<.96&&Math.floor(z*9)!==Math.floor((z-N)*9))for(let Ut of[-1,1])ln(tf,je(Je.position.x-G.x*1-G.z*Ut*.28,Kt+.05,Je.position.z-G.z*1+G.x*Ut*.28),{size:.5,up:0,life:1.9,dx:-G.z*Ut*.5,dz:G.x*Ut*.5,a:.42,flat:!0})}ct($,N),ct(J,N),Id(z,N),qe($,J,z,N),qe(J,$,z,N),$.act==="nap"&&Math.floor(z*1.1)!==Math.floor((z-N)*1.1)&&ln(rp,Ln($).add(je(-.1,-.1,.2)),{size:.24,up:.9,life:2.4,dx:.35,dz:0});for(let ce of Et){if(!ce.visible)continue;let G=ce.userData,Je=(z-G.t0)/G.life;if(Je>=1){ce.visible=!1;continue}ce.position.set(G.at.x+G.dx*Je+Math.sin(Je*9+G.dx*20)*.03,G.at.y+G.up*Je,G.at.z+G.dz*Je),ce.material.opacity=Math.min(1,Je*8)*(1-Je*Je)*(G.a||1),G.flat?ce.scale.set(G.size*(.6+Je*1.4),G.size*(.16+Je*.3),1):ce.scale.setScalar(G.size*(.5+Math.min(1,Je*5)*.5))}let Ve=xe.userData.open,ze=xe.userData.gone;if(Ve){let ce=z-Ve;xe.rotation.z=0,A.position.set(ce*.5,.47+ce*2.6-ce*ce*1.9,-ce*.3),A.rotation.set(-ce*2,0,-ce*3),A.visible=ce<1.7,k.material.uniforms.a.value=Jn(ce*4)*(ze?1-Jn((z-ze)*1.2):1),se.intensity=3*k.material.uniforms.a.value,ze&&z-ze>1&&xe.scale.setScalar(Math.max(.001,1-Jn((z-ze-1)*2)))}else{let ce=z%2.6/.5,G=ce<1?Math.sin(ce*Math.PI*4)*(1-ce):0;xe.rotation.z=G*.07,A.position.y=.47+Math.abs(G)*.05,se.intensity=.5+Math.sin(z*3)*.2}if(ae.visible){let ce=Math.min(1,(z-ae.userData.t0)/1.5),G=Jn(ce);ae.position.set(.72,.5,1.5).lerp(je().lerpVectors(a.position,en.at,.45),G*G),ae.position.y+=Math.sin(ce*Math.PI)*.5,ae.quaternion.copy(a.quaternion),ae.rotateZ(Math.sin(ce*7)*.25*(1-ce)),ae.rotateY((1-G)*5),ae.scale.setScalar(.5+G*1.1)}Le=gn(Le,Me,1-Math.exp(-N*.9)),Te.forEach((ce,G)=>{let Je=G/We<Le*1.05?.72+.5*Math.sin(z*2.4+G*1.9):.12;ce.material.color.copy(ce.userData.c).multiplyScalar(Math.max(.1,Je))}),pe.material.opacity=.18+.4*Le+Math.sin(z*2)*.05,K.forEach((ce,G)=>{ce.material.opacity=.38+.24*Le+Math.sin(z*3.1+G)*.03}),de.intensity=2.2+2.2*Le;for(let ce of me){let G=(z*.13+ce.userData.p)%1;ce.position.set(Ie.x+Math.sin(G*5+1)*.1+G*.5,Ie.y+G*1.5,Ie.z),ce.scale.setScalar(.25+G*.7),ce.material.opacity=Math.sin(G*Math.PI)*.2}mt.intensity=.7+Math.sin(z*7)*.1,ei.update(z);{let ce=z-Ci,G=Ci>0&&ce>0?Math.min(1,ce*.5)*(1-Jn((ce-9)/2)):0;Jt.visible=G>.001,Pt.material.opacity=G*.55,Pt.geometry.setDrawRange(0,Math.floor(co(ce/3.6)*12)+1),Qn.forEach((Je,Ut)=>{Je.material.opacity=G*co(ce*3-Ut)*(.8+Math.sin(z*4+Ut*2)*.2)})}for(let ce of cs)if(ce.visible){let G=(z-ce.userData.t0)/1.1;if(G>1){ce.visible=!1;continue}ce.position.set(ce.userData.x+G*11,ce.userData.y-G*6,-16),ce.material.uniforms.a.value=Math.sin(G*Math.PI)}{let ce=O?Math.pow(Math.max(0,Math.sin(z*(Z?2.6:1.5))),3):0;Q.userData.gl.material.opacity=ce*(Z?.95:.6),Q.position.y=Z?Math.abs(Math.sin(z*2.6))*.1:0}ot+=Math.sign(wn-ot)*Math.min(Math.abs(wn-ot),N/2.6);let it=Jn(ot),ut=ot>.02;if(_e.visible=ut,g.u.uRoom.value=Jn(ot*1.35),M.u.uR.value=ut?gn(60,Math.sqrt(re*re-(1.1-Kt)**2)-.02,Math.min(1,Jn(ot*1.8))):200,w.value=M.u.uR.value,_.m.visible=U.visible=ot<.3,Ee.root.visible=ot<.3,ei.list.forEach(ce=>{ce.g.visible=ot<.4}),p.u.uBall.value=ot>.45?re*.93:0,p.u.uA.value=ot>.45?Jn((ot-.45)*3):.8*(1-Jn(ot*2.4)),Q.visible=ot<.3,_e.visible){_e.scale.setScalar(1),_e.children[4].material.uniforms.uA.value=it,_e.children[0].material.uniforms.uA.value=it;for(let ce of[1,2,3])_e.children[ce].visible=ot>.25;v.m.visible=ot<.3}else v.m.visible=!0;if(Be(N),!le&&(r.render(o,a,.5,.8),Xc&&(Xc=0,or)))try{let ce=X*(1-F.t-F.b),G=W*(1-F.l-F.r),Je=Math.min(ce,G)*.94,Ut=document.createElement("canvas");Ut.width=Ut.height=360,Ut.getContext("2d").drawImage(i,(W*F.l+(G-Je)/2)*s,(X*F.t+(ce-Je)/2)*s,Je*s,Je*s,0,0,360,360),or(Ut)}catch{}}function Np(){if(!Hp)return;let N=bf.getDelta();Mf(Math.min(.05,N)),qc>40&&(ta=ta*.95+(N>.034?.05:0),ta>.6&&s>1&&(s=Math.max(1,s-.5),ta=0,qc=0,Yc()))}function Yc(){W=innerWidth,X=innerHeight,n.setPixelRatio(s),n.setSize(W,X,!1),a.aspect=W/X,a.updateProjectionMatrix();let N=n.getPixelRatio()*Math.min(1.25,Math.max(.8,X/800));g.su.uP.value=p.u.uP.value=v.u.uP.value=N}addEventListener("resize",Yc),Yc(),Ze.open();let Wb=new uc,Xb=new ue,_f=(N,le,z,Ve,ze=0)=>{let it=N.getWorldPosition(je()).add(je(0,ze,0)).project(a);return it.z<1&&Math.hypot((it.x*.5+.5)*W-le,(.5-it.y*.5)*X-z)<Ve};return document.addEventListener("visibilitychange",()=>{bf.getDelta()}),{start(){n.setAnimationLoop(Np)},step:Mf,get T(){return te},beat(N){Ze[N]&&(ye++,Ze[N]())},pad(N){F={l:0,r:0,t:0,b:0,...N}},snapPad(){Object.assign(be,F)},lantern(N=!1){let le=(Math.random()<.5?$:J).m.root.position;ei.launch(je(le.x+.2,1.2,le.z-.2),te,N)},tap(N,le){if(O&&ot===0&&_f(Q,N,le,46,.3))return"globe";for(let z of[$,J])if(_f(z.m.root,N,le,60,.6))return hn(z,4),z===$?"cat":"dino";return null},miniAt(){let N=Q.getWorldPosition(je()).add(je(0,.3,0)).project(a);return{x:(N.x*.5+.5)*W,y:(.5-N.y*.5)*X}},loud(){Z=!0},quietMini(){Z=!1},boom:N=>gt(N),on(N){N.cue&&(dt=N.cue),N.snap&&(or=N.snap)},debug:{cam:a,scene:o,R:n,cat:$,dino:J,camS:en,shots:as}}}var Gt=null,Fn=null,rr=null,Rb=0,af=!1,rf=.5,lo=i=>440*2**((i-69)/12),Ab=[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]],Cb=[[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[74,1],[72,1.5],[69,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]],Ib=[[41,57,60],[36,55,64],[41,57,60],[46,58,62],[41,57,60],[36,55,64],[38,58,65],[41,57,60]];function pi(i,e,t,n,s="sine",r=rr){let o=Gt.createOscillator(),a=Gt.createGain();o.type=s,o.frequency.value=i,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.008),a.gain.exponentialRampToValueAtTime(8e-4,e+t),o.connect(a).connect(r),o.start(e),o.stop(e+t+.05)}var Pb=(i,e,t)=>{pi(lo(i+12),e,2.2,t),pi(lo(i+12)*3.01,e,.5,t*.22),pi(lo(i),e,1.4,t*.3,"triangle")};function pp(){let i=.7142857142857143,e=Gt.currentTime+.25;for(let t of[Ab,Cb]){let n=0;t.forEach(([s,r])=>{Pb(s,e+n*i+Math.random()*.012,.13),n+=r}),Ib.forEach((s,r)=>{let o=e+(1+r*4)*i;s.forEach((a,c)=>{pi(lo(a),o+c*.05,3.4,c?.028:.05,"triangle"),c&&pi(lo(a+12),o+(c+.5)*i,1.2,.03)})}),e+=32*i}Rb=setTimeout(pp,(e-Gt.currentTime-.3)*1e3)}function jo(i,e,t,n=.7,s="lowpass",r=0,o=e){let a=Gt.sampleRate*i,c=Gt.createBuffer(1,a,Gt.sampleRate),l=c.getChannelData(0);for(let m=0;m<a;m++)l[m]=(Math.random()*2-1)*(1-m/a)**2;let h=Gt.createBufferSource(),f=Gt.createBiquadFilter(),d=Gt.createGain(),u=Gt.currentTime+r;h.buffer=c,f.type=s,f.Q.value=n,f.frequency.setValueAtTime(e,u),f.frequency.exponentialRampToValueAtTime(o,u+i),d.gain.value=t,h.connect(f).connect(d).connect(Fn),h.start(u)}var of=(i=.4)=>Fn&&Fn.gain.setTargetAtTime(af||document.hidden?0:.8,Gt.currentTime,i),mi={start(){if(Gt){Gt.resume&&Gt.resume();return}try{Gt=new(window.AudioContext||window.webkitAudioContext)}catch{return}Fn=Gt.createGain(),Fn.gain.value=0,Fn.connect(Gt.destination),rr=Gt.createGain(),rr.gain.value=rf,rr.connect(Fn);let i=Gt.createDelay(1),e=Gt.createGain(),t=Gt.createGain();i.delayTime.value=.36,e.gain.value=.34,t.gain.value=.3,rr.connect(i),i.connect(e),e.connect(i),i.connect(t),t.connect(Fn),of(1),pp(),document.addEventListener("visibilitychange",()=>{of(.1),document.hidden||Gt.resume()})},mute(i){af=i,of(.08)},cue(i){if(!Gt||af||document.hidden)return;let e=Gt.currentTime;i==="fw"?(jo(.5,700,.1,.5,"lowpass",.75,120),jo(.9,5200,.018,.8,"bandpass",.95)):i==="snap"?(jo(.05,3200,.3,1,"bandpass"),jo(.06,2200,.26,1,"bandpass",.09)):i==="pop"?(pi(620,e,.22,.1,"sine",Fn),pi(930,e+.07,.3,.08,"sine",Fn)):i==="open"||i==="glow"?[72,77,81,84,89].forEach((t,n)=>pi(lo(t+(i==="open"?0:5)),e+n*.075,1.2,.07,"sine",Fn)):i==="sail"?jo(3.5,420,.1,.4,"lowpass",0,900):i==="tick"?(pi(520,e,.12,.1,"triangle",Fn),pi(1040,e+.06,.25,.06,"sine",Fn)):i==="no"&&(pi(240,e,.14,.1,"triangle",Fn),pi(200,e+.12,.2,.1,"triangle",Fn)),i==="soft"?rr.gain.setTargetAtTime(rf*.6,e,1):i==="full"&&rr.gain.setTargetAtTime(rf,e,1)}};var Mt=(i,e=document)=>e.querySelector(i),Lb=Mt("#ui"),Gn=document.body,bp=new TextEncoder,uf=i=>new Promise(e=>setTimeout(e,i)),Qo=matchMedia("(prefers-reduced-motion: reduce)").matches,Vc={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Mp='<svg viewBox="0 0 96 96" aria-hidden="true"><g fill="currentColor"><ellipse cx="48" cy="62" rx="20" ry="16"/><ellipse cx="22" cy="42" rx="8" ry="11" transform="rotate(-23 22 42)"/><ellipse cx="39" cy="27" rx="8" ry="12" transform="rotate(-6 39 27)"/><ellipse cx="58" cy="27" rx="8" ry="12" transform="rotate(6 58 27)"/><ellipse cx="75" cy="42" rx="8" ry="11" transform="rotate(23 75 42)"/></g></svg>',_p='<svg class="peek" viewBox="0 0 92 58" aria-hidden="true"><g class="head"><path d="M16 30 L15 7 Q16 3 20 6 L34 16 Z M76 30 L77 7 Q76 3 72 6 L58 16 Z" fill="#f2cf9f"/><path d="M19 22 L19 11 L28 17 Z M73 22 L73 11 L64 17 Z" fill="#ff9fb0"/><path d="M12 62 Q8 14 46 13 Q84 14 80 62 Z" fill="#fff3dd"/><path d="M40 13 Q46 27 52 13 Z" fill="#f2cf9f"/><g class="lid" fill="#4a2f3b"><ellipse cx="31" cy="36" rx="5" ry="6.4"/><ellipse cx="61" cy="36" rx="5" ry="6.4"/><circle cx="33" cy="33.5" r="1.9" fill="#fff"/><circle cx="63" cy="33.5" r="1.9" fill="#fff"/></g><ellipse cx="22" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><ellipse cx="70" cy="45" rx="5.5" ry="3.2" fill="#ffb3bd"/><path d="M43.6 42 h4.8 l-2.4 2.8 z" fill="#e8788a"/></g><g fill="#fff8ea" stroke="#eccfae" stroke-width="1.2"><path d="M13 58 V50 Q13 43 21 43 Q29 43 29 50 V58 Z M63 58 V50 Q63 43 71 43 Q79 43 79 50 V58 Z"/><path d="M19 52 v5 M23 52 v5 M69 52 v5 M73 52 v5" fill="none"/></g></svg>',Bn=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild},It=(i,e)=>(i.textContent=e,i),mp=i=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter("zh",{granularity:"grapheme"}).segment(i)].map(e=>e.segment):i.match(/❤️|[\uD800-\uDBFF][\uDC00-\uDFFF]|[^]/g),In=null,lf="open",df={},Ep=0,wp=()=>innerWidth>innerHeight&&innerWidth>=700,Pn={beat(i){lf=i,In&&In.beat(i)},pad(i){df=i,In&&In.pad(Tp(i))},lantern(i){In?In.lantern(i):Ep++},loud(){In&&In.loud()},quietMini(){In&&In.quietMini()},tap(i,e){return In?In.tap(i,e):null}},Tp=i=>{let e=wp(),t=e?{r:Math.min(.48,(Math.min(innerWidth*.44,560)+innerWidth*.04)/innerWidth)}:null;return{open:{t:e?.44:.47,b:.13},letter:t||{b:.52,t:.03},list:t||{b:.66},end:{b:e?.5:.46,t:.04},ok:{b:e?.42:.34},egg:{b:.26,t:.03}}[i]||{}};addEventListener("resize",()=>Pn.pad(df));async function Db(){try{if(/[?&]flat/.test(location.search))throw new Error("flat");let i=document.createElement("canvas").getContext("webgl2");if(!i)throw new Error("no webgl2");let e=i.getExtension("WEBGL_lose_context");e&&e.loseContext();let t=await dp(Mt("#c"),{reduced:Qo,ver:window.G.models});for(In=t,window.STAGE=t,t.on({cue:mi.cue,snap:Hb}),t.pad(Tp(df)),t.snapPad(),lf!=="open"&&(t.beat("hello"),t.beat(lf));Ep-- >0;)t.lantern(!0);t.start(),Gn.classList.add("ready"),Mt("#c").addEventListener("webglcontextlost",()=>{In=null,Gn.classList.remove("ready"),Gn.classList.add("flat")})}catch(i){console.warn("3d",i),Gn.classList.add("flat")}}var Fc=0;function Hb(i){let e=Mt("#flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on");let t=document.createElement("div");t.className="pola",t.style.setProperty("--r",(Fc%2?7:-8)+"deg");let n=wp();t.style.left=(Fc%2?n?31:56:5)+"%",t.style.top=(Fc%2?n?12:9:n?50:6)+"%",Fc++,t.append(i),Mt("#photos").append(t),setTimeout(()=>t.remove(),6200)}var zc=null;function Us(i,e){let t=zc;return t&&(t.classList.remove("in"),t.inert=!0,setTimeout(()=>t.remove(),700)),zc=e,e.classList.add(i.split(" ")[0]),Lb.append(e),Gn.dataset.s=i,Pn.pad(i),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("in"))),e}var xn=null,pf=null,Sp="",Nb=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join(""),gp=i=>crypto.subtle.digest("SHA-256",bp.encode(i)),xp=i=>btoa(String.fromCharCode(...new Uint8Array(i))),hf=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Ub=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"http://localhost:8787":"https://api.hizilo.com",Rp=/[a-z0-9]{24}/;function Fb(){let i=new URLSearchParams(location.search).get("k");return[location.hash,i,Vc.get("nest.g1.key")].map(e=>(Rp.exec(e||"")||[])[0]).filter(Boolean)}async function Ap(i,e){let t=await crypto.subtle.importKey("raw",await gp("g1|"+i),"AES-GCM",!1,["encrypt","decrypt"]),n=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:e.slice(0,12)},t,e.slice(12))));pf=t,Sp=Nb(await gp("g1-api|"+i)),Vc.set("nest.g1.key",i),xn=n.text,await Promise.race([uf(2500),Promise.all(Object.entries(n.fonts).map(async([s,r])=>{try{let o=new FontFace("g-"+s,hf(r).buffer);await o.load(),document.fonts.add(o)}catch{}}))])}var Bb=async i=>{let e=crypto.getRandomValues(new Uint8Array(12));return xp(e)+"."+xp(await crypto.subtle.encrypt({name:"AES-GCM",iv:e},pf,bp.encode(i)))},Ob=async i=>{let[e,t]=i.split(".");return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:hf(e)},pf,hf(t)))};async function Cp(i){let e=new AbortController,t=setTimeout(()=>e.abort(),9e3);try{let n=await fetch(Ub+"/gift",{method:i?"POST":"GET",headers:{authorization:"Bearer "+Sp,...i?{"content-type":"application/json"}:{}},body:i&&JSON.stringify(i),signal:e.signal});if(!n.ok){let s=new Error("api "+n.status);throw s.code=n.status,s}return n.json()}finally{clearTimeout(t)}}var Zt={ticks:{},wishes:[],q:[]};try{Zt={...Zt,...JSON.parse(Vc.get("nest.g1.list")||"{}")}}catch{}var kc=()=>Vc.set("nest.g1.list",JSON.stringify(Zt)),cf=null,mf=()=>{},ea=!1,Ip=()=>cf||(cf=(async()=>{await null;try{for(;Zt.q.length;){let i={...Zt.q[0]},e=i.tmp;delete i.tmp;try{let t=await Cp(i);if(i.op==="add"){let n=Zt.wishes.find(s=>s.id===e);n&&(n.id=t.id),Zt.q.forEach(s=>{s.id===e&&(s.id=t.id)})}}catch(t){if(!t.code||t.code>=500||t.code===401)throw t}Zt.q.shift(),kc()}ea=!1}catch{ea=!0}finally{cf=null}mf()})()),Bc=i=>(Zt.q.push(i),kc(),Ip());async function zb(){if(await Ip(),!ea)try{let i=await Cp();if(Zt.q.length)return;let e=[];for(let t of i.wishes)try{e.push({id:t.id,s:await Ob(t.box),t:t.t})}catch{}if(Zt.q.length)return;Zt.ticks=i.ticks,Zt.wishes=e,kc(),mf()}catch{ea=!0}}function Gb(){let i=xn.open,e=Bn('<section><div><h1 class="up"></h1><h2 class="up"></h2><div class="ticket up"><span></span><span></span></div></div><button class="btn" type="button"></button></section>');It(Mt("h1",e),i.en),It(Mt("h2",e),i.zh);let t=e.querySelectorAll(".ticket span");It(t[0],i.lines[0]),It(t[1],i.lines[1]);let n=It(Mt(".btn",e),i.button);Us("open",e),n.addEventListener("click",async()=>{n.disabled=!0,mi.start(),Mt("#mute").hidden=!1,Pn.beat("unwrap"),e.classList.remove("in"),await uf(In?2100:500),Pp()},{once:!0})}function Pp(){let i=xn.letter,e=Bn(`<section><div class="sheet">${_p}<div class="scroll" tabindex="0"><h2></h2></div><div class="foot"><div class="trail" aria-hidden="true">${i.paras.map(()=>Mp).join("")}</div><button class="more" type="button"></button></div></div></section>`),t=Mt(".scroll",e),n=Mt(".more",e),s=e.querySelectorAll(".trail svg");It(Mt("h2",e),i.title),It(n,xn.ui.tap);let r=-1,o=0,a=null,c=0,l=0,h=(x,g)=>{let p=document.createElement("p");g&&(p.className=g),p.setAttribute("aria-label",x),mp(x).forEach((b,y)=>{let C=document.createElement("span");C.className="ch",C.style.setProperty("--i",y),C.textContent=b,C.setAttribute("aria-hidden","true"),p.append(C)}),t.append(p);let v=mp(x).length*46+500;return[p,v]},f=x=>{let g=Math.max(0,x.offsetTop-t.offsetTop-Math.max(24,(t.clientHeight-x.offsetHeight)*.4));t.scrollTo({top:g,behavior:Qo?"auto":"smooth"})},d=()=>{if(clearTimeout(c),o=0,a&&a.classList.add("all"),r<i.paras.length-1)n.classList.add("idle");else{let x=Bn('<button class="btn" type="button"></button>');It(x,xn.ui.next),x.addEventListener("click",g=>{g.stopPropagation(),Gc()}),n.replaceWith(x)}},u=()=>{let x=performance.now();if(x-l<350)return;if(o){d();return}if(r>=i.paras.length-1)return;r++,l=x;let g=i.paras[r];s[r].classList.add("on"),n.classList.remove("idle"),Pn.beat(g.beat);let[p,v]=h(g.t);if(a=p,r===i.paras.length-1){let[b]=h(i.sign,"sign");b.style.setProperty("animation-delay","1s"),b.querySelectorAll(".ch").forEach((C,w)=>C.style.setProperty("--i",w+20)),v+=1100;let y=p;a={classList:{add:C=>{y.classList.add(C),b.classList.add(C)}}},f(b)}else f(p);o=x+v,c=setTimeout(d,v)},m=null;e.addEventListener("pointerdown",x=>{m=[x.clientX,x.clientY]}),e.addEventListener("click",x=>{x.target.closest(".btn")||m&&Math.hypot(x.clientX-m[0],x.clientY-m[1])>12||u()}),t.addEventListener("keydown",x=>{(x.key===" "||x.key==="Enter")&&(x.preventDefault(),u())}),e.classList.add("tapall"),e.style.pointerEvents="auto",Pn.beat("hello"),Us("letter",e),setTimeout(()=>zc===e&&r<0&&u(),1700)}var yp=!1,ff=!1;function Gc(){let i=xn.list,e=Bn(`<section><div class="sheet">${_p}<div class="scroll"><h2></h2><p class="en"></p><ul></ul><div class="slot"></div><p class="note" role="status"></p></div><div class="foot"><span></span><button class="btn go" type="button"></button></div></div></section>`),t=Mt("ul",e),n=Mt(".slot",e);It(Mt("h2",e),i.title),It(Mt(".en",e),i.en),It(Mt(".go",e),xn.ui.toEnd).addEventListener("click",gf);let s=(c,l,h,f)=>{let d=document.createElement("li"),u=Bn(`<button class="wish" type="button" role="checkbox"><span class="box">${Mp}</span><span class="t"></span></button>`);if(It(Mt(".t",u),c),u.setAttribute("aria-checked",!!l),u.addEventListener("click",()=>{let m=u.getAttribute("aria-checked")!=="true";u.setAttribute("aria-checked",m),mi.cue("tick"),m&&Pn.lantern(),h(m)}),d.append(u),f){let m=Bn('<button class="del" type="button">×</button>');m.setAttribute("aria-label",xn.ui.del),m.addEventListener("click",f),d.append(m)}t.append(d)},r=()=>{t.textContent="",i.items.forEach((h,f)=>s(h,Zt.ticks[f],d=>{Zt.ticks[f]=d?1:0,Bc({op:"tick",i:f,on:d})})),Zt.wishes.forEach(h=>s(h.s,h.t,f=>{h.t=f?1:0,Bc({op:"mark",id:h.id,on:f})},()=>{Zt.wishes=Zt.wishes.filter(f=>f!==h),Bc({op:"del",id:h.id}),r()}));let c=document.createElement("li"),l=Bn('<button class="wish soft" type="button"><span class="box"></span><span class="t"></span></button>');It(Mt(".t",l),i.more),l.addEventListener("click",a),c.append(l),t.append(c),It(Mt(".note",e),ea&&Zt.q.length?xn.ui.offline:"")},o=()=>{n.textContent="";let c=It(Bn('<button class="add" type="button"></button>'),i.add);c.addEventListener("click",a),n.append(c)};function a(){n.textContent="";let c=Bn('<form class="form"><input maxlength="60" enterkeyhint="done" autocomplete="off"><button class="btn" type="submit"></button></form>'),l=Mt("input",c);l.placeholder=xn.ui.ph,l.setAttribute("aria-label",xn.ui.ph),It(Mt("button",c),xn.ui.save),n.append(c),l.focus(),c.scrollIntoView({block:"center"}),c.addEventListener("submit",async h=>{h.preventDefault();let f=l.value.trim();if(!f){o();return}let d="tmp"+Date.now().toString(36);Zt.wishes.push({id:d,s:f,t:0}),kc(),mi.cue("pop"),Pn.lantern(),l.blur(),scrollTo(0,0),o(),r(),Mt(".scroll",e).scrollTo({top:1e5,behavior:"smooth"}),Bc({op:"add",box:await Bb(f),tmp:d})})}if(o(),r(),mf=()=>zc===e&&r(),Pn.beat("list"),mi.cue("full"),!yp){yp=!0;let c=Object.values(Zt.ticks).filter(Boolean).length+Zt.wishes.length;for(let l=0;l<Math.min(12,c);l++)Pn.lantern(!0)}Us("list",e),yf(e),zb()}function gf(){let i=xn.end,e=Bn('<section><div class="win" role="dialog"><h2></h2><p></p><p></p><button class="btn" type="button"></button><button class="no" type="button" aria-disabled="true"></button></div></section>'),t=e.querySelectorAll("p");It(Mt("h2",e),i.en),It(t[0],i.lines[0]),It(t[1],i.lines[1]),It(Mt(".btn",e),i.yes).addEventListener("click",xf,{once:!0});let n=It(Mt(".no",e),i.no);n.addEventListener("click",()=>{n.classList.remove("shake"),n.offsetWidth,n.classList.add("shake"),mi.cue("no")}),Pn.beat("end"),Us("end",e),yf(e)}function xf(i){let e=xn.end,t=Bn('<section><h2></h2><p class="l1"></p><div class="lines late"><p></p><p></p></div><div class="row late"><button class="btn" type="button"></button><button class="ghost" type="button"></button></div></section>'),n=t.querySelectorAll(".lines p"),s=t.querySelectorAll(".late");It(Mt("h2",t),e.ok),It(Mt(".l1",t),e.okLine),It(n[0],e.last[0]),It(n[1],e.last[1]),s[1].inert=!0,It(Mt(".btn",t),xn.ui.home).addEventListener("click",()=>{ff?Lp():Wc(!0)}),It(Mt(".ghost",t),xn.ui.again).addEventListener("click",()=>location.reload()),Pn.beat(i===!0?"cozy":"yes"),i===!0||mi.cue("open"),mi.cue("full"),Us("ok",t),yf(t),setTimeout(()=>s[0].classList.add("on"),i===!0?300:Qo?1500:5200),setTimeout(()=>{s[1].classList.add("on"),s[1].inert=!1,ff&&Pn.quietMini()},i===!0?600:Qo?2500:8e3)}function yf(i){if(In||!Gn.classList.contains("flat"))return;let e=Bn('<button class="spark" type="button" aria-label="✨"><i></i></button>');e.addEventListener("click",Wc),i.append(e)}var Oc=null;document.addEventListener("pointerdown",i=>{Oc=[i.clientX,i.clientY]});document.addEventListener("pointerup",i=>{if(!/^(list|end|ok)$/.test(Gn.dataset.s)||i.target.closest&&i.target.closest("button, .sheet, .win, form")||!Oc||Math.hypot(i.clientX-Oc[0],i.clientY-Oc[1])>14)return;let e=Pn.tap(i.clientX,i.clientY);e==="globe"?Wc():e&&mi.cue("pop")});function Lp(){Gn.classList.add("leave"),setTimeout(()=>{location.href="../"},900)}addEventListener("pageshow",()=>Gn.classList.remove("leave"));function Wc(i){if(Gn.dataset.s==="egg")return;i=i===!0,ff=!0,Pn.quietMini();let e=Gn.dataset.s,t=Bn('<section><button class="hit" type="button"></button></section>');Mt(".hit",t).setAttribute("aria-label",xn.ui.next),xn.egg.forEach(l=>t.append(It(document.createElement("p"),l)));let n=[...t.querySelectorAll("p")],s=0,r=!1,o=()=>{s<n.length?n[s++].classList.add("on"):r||(r=!0,i&&(clearInterval(c),setTimeout(Lp,1400)))},a=setTimeout(()=>{o(),c=setInterval(o,2300)},Qo?400:2400),c=0;Mt(".hit",t).addEventListener("click",()=>{if(!r){s&&o();return}i||(clearTimeout(a),clearInterval(c),Pn.beat("eggOut"),mi.cue("full"),({list:Gc,end:gf,ok:Vb}[e]||Gc)())}),Pn.beat("egg"),Us("egg",t)}function Vb(){xf(!0)}/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.GO={letter:Pp,list:Gc,ending:gf,success:xf,egg:Wc});var vp=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff3dc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="#fff3dc"/>${i?'<path d="M16 9.5l5 5M21 9.5l-5 5"/>':'<path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'}</svg>`;{let i=Mt("#mute"),e=!1;i.innerHTML=vp(!1),i.addEventListener("click",()=>{e=!e,mi.mute(e),i.innerHTML=vp(e),i.setAttribute("aria-label",e?"打开声音":"关掉声音")})}function kb(i,e){Gn.classList.remove("loading");let t=Bn('<section class="lost"><p></p><form class="form"><input autocomplete="off" aria-label="链接"><button class="btn" type="submit">打开</button></form></section>');It(Mt("p",t),e),Us("lost",t),Mt("form",t).addEventListener("submit",async n=>{n.preventDefault();let s=(Rp.exec(Mt("input",t).value.split("#")[1]||Mt("input",t).value)||[])[0];try{await Ap(s,i)}catch{It(Mt("p",t),"这条链接打不开，再核对一下是不是完整的。");return}Dp()})}function Dp(){Gn.classList.remove("loading"),Db(),Gb()}(async()=>{let i=null;for(let e of[0,1200,3e3]){await uf(e);try{let t=await fetch(window.G.bin);if(t.ok){i=new Uint8Array(await t.arrayBuffer());break}}catch{}}if(!i){Gn.classList.remove("loading");let e=Bn('<section class="lost"><p>网络有点慢，没打开。</p><button class="btn" type="button">再试一次</button></section>');Mt("button",e).addEventListener("click",()=>location.reload()),Us("lost",e);return}for(let e of Fb())try{await Ap(e,i),Dp();return}catch{}kb(i,"链接好像没复制完整。把收到的整条链接贴在这里：")})();})();
