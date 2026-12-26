(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var cc="169",ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wf=0,Sh=1,Ef=2;var Fu=1,hc=2,Qn=3,Fn=0,en=1,Bt=2,Dn=0,bs=1,wh=2,Eh=3,Th=4,Tf=5,qi=100,Af=101,Rf=102,Pf=103,Cf=104,If=200,Lf=201,Df=202,Nf=203,Jo=204,Qo=205,Uf=206,zf=207,kf=208,Ff=209,Of=210,Bf=211,Hf=212,Vf=213,Gf=214,el=0,tl=1,nl=2,Ts=3,il=4,sl=5,rl=6,al=7,Ou=0,Wf=1,Xf=2,Ai=0,qf=1,Yf=2,Kf=3,uc=4,Zf=5,jf=6,$f=7,Ah="attached",Jf="detached",Bu=300,As=301,Rs=302,hr=303,ol=304,Xa=306,ii=1e3,ti=1001,ur=1002,ft=1003,dc=1004;var vs=1005;var Mt=1006,ar=1007;var kn=1008;var dn=1009,Hu=1010,Vu=1011,dr=1012,fc=1013,fn=1014,qt=1015,tn=1016,pc=1017,mc=1018,Ps=1020,Gu=35902,Wu=1021,Xu=1022,Pt=1023,qu=1024,Yu=1025,Ss=1026,Cs=1027,gc=1028,Sr=1029,Ku=1030,_c=1031;var wr=1033,ha=33776,ua=33777,da=33778,fa=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37808,gl=37809,_l=37810,yl=37811,xl=37812,vl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,pa=36492,Pl=36494,Cl=36495,Zu=36283,Il=36284,Ll=36285,Dl=36286;var Is=2300,Ls=2301,xo=2302,Rh=2400,Ph=2401,Ch=2402,Qf=2500;var ju=0,qa=1,Er=2,ep=3200,tp=3201;var $u=0,np=1,Ei="",zt="srgb",Tt="srgb-linear",yc="display-p3",Ya="display-p3-linear",ga="linear",dt="srgb",_a="rec709",ya="p3";var rs=7680;var Ih=519,ip=512,sp=513,rp=514,Ju=515,ap=516,op=517,lp=518,cp=519,Nl=35044;var Lh="300 es",ni=2e3,xa=2001,si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,or=Math.PI/180,Ds=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function hp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function up(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function dp(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function fp(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _p(i,e){return i+Math.random()*(e-i)}function yp(i){return i*(.5-Math.random())}function xp(i){i!==void 0&&(Dh=i);let e=Dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(i){return i*or}function Mp(i){return i*Ds}function bp(i){return(i&i-1)===0&&i!==0}function Sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ep(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*g,o*f,l*c);break;case"YXY":i.set(o*f,l*h,o*g,l*c);break;case"ZYZ":i.set(o*g,o*f,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:or,RAD2DEG:Ds,generateUUID:Nn,clamp:kt,euclideanModulo:xc,mapLinear:hp,inverseLerp:up,lerp:lr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:_p,randFloatSpread:yp,seededRandom:xp,degToRad:vp,radToDeg:Mp,isPowerOfTwo:bp,ceilPowerOfTwo:Sp,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Ep,normalize:lt,denormalize:Ln},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,a,l,o,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],T=s[1],b=s[4],A=s[7],C=s[2],R=s[5],S=s[8];return r[0]=a*_+l*T+o*C,r[3]=a*p+l*b+o*R,r[6]=a*m+l*A+o*S,r[1]=c*_+h*T+u*C,r[4]=c*p+h*b+u*R,r[7]=c*m+h*A+u*S,r[2]=d*_+f*T+g*C,r[5]=d*p+f*b+g*R,r[8]=d*m+f*A+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(l*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(vo.makeScale(e,t)),this}rotate(e){return this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vo=new Ye;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){let i=fr("canvas");return i.style.display="block",i}var Nh={};function ma(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Uh=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zh=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[Tt]:{transfer:ga,primaries:_a,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[zt]:{transfer:dt,primaries:_a,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ya]:{transfer:ga,primaries:ya,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(zh),fromReference:i=>i.applyMatrix3(Uh)},[yc]:{transfer:dt,primaries:ya,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(zh),fromReference:i=>i.applyMatrix3(Uh).convertLinearToSRGB()}},Cp=new Set([Tt,Ya]),tt={enabled:!0,_workingColorSpace:Tt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Cp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=js[e].toReference,s=js[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return js[i].primaries},getTransfer:function(i){return i===Ei?ga:js[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(js[e].luminanceCoefficients)}};function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=fr("canvas")),as.width=e.width,as.height=e.height;let n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Ht=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Mt,a=kn,l=Pt,o=dn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Nn(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Bu;Ht.DEFAULT_ANISOTROPY=1;var Ze=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],g=o[9],_=o[2],p=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,A=(f+1)/2,C=(m+1)/2,R=(h+d)/4,S=(u+_)/4,w=(g+p)/4;return b>A&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=S/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=R/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=w/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ht(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ft,this.minFilter=ft,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(l===0){e[t+0]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||o!==d||c!==f||h!==g){let p=1-l,m=o*d+c*f+h*g+u*_,T=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let C=Math.sqrt(b),R=Math.atan2(C,m*T);p=Math.sin(p*R)/C,l=Math.sin(l*R)/C}let A=l*T;if(o=o*p+d*A,c=c*p+f*A,h=h*p+g*A,u=u*p+_*A,p===1-l){let C=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=C,c*=C,h*=C,u*=C}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=l*g+h*u+o*f-c*d,e[t+1]=o*g+h*d+c*u-l*f,e[t+2]=c*g+h*f+l*d-o*u,e[t+3]=h*g-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),f=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,l=a*e._w+n*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let o=1-l*l;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return So.copy(this).projectOnVector(e),this.sub(So)}reflect(e){return this.sub(So.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},So=new k,kh=new Yt,gt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Fr.subVectors(this.max,$s),os.subVectors(e.a,$s),ls.subVectors(e.b,$s),cs.subVectors(e.c,$s),xi.subVectors(ls,os),vi.subVectors(cs,ls),Oi.subVectors(os,cs);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Oi.y,Oi.x,0];return!wo(t,os,ls,cs,Fr)||(t=[1,0,0,0,1,0,0,0,1],!wo(t,os,ls,cs,Fr))?!1:(Or.crossVectors(xi,vi),t=[Or.x,Or.y,Or.z],wo(t,os,ls,cs,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new k,new k,new k,new k,new k,new k,new k,new k],Pn=new k,kr=new gt,os=new k,ls=new k,cs=new k,xi=new k,vi=new k,Oi=new k,$s=new k,Fr=new k,Or=new k,Bi=new k;function wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bi.fromArray(i,r);let l=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),o=e.dot(Bi),c=t.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Dp=new gt,Js=new k,Eo=new k,jt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Eo)),this.expandByPoint(Js.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new k,To=new k,Br=new k,Mi=new k,Ao=new k,Hr=new k,Ro=new k,Ri=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){To.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(To);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Br),l=Mi.dot(this.direction),o=-Mi.dot(Br),c=Mi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*o-l,d=a*l-o,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-g?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(To).addScaledVector(Br,d),f}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){Ao.subVectors(t,e),Hr.subVectors(n,e),Ro.crossVectors(Ao,Hr);let a=this.direction.dot(Ro),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Mi.subVectors(this.origin,e);let o=l*this.direction.dot(Hr.crossVectors(Mi,Hr));if(o<0)return null;let c=l*this.direction.dot(Ao.cross(Mi));if(c<0||o+c>a)return null;let h=-l*Mi.dot(Ro);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,a,l,o,c,h,u,d,f,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,u,d,f,g,_,p)}set(e,t,n,s,r,a,l,o,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,g=c*h,_=c*u;t[0]=d+_*l,t[4]=g*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=f*l-g,t[6]=_+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,g=c*h,_=c*u;t[0]=d-_*l,t[4]=-a*u,t[8]=g+f*l,t[1]=f+g*l,t[5]=a*h,t[9]=_-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=l*h,_=l*u;t[0]=o*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=o*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,g=l*o,_=l*c;t[0]=o*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*o,f=a*c,g=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=l*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Np,e,Up)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),bi.crossVectors(n,ln),bi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),bi.crossVectors(n,ln)),bi.normalize(),Vr.crossVectors(ln,bi),s[0]=bi.x,s[4]=Vr.x,s[8]=ln.x,s[1]=bi.y,s[5]=Vr.y,s[9]=ln.y,s[2]=bi.z,s[6]=Vr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],T=n[3],b=n[7],A=n[11],C=n[15],R=s[0],S=s[4],w=s[8],I=s[12],y=s[1],x=s[5],N=s[9],U=s[13],D=s[2],V=s[6],B=s[10],H=s[14],O=s[3],j=s[7],Q=s[11],oe=s[15];return r[0]=a*R+l*y+o*D+c*O,r[4]=a*S+l*x+o*V+c*j,r[8]=a*w+l*N+o*B+c*Q,r[12]=a*I+l*U+o*H+c*oe,r[1]=h*R+u*y+d*D+f*O,r[5]=h*S+u*x+d*V+f*j,r[9]=h*w+u*N+d*B+f*Q,r[13]=h*I+u*U+d*H+f*oe,r[2]=g*R+_*y+p*D+m*O,r[6]=g*S+_*x+p*V+m*j,r[10]=g*w+_*N+p*B+m*Q,r[14]=g*I+_*U+p*H+m*oe,r[3]=T*R+b*y+A*D+C*O,r[7]=T*S+b*x+A*V+C*j,r[11]=T*w+b*N+A*B+C*Q,r[15]=T*I+b*U+A*H+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*o*u-s*c*u-r*l*d+n*c*d+s*l*f-n*o*f)+_*(+t*o*f-t*c*d+r*a*d-s*a*f+s*c*h-r*o*h)+p*(+t*c*u-t*l*f-r*a*u+n*a*f+r*l*h-n*c*h)+m*(-s*l*h-t*o*u+t*l*d+s*a*u-n*a*d+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],T=u*p*c-_*d*c+_*o*f-l*p*f-u*o*m+l*d*m,b=g*d*c-h*p*c-g*o*f+a*p*f+h*o*m-a*d*m,A=h*_*c-g*u*c+g*l*f-a*_*f-h*l*m+a*u*m,C=g*u*o-h*_*o-g*l*d+a*_*d+h*l*p-a*u*p,R=t*T+n*b+s*A+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/R;return e[0]=T*S,e[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*S,e[2]=(l*p*r-_*o*r+_*s*c-n*p*c-l*s*m+n*o*m)*S,e[3]=(u*o*r-l*d*r-u*s*c+n*d*c+l*s*f-n*o*f)*S,e[4]=b*S,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*S,e[6]=(g*o*r-a*p*r-g*s*c+t*p*c+a*s*m-t*o*m)*S,e[7]=(a*d*r-h*o*r+h*s*c-t*d*c-a*s*f+t*o*f)*S,e[8]=A*S,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*m-t*u*m)*S,e[10]=(a*_*r-g*l*r+g*n*c-t*_*c-a*n*m+t*l*m)*S,e[11]=(h*l*r-a*u*r-h*n*c+t*u*c+a*n*f-t*l*f)*S,e[12]=C*S,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*p+t*u*p)*S,e[14]=(g*l*s-a*_*s-g*n*o+t*_*o+a*n*p-t*l*p)*S,e[15]=(a*u*s-h*l*s+h*n*o-t*u*o-a*n*d+t*l*d)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=l*u,T=o*c,b=o*h,A=o*u,C=n.x,R=n.y,S=n.z;return s[0]=(1-(_+m))*C,s[1]=(f+A)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(f-A)*R,s[5]=(1-(d+m))*R,s[6]=(p+T)*R,s[7]=0,s[8]=(g+b)*S,s[9]=(p-T)*S,s[10]=(1-(d+_))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),a=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let c=1/r,h=1/a,u=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,a,l=ni){let o=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(l===ni)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===xa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=ni){let o=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,f=(n+s)*h,g,_;if(l===ni)g=(a+r)*u,_=-2*u;else if(l===xa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=_,o[14]=-g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new k,Cn=new Ne,Np=new k(0,0,0),Up=new k(1,1,1),bi=new k,Vr=new k,ln=new k,Fh=new Ne,Oh=new Yt,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zp=0,Bh=new k,us=new Yt,Zn=new Ne,Gr=new k,Qs=new k,kp=new k,Fp=new Yt,Hh=new k(1,0,0),Vh=new k(0,1,0),Gh=new k(0,0,1),Wh={type:"added"},Op={type:"removed"},ds={type:"childadded",child:null},Po={type:"childremoved",child:null},yt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new On,n=new Yt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Hh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return Bh.copy(e).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Qs,Gr,this.up):Zn.lookAt(Gr,Qs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Zn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wh),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new k(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new k,jn=new k,Co=new k,$n=new k,fs=new k,ps=new k,Xh=new k,Io=new k,Lo=new k,Do=new k,No=new Ze,Uo=new Ze,zo=new Ze,Yi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),jn.subVectors(n,t),Co.subVectors(e,t);let a=In.dot(In),l=In.dot(jn),o=In.dot(Co),c=jn.dot(jn),h=jn.dot(Co),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,g=(a*h-l*o)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,$n)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,$n.x),o.addScaledVector(a,$n.y),o.addScaledVector(l,$n.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),zo.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),jn.subVectors(e,t),In.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;fs.subVectors(s,n),ps.subVectors(r,n),Io.subVectors(e,n);let o=fs.dot(Io),c=ps.dot(Io);if(o<=0&&c<=0)return t.copy(n);Lo.subVectors(e,s);let h=fs.dot(Lo),u=ps.dot(Lo);if(h>=0&&u<=h)return t.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0)return a=o/(o-h),t.copy(n).addScaledVector(fs,a);Do.subVectors(e,r);let f=fs.dot(Do),g=ps.dot(Do);if(g>=0&&f<=g)return t.copy(r);let _=f*c-o*g;if(_<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(ps,l);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Xh.subVectors(r,s),l=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Xh,l);let m=1/(p+_+d);return a=_*m,l=d*m,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=xc(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ko(a,r,e+1/3),this.g=ko(a,r,e),this.b=ko(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return tt.fromWorkingColorSpace(Xt.copy(this),e),Math.round(kt(Xt.r*255,0,255))*65536+Math.round(kt(Xt.g*255,0,255))*256+Math.round(kt(Xt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=zt){tt.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Wr);let n=lr(Si.h,Wr.h,t),s=lr(Si.s,Wr.s,t),r=lr(Si.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ue;Ue.NAMES=ed;var Bp=0,pn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=bs,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Qo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Qo&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ei=Hp();function Hp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Vp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=kt(i,-65504,65504),ei.floatView[0]=i;let e=ei.uint32View[0],t=e>>23&511;return ei.baseTable[t]+((e&8388607)>>ei.shiftTable[t])}function Gp(i){let e=i>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[e]+(i&1023)]+ei.exponentTable[e],ei.floatView[0]}var td={toHalfFloat:Vp,fromHalfFloat:Gp},Et=new k,Xr=new ze,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}};var Sa=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mn=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wp=0,vn=new Ne,Fo=new yt,ms=new k,cn=new gt,er=new gt,Ut=new k,Vt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?wa:Sa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Fo.lookAt(e),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Mn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];er.setFromBufferAttribute(l),this.morphTargetsRelative?(Ut.addVectors(cn.min,er.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,er.max),cn.expandByPoint(Ut)):(cn.expandByPoint(er.min),cn.expandByPoint(er.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ut.fromBufferAttribute(l,c),o&&(ms.fromBufferAttribute(e,c),Ut.add(ms)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],o=[];for(let w=0;w<n.count;w++)l[w]=new k,o[w]=new k;let c=new k,h=new k,u=new k,d=new ze,f=new ze,g=new ze,_=new k,p=new k;function m(w,I,y){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let x=1/(f.x*g.y-g.x*f.y);isFinite(x)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(x),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(x),l[w].add(_),l[I].add(_),l[y].add(_),o[w].add(p),o[I].add(p),o[y].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,I=T.length;w<I;++w){let y=T[w],x=y.start,N=y.count;for(let U=x,D=x+N;U<D;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new k,A=new k,C=new k,R=new k;function S(w){C.fromBufferAttribute(s,w),R.copy(C);let I=l[w];b.copy(I),b.sub(C.multiplyScalar(C.dot(I))).normalize(),A.crossVectors(R,I);let x=A.dot(o[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,x)}for(let w=0,I=T.length;w<I;++w){let y=T[w],x=y.start,N=y.count;for(let U=x,D=x+N;U<D;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,g=0;for(let _=0,p=o.length;_<p;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new Ne,Hi=new Ri,qr=new jt,Yh=new k,Yr=new k,Kr=new k,Zr=new k,Oo=new k,jr=new k,Kh=new k,$r=new k,ot=class extends yt{constructor(e=new Vt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){jr.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=l[o],u=r[o];h!==0&&(Oo.fromBufferAttribute(u,e),a?jr.addScaledVector(Oo,h):jr.addScaledVector(Oo.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(qr.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(qr,Yh)===null||Hi.origin.distanceToSquared(Yh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],T=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let A=T,C=b;A<C;A+=3){let R=l.getX(A),S=l.getX(A+1),w=l.getX(A+2);s=Jr(this,m,e,n,c,h,u,R,S,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let T=l.getX(p),b=l.getX(p+1),A=l.getX(p+2);s=Jr(this,a,e,n,c,h,u,T,b,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],T=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let A=T,C=b;A<C;A+=3){let R=A,S=A+1,w=A+2;s=Jr(this,m,e,n,c,h,u,R,S,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let T=p,b=p+1,A=p+2;s=Jr(this,a,e,n,c,h,u,T,b,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Xp(i,e,t,n,s,r,a,l){let o;if(e.side===en?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Fn,l),o===null)return null;$r.copy(l),$r.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($r);return c<t.near||c>t.far?null:{distance:c,point:$r.clone(),object:i}}function Jr(i,e,t,n,s,r,a,l,o,c){i.getVertexPosition(l,Yr),i.getVertexPosition(o,Kr),i.getVertexPosition(c,Zr);let h=Xp(i,e,t,n,Yr,Kr,Zr,Kh);if(h){let u=new k;Yi.getBarycoord(Kh,Yr,Kr,Zr,u),s&&(h.uv=Yi.getInterpolatedAttribute(s,l,o,c,u,new ze)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,l,o,c,u,new ze)),a&&(h.normal=Yi.getInterpolatedAttribute(a,l,o,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new k,materialIndex:0};Yi.getNormal(Yr,Kr,Zr,d.normal),h.face=d,h.barycoord=u}return h}var pr=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(h,3)),this.setAttribute("uv",new Mn(u,2));function g(_,p,m,T,b,A,C,R,S,w,I){let y=A/S,x=C/w,N=A/2,U=C/2,D=R/2,V=S+1,B=w+1,H=0,O=0,j=new k;for(let Q=0;Q<B;Q++){let oe=Q*x-U;for(let le=0;le<V;le++){let xe=le*y-N;j[_]=xe*T,j[p]=oe*b,j[m]=D,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[m]=R>0?1:-1,h.push(j.x,j.y,j.z),u.push(le/S),u.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let oe=0;oe<S;oe++){let le=d+oe+V*Q,xe=d+oe+V*(Q+1),Y=d+(oe+1)+V*(Q+1),K=d+(oe+1)+V*Q;o.push(le,xe,K),o.push(xe,Y,K),O+=6}l.addGroup(f,O,I),f+=O,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function qp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Yp={clone:Ns,merge:Zt},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=qp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ea=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new k,Zh=new ze,jh=new ze,vt=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Zh,jh),t.subVectors(jh,Zh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,_s=1,Fl=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vt(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new vt(gs,_s,e,t);r.layers=this.layers,this.add(r);let a=new vt(gs,_s,e,t);a.layers=this.layers,this.add(a);let l=new vt(gs,_s,e,t);l.layers=this.layers,this.add(l);let o=new vt(gs,_s,e,t);o.layers=this.layers,this.add(o);let c=new vt(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,l),e.setRenderTarget(n,3,s),e.render(t,o),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ht{constructor(e,t,n,s,r,a,l,o,c,h){e=e!==void 0?e:[],t=t!==void 0?t:As,super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pr(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Dn});r.uniforms.tEquirect.value=t;let a=new ot(s,r),l=t.minFilter;return t.minFilter===kn&&(t.minFilter=Mt),new Fl(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bo=new k,jp=new k,$p=new Ye,hn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bo.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$p.getNormalMatrix(e),s=this.coplanarPoint(Bo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new jt,Qr=new k,ri=class{constructor(e=new hn,t=new hn,n=new hn,s=new hn,r=new hn,a=new hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],o=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],T=s[13],b=s[14],A=s[15];if(n[0].setComponents(o-r,d-c,p-f,A-m).normalize(),n[1].setComponents(o+r,d+c,p+f,A+m).normalize(),n[2].setComponents(o+a,d+h,p+g,A+T).normalize(),n[3].setComponents(o-a,d-h,p-g,A-T).normalize(),n[4].setComponents(o-l,d-u,p-_,A-b).normalize(),t===ni)n[5].setComponents(o+l,d+u,p+_,A+b).normalize();else if(t===xa)n[5].setComponents(l,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jp(i){let e=new WeakMap;function t(l,o){let c=l.array,h=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,o,c){let h=o.array,u=o.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let o=e.get(l);o&&(i.deleteBuffer(o.buffer),e.delete(l))}function a(l,o){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,o));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,o),c.version=l.version}}return{get:s,remove:r,update:a}}var Hn=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=e/l,d=t/o,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let T=m*d-a;for(let b=0;b<c;b++){let A=b*u-r;g.push(A,-T,0),_.push(0,0,1),p.push(b/l),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let T=0;T<l;T++){let b=T+c*m,A=T+c*(m+1),C=T+1+c*(m+1),R=T+1+c*m;f.push(b,A,R),f.push(A,C,R)}this.setIndex(f),this.setAttribute("position",new Mn(g,3)),this.setAttribute("normal",new Mn(_,3)),this.setAttribute("uv",new Mn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Qp,alphahash_pars_fragment:em,alphamap_fragment:tm,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:_m,color_fragment:ym,color_pars_fragment:xm,color_pars_vertex:vm,color_vertex:Mm,common:bm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Rm,colorspace_fragment:Pm,colorspace_pars_fragment:Cm,envmap_fragment:Im,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Xm,envmap_vertex:Um,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:Hm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Km,lights_phong_pars_fragment:Zm,lights_physical_fragment:jm,lights_physical_pars_fragment:$m,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:_0,normal_pars_fragment:y0,normal_pars_vertex:x0,normal_vertex:v0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:P0,dithering_fragment:C0,dithering_pars_fragment:I0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:K0,uv_pars_vertex:Z0,uv_vertex:j0,worldpos_vertex:$0,background_vert:J0,background_frag:Q0,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:ag,distanceRGBA_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:_g,meshnormal_vert:yg,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Pg,sprite_vert:Cg,sprite_frag:Ig},we={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},zn={basic:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Zt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Zt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Zt([we.points,we.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Zt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Zt([we.common,we.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Zt([we.sprite,we.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Zt([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Zt([we.lights,we.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};zn.physical={uniforms:Zt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ea={r:0,b:0,g:0},Gi=new On,Lg=new Ne;function Dg(i,e,t,n,s,r,a){let l=new Ue(0),o=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function _(T){let b=!1,A=g(T);A===null?m(l,o):A&&A.isColor&&(m(A,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,b){let A=g(b);A&&(A.isCubeTexture||A.mapping===Xa)?(h===void 0&&(h=new ot(new pr(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ns(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(b.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(Gi)),h.material.toneMapped=tt.getTransfer(A.colorSpace)!==dt,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ot(new Hn(2,2),new $t({name:"BackgroundMaterial",uniforms:Ns(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,b){T.getRGB(ea,nd(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,b,a)}return{getClearColor:function(){return l},setClearColor:function(T,b=1){l.set(T),o=b,m(l,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(l,o)},render:_,addToRenderList:p}}function Ng(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(y,x,N,U,D){let V=!1,B=u(U,N,x);r!==B&&(r=B,c(r.object)),V=f(y,U,N,D),V&&g(y,U,N,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,A(y,x,N,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function o(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,x,N){let U=N.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let V=D[x.id];V===void 0&&(V={},D[x.id]=V);let B=V[U];return B===void 0&&(B=d(o()),V[U]=B),B}function d(y){let x=[],N=[],U=[];for(let D=0;D<t;D++)x[D]=0,N[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:N,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,x,N,U){let D=r.attributes,V=x.attributes,B=0,H=N.getAttributes();for(let O in H)if(H[O].location>=0){let Q=D[O],oe=V[O];if(oe===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(y,x,N,U){let D={},V=x.attributes,B=0,H=N.getAttributes();for(let O in H)if(H[O].location>=0){let Q=V[O];Q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),D[O]=oe,B++}r.attributes=D,r.attributesNum=B,r.index=U}function _(){let y=r.newAttributes;for(let x=0,N=y.length;x<N;x++)y[x]=0}function p(y){m(y,0)}function m(y,x){let N=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;N[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),D[y]!==x&&(i.vertexAttribDivisor(y,x),D[y]=x)}function T(){let y=r.newAttributes,x=r.enabledAttributes;for(let N=0,U=x.length;N<U;N++)x[N]!==y[N]&&(i.disableVertexAttribArray(N),x[N]=0)}function b(y,x,N,U,D,V,B){B===!0?i.vertexAttribIPointer(y,x,N,D,V):i.vertexAttribPointer(y,x,N,U,D,V)}function A(y,x,N,U){_();let D=U.attributes,V=N.getAttributes(),B=x.defaultAttributeValues;for(let H in V){let O=V[H];if(O.location>=0){let j=D[H];if(j===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let Q=j.normalized,oe=j.itemSize,le=e.get(j);if(le===void 0)continue;let xe=le.buffer,Y=le.type,K=le.bytesPerElement,se=Y===i.INT||Y===i.UNSIGNED_INT||j.gpuType===fc;if(j.isInterleavedBufferAttribute){let re=j.data,Te=re.stride,te=j.offset;if(re.isInstancedInterleavedBuffer){for(let $=0;$<O.locationSize;$++)m(O.location+$,re.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let $=0;$<O.locationSize;$++)p(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let $=0;$<O.locationSize;$++)b(O.location+$,oe/O.locationSize,Y,Q,Te*K,(te+oe/O.locationSize*$)*K,se)}else{if(j.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)m(O.location+re,j.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let re=0;re<O.locationSize;re++)p(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let re=0;re<O.locationSize;re++)b(O.location+re,oe/O.locationSize,Y,Q,oe*K,oe/O.locationSize*re*K,se)}}else if(B!==void 0){let Q=B[H];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}T()}function C(){w();for(let y in n){let x=n[y];for(let N in x){let U=x[N];for(let D in U)h(U[D].object),delete U[D];delete x[N]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let x=n[y.id];for(let N in x){let U=x[N];for(let D in U)h(U[D].object),delete U[D];delete x[N]}delete n[y.id]}function S(y){for(let x in n){let N=n[x];if(N[y.id]===void 0)continue;let U=N[y.id];for(let D in U)h(U[D].object),delete U[D];delete N[y.id]}}function w(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:T}}function Ug(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function o(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)t.update(g,n,d[_])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=o}function zg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Pt&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let w=S===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==dn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==qt&&!w)}function o(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:C,maxSamples:R}}function kg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hn,l=new Ye,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,b=T*4,A=m.clippingState||null;o.value=A,A=h(g,d,b,f);for(let C=0;C!==b;++C)A[C]=t[C];m.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=o.value,g!==!0||p===null){let m=f+_*4,T=d.matrixWorldInverse;l.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,A=f;b!==_;++b,A+=4)a.copy(u[b]).applyMatrix4(T,l),a.normal.toArray(p,A),p[A+3]=a.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Fg(i){let e=new WeakMap;function t(a,l){return l===hr?a.mapping=As:l===ol&&(a.mapping=Rs),a}function n(a){if(a&&a.isTexture){let l=a.mapping;if(l===hr||l===ol)if(e.has(a)){let o=e.get(a).texture;return t(o,a.mapping)}else{let o=a.image;if(o&&o.height>0){let c=new Ol(o.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let l=a.target;l.removeEventListener("dispose",s);let o=e.get(l);o!==void 0&&(e.delete(l),o.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vn=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ms=4,$h=[.125,.215,.35,.446,.526,.582],Ki=20,Ho=new Vn,Jh=new Ue,Vo=null,Go=0,Wo=0,Xo=!1,Xi=(1+Math.sqrt(5))/2,ys=1/Xi,Qh=[new k(-Xi,ys,0),new k(Xi,ys,0),new k(-ys,0,Xi),new k(ys,0,Xi),new k(0,Xi,-ys),new k(0,Xi,ys),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vo,Go,Wo),this._renderer.xr.enabled=Xo,e.scissorTest=!1,ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vo=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:tn,format:Pt,colorSpace:Tt,depthBuffer:!1},s=eu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,e,t)}return s}_compileMaterial(e){let t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,n,s){let l=new vt(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jh),h.toneMapping=Ai,h.autoClear=!1;let f=new Bn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new ot(new pr,f),_=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Jh),_=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(l.up.set(0,o[m],0),l.lookAt(c[m],0,0)):T===1?(l.up.set(0,0,o[m]),l.lookAt(0,c[m],0)):(l.up.set(0,o[m],0),l.lookAt(0,0,c[m]));let b=this._cubeSize;ta(s,T*b,m>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ot(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;let o=this._cubeSize;ta(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Ho)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Qh[(s-r-1)%Qh.length];this._blur(e,r-1,r,a,l)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,l){let o=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ki;p>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let m=[],T=0;for(let S=0;S<Ki;++S){let w=S/_,I=Math.exp(-w*w/2);m.push(I),S===0?T+=I:S<p&&(T+=2*I)}for(let S=0;S<m.length;S++)m[S]=m[S]/T;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let A=this._sizeLods[s],C=3*A*(s>b-Ms?s-b+Ms:0),R=4*(this._cubeSize-A);ta(t,C,R,3*A,2*A),o.setRenderTarget(t),o.render(u,Ho)}};function Og(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+$h.length;for(let a=0;a<r;a++){let l=Math.pow(2,s);t.push(l);let o=1/l;a>i-Ms?o=$h[a-i+Ms-1]:a===0&&(o=0),n.push(o);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,T=new Float32Array(_*g*f),b=new Float32Array(p*g*f),A=new Float32Array(m*g*f);for(let R=0;R<f;R++){let S=R%3*2/3-1,w=R>2?0:-1,I=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];T.set(I,_*g*R),b.set(d,p*g*R);let y=[R,R,R,R,R,R];A.set(y,m*g*R)}let C=new Vt;C.setAttribute("position",new ut(T,_)),C.setAttribute("uv",new ut(b,p)),C.setAttribute("faceIndex",new ut(A,m)),e.push(C),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eu(i,e,t){let n=new Ct(i,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Bg(i,e,t){let n=new Float32Array(Ki),s=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function tu(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function nu(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function Hg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let o=l.mapping,c=o===hr||o===ol,h=o===As||o===Rs;if(c||h){let u=e.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new Aa(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let f=l.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Aa(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let o=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&o++;return o===c}function r(l){let o=l.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Vg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ma("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function o(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let T=f.array;_=f.version;for(let b=0,A=T.length;b<A;b+=3){let C=T[b+0],R=T[b+1],S=T[b+2];d.push(C,R,R,S,S,C)}}else if(g!==void 0){let T=g.array;_=g.version;for(let b=0,A=T.length/3-1;b<A;b+=3){let C=b+0,R=b+1,S=b+2;d.push(C,R,R,S,S,C)}}else return;let p=new(Qu(d)?wa:Sa)(d,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:o,getWireframeAttribute:h}}function Wg(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let T=0;T<g;T++)m+=f[T];for(let T=0;T<_.length;T++)t.update(m,n,_[T])}}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,e,t){let n=new WeakMap,s=new Ze;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let I=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let A=l.attributes.position.count*b,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*C*4*u),S=new Ma(R,A,C,u);S.type=qt,S.needsUpdate=!0;let w=b*4;for(let y=0;y<u;y++){let x=p[y],N=m[y],U=T[y],D=A*C*4*y;for(let V=0;V<x.count;V++){let B=V*w;f===!0&&(s.fromBufferAttribute(x,V),R[D+B+0]=s.x,R[D+B+1]=s.y,R[D+B+2]=s.z,R[D+B+3]=0),g===!0&&(s.fromBufferAttribute(N,V),R[D+B+4]=s.x,R[D+B+5]=s.y,R[D+B+6]=s.z,R[D+B+7]=0),_===!0&&(s.fromBufferAttribute(U,V),R[D+B+8]=s.x,R[D+B+9]=s.y,R[D+B+10]=s.z,R[D+B+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new ze(A,C)},n.set(l,d),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yg(i,e,t,n){let s=new WeakMap;function r(o){let c=n.render.frame,h=o.geometry,u=e.get(o,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",l)===!1&&o.addEventListener("dispose",l),s.get(o)!==c&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),s.set(o,c))),o.isSkinnedMesh){let d=o.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function l(o){let c=o.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Pi=class extends Ht{constructor(e,t,n,s,r,a,l,o,c,h=Ss){if(h!==Ss&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=fn),n===void 0&&h===Cs&&(n=Ps),super(null,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:ft,this.minFilter=o!==void 0?o:ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=new Ht,iu=new Pi(1,1),rd=new Ma,ad=new kl,od=new Ta,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=su[s];if(r===void 0&&(r=new Float32Array(s),su[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ka(i,e){let t=ru[e];t===void 0&&(t=new Int32Array(e),ru[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Lt(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;ou.set(n),i.uniformMatrix3fv(this.addr,!1,ou),Lt(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Lt(t,n)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function r1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(iu.compareFunction=Ju,r=iu):r=sd,t.setTexture2D(e||r,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ad,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||od,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function f1(i){switch(i){case 5126:return Kg;case 35664:return Zg;case 35665:return jg;case 35666:return $g;case 35674:return Jg;case 35675:return Qg;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function _1(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function y1(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x1(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v1(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function b1(i,e){i.uniform2iv(this.addr,e)}function S1(i,e){i.uniform3iv(this.addr,e)}function w1(i,e){i.uniform4iv(this.addr,e)}function E1(i,e){i.uniform1uiv(this.addr,e)}function T1(i,e){i.uniform2uiv(this.addr,e)}function A1(i,e){i.uniform3uiv(this.addr,e)}function R1(i,e){i.uniform4uiv(this.addr,e)}function P1(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||sd,r[a])}function C1(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function I1(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||od,r[a])}function L1(i,e,t){let n=this.cache,s=e.length,r=Ka(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return _1;case 35674:return y1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}var Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f1(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},qo=/(\w+)(\])?(\[|\.)?/g;function cu(i,e){i.seq.push(e),i.map[e.id]=e}function N1(i,e,t){let n=i.name,s=n.length;for(qo.lastIndex=0;;){let r=qo.exec(n),a=qo.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){cu(t,c===void 0?new Bl(l,i,e):new Hl(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Vl(l),cu(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);N1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var U1=37297,z1=0;function k1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}function F1(i){let e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(i),n;switch(e===t?n="":e===ya&&t===_a?n="LinearDisplayP3ToLinearSRGB":e===_a&&t===ya&&(n="LinearSRGBToLinearDisplayP3"),i){case Tt:case Ya:return[n,"LinearTransferOETF"];case zt:case yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function uu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+k1(i.getShaderSource(e),a)}else return s}function O1(i,e){let t=F1(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B1(i,e){let t;switch(e){case qf:t="Linear";break;case Yf:t="Reinhard";break;case Kf:t="Cineon";break;case uc:t="ACESFilmic";break;case jf:t="AgX";break;case $f:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var na=new k;function H1(){tt.getLuminanceCoefficients(na);let i=na.x.toFixed(4),e=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function G1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function rr(i){return i!==""}function du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(i){return i.replace(X1,Y1)}var q1=new Map;function Y1(i,e){let t=He[e];if(t===void 0){let n=q1.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gl(t)}var K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(i){return i.replace(K1,Z1)}function Z1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function j1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function $1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rs:e="ENVMAP_MODE_REFRACTION";break}return e}function Q1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ou:e="ENVMAP_BLENDING_MULTIPLY";break;case Wf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function e_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function t_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=j1(t),c=$1(t),h=J1(t),u=Q1(t),d=e_(t),f=V1(t),g=G1(r),_=s.createProgram(),p,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rr).join(`
`),m.length>0&&(m+=`
`)):(p=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),m=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?He.tonemapping_pars_fragment:"",t.toneMapping!==Ai?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),H1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=Gl(a),a=du(a,t),a=fu(a,t),l=Gl(l),l=du(l,t),l=fu(l,t),a=pu(a),l=pu(l),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=T+p+a,A=T+m+l,C=hu(s,s.VERTEX_SHADER,b),R=hu(s,s.FRAGMENT_SHADER,A);s.attachShader(_,C),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(x){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(C).trim(),D=s.getShaderInfoLog(R).trim(),V=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,R);else{let H=uu(s,C,"vertex"),O=uu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+N+`
`+H+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||D==="")&&(B=!1);B&&(x.diagnostics={runnable:V,programLog:N,vertexShader:{log:U,prefix:p},fragmentShader:{log:D,prefix:m}})}s.deleteShader(C),s.deleteShader(R),w=new Es(s,_),I=W1(s,_)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let I;this.getAttributes=function(){return I===void 0&&S(this),I};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,U1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}var n_=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(i,e,t,n,s,r,a){let l=new ba,o=new Wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,N,U,D){let V=U.fog,B=D.geometry,H=y.isMeshStandardMaterial?U.environment:null,O=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),j=O&&O.mapping===Xa?O.image.height:null,Q=_[y.type];y.precision!==null&&(g=s.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=oe!==void 0?oe.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let Y,K,se,re;if(Q){let Ot=zn[Q];Y=Ot.vertexShader,K=Ot.fragmentShader}else Y=y.vertexShader,K=y.fragmentShader,o.update(y),se=o.getVertexShaderID(y),re=o.getFragmentShaderID(y);let Te=i.getRenderTarget(),te=D.isInstancedMesh===!0,$=D.isBatchedMesh===!0,ie=!!y.map,ce=!!y.matcap,L=!!O,Ve=!!y.aoMap,Me=!!y.lightMap,fe=!!y.bumpMap,Ce=!!y.normalMap,Oe=!!y.displacementMap,Le=!!y.emissiveMap,P=!!y.metalnessMap,M=!!y.roughnessMap,X=y.anisotropy>0,q=y.clearcoat>0,ae=y.dispersion>0,J=y.iridescence>0,_e=y.sheen>0,pe=y.transmission>0,be=X&&!!y.anisotropyMap,Be=q&&!!y.clearcoatMap,he=q&&!!y.clearcoatNormalMap,ye=q&&!!y.clearcoatRoughnessMap,Re=J&&!!y.iridescenceMap,ke=J&&!!y.iridescenceThicknessMap,Ee=_e&&!!y.sheenColorMap,qe=_e&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,Ke=!!y.specularColorMap,G=!!y.specularIntensityMap,Se=pe&&!!y.transmissionMap,Z=pe&&!!y.thicknessMap,ee=!!y.gradientMap,ge=!!y.alphaMap,ve=y.alphaTest>0,je=!!y.alphaHash,_t=!!y.extensions,Nt=Ai;y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Je={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:K,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:$,batchingColor:$&&D._colorsTexture!==null,instancing:te,instancingColor:te&&D.instanceColor!==null,instancingMorph:te&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Tt,alphaToCoverage:!!y.alphaToCoverage,map:ie,matcap:ce,envMap:L,envMapMode:L&&O.mapping,envMapCubeUVHeight:j,aoMap:Ve,lightMap:Me,bumpMap:fe,normalMap:Ce,displacementMap:f&&Oe,emissiveMap:Le,normalMapObjectSpace:Ce&&y.normalMapType===np,normalMapTangentSpace:Ce&&y.normalMapType===$u,metalnessMap:P,roughnessMap:M,anisotropy:X,anisotropyMap:be,clearcoat:q,clearcoatMap:Be,clearcoatNormalMap:he,clearcoatRoughnessMap:ye,dispersion:ae,iridescence:J,iridescenceMap:Re,iridescenceThicknessMap:ke,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:qe,specularMap:Fe,specularColorMap:Ke,specularIntensityMap:G,transmission:pe,transmissionMap:Se,thicknessMap:Z,gradientMap:ee,opaque:y.transparent===!1&&y.blending===bs&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ve,alphaHash:je,combine:y.combine,mapUv:ie&&p(y.map.channel),aoMapUv:Ve&&p(y.aoMap.channel),lightMapUv:Me&&p(y.lightMap.channel),bumpMapUv:fe&&p(y.bumpMap.channel),normalMapUv:Ce&&p(y.normalMap.channel),displacementMapUv:Oe&&p(y.displacementMap.channel),emissiveMapUv:Le&&p(y.emissiveMap.channel),metalnessMapUv:P&&p(y.metalnessMap.channel),roughnessMapUv:M&&p(y.roughnessMap.channel),anisotropyMapUv:be&&p(y.anisotropyMap.channel),clearcoatMapUv:Be&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:qe&&p(y.sheenRoughnessMap.channel),specularMapUv:Fe&&p(y.specularMap.channel),specularColorMapUv:Ke&&p(y.specularColorMap.channel),specularIntensityMapUv:G&&p(y.specularIntensityMap.channel),transmissionMapUv:Se&&p(y.transmissionMap.channel),thicknessMapUv:Z&&p(y.thicknessMap.channel),alphaMapUv:ge&&p(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ce||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(ie||ge),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:xe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:ie&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:_t&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&y.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function T(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)x.push(N),x.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(b(x,y),A(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function b(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function A(y,x){l.disableAll(),x.supportsVertexTextures&&l.enable(0),x.instancing&&l.enable(1),x.instancingColor&&l.enable(2),x.instancingMorph&&l.enable(3),x.matcap&&l.enable(4),x.envMap&&l.enable(5),x.normalMapObjectSpace&&l.enable(6),x.normalMapTangentSpace&&l.enable(7),x.clearcoat&&l.enable(8),x.iridescence&&l.enable(9),x.alphaTest&&l.enable(10),x.vertexColors&&l.enable(11),x.vertexAlphas&&l.enable(12),x.vertexUv1s&&l.enable(13),x.vertexUv2s&&l.enable(14),x.vertexUv3s&&l.enable(15),x.vertexTangents&&l.enable(16),x.anisotropy&&l.enable(17),x.alphaHash&&l.enable(18),x.batching&&l.enable(19),x.dispersion&&l.enable(20),x.batchingColor&&l.enable(21),y.push(l.mask),l.disableAll(),x.fog&&l.enable(0),x.useFog&&l.enable(1),x.flatShading&&l.enable(2),x.logarithmicDepthBuffer&&l.enable(3),x.reverseDepthBuffer&&l.enable(4),x.skinning&&l.enable(5),x.morphTargets&&l.enable(6),x.morphNormals&&l.enable(7),x.morphColors&&l.enable(8),x.premultipliedAlpha&&l.enable(9),x.shadowMapEnabled&&l.enable(10),x.doubleSided&&l.enable(11),x.flipSided&&l.enable(12),x.useDepthPacking&&l.enable(13),x.dithering&&l.enable(14),x.transmission&&l.enable(15),x.sheen&&l.enable(16),x.opaque&&l.enable(17),x.pointsUvs&&l.enable(18),x.decodeVideoTexture&&l.enable(19),x.alphaToCoverage&&l.enable(20),y.push(l.mask)}function C(y){let x=_[y.type],N;if(x){let U=zn[x];N=Yp.clone(U.uniforms)}else N=y.uniforms;return N}function R(y,x){let N;for(let U=0,D=h.length;U<D;U++){let V=h[U];if(V.cacheKey===x){N=V,++N.usedTimes;break}}return N===void 0&&(N=new t_(i,x,y,r),h.push(N)),N}function S(y){if(--y.usedTimes===0){let x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function w(y){o.remove(y)}function I(){o.dispose()}return{getParameters:m,getProgramCacheKey:T,getUniforms:C,acquireProgram:R,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:I}}function s_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function l(u,d,f,g,_,p){let m=a(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function o(u,d,f,g,_,p){let m=a(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||r_),n.length>1&&n.sort(d||gu),s.length>1&&s.sort(d||gu)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:o,finish:h,sort:c}}function a_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _u,i.set(n,[a])):s>=r.length?(a=new _u,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ue};break;case"SpotLight":t={position:new k,direction:new k,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u_(i){let e=new o_,t=l_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Ne,a=new Ne;function l(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,T=0,b=0,A=0,C=0,R=0,S=0;c.sort(h_);for(let I=0,y=c.length;I<y;I++){let x=c[I],N=x.color,U=x.intensity,D=x.distance,V=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=N.r*U,u+=N.g*U,d+=N.b*U;else if(x.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(x.sh.coefficients[B],U);S++}else if(x.isDirectionalLight){let B=e.get(x);if(B.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let H=x.shadow,O=t.get(x);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=x.shadow.matrix,T++}n.directional[f]=B,f++}else if(x.isSpotLight){let B=e.get(x);B.position.setFromMatrixPosition(x.matrixWorld),B.color.copy(N).multiplyScalar(U),B.distance=D,B.coneCos=Math.cos(x.angle),B.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),B.decay=x.decay,n.spot[_]=B;let H=x.shadow;if(x.map&&(n.spotLightMap[C]=x.map,C++,H.updateMatrices(x),x.castShadow&&R++),n.spotLightMatrix[_]=H.matrix,x.castShadow){let O=t.get(x);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=V,A++}_++}else if(x.isRectAreaLight){let B=e.get(x);B.color.copy(N).multiplyScalar(U),B.halfWidth.set(x.width*.5,0,0),B.halfHeight.set(0,x.height*.5,0),n.rectArea[p]=B,p++}else if(x.isPointLight){let B=e.get(x);if(B.color.copy(x.color).multiplyScalar(x.intensity),B.distance=x.distance,B.decay=x.decay,x.castShadow){let H=x.shadow,O=t.get(x);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=x.shadow.matrix,b++}n.point[g]=B,g++}else if(x.isHemisphereLight){let B=e.get(x);B.skyColor.copy(x.color).multiplyScalar(U),B.groundColor.copy(x.groundColor).multiplyScalar(U),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==p||w.hemiLength!==m||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==A||w.numSpotMaps!==C||w.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=A+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=p,w.hemiLength=m,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=A,w.numSpotMaps=C,w.numLightProbes=S,n.version=c_++)}function o(c,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let b=c[m];if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=n.spot[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),_++}}}return{setup:l,setupView:o,state:n}}function yu(i){let e=new u_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function l(){e.setup(t)}function o(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:o,pushLight:r,pushShadow:a}}function d_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new yu(i),e.set(s,[l])):r>=a.length?(l=new yu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ql=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yl=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(i,e,t){let n=new ri,s=new ze,r=new ze,a=new Ze,l=new ql({depthPacking:tp}),o=new Yl,c={},h=t.maxTextureSize,u={[Fn]:en,[en]:Fn,[Bt]:Bt},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let m=this.type;this.render=function(R,S,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let I=i.getRenderTarget(),y=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Dn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=m!==Qn&&this.type===Qn,D=m===Qn&&this.type!==Qn;for(let V=0,B=R.length;V<B;V++){let H=R[V],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||U===!0||D===!0){let oe=this.type!==Qn?{minFilter:ft,magFilter:ft}:{};O.map!==null&&O.map.dispose(),O.map=new Ct(s.x,s.y,oe),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let Q=O.getViewportCount();for(let oe=0;oe<Q;oe++){let le=O.getViewport(oe);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),N.viewport(a),O.updateMatrices(H,oe),n=O.getFrustum(),A(S,w,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Qn&&T(O,w),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,y,x)};function T(R,S){let w=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ct(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(S,null,w,d,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(S,null,w,f,_,null)}function b(R,S,w,I){let y=null,x=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(x!==void 0)y=x;else if(y=w.isPointLight===!0?o:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=y.uuid,U=S.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let V=D[U];V===void 0&&(V=y.clone(),D[U]=V,S.addEventListener("dispose",C)),y=V}if(y.visible=S.visible,y.wireframe=S.wireframe,I===Qn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=w}return y}function A(R,S,w,I,y){if(R.visible===!1)return;if(R.layers.test(S.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Qn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let U=e.update(R),D=R.material;if(Array.isArray(D)){let V=U.groups;for(let B=0,H=V.length;B<H;B++){let O=V[B],j=D[O.materialIndex];if(j&&j.visible){let Q=b(R,j,I,y);R.onBeforeShadow(i,R,S,w,U,Q,O),i.renderBufferDirect(w,null,U,Q,R,O),R.onAfterShadow(i,R,S,w,U,Q,O)}}}else if(D.visible){let V=b(R,D,I,y);R.onBeforeShadow(i,R,S,w,U,V,null),i.renderBufferDirect(w,null,U,V,R,null),R.onAfterShadow(i,R,S,w,U,V,null)}}let N=R.children;for(let U=0,D=N.length;U<D;U++)A(N[U],S,w,I,y)}function C(R){R.target.removeEventListener("dispose",C);for(let w in c){let I=c[w],y=R.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}var g_={[el]:tl,[nl]:rl,[il]:al,[Ts]:sl,[tl]:el,[rl]:nl,[al]:il,[sl]:Ts};function __(i){function e(){let G=!1,Se=new Ze,Z=null,ee=new Ze(0,0,0,0);return{setMask:function(ge){Z!==ge&&!G&&(i.colorMask(ge,ge,ge,ge),Z=ge)},setLocked:function(ge){G=ge},setClear:function(ge,ve,je,_t,Nt){Nt===!0&&(ge*=_t,ve*=_t,je*=_t),Se.set(ge,ve,je,_t),ee.equals(Se)===!1&&(i.clearColor(ge,ve,je,_t),ee.copy(Se))},reset:function(){G=!1,Z=null,ee.set(-1,0,0,0)}}}function t(){let G=!1,Se=!1,Z=null,ee=null,ge=null;return{setReversed:function(ve){Se=ve},setTest:function(ve){ve?se(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!G&&(i.depthMask(ve),Z=ve)},setFunc:function(ve){if(Se&&(ve=g_[ve]),ee!==ve){switch(ve){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=ve}},setLocked:function(ve){G=ve},setClear:function(ve){ge!==ve&&(i.clearDepth(ve),ge=ve)},reset:function(){G=!1,Z=null,ee=null,ge=null}}}function n(){let G=!1,Se=null,Z=null,ee=null,ge=null,ve=null,je=null,_t=null,Nt=null;return{setTest:function(Je){G||(Je?se(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Je){Se!==Je&&!G&&(i.stencilMask(Je),Se=Je)},setFunc:function(Je,Ot,an){(Z!==Je||ee!==Ot||ge!==an)&&(i.stencilFunc(Je,Ot,an),Z=Je,ee=Ot,ge=an)},setOp:function(Je,Ot,an){(ve!==Je||je!==Ot||_t!==an)&&(i.stencilOp(Je,Ot,an),ve=Je,je=Ot,_t=an)},setLocked:function(Je){G=Je},setClear:function(Je){Nt!==Je&&(i.clearStencil(Je),Nt=Je)},reset:function(){G=!1,Se=null,Z=null,ee=null,ge=null,ve=null,je=null,_t=null,Nt=null}}}let s=new e,r=new t,a=new n,l=new WeakMap,o=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,T=null,b=null,A=null,C=null,R=new Ue(0,0,0),S=0,w=!1,I=null,y=null,x=null,N=null,U=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,B=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=B>=2);let O=null,j={},Q=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),le=new Ze().fromArray(Q),xe=new Ze().fromArray(oe);function Y(G,Se,Z,ee){let ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(G,ve),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Z;je++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Se+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}let K={};K[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),se(i.DEPTH_TEST),r.setFunc(Ts),Me(!1),fe(Sh),se(i.CULL_FACE),L(Dn);function se(G){c[G]!==!0&&(i.enable(G),c[G]=!0)}function re(G){c[G]!==!1&&(i.disable(G),c[G]=!1)}function Te(G,Se){return h[G]!==Se?(i.bindFramebuffer(G,Se),h[G]=Se,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Se),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function te(G,Se){let Z=d,ee=!1;if(G){Z=u.get(Se),Z===void 0&&(Z=[],u.set(Se,Z));let ge=G.textures;if(Z.length!==ge.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,je=ge.length;ve<je;ve++)Z[ve]=i.COLOR_ATTACHMENT0+ve;Z.length=ge.length,ee=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Z)}function $(G){return f!==G?(i.useProgram(G),f=G,!0):!1}let ie={[qi]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};ie[Pf]=i.MIN,ie[Cf]=i.MAX;let ce={[If]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[zf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(G,Se,Z,ee,ge,ve,je,_t,Nt,Je){if(G===Dn){g===!0&&(re(i.BLEND),g=!1);return}if(g===!1&&(se(i.BLEND),g=!0),G!==Tf){if(G!==_||Je!==w){if((p!==qi||b!==qi)&&(i.blendEquation(i.FUNC_ADD),p=qi,b=qi),Je)switch(G){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}m=null,T=null,A=null,C=null,R.set(0,0,0),S=0,_=G,w=Je}return}ge=ge||Se,ve=ve||Z,je=je||ee,(Se!==p||ge!==b)&&(i.blendEquationSeparate(ie[Se],ie[ge]),p=Se,b=ge),(Z!==m||ee!==T||ve!==A||je!==C)&&(i.blendFuncSeparate(ce[Z],ce[ee],ce[ve],ce[je]),m=Z,T=ee,A=ve,C=je),(_t.equals(R)===!1||Nt!==S)&&(i.blendColor(_t.r,_t.g,_t.b,Nt),R.copy(_t),S=Nt),_=G,w=!1}function Ve(G,Se){G.side===Bt?re(i.CULL_FACE):se(i.CULL_FACE);let Z=G.side===en;Se&&(Z=!Z),Me(Z),G.blending===bs&&G.transparent===!1?L(Dn):L(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let ee=G.stencilWrite;a.setTest(ee),ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Oe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function fe(G){G!==wf?(se(i.CULL_FACE),G!==y&&(G===Sh?i.cullFace(i.BACK):G===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),y=G}function Ce(G){G!==x&&(V&&i.lineWidth(G),x=G)}function Oe(G,Se,Z){G?(se(i.POLYGON_OFFSET_FILL),(N!==Se||U!==Z)&&(i.polygonOffset(Se,Z),N=Se,U=Z)):re(i.POLYGON_OFFSET_FILL)}function Le(G){G?se(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function P(G){G===void 0&&(G=i.TEXTURE0+D-1),O!==G&&(i.activeTexture(G),O=G)}function M(G,Se,Z){Z===void 0&&(O===null?Z=i.TEXTURE0+D-1:Z=O);let ee=j[Z];ee===void 0&&(ee={type:void 0,texture:void 0},j[Z]=ee),(ee.type!==G||ee.texture!==Se)&&(O!==Z&&(i.activeTexture(Z),O=Z),i.bindTexture(G,Se||K[G]),ee.type=G,ee.texture=Se)}function X(){let G=j[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(G){le.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),le.copy(G))}function Ee(G){xe.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),xe.copy(G))}function qe(G,Se){let Z=o.get(Se);Z===void 0&&(Z=new WeakMap,o.set(Se,Z));let ee=Z.get(G);ee===void 0&&(ee=i.getUniformBlockIndex(Se,G.name),Z.set(G,ee))}function Fe(G,Se){let ee=o.get(Se).get(G);l.get(Se)!==ee&&(i.uniformBlockBinding(Se,ee,G.__bindingPointIndex),l.set(Se,ee))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},O=null,j={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,p=null,m=null,T=null,b=null,A=null,C=null,R=new Ue(0,0,0),S=0,w=!1,I=null,y=null,x=null,N=null,U=null,le.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:se,disable:re,bindFramebuffer:Te,drawBuffers:te,useProgram:$,setBlending:L,setMaterial:Ve,setFlipSided:Me,setCullFace:fe,setLineWidth:Ce,setPolygonOffset:Oe,setScissorTest:Le,activeTexture:P,bindTexture:M,unbindTexture:X,compressedTexImage2D:q,compressedTexImage3D:ae,texImage2D:ye,texImage3D:Re,updateUBOMapping:qe,uniformBlockBinding:Fe,texStorage2D:Be,texStorage3D:he,texSubImage2D:J,texSubImage3D:_e,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:ke,viewport:Ee,reset:Ke}}function xu(i,e,t,n){let s=y_(n);switch(t){case Wu:return i*e;case qu:return i*e;case Yu:return i*e*2;case gc:return i*e/s.components*s.byteLength;case Sr:return i*e/s.components*s.byteLength;case Ku:return i*e*2/s.components*s.byteLength;case _c:return i*e*2/s.components*s.byteLength;case Xu:return i*e*3/s.components*s.byteLength;case Pt:return i*e*4/s.components*s.byteLength;case wr:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case Pl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zu:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y_(i){switch(i){case dn:case Hu:return{byteLength:1,components:1};case dr:case Vu:case tn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case fn:case fc:case qt:return{byteLength:4,components:1};case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function x_(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return f?new OffscreenCanvas(P,M):fr("canvas")}function _(P,M,X){let q=1,ae=Le(P);if((ae.width>X||ae.height>X)&&(q=X/Math.max(ae.width,ae.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(q*ae.width),_e=Math.floor(q*ae.height);u===void 0&&(u=g(J,_e));let pe=M?g(J,_e):u;return pe.width=J,pe.height=_e,pe.getContext("2d").drawImage(P,0,0,J,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+_e+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==ft&&P.minFilter!==Mt}function m(P){i.generateMipmap(P)}function T(P,M,X,q,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=M;if(M===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),M===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),M===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){let _e=ae?ga:tt.getTransfer(q);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=_e===dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(P,M){let X;return P?M===null||M===fn||M===Ps?X=i.DEPTH24_STENCIL8:M===qt?X=i.DEPTH32F_STENCIL8:M===dr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fn||M===Ps?X=i.DEPTH_COMPONENT24:M===qt?X=i.DEPTH_COMPONENT32F:M===dr&&(X=i.DEPTH_COMPONENT16),X}function A(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==ft&&P.minFilter!==Mt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function C(P){let M=P.target;M.removeEventListener("dispose",C),S(M),M.isVideoTexture&&h.delete(M)}function R(P){let M=P.target;M.removeEventListener("dispose",R),I(M)}function S(P){let M=n.get(P);if(M.__webglInit===void 0)return;let X=P.source,q=d.get(X);if(q){let ae=q[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&w(P),Object.keys(q).length===0&&d.delete(X)}n.remove(P)}function w(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let X=P.source,q=d.get(X);delete q[M.__cacheKey],a.memory.textures--}function I(P){let M=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let ae=0;ae<M.__webglFramebuffer[q].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[q][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=P.textures;for(let q=0,ae=X.length;q<ae;q++){let J=n.get(X[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(X[q])}n.remove(P)}let y=0;function x(){y=0}function N(){let P=y;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),y+=1,P}function U(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function D(P,M){let X=n.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(X,P,M);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function V(P,M){let X=n.get(P);if(P.version>0&&X.__version!==P.version){xe(X,P,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function B(P,M){let X=n.get(P);if(P.version>0&&X.__version!==P.version){xe(X,P,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function H(P,M){let X=n.get(P);if(P.version>0&&X.__version!==P.version){Y(X,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let O={[ii]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},j={[ft]:i.NEAREST,[dc]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[ar]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Q={[ip]:i.NEVER,[cp]:i.ALWAYS,[sp]:i.LESS,[Ju]:i.LEQUAL,[rp]:i.EQUAL,[lp]:i.GEQUAL,[ap]:i.GREATER,[op]:i.NOTEQUAL};function oe(P,M){if(M.type===qt&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mt||M.magFilter===ar||M.magFilter===vs||M.magFilter===kn||M.minFilter===Mt||M.minFilter===ar||M.minFilter===vs||M.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,O[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,O[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,O[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,j[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,j[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ft||M.minFilter!==vs&&M.minFilter!==kn||M.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(P,M){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",C));let q=M.source,ae=d.get(q);ae===void 0&&(ae={},d.set(q,ae));let J=U(M);if(J!==P.__cacheKey){ae[J]===void 0&&(ae[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[J].usedTimes++;let _e=ae[P.__cacheKey];_e!==void 0&&(ae[P.__cacheKey].usedTimes--,_e.usedTimes===0&&w(M)),P.__cacheKey=J,P.__webglTexture=ae[J].texture}return X}function xe(P,M,X){let q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=i.TEXTURE_3D);let ae=le(P,M),J=M.source;t.bindTexture(q,P.__webglTexture,i.TEXTURE0+X);let _e=n.get(J);if(J.version!==_e.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let pe=tt.getPrimaries(tt.workingColorSpace),be=M.colorSpace===Ei?null:tt.getPrimaries(M.colorSpace),Be=M.colorSpace===Ei||pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let he=_(M.image,!1,s.maxTextureSize);he=Oe(M,he);let ye=r.convert(M.format,M.colorSpace),Re=r.convert(M.type),ke=T(M.internalFormat,ye,Re,M.colorSpace,M.isVideoTexture);oe(q,M);let Ee,qe=M.mipmaps,Fe=M.isVideoTexture!==!0,Ke=_e.__version===void 0||ae===!0,G=J.dataReady,Se=A(M,he);if(M.isDepthTexture)ke=b(M.format===Cs,M.type),Ke&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,ye,Re,null));else if(M.isDataTexture)if(qe.length>0){Fe&&Ke&&t.texStorage2D(i.TEXTURE_2D,Se,ke,qe[0].width,qe[0].height);for(let Z=0,ee=qe.length;Z<ee;Z++)Ee=qe[Z],Fe?G&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,ye,Re,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,ye,Re,Ee.data);M.generateMipmaps=!1}else Fe?(Ke&&t.texStorage2D(i.TEXTURE_2D,Se,ke,he.width,he.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,ye,Re,he.data)):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,ye,Re,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,qe[0].width,qe[0].height,he.depth);for(let Z=0,ee=qe.length;Z<ee;Z++)if(Ee=qe[Z],M.format!==Pt)if(ye!==null)if(Fe){if(G)if(M.layerUpdates.size>0){let ge=xu(Ee.width,Ee.height,M.format,M.type);for(let ve of M.layerUpdates){let je=Ee.data.subarray(ve*ge/Ee.data.BYTES_PER_ELEMENT,(ve+1)*ge/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ve,Ee.width,Ee.height,1,ye,je,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,ye,Ee.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,ke,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ee.width,Ee.height,he.depth,ye,Re,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,ke,Ee.width,Ee.height,he.depth,0,ye,Re,Ee.data)}else{Fe&&Ke&&t.texStorage2D(i.TEXTURE_2D,Se,ke,qe[0].width,qe[0].height);for(let Z=0,ee=qe.length;Z<ee;Z++)Ee=qe[Z],M.format!==Pt?ye!==null?Fe?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,ye,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?G&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee.width,Ee.height,ye,Re,Ee.data):t.texImage2D(i.TEXTURE_2D,Z,ke,Ee.width,Ee.height,0,ye,Re,Ee.data)}else if(M.isDataArrayTexture)if(Fe){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,he.width,he.height,he.depth),G)if(M.layerUpdates.size>0){let Z=xu(he.width,he.height,M.format,M.type);for(let ee of M.layerUpdates){let ge=he.data.subarray(ee*Z/he.data.BYTES_PER_ELEMENT,(ee+1)*Z/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,he.width,he.height,1,ye,Re,ge)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,Re,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,ye,Re,he.data);else if(M.isData3DTexture)Fe?(Ke&&t.texStorage3D(i.TEXTURE_3D,Se,ke,he.width,he.height,he.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,Re,he.data)):t.texImage3D(i.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,ye,Re,he.data);else if(M.isFramebufferTexture){if(Ke)if(Fe)t.texStorage2D(i.TEXTURE_2D,Se,ke,he.width,he.height);else{let Z=he.width,ee=he.height;for(let ge=0;ge<Se;ge++)t.texImage2D(i.TEXTURE_2D,ge,ke,Z,ee,0,ye,Re,null),Z>>=1,ee>>=1}}else if(qe.length>0){if(Fe&&Ke){let Z=Le(qe[0]);t.texStorage2D(i.TEXTURE_2D,Se,ke,Z.width,Z.height)}for(let Z=0,ee=qe.length;Z<ee;Z++)Ee=qe[Z],Fe?G&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ye,Re,Ee):t.texImage2D(i.TEXTURE_2D,Z,ke,ye,Re,Ee);M.generateMipmaps=!1}else if(Fe){if(Ke){let Z=Le(he);t.texStorage2D(i.TEXTURE_2D,Se,ke,Z.width,Z.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Re,he)}else t.texImage2D(i.TEXTURE_2D,0,ke,ye,Re,he);p(M)&&m(q),_e.__version=J.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Y(P,M,X){if(M.image.length!==6)return;let q=le(P,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let J=n.get(ae);if(ae.version!==J.__version||q===!0){t.activeTexture(i.TEXTURE0+X);let _e=tt.getPrimaries(tt.workingColorSpace),pe=M.colorSpace===Ei?null:tt.getPrimaries(M.colorSpace),be=M.colorSpace===Ei||_e===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Be=M.isCompressedTexture||M.image[0].isCompressedTexture,he=M.image[0]&&M.image[0].isDataTexture,ye=[];for(let ee=0;ee<6;ee++)!Be&&!he?ye[ee]=_(M.image[ee],!0,s.maxCubemapSize):ye[ee]=he?M.image[ee].image:M.image[ee],ye[ee]=Oe(M,ye[ee]);let Re=ye[0],ke=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),qe=T(M.internalFormat,ke,Ee,M.colorSpace),Fe=M.isVideoTexture!==!0,Ke=J.__version===void 0||q===!0,G=ae.dataReady,Se=A(M,Re);oe(i.TEXTURE_CUBE_MAP,M);let Z;if(Be){Fe&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qe,Re.width,Re.height);for(let ee=0;ee<6;ee++){Z=ye[ee].mipmaps;for(let ge=0;ge<Z.length;ge++){let ve=Z[ge];M.format!==Pt?ke!==null?Fe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,qe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,ve.width,ve.height,ke,Ee,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,qe,ve.width,ve.height,0,ke,Ee,ve.data)}}}else{if(Z=M.mipmaps,Fe&&Ke){Z.length>0&&Se++;let ee=Le(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(he){Fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ye[ee].width,ye[ee].height,ke,Ee,ye[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ye[ee].width,ye[ee].height,0,ke,Ee,ye[ee].data);for(let ge=0;ge<Z.length;ge++){let je=Z[ge].image[ee].image;Fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,je.width,je.height,ke,Ee,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,qe,je.width,je.height,0,ke,Ee,je.data)}}else{Fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Ee,ye[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ke,Ee,ye[ee]);for(let ge=0;ge<Z.length;ge++){let ve=Z[ge];Fe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,ke,Ee,ve.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,qe,ke,Ee,ve.image[ee])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),J.__version=ae.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function K(P,M,X,q,ae,J){let _e=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),be=T(X.internalFormat,_e,pe,X.colorSpace);if(!n.get(M).__hasExternalTextures){let he=Math.max(1,M.width>>J),ye=Math.max(1,M.height>>J);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,be,he,ye,M.depth,0,_e,pe,null):t.texImage2D(ae,J,be,he,ye,0,_e,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),fe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ae,n.get(X).__webglTexture,0,Me(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,ae,n.get(X).__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let q=M.depthTexture,ae=q&&q.isDepthTexture?q.type:null,J=b(M.stencilBuffer,ae),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Me(M);fe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let q=M.textures;for(let ae=0;ae<q.length;ae++){let J=q[ae],_e=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),be=T(J.internalFormat,_e,pe,J.colorSpace),Be=Me(M);X&&fe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,be,M.width,M.height):fe(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),D(M.depthTexture,0);let q=n.get(M.depthTexture).__webglTexture,ae=Me(M);if(M.depthTexture.format===Ss)fe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(M.depthTexture.format===Cs)fe(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Te(P){let M=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",ae)};q.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");re(M.__webglFramebuffer,P)}else if(X){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=i.createRenderbuffer(),se(M.__webglDepthbuffer[q],P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),se(M.__webglDepthbuffer,P,!1);else{let q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,M,X){let q=n.get(P);M!==void 0&&K(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Te(P)}function $(P){let M=P.texture,X=n.get(P),q=n.get(M);P.addEventListener("dispose",R);let ae=P.textures,J=P.isWebGLCubeRenderTarget===!0,_e=ae.length>1;if(_e||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=M.version,a.memory.textures++),J){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let be=0;be<M.mipmaps.length;be++)X.__webglFramebuffer[pe][be]=i.createFramebuffer()}else X.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)X.__webglFramebuffer[pe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_e)for(let pe=0,be=ae.length;pe<be;pe++){let Be=n.get(ae[pe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&fe(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let be=ae[pe];X.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);let Be=r.convert(be.format,be.colorSpace),he=r.convert(be.type),ye=T(be.internalFormat,Be,he,be.colorSpace,P.isXRRenderTarget===!0),Re=Me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ye,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),se(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),oe(i.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)K(X.__webglFramebuffer[pe][be],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else K(X.__webglFramebuffer[pe],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let pe=0,be=ae.length;pe<be;pe++){let Be=ae[pe],he=n.get(Be);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),oe(i.TEXTURE_2D,Be),K(X.__webglFramebuffer,P,Be,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),p(Be)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,q.__webglTexture),oe(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)K(X.__webglFramebuffer[be],P,M,i.COLOR_ATTACHMENT0,pe,be);else K(X.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,pe,0);p(M)&&m(pe),t.unbindTexture()}P.depthBuffer&&Te(P)}function ie(P){let M=P.textures;for(let X=0,q=M.length;X<q;X++){let ae=M[X];if(p(ae)){let J=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_e=n.get(ae).__webglTexture;t.bindTexture(J,_e),m(J),t.unbindTexture()}}}let ce=[],L=[];function Ve(P){if(P.samples>0){if(fe(P)===!1){let M=P.textures,X=P.width,q=P.height,ae=i.COLOR_BUFFER_BIT,J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),pe=M.length>1;if(pe)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let be=0;be<M.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Be=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,X,q,0,0,X,q,ae,i.NEAREST),o===!0&&(ce.length=0,L.length=0,ce.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ce.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,_e.__webglColorRenderbuffer[be]);let Be=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&o){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(P){return Math.min(s.maxSamples,P.samples)}function fe(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(P){let M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Oe(P,M){let X=P.colorSpace,q=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Tt&&X!==Ei&&(tt.getTransfer(X)===dt?(q!==Pt||ae!==dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=x,this.setTexture2D=D,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=H,this.rebindTextures=te,this.setupRenderTarget=$,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=K,this.useMultisampledRTT=fe}function v_(i,e){function t(n,s=Ei){let r,a=tt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===qt)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===Pt)return i.RGBA;if(n===qu)return i.LUMINANCE;if(n===Yu)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===Sr)return i.RED_INTEGER;if(n===Ku)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===wr)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===fl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===_l||n===yl||n===xl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===Pl||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zu||n===Il||n===Ll||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kl=class extends vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},un=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M_={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(M_)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ht,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Zl,p=t.getContextAttributes(),m=null,T=null,b=[],A=[],C=new ze,R=null,S=new vt;S.layers.enable(1),S.viewport=new Ze;let w=new vt;w.layers.enable(2),w.viewport=new Ze;let I=[S,w],y=new Kl;y.layers.enable(1),y.layers.enable(2);let x=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=b[Y];return K===void 0&&(K=new cr,b[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=b[Y];return K===void 0&&(K=new cr,b[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=b[Y];return K===void 0&&(K=new cr,b[Y]=K),K.getHandSpace()};function U(Y){let K=A.indexOf(Y.inputSource);if(K===-1)return;let se=b[K];se!==void 0&&(se.update(Y.inputSource,Y.frame,c||a),se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<b.length;Y++){let K=A[Y];K!==null&&(A[Y]=null,b[Y].disconnect(K))}x=null,N=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,T=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){l=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Ct(f.framebufferWidth,f.framebufferHeight,{format:Pt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,se=null,re=null;p.depth&&(re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?Cs:Ss,se=p.stencil?Ps:fn);let Te={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Ct(d.textureWidth,d.textureHeight,{format:Pt,type:dn,depthTexture:new Pi(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(Y){for(let K=0;K<Y.removed.length;K++){let se=Y.removed[K],re=A.indexOf(se);re>=0&&(A[re]=null,b[re].disconnect(se))}for(let K=0;K<Y.added.length;K++){let se=Y.added[K],re=A.indexOf(se);if(re===-1){for(let te=0;te<b.length;te++)if(te>=A.length){A.push(se),re=te;break}else if(A[te]===null){A[te]=se,re=te;break}if(re===-1)break}let Te=b[re];Te&&Te.connect(se)}}let B=new k,H=new k;function O(Y,K,se){B.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(se.matrixWorld);let re=B.distanceTo(H),Te=K.projectionMatrix.elements,te=se.projectionMatrix.elements,$=Te[14]/(Te[10]-1),ie=Te[14]/(Te[10]+1),ce=(Te[9]+1)/Te[5],L=(Te[9]-1)/Te[5],Ve=(Te[8]-1)/Te[0],Me=(te[8]+1)/te[0],fe=$*Ve,Ce=$*Me,Oe=re/(-Ve+Me),Le=Oe*-Ve;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Le),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Te[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let P=$+Oe,M=ie+Oe,X=fe-Le,q=Ce+(re-Le),ae=ce*ie/M*P,J=L*ie/M*P;Y.projectionMatrix.makePerspective(X,q,ae,J,P,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,se=Y.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(se=_.depthFar)),y.near=w.near=S.near=K,y.far=w.far=S.far=se,(x!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),x=y.near,N=y.far);let re=Y.parent,Te=y.cameras;j(y,re);for(let te=0;te<Te.length;te++)j(Te[te],re);Te.length===2?O(y,S,w):y.projectionMatrix.copy(S.projectionMatrix),Q(Y,y,re)};function Q(Y,K,se){se===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ds*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let oe=null;function le(Y,K){if(h=K.getViewerPose(c||a),g=K,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let re=!1;se.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let te=0;te<se.length;te++){let $=se[te],ie=null;if(f!==null)ie=f.getViewport($);else{let L=u.getViewSubImage(d,$);ie=L.viewport,te===0&&(e.setRenderTargetTextures(T,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(T))}let ce=I[te];ce===void 0&&(ce=new vt,ce.layers.enable(te),ce.viewport=new Ze,I[te]=ce),ce.matrix.fromArray($.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray($.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(ie.x,ie.y,ie.width,ie.height),te===0&&(y.matrix.copy(ce.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(ce)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let te=u.getDepthInformation(se[0]);te&&te.isValid&&te.texture&&_.init(e,te,s.renderState)}}for(let se=0;se<b.length;se++){let re=A[se],Te=b[se];re!==null&&Te!==void 0&&Te.update(re,K,c||a)}oe&&oe(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let xe=new id;xe.setAnimationLoop(le),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},Wi=new On,w_=new Ne;function E_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,nd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,b,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,A)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?o(p,m,T,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=e.get(m),b=T.envMap,A=T.envMapRotation;b&&(p.envMap.value=b,Wi.copy(A),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),p.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Wi)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,T,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let T=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,e,t,n){let s={},r={},a=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function o(T,b){let A=b.program;n.uniformBlockBinding(T,A)}function c(T,b){let A=s[T.id];A===void 0&&(g(T),A=h(T),s[T.id]=A,T.addEventListener("dispose",p));let C=b.program;n.updateUBOMapping(T,C);let R=e.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let b=u();T.__bindingPointIndex=b;let A=i.createBuffer(),C=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,A),A}function u(){for(let T=0;T<l;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let b=s[T.id],A=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,S=A.length;R<S;R++){let w=Array.isArray(A[R])?A[R]:[A[R]];for(let I=0,y=w.length;I<y;I++){let x=w[I];if(f(x,R,I,C)===!0){let N=x.__offset,U=Array.isArray(x.value)?x.value:[x.value],D=0;for(let V=0;V<U.length;V++){let B=U[V],H=_(B);typeof B=="number"||typeof B=="boolean"?(x.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+D,x.__data)):B.isMatrix3?(x.__data[0]=B.elements[0],x.__data[1]=B.elements[1],x.__data[2]=B.elements[2],x.__data[3]=0,x.__data[4]=B.elements[3],x.__data[5]=B.elements[4],x.__data[6]=B.elements[5],x.__data[7]=0,x.__data[8]=B.elements[6],x.__data[9]=B.elements[7],x.__data[10]=B.elements[8],x.__data[11]=0):(B.toArray(x.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,b,A,C){let R=T.value,S=b+"_"+A;if(C[S]===void 0)return typeof R=="number"||typeof R=="boolean"?C[S]=R:C[S]=R.clone(),!0;{let w=C[S];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return C[S]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(T){let b=T.uniforms,A=0,C=16;for(let S=0,w=b.length;S<w;S++){let I=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,x=I.length;y<x;y++){let N=I[y],U=Array.isArray(N.value)?N.value:[N.value];for(let D=0,V=U.length;D<V;D++){let B=U[D],H=_(B),O=A%C,j=O%H.boundary,Q=O+j;A+=j,Q!==0&&C-Q<H.storage&&(A+=C-Q),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=A,A+=H.storage}}}let R=A%C;return R>0&&(A+=C-R),T.__size=A,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function p(T){let b=T.target;b.removeEventListener("dispose",p);let A=a.indexOf(b.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:o,update:c,dispose:m}}var Ra=class{constructor(e={}){let{canvas:t=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,m=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Ai,this.toneMappingExposure=1;let b=this,A=!1,C=0,R=0,S=null,w=-1,I=null,y=new Ze,x=new Ze,N=null,U=new Ue(0),D=0,V=t.width,B=t.height,H=1,O=null,j=null,Q=new Ze(0,0,V,B),oe=new Ze(0,0,V,B),le=!1,xe=new ri,Y=!1,K=!1,se=new Ne,re=new Ne,Te=new k,te=new Ze,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ce(){return S===null?H:1}let L=n;function Ve(E,v){return t.getContext(E,v)}try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let v="webgl2";if(L=Ve(v,E),L===null)throw Ve(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Me,fe,Ce,Oe,Le,P,M,X,q,ae,J,_e,pe,be,Be,he,ye,Re,ke,Ee,qe,Fe,Ke,G;function Se(){Me=new Vg(L),Me.init(),Fe=new v_(L,Me),fe=new zg(L,Me,e,Fe),Ce=new __(L),fe.reverseDepthBuffer&&Ce.buffers.depth.setReversed(!0),Oe=new Xg(L),Le=new s_,P=new x_(L,Me,Ce,Le,fe,Fe,Oe),M=new Fg(b),X=new Hg(b),q=new Jp(L),Ke=new Ng(L,q),ae=new Gg(L,q,Oe,Ke),J=new Yg(L,ae,q,Oe),ke=new qg(L,fe,P),he=new kg(Le),_e=new i_(b,M,X,Me,fe,Ke,he),pe=new E_(b,Le),be=new a_,Be=new d_(Me),Re=new Dg(b,M,X,Ce,J,d,o),ye=new m_(b,J,fe),G=new T_(L,Oe,fe,Ce),Ee=new Ug(L,Me,Oe),qe=new Wg(L,Me,Oe),Oe.programs=_e.programs,b.capabilities=fe,b.extensions=Me,b.properties=Le,b.renderLists=be,b.shadowMap=ye,b.state=Ce,b.info=Oe}Se();let Z=new jl(b,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,B,!1))},this.getSize=function(E){return E.set(V,B)},this.setSize=function(E,v,z=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,B=v,t.width=Math.floor(E*H),t.height=Math.floor(v*H),z===!0&&(t.style.width=E+"px",t.style.height=v+"px"),this.setViewport(0,0,E,v)},this.getDrawingBufferSize=function(E){return E.set(V*H,B*H).floor()},this.setDrawingBufferSize=function(E,v,z){V=E,B=v,H=z,t.width=Math.floor(E*z),t.height=Math.floor(v*z),this.setViewport(0,0,E,v)},this.getCurrentViewport=function(E){return E.copy(y)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,v,z,W){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,v,z,W),Ce.viewport(y.copy(Q).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,v,z,W){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,v,z,W),Ce.scissor(x.copy(oe).multiplyScalar(H).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){Ce.setScissorTest(le=E)},this.setOpaqueSort=function(E){O=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(E=!0,v=!0,z=!0){let W=0;if(E){let F=!1;if(S!==null){let ne=S.texture.format;F=ne===wr||ne===_c||ne===Sr}if(F){let ne=S.texture.type,ue=ne===dn||ne===fn||ne===dr||ne===Ps||ne===pc||ne===mc,de=Re.getClearColor(),me=Re.getClearAlpha(),Ie=de.r,De=de.g,Ae=de.b;ue?(f[0]=Ie,f[1]=De,f[2]=Ae,f[3]=me,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=Ie,g[1]=De,g[2]=Ae,g[3]=me,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}v&&(W|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),z&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),be.dispose(),Be.dispose(),Le.dispose(),M.dispose(),X.dispose(),J.dispose(),Ke.dispose(),G.dispose(),_e.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",gi),Z.removeEventListener("sessionend",Ys),yn.stop()};function ee(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Oe.autoReset,v=ye.enabled,z=ye.autoUpdate,W=ye.needsUpdate,F=ye.type;Se(),Oe.autoReset=E,ye.enabled=v,ye.autoUpdate=z,ye.needsUpdate=W,ye.type=F}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function je(E){let v=E.target;v.removeEventListener("dispose",je),_t(v)}function _t(E){Nt(E),Le.remove(E)}function Nt(E){let v=Le.get(E).programs;v!==void 0&&(v.forEach(function(z){_e.releaseProgram(z)}),E.isShaderMaterial&&_e.releaseShaderCache(E))}this.renderBufferDirect=function(E,v,z,W,F,ne){v===null&&(v=$);let ue=F.isMesh&&F.matrixWorld.determinant()<0,de=An(E,v,z,W,F);Ce.setMaterial(W,ue);let me=z.index,Ie=1;if(W.wireframe===!0){if(me=ae.getWireframeAttribute(z),me===void 0)return;Ie=2}let De=z.drawRange,Ae=z.attributes.position,Xe=De.start*Ie,st=(De.start+De.count)*Ie;ne!==null&&(Xe=Math.max(Xe,ne.start*Ie),st=Math.min(st,(ne.start+ne.count)*Ie)),me!==null?(Xe=Math.max(Xe,0),st=Math.min(st,me.count)):Ae!=null&&(Xe=Math.max(Xe,0),st=Math.min(st,Ae.count));let rt=st-Xe;if(rt<0||rt===1/0)return;Ke.setup(F,W,de,z,me);let et,Ge=Ee;if(me!==null&&(et=q.get(me),Ge=qe,Ge.setIndex(et)),F.isMesh)W.wireframe===!0?(Ce.setLineWidth(W.wireframeLinewidth*ce()),Ge.setMode(L.LINES)):Ge.setMode(L.TRIANGLES);else if(F.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),Ce.setLineWidth(Pe*ce()),F.isLineSegments?Ge.setMode(L.LINES):F.isLineLoop?Ge.setMode(L.LINE_LOOP):Ge.setMode(L.LINE_STRIP)}else F.isPoints?Ge.setMode(L.POINTS):F.isSprite&&Ge.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ge.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Ge.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pe=F._multiDrawStarts,wt=F._multiDrawCounts,at=F._multiDrawCount,Rn=me?q.get(me).bytesPerElement:1,ss=Le.get(W).currentProgram.getUniforms();for(let on=0;on<at;on++)ss.setValue(L,"_gl_DrawID",on),Ge.render(Pe[on]/Rn,wt[on])}else if(F.isInstancedMesh)Ge.renderInstances(Xe,rt,F.count);else if(z.isInstancedBufferGeometry){let Pe=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,wt=Math.min(z.instanceCount,Pe);Ge.renderInstances(Xe,rt,wt)}else Ge.render(Xe,rt)};function Je(E,v,z){E.transparent===!0&&E.side===Bt&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,is(E,v,z),E.side=Fn,E.needsUpdate=!0,is(E,v,z),E.side=Bt):is(E,v,z)}this.compile=function(E,v,z=null){z===null&&(z=E),p=Be.get(z),p.init(v),T.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(v.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==z&&E.traverseVisible(function(F){F.isLight&&F.layers.test(v.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ne=F.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let de=ne[ue];Je(de,z,F),W.add(de)}else Je(ne,z,F),W.add(ne)}),T.pop(),p=null,W},this.compileAsync=function(E,v,z=null){let W=this.compile(E,v,z);return new Promise(F=>{function ne(){if(W.forEach(function(ue){Le.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){F(E);return}setTimeout(ne,10)}Me.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ot=null;function an(E){Ot&&Ot(E)}function gi(){yn.stop()}function Ys(){yn.start()}let yn=new id;yn.setAnimationLoop(an),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(E){Ot=E,Z.setAnimationLoop(E),E===null?yn.stop():yn.start()},Z.addEventListener("sessionstart",gi),Z.addEventListener("sessionend",Ys),this.render=function(E,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(v),v=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,v,S),p=Be.get(E,T.length),p.init(v),T.push(p),re.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),xe.setFromProjectionMatrix(re),K=this.localClippingEnabled,Y=he.init(this.clippingPlanes,K),_=be.get(E,m.length),_.init(),m.push(_),Z.enabled===!0&&Z.isPresenting===!0){let ne=b.xr.getDepthSensingMesh();ne!==null&&ns(ne,v,-1/0,b.sortObjects)}ns(E,v,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(O,j),ie=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,ie&&Re.addToRenderList(_,E),this.info.render.frame++,Y===!0&&he.beginShadows();let z=p.state.shadowsArray;ye.render(z,E,v),Y===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=_.opaque,F=_.transmissive;if(p.setupLights(),v.isArrayCamera){let ne=v.cameras;if(F.length>0)for(let ue=0,de=ne.length;ue<de;ue++){let me=ne[ue];Ur(W,F,E,me)}ie&&Re.render(E);for(let ue=0,de=ne.length;ue<de;ue++){let me=ne[ue];Nr(_,E,me,me.viewport)}}else F.length>0&&Ur(W,F,E,v),ie&&Re.render(E),Nr(_,E,v);S!==null&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(b,E,v),Ke.resetDefaultState(),w=-1,I=null,T.pop(),T.length>0?(p=T[T.length-1],Y===!0&&he.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function ns(E,v,z,W){if(E.visible===!1)return;if(E.layers.test(v.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(v);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||xe.intersectsSprite(E)){W&&te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(re);let ue=J.update(E),de=E.material;de.visible&&_.push(E,ue,de,z,te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||xe.intersectsObject(E))){let ue=J.update(E),de=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),te.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),te.copy(ue.boundingSphere.center)),te.applyMatrix4(E.matrixWorld).applyMatrix4(re)),Array.isArray(de)){let me=ue.groups;for(let Ie=0,De=me.length;Ie<De;Ie++){let Ae=me[Ie],Xe=de[Ae.materialIndex];Xe&&Xe.visible&&_.push(E,ue,Xe,z,te.z,Ae)}}else de.visible&&_.push(E,ue,de,z,te.z,null)}}let ne=E.children;for(let ue=0,de=ne.length;ue<de;ue++)ns(ne[ue],v,z,W)}function Nr(E,v,z,W){let F=E.opaque,ne=E.transmissive,ue=E.transparent;p.setupLightsView(z),Y===!0&&he.setGlobalState(b.clippingPlanes,z),W&&Ce.viewport(y.copy(W)),F.length>0&&Tn(F,v,z),ne.length>0&&Tn(ne,v,z),ue.length>0&&Tn(ue,v,z),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Ur(E,v,z,W){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ct(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?tn:dn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ne=p.state.transmissionRenderTarget[W.id],ue=W.viewport||y;ne.setSize(ue.z,ue.w);let de=b.getRenderTarget();b.setRenderTarget(ne),b.getClearColor(U),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),ie&&Re.render(z);let me=b.toneMapping;b.toneMapping=Ai;let Ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Y===!0&&he.setGlobalState(b.clippingPlanes,W),Tn(E,z,W),P.updateMultisampleRenderTarget(ne),P.updateRenderTargetMipmap(ne),Me.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ae=0,Xe=v.length;Ae<Xe;Ae++){let st=v[Ae],rt=st.object,et=st.geometry,Ge=st.material,Pe=st.group;if(Ge.side===Bt&&rt.layers.test(W.layers)){let wt=Ge.side;Ge.side=en,Ge.needsUpdate=!0,_i(rt,z,W,et,Ge,Pe),Ge.side=wt,Ge.needsUpdate=!0,De=!0}}De===!0&&(P.updateMultisampleRenderTarget(ne),P.updateRenderTargetMipmap(ne))}b.setRenderTarget(de),b.setClearColor(U,D),Ie!==void 0&&(W.viewport=Ie),b.toneMapping=me}function Tn(E,v,z){let W=v.isScene===!0?v.overrideMaterial:null;for(let F=0,ne=E.length;F<ne;F++){let ue=E[F],de=ue.object,me=ue.geometry,Ie=W===null?ue.material:W,De=ue.group;de.layers.test(z.layers)&&_i(de,v,z,me,Ie,De)}}function _i(E,v,z,W,F,ne){E.onBeforeRender(b,v,z,W,F,ne),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(b,v,z,W,E,ne),F.transparent===!0&&F.side===Bt&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,b.renderBufferDirect(z,v,W,F,E,ne),F.side=Fn,F.needsUpdate=!0,b.renderBufferDirect(z,v,W,F,E,ne),F.side=Bt):b.renderBufferDirect(z,v,W,F,E,ne),E.onAfterRender(b,v,z,W,F,ne)}function is(E,v,z){v.isScene!==!0&&(v=$);let W=Le.get(E),F=p.state.lights,ne=p.state.shadowsArray,ue=F.state.version,de=_e.getParameters(E,F.state,ne,v,z),me=_e.getProgramCacheKey(de),Ie=W.programs;W.environment=E.isMeshStandardMaterial?v.environment:null,W.fog=v.fog,W.envMap=(E.isMeshStandardMaterial?X:M).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?v.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",je),Ie=new Map,W.programs=Ie);let De=Ie.get(me);if(De!==void 0){if(W.currentProgram===De&&W.lightsStateVersion===ue)return zr(E,de),De}else de.uniforms=_e.getUniforms(E),E.onBeforeCompile(de,b),De=_e.acquireProgram(de,me),Ie.set(me,De),W.uniforms=de.uniforms;let Ae=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=he.uniform),zr(E,de),W.needsLights=Zs(E),W.lightsStateVersion=ue,W.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=De,W.uniformsList=null,De}function Ks(E){if(E.uniformsList===null){let v=E.currentProgram.getUniforms();E.uniformsList=Es.seqWithValue(v.seq,E.uniforms)}return E.uniformsList}function zr(E,v){let z=Le.get(E);z.outputColorSpace=v.outputColorSpace,z.batching=v.batching,z.batchingColor=v.batchingColor,z.instancing=v.instancing,z.instancingColor=v.instancingColor,z.instancingMorph=v.instancingMorph,z.skinning=v.skinning,z.morphTargets=v.morphTargets,z.morphNormals=v.morphNormals,z.morphColors=v.morphColors,z.morphTargetsCount=v.morphTargetsCount,z.numClippingPlanes=v.numClippingPlanes,z.numIntersection=v.numClipIntersection,z.vertexAlphas=v.vertexAlphas,z.vertexTangents=v.vertexTangents,z.toneMapping=v.toneMapping}function An(E,v,z,W,F){v.isScene!==!0&&(v=$),P.resetTextureUnits();let ne=v.fog,ue=W.isMeshStandardMaterial?v.environment:null,de=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Tt,me=(W.isMeshStandardMaterial?X:M).get(W.envMap||ue),Ie=W.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,De=!!z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!z.morphAttributes.position,Xe=!!z.morphAttributes.normal,st=!!z.morphAttributes.color,rt=Ai;W.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(rt=b.toneMapping);let et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ge=et!==void 0?et.length:0,Pe=Le.get(W),wt=p.state.lights;if(Y===!0&&(K===!0||E!==I)){let xn=E===I&&W.id===w;he.setState(W,E,xn)}let at=!1;W.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==wt.state.version||Pe.outputColorSpace!==de||F.isBatchedMesh&&Pe.batching===!1||!F.isBatchedMesh&&Pe.batching===!0||F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pe.instancing===!1||!F.isInstancedMesh&&Pe.instancing===!0||F.isSkinnedMesh&&Pe.skinning===!1||!F.isSkinnedMesh&&Pe.skinning===!0||F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null||Pe.envMap!==me||W.fog===!0&&Pe.fog!==ne||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==he.numPlanes||Pe.numIntersection!==he.numIntersection)||Pe.vertexAlphas!==Ie||Pe.vertexTangents!==De||Pe.morphTargets!==Ae||Pe.morphNormals!==Xe||Pe.morphColors!==st||Pe.toneMapping!==rt||Pe.morphTargetsCount!==Ge)&&(at=!0):(at=!0,Pe.__version=W.version);let Rn=Pe.currentProgram;at===!0&&(Rn=is(W,v,F));let ss=!1,on=!1,go=!1,St=Rn.getUniforms(),yi=Pe.uniforms;if(Ce.useProgram(Rn.program)&&(ss=!0,on=!0,go=!0),W.id!==w&&(w=W.id,on=!0),ss||I!==E){fe.reverseDepthBuffer?(se.copy(E.projectionMatrix),Rp(se),Pp(se),St.setValue(L,"projectionMatrix",se)):St.setValue(L,"projectionMatrix",E.projectionMatrix),St.setValue(L,"viewMatrix",E.matrixWorldInverse);let xn=St.map.cameraPosition;xn!==void 0&&xn.setValue(L,Te.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,on=!0,go=!0)}if(F.isSkinnedMesh){St.setOptional(L,F,"bindMatrix"),St.setOptional(L,F,"bindMatrixInverse");let xn=F.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),St.setValue(L,"boneTexture",xn.boneTexture,P))}F.isBatchedMesh&&(St.setOptional(L,F,"batchingTexture"),St.setValue(L,"batchingTexture",F._matricesTexture,P),St.setOptional(L,F,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",F._indirectTexture,P),St.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",F._colorsTexture,P));let _o=z.morphAttributes;if((_o.position!==void 0||_o.normal!==void 0||_o.color!==void 0)&&ke.update(F,z,Rn),(on||Pe.receiveShadow!==F.receiveShadow)&&(Pe.receiveShadow=F.receiveShadow,St.setValue(L,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yi.envMap.value=me,yi.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&v.environment!==null&&(yi.envMapIntensity.value=v.environmentIntensity),on&&(St.setValue(L,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights&&mo(yi,go),ne&&W.fog===!0&&pe.refreshFogUniforms(yi,ne),pe.refreshMaterialUniforms(yi,W,H,B,p.state.transmissionRenderTarget[E.id]),Es.upload(L,Ks(Pe),yi,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Es.upload(L,Ks(Pe),yi,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(L,"center",F.center),St.setValue(L,"modelViewMatrix",F.modelViewMatrix),St.setValue(L,"normalMatrix",F.normalMatrix),St.setValue(L,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let xn=W.uniformsGroups;for(let yo=0,Sf=xn.length;yo<Sf;yo++){let bh=xn[yo];G.update(bh,Rn),G.bind(bh,Rn)}}return Rn}function mo(E,v){E.ambientLightColor.needsUpdate=v,E.lightProbe.needsUpdate=v,E.directionalLights.needsUpdate=v,E.directionalLightShadows.needsUpdate=v,E.pointLights.needsUpdate=v,E.pointLightShadows.needsUpdate=v,E.spotLights.needsUpdate=v,E.spotLightShadows.needsUpdate=v,E.rectAreaLights.needsUpdate=v,E.hemisphereLights.needsUpdate=v}function Zs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,v,z){Le.get(E.texture).__webglTexture=v,Le.get(E.depthTexture).__webglTexture=z;let W=Le.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=z===void 0,W.__autoAllocateDepthBuffer||Me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,v){let z=Le.get(E);z.__webglFramebuffer=v,z.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(E,v=0,z=0){S=E,C=v,R=z;let W=!0,F=null,ne=!1,ue=!1;if(E){let me=Le.get(E);if(me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(me.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(me.__hasExternalTextures)P.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(me.__boundDepthTexture!==Ae){if(Ae!==null&&Le.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ue=!0);let De=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[v])?F=De[v][z]:F=De[v],ne=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?F=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[z]:F=De,y.copy(E.viewport),x.copy(E.scissor),N=E.scissorTest}else y.copy(Q).multiplyScalar(H).floor(),x.copy(oe).multiplyScalar(H).floor(),N=le;if(Ce.bindFramebuffer(L.FRAMEBUFFER,F)&&W&&Ce.drawBuffers(E,F),Ce.viewport(y),Ce.scissor(x),Ce.setScissorTest(N),ne){let me=Le.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+v,me.__webglTexture,z)}else if(ue){let me=Le.get(E.texture),Ie=v||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.__webglTexture,z||0,Ie)}w=-1},this.readRenderTargetPixels=function(E,v,z,W,F,ne,ue){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de){Ce.bindFramebuffer(L.FRAMEBUFFER,de);try{let me=E.texture,Ie=me.format,De=me.type;if(!fe.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=E.width-W&&z>=0&&z<=E.height-F&&L.readPixels(v,z,W,F,Fe.convert(Ie),Fe.convert(De),ne)}finally{let me=S!==null?Le.get(S).__webglFramebuffer:null;Ce.bindFramebuffer(L.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(E,v,z,W,F,ne,ue){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de){let me=E.texture,Ie=me.format,De=me.type;if(!fe.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=E.width-W&&z>=0&&z<=E.height-F){Ce.bindFramebuffer(L.FRAMEBUFFER,de);let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),L.readPixels(v,z,W,F,Fe.convert(Ie),Fe.convert(De),0);let Xe=S!==null?Le.get(S).__webglFramebuffer:null;Ce.bindFramebuffer(L.FRAMEBUFFER,Xe);let st=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ap(L,st,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(Ae),L.deleteSync(st),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,v=null,z=0){E.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,E=arguments[1]);let W=Math.pow(2,-z),F=Math.floor(E.image.width*W),ne=Math.floor(E.image.height*W),ue=v!==null?v.x:0,de=v!==null?v.y:0;P.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ue,de,F,ne),Ce.unbindTexture()},this.copyTextureToTexture=function(E,v,z=null,W=null,F=0){E.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],v=arguments[2],F=arguments[3]||0,z=null);let ne,ue,de,me,Ie,De;z!==null?(ne=z.max.x-z.min.x,ue=z.max.y-z.min.y,de=z.min.x,me=z.min.y):(ne=E.image.width,ue=E.image.height,de=0,me=0),W!==null?(Ie=W.x,De=W.y):(Ie=0,De=0);let Ae=Fe.convert(v.format),Xe=Fe.convert(v.type);P.setTexture2D(v,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,v.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,v.unpackAlignment);let st=L.getParameter(L.UNPACK_ROW_LENGTH),rt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),et=L.getParameter(L.UNPACK_SKIP_PIXELS),Ge=L.getParameter(L.UNPACK_SKIP_ROWS),Pe=L.getParameter(L.UNPACK_SKIP_IMAGES),wt=E.isCompressedTexture?E.mipmaps[F]:E.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,wt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,de),L.pixelStorei(L.UNPACK_SKIP_ROWS,me),E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Ie,De,ne,ue,Ae,Xe,wt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Ie,De,wt.width,wt.height,Ae,wt.data):L.texSubImage2D(L.TEXTURE_2D,F,Ie,De,ne,ue,Ae,Xe,wt),L.pixelStorei(L.UNPACK_ROW_LENGTH,st),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe),F===0&&v.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Ce.unbindTexture()},this.copyTextureToTexture3D=function(E,v,z=null,W=null,F=0){E.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,W=arguments[1]||null,E=arguments[2],v=arguments[3],F=arguments[4]||0);let ne,ue,de,me,Ie,De,Ae,Xe,st,rt=E.isCompressedTexture?E.mipmaps[F]:E.image;z!==null?(ne=z.max.x-z.min.x,ue=z.max.y-z.min.y,de=z.max.z-z.min.z,me=z.min.x,Ie=z.min.y,De=z.min.z):(ne=rt.width,ue=rt.height,de=rt.depth,me=0,Ie=0,De=0),W!==null?(Ae=W.x,Xe=W.y,st=W.z):(Ae=0,Xe=0,st=0);let et=Fe.convert(v.format),Ge=Fe.convert(v.type),Pe;if(v.isData3DTexture)P.setTexture3D(v,0),Pe=L.TEXTURE_3D;else if(v.isDataArrayTexture||v.isCompressedArrayTexture)P.setTexture2DArray(v,0),Pe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,v.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,v.unpackAlignment);let wt=L.getParameter(L.UNPACK_ROW_LENGTH),at=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),ss=L.getParameter(L.UNPACK_SKIP_ROWS),on=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,me),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ie),L.pixelStorei(L.UNPACK_SKIP_IMAGES,De),E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Pe,F,Ae,Xe,st,ne,ue,de,et,Ge,rt.data):v.isCompressedArrayTexture?L.compressedTexSubImage3D(Pe,F,Ae,Xe,st,ne,ue,de,et,rt.data):L.texSubImage3D(Pe,F,Ae,Xe,st,ne,ue,de,et,Ge,rt),L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ss),L.pixelStorei(L.UNPACK_SKIP_IMAGES,on),F===0&&v.generateMipmaps&&L.generateMipmap(Pe),Ce.unbindTexture()},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){C=0,R=0,S=null,Ce.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===yc?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===Ya?"display-p3":"srgb"}},Pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ai=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new k,gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vu=new k,Mu=new Ze,bu=new Ze,A_=new k,Su=new Ne,ia=new k,Yo=new jt,wu=new Ne,Ko=new Ri,Ca=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingSphere.expandByPoint(ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(s),e.ray.intersectsSphere(Yo)!==!1&&(wu.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(wu),!(this.boundingBox!==null&&Ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mu.fromBufferAttribute(s.attributes.skinIndex,e),bu.fromBufferAttribute(s.attributes.skinWeight,e),vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=bu.getComponent(r);if(a!==0){let l=Mu.getComponent(r);Su.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(A_.copy(vu).applyMatrix4(Su),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,l,o,c=ft,h=ft,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eu=new Ne,R_=new Ne,Ia=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:R_;Eu.multiplyMatrices(l,t[r]),Eu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mn(t,e,e,Pt,qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new _r),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},Zi=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new Ne,Tu=new Ne,sa=[],Au=new gt,P_=new Ne,tr=new ot,nr=new jt,oi=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),Au.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Au)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),nr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Tu.multiplyMatrices(n,xs),tr.matrixWorld=Tu,tr.raycast(e,sa);for(let a=0,l=sa.length;a<l;a++){let o=sa[a];o.instanceId=r,o.object=this,t.push(o)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,gc,qt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;r[o]=l,r.set(n,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yr=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},La=new k,Da=new k,Ru=new Ne,ir=new Ri,ra=new jt,Zo=new k,Pu=new k,Us=class extends yt{constructor(e=new Vt,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=La.distanceTo(Da);e.setAttribute("lineDistance",new Mn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;Ru.copy(s).invert(),ir.copy(e.ray).applyMatrix4(Ru);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),T=h.getX(_+1),b=aa(this,e,ir,o,m,T);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=aa(this,e,ir,o,_,p);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=aa(this,e,ir,o,_,_+1);m&&t.push(m)}if(this.isLineLoop){let _=aa(this,e,ir,o,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function aa(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(La.fromBufferAttribute(a,s),Da.fromBufferAttribute(a,r),t.distanceSqToSegment(La,Da,Zo,Pu)>n)return;Zo.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Zo);if(!(o<e.near||o>e.far))return{distance:o,point:Pu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Cu=new k,Iu=new k,Na=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cu.fromBufferAttribute(t,s),Iu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Iu);e.setAttribute("lineDistance",new Mn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ua=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xr=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lu=new Ne,$l=new Ri,oa=new jt,la=new k,za=class extends yt{constructor(e=new Vt,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;Lu.copy(s).invert(),$l.copy(e.ray).applyMatrix4(Lu);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);la.fromBufferAttribute(u,p),Du(la,p,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)la.fromBufferAttribute(u,g),Du(la,g,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Du(i,e,t,n,s,r,a){let l=$l.distanceSqToPoint(i);if(l<t){let o=new k;$l.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gn=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends Gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function C_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function I_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function ld(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ph:r=e,l=2*t-n;break;case Ch:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Ph:a=e,o=2*n-t;break;case Ch:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,T=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*p+(1.5+f)*_+.5*g,A=f*p-f*_;for(let C=0;C!==l;++C)r[C]=m*a[h+C]+T*a[c+C]+b*a[o+C]+A*a[u+C];return r}},Ql=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},ec=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case xo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&C_(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ls;var Ii=class extends bn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Is;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends bn{};ka.prototype.ValueTypeName="color";var li=class extends bn{};li.prototype.ValueTypeName="number";var tc=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-l,a,c,o);return r}},ci=class extends bn{InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends bn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Is;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends bn{};hi.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],s=Qf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(D_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=I_(o);o=Nu(o,1,h),c=Nu(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new li(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let p=[],m=[];ld(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},s=[],r=e.name||"default",a=e.fps||30,l=e.blendMode,o=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let p=[],m=[];for(let T=0;T!==d[g].morphTargets.length;++T){let b=d[g];p.push(b.time),m.push(b.morphTarget===_?1:0)}s.push(new li(".morphTargetInfluence["+_+"]",p,m))}o=f.length*a}else{let f=".bones["+t[u].name+"]";n(hi,f+".position",d,"pos",s),n(ci,f+".quaternion",d,"rot",s),n(hi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,o,s,l)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function L_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return li;case"vector":case"vector2":case"vector3":case"vector4":return hi;case"color":return ka;case"quaternion":return ci;case"bool":case"boolean":return Ii;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function D_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=L_(i.type);if(i.times===void 0){let t=[],n=[];ld(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nc=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},N_=new nc,ui=class{constructor(e){this.manager=e!==void 0?e:N_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn={},ic=class extends Error{constructor(e,t){super(e),this.response=t}},vr=class extends ui{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ti.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:s});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Jn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){T();function T(){u.read().then(({done:b,value:A})=>{if(b)m.close();else{_+=A.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let R=0,S=h.length;R<S;R++){let w=h[R];w.onProgress&&w.onProgress(C)}m.enqueue(A),T()}},b=>{m.error(b)})}}});return new Response(p)}else throw new ic(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ti.add(e,c);let h=Jn[e];delete Jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var sc=class extends ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let l=fr("img");function o(){h(),Ti.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(e),l.src=e,l}};var Oa=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,a=new sc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ba=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jo=new Ne,Uu=new k,zu=new k,Mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zu),t.updateMatrixWorld(),jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=class extends Mr{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ha=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ku=new Ne,sr=new k,$o=new k,ac=class extends Mr{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(sr),$o.copy(n.position),$o.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($o),n.updateMatrixWorld(),s.makeTranslation(-sr.x,-sr.y,-sr.z),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku)}},Va=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},oc=class extends Mr{constructor(){super(new Vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new oc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ni=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ga=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ti.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ti.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(e,o),r.manager.itemStart(e)}};var Mc="\\[\\]\\.:\\/",U_=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",z_="[^"+Mc.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",bc),F_=/(WCOD+)?/.source.replace("WCOD",z_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),B_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),H_=new RegExp("^"+k_+F_+O_+B_+"$"),V_=["material","materials","bones","map"],lc=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(e){let t=H_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=lc;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var br=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(kt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wa=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);function cd(){let i=He.lights_fragment_begin,e=i.split(`
`).find(t=>t.includes("getShadow( directionalShadowMap[ i ]"));if(!e)throw Error("Three r169 \u9634\u5F71\u7740\u8272\u5668\u4E0E\u672C\u7248\u4E0D\u517C\u5BB9");He.lights_fragment_begin=i.replace(e,`
  #if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 0
    if(directLight.visible && receiveShadow){
      vec4 loc78=vDirectionalShadowCoord[0];
      vec2 edge78=abs(2.*loc78.xy/max(loc78.w,1.e-5)-1.);
      float fade78=smoothstep(.73,.985,max(edge78.x,edge78.y));
      float close78=1.,campus78=1.;
      if(fade78<1.) close78=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,
        directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,loc78);
      if(fade78>0.){
        DirectionalLightShadow wide78=directionalLightShadows[1];
        campus78=getShadow(directionalShadowMap[1],wide78.shadowMapSize,wide78.shadowIntensity,
          wide78.shadowBias,wide78.shadowRadius,vDirectionalShadowCoord[1]);
      }
      directLight.color*=mix(close78,campus78,fade78);
    }
  #else
    ${e}
  #endif`)}function Sc(i,e){return i?new k(-.74,.39,.69).normalize():(e?new k(...e.toward).negate():new k(.67,.93,.59)).normalize()}function wc(i,e,t,n,s,r){i.position.copy(e).addScaledVector(t,658),i.target.position.copy(e);let a=i.shadow;Object.assign(a.camera,{left:-n,right:n,top:n,bottom:-n,near:5,far:1390}),a.normalBias=s,a.bias=r,a.camera.updateProjectionMatrix(),i.target.updateMatrixWorld(),i.updateMatrixWorld(),a.needsUpdate=!0}function Za(i,e){let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function hd(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=Za(t,n),l=Za(t,n+1);return(a+s*(Za(t+1,n)-a))*(1-r)+(l+s*(Za(t+1,n+1)-l))*r}function G_(i,e){let t=0,n=.479;for(let s=0;s<6;s++){t+=n*hd(i,e),n*=.53;let r=1.645*i-1.246*e+8.97;e=1.246*i+1.645*e+1.28,i=r}return t}var Fs=pt.smoothstep;function ud(i,e){let s=new Uint16Array(8388608),r=Math.atan2(e.z,e.x),a=Math.asin(e.y),l=(i?[[0,"#464e88"],[.205,"#747fa8"],[.372,"#db9589"],[.462,"#ffbc82"],[.506,"#d3ab95"],[.65,"#807976"],[1,"#564d43"]]:[[0,"#406da1"],[.265,"#76a2c9"],[.402,"#acc9dc"],[.495,"#d9e2e9"],[.55,"#b9c3bd"],[.68,"#899786"],[1,"#6b7462"]]).map(([m,T])=>[m,new Ue(T)]),o=i?[1,.594,.35]:[1,.984,.97],c=i?[1,.381,.14]:[1,.886,.72],h=new Ue,u=td.toHalfFloat,d=[],f=[],g=[];for(let m=0;m<2048;m++){let T=Math.PI*(2*(m+.5)/2048-1);d.push(Math.cos(T)),f.push(Math.sin(T)),g.push(Math.cos(T-r))}let _=1;for(let m=0;m<1024;m++){let T=(m+.5)/1024;T>l[_][0]&&_++;let b=l[_-1],A=l[_];h.copy(b[1]).lerp(A[1],(T-b[0])/(A[0]-b[0]));let C=Math.PI*(.5-T),R=Math.sin(C),S=Math.cos(C),w=4.5*S/(.085+Math.max(0,R)),I=Fs(R,0,.132),y=R*Math.sin(a),x=S*Math.cos(a);for(let N=0;N<2048;N++){let U=h.r,D=h.g,V=h.b;if(R>0){let H=Math.max(0,1-y-x*g[N]),O=d[N]*w+14.38,j=f[N]*w*.83+8.63,Q=G_(O,j),oe=I*Fs(Q,.507,.685),le=1/(1+H*9),Y=.81+.41*(Fs(Q,.45,.6)*(1-Fs(Q,.6,.78)))+.25*le+.16*hd(O*7,j*8),K=Fs(R,0,.073)*(.35*le+.54*Math.exp(-H*85)+1.16*Math.exp(-H*1440)+14.8*(1-Fs(H,6e-6,24e-6)))*(1-.8*oe),se=Y*oe*(i?.754:1.09);U=U*(1-oe)+o[0]*se+K*c[0],D=D*(1-oe)+o[1]*se+K*c[1],V=V*(1-oe)+o[2]*se+K*c[2]}let B=4*((1023-m)*2048+N);s[B]=u(U),s[B+1]=u(D),s[B+2]=u(V),s[B+3]=15360}}let p=new mn(s,2048,1024,Pt,tn);return p.minFilter=p.magFilter=Mt,p.wrapS=ii,p.mapping=hr,p.colorSpace=Tt,p.needsUpdate=!0,p.name=i?"\u843D\u65E5 \xB7 \u897F\u5357":"\u65E5\u95F4 \xB7 \u6821\u56ED",p}var ja=[{key:"gym7_steps",title:"\u4F53\u80B2\u9986\u4E00\u5C42 \xB7 \u7EA2\u6276\u624B\u548C\u68AF\u4E0B\u50A8\u7269\u67DC",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P001"],eye:[263.94,145,1.735],aim:[262.53481,141.2637,1.99099],lens:20.4},{key:"gym7_entry",title:"\u4F53\u80B2\u9986 \xB7 \u6843\u8272\u65B9\u7816\u4E0E\u53CC\u9053\u94DD\u95E8\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P394"],eye:[258.111,178.57,1.603],aim:[261.95576,179.53492,1.06749],lens:15},{key:"gym7_turn",title:"\u4F53\u80B2\u9986 \xB7 \u4ECE\u4E0A\u65B9\u770B\u4E00\u5C42\u6298\u8FD4\u68AF\uFF08\u63A5\u7EED\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P001"],eye:[263.98,144.42,7.005],aim:[263.62313,141.23094,4.617],lens:16.8},{key:"dc7_flight",title:"\u5927\u6210\u697C\u56DB\u5C42 \xB7 \u53CC\u8DD1\u68AF\u548C\u5C42\u724C\uFF08\u68AF\u4F4D\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P080"],eye:[94.48,168.92,13.316],aim:[90.51097,169.3169,13.01724],lens:18},{key:"dc7_turn",title:"\u5927\u6210\u697C\u56DB\u5C42 \xB7 \u4E34\u7A97\u534A\u5E73\u53F0\uFF08\u68AF\u4F4D\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P288"],eye:[90.332,168.59,11.76],aim:[87.63588,167.50877,9.01012],lens:17},{key:"dc7_entry",title:"\u5927\u6210\u697C\u56DB\u5C42 \xB7 \u7537\u6D17\u624B\u95F4\u65C1\u68AF\u53E3\uFF08\u7FFC\u4F4D\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P376"],eye:[92.47,169.76,13.204],aim:[95.57039,167.23399,13.12124],lens:18.5},{key:"dc7_bays",title:"\u5927\u6210\u697C \xB7 \u7EFF\u7A97\u671B\u53CC\u51F8\u7A97\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P134"],eye:[93.336,171.972,13.035],aim:[89.38968,172.53344,12.70132],lens:27},{key:"dc7_office",title:"\u5927\u6210\u697C \xB7 \u6559\u7814\u5BA4\u3001\u82B1\u675F\u4E0E\u6761\u7EB9\u9694\u65AD\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P305"],eye:[84.087,178.764,9.273],aim:[80.60857,176.79697,9.09604],lens:21},{key:"lx7_front",title:"\u6765\u79C0\u697C \xB7 \u56DB\u8054\u677F\u4E0E\u6570\u5B57\u949F\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P056"],eye:[115.97,213.32,9.44],aim:[119.96982,213.3254,9.47779],lens:26},{key:"lx7_rear",title:"\u6765\u79C0\u697C \xB7 \u53CC\u677F\u4E0E\u7EFF\u5B57\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P033"],eye:[122.3,213.82,9.44],aim:[118.30546,213.63555,9.53799],lens:25},{key:"lx7_fan",title:"\u6765\u79C0\u697C \xB7 \u8BB2\u53F0\u3001\u767D\u677F\u4E0E\u540A\u6247\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P088"],eye:[124.59,215.39,9.42],aim:[128.36212,214.06307,9.52166],lens:23.5},{key:"lx7_plate",title:"\u6765\u79C0\u697C\u4E09\u5C42 \xB7 \u9AD8\u7A97\u4E0E\u5C42\u724C\uFF08\u68AF\u4F4D\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u697C\u5C42\u5DF2\u786E\u8BA4 \xB7 \u5177\u4F53\u4F4D\u7F6E\u63A8\u5B9A",refs:["P128"],eye:[142.3,216.17,9.47],aim:[145.20445,213.4322,9.73188],lens:20},{key:"lx7_rise",title:"\u6765\u79C0\u697C \xB7 \u4EA4\u53C9\u680F\u6298\u8FD4\u68AF\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P049"],eye:[141.5,215.92,5.63],aim:[141.59131,211.93555,5.97034],lens:21},{key:"lx7_end",title:"\u6765\u79C0\u697C \xB7 \u680F\u5899\u4E0E\u5916\u5ECA\u5C3D\u7AEF\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P346"],eye:[138.42,218.55,5.63],aim:[142.41564,218.64609,5.46985],lens:22},{key:"lx7_steps",title:"\u6765\u79C0\u697C \xB7 \u77ED\u9636\u4E0E\u78E8\u77F3\u8F6C\u53F0\uFF08\u4F4D\u7F6E\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P300","V004"],eye:[141.57,220.53,1.58],aim:[142.01213,216.9472,-.1428],lens:22},{key:"lx7_truss",title:"\u6765\u79C0\u697C \xB7 \u8DE8\u8DEF\u8FDE\u5ECA\u4E0E\u9AD8\u4F4D\u7F51\u67B6\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["V024"],eye:[147.73,205.06,1.66],aim:[146.70595,208.11753,4.02703],lens:18},{key:"wc_meet7",title:"\u6587\u660C\u697C \xB7 \u957F\u684C\u548C\u8BB2\u53F0\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P314"],eye:[191.92,256.58,16.66],aim:[188.15769,255.23085,16.50253],lens:17.6},{key:"wc_wall7",title:"\u6587\u660C\u697C \xB7 \u4F1A\u8BAE\u5BA4\u5C55\u5899\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P314"],eye:[187.49,250.93,16.52],aim:[191.21708,252.38026,16.44486],lens:19.2},{key:"wc_door7",title:"\u6587\u660C\u697C \xB7 \u6728\u95E8\u4E0E\u4EA4\u53C9\u680F\u7A97\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P242"],eye:[190.07,257.69,16.58],aim:[193.39895,259.89961,16.39102],lens:18.2},{key:"wc_panel7",title:"\u6587\u660C\u697C \xB7 \u4F4E\u7A97\u548C\u84DD\u76D6\u7BB1\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P050"],eye:[180.85687,249.48,1.628],aim:[181.61142,245.55959,1.38096],lens:21.8},{key:"wy_glass7",title:"\u6587\u660C\u82D1 \xB7 \u5706\u73BB\u7483\u4E0E\u5916\u673A\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P099"],eye:[176.6559,357.39868,5.29],aim:[177.56414,353.56651,4.59026],lens:16.2},{key:"wy_yard7",title:"\u6587\u660C\u82D1 \xB7 \u4E34\u9662\u4E09\u6247\u7A97\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u697C\u680B\u5DF2\u786E\u8BA4 \xB7 \u5C42\u4F4D\u793A\u610F",refs:["P153"],eye:[176.90852,356.38487,2.94],aim:[177.52884,352.65125,1.64569],lens:19.9},{key:"cd6_bridge",title:"\u6210\u8FBE\u697C \xB7 \u56DB\u5C42\u4E2D\u5ECA\u671B\u5357\u7FFC",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD35","CD36","CD39"],eye:[127.3,100.78,12.76],aim:[127.53007,104.77024,12.60183],lens:20},{key:"cd6_grass",title:"\u6210\u8FBE\u697C \xB7 \u4ECE\u897F\u8349\u576A\u671B\u8FDE\u5ECA\u5C55\u677F",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD32","CD39","CD41","CD42"],eye:[114.65,101.36,12.78],aim:[117.68746,103.96162,12.85376],lens:20},{key:"cd6_east",title:"\u6210\u8FBE\u697C \xB7 \u4E1C\u8349\u576A\u77EE\u5899\u4E0E\u62A4\u7F51",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD36","CD37","CD38","CD40"],eye:[129.63,101.33,12.83],aim:[131.97743,104.55675,12.55129],lens:20},{key:"cd6_wash",title:"\u6210\u8FBE\u697C \xB7 \u897F\u8349\u576A\u5C3D\u5934\u7684\u6E05\u626B\u6C60\u548C\u5730\u6F0F",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD34","CD43"],eye:[115.29,101.24,12.81],aim:[111.32594,101.41479,12.30435],lens:21},{key:"cd6_hooks",title:"\u6210\u8FBE\u697C \xB7 \u5357\u5ECA\u5C3D\u5934\u7684\u4F1E\u67B6\u548C\u62A4\u7F51",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD37","CD38","CD40"],eye:[132.92,114.24,12.8],aim:[136.86538,113.80319,12.30683],lens:20},{key:"cd6_above",title:"\u6210\u8FBE\u697C \xB7 \u53CC\u9662\u5E73\u9762\u6838\u5BF9",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD32","CD36","P330","CD51"],eye:[123.1,107.845,44.6],aim:[123.1,107.845,40.6],lens:25},{key:"cd6_upper",title:"\u6210\u8FBE\u697C \xB7 \u4E94\u5C42\u60AC\u5ECA\u671B\u5411\u5357\u7FFC",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["P330","CD29"],eye:[127.22,101.2,16.48],aim:[127.509,105.18172,16.23025],lens:21},{key:"cd6_stair",title:"\u6210\u8FBE\u697C \xB7 \u5357\u7FFC\u56DB\u5C42\u5ECA\u53E3\u4E0E\u6298\u8FD4\u68AF",kind:"\u6821\u5185\u5B9E\u666F \xB7 \u5C3A\u5EA6\u4F30\u7B97",refs:["CD35","CD39","P330","CD31","CD33"],eye:[127.69,112.86,12.75],aim:[127.74317,116.85851,12.65429],lens:26},{key:"west_bell6",title:"\u6765\u79C0\u697C\u5019\u9009 \xB7 \u671B\u5B9E\u9A8C\u697C\u65B9\u5411\u7684\u95E8\u67B6\uFF08\u4E09\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P085","P332","P302","V016"],eye:[105.22,218.81,9.48],aim:[101.22108,218.87293,9.41135],lens:21},{key:"west_turn6",title:"\u897F\u7AEF\u8FDE\u5ECA \xB7 \u5706\u67F1\u4E0E\u7070\u5E26\u65B9\u7816\u8F6C\u89D2\uFF08\u4E09\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P302","P007","P011","P332"],eye:[91.24,221.28,9.5],aim:[87.25236,221.03525,9.30301],lens:21},{key:"west_deck6",title:"\u5B9E\u9A8C\u6559\u5B66\u533A \xB7 \u7AEF\u53F0\u4E0E\u6392\u6C34\u7BA1\uFF08\u4E09\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P383","P011","P007"],eye:[84.65,221.19,9.51],aim:[80.66261,220.9729,9.27843],lens:20},{key:"west_curve6",title:"\u5B9E\u9A8C\u6559\u5B66\u533A \xB7 \u6298\u7EBF\u5916\u5ECA\u4E0E\u53CC\u74F6\u95E8\u5385\uFF08\u897F\u7FFC\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V010","P084","P351","P026","P392","P399"],eye:[43.65,235.39,1.67],aim:[47.05717,233.41674,2.37529],lens:19},{key:"west_sink6",title:"\u5B9E\u9A8C\u6559\u5B66\u533A \xB7 \u4E00\u5C42\u7EFF\u7A97\u4E0E\u6C34\u69FD\uFF08\u897F\u7FFC\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V010","P392","P026"],eye:[48.76,230.56,1.76],aim:[51.89666,228.0843,1.58027],lens:22},{key:"west_lab6",title:"\u5B9E\u9A8C\u6559\u5B66\u533A \xB7 \u4E00\u5C42\u5B9E\u9A8C\u53F0\u4E0E\u9E45\u9888\u9F99\u5934\uFF08\u897F\u7FFC\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V010","P122"],eye:[50.12,219.1,1.61],aim:[51.79153,222.72272,1.32382],lens:20},{key:"xu_garden6",title:"\u5927\u6210\u697C\u7247\u533A \xB7 \u8BB8\u674F\u864E\u7EAA\u5FF5\u9662\uFF08\u9662\u5740\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P172","P227","P265","V020"],eye:[71.36,195.91,1.769],aim:[70.02377,192.17291,1.27036],lens:27},{key:"xu_gallery6",title:"\u5927\u6210\u697C\u7247\u533A \xB7 \u68D5\u6988\u4E0E\u5317\u5ECA\uFF08\u65B9\u5411\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P002","P123","V033","V020"],eye:[78.26,185.72,1.81],aim:[75.22529,188.32172,1.66316],lens:22},{key:"xu_cross6",title:"\u5927\u6210\u697C\u7247\u533A \xB7 \u9694\u9662\u671B\u5C01\u7A97\u68AF\uFF08\u89C6\u70B9\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P216","P386","P052","P172"],eye:[90.5,205.03,11.51],aim:[87.37543,202.5602,11.13967],lens:25},{key:"north_end6",title:"\u5927\u6210\u5317\u7FFC\u5019\u9009 \xB7 \u7EFF\u95E8\u4E0E\u5F27\u89D2\u516D\u683C\u67B6",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P073","P115","P193"],eye:[94.13,171.49,9.47],aim:[94.00794,167.50276,9.17503],lens:22},{key:"north_link6",title:"\u5927\u6210\u5317\u7FFC\u5019\u9009 \xB7 \u53CC\u9762\u73BB\u7483\u77ED\u5ECA",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P138","P115","P062","P193"],eye:[94.01,173.57,9.48],aim:[94.01796,169.57204,9.35257],lens:20},{key:"north_steps6",title:"\u5927\u6210\u5317\u7FFC \xB7 \u9ED1\u8FB9\u6298\u8FD4\u68AF\uFF08\u6784\u9020\u53C2\u8003\uFF09",kind:"\u65E7\u7248\u6784\u9020\u53C2\u7167 \xB7 \u4E0D\u4F5C\u5B9A\u4F4D",refs:[],eye:[94.11,170,9.45],aim:[90.15693,169.96746,10.06004],lens:18.5},{key:"north_return6",title:"\u5927\u6210\u5317\u7FFC \xB7 \u4EA4\u53C9\u94C1\u680F\u4E0E\u5C42\u724C\uFF08\u6784\u9020\u53C2\u8003\uFF09",kind:"\u65E7\u7248\u6784\u9020\u53C2\u7167 \xB7 \u4E0D\u4F5C\u5B9A\u4F4D",refs:[],eye:[89.14,168.46,11.43],aim:[92.86714,169.4612,12.48168],lens:17},{key:"lx_shelf6",title:"\u6765\u79C0\u697C\u5916\u5ECA\u5019\u9009 \xB7 \u516D\u683C\u67B6\u4E0E\u7070\u7EBF\u69FD",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P361","V016","P332"],eye:[114.39,218.03,9.46],aim:[111.16762,220.37212,9.09846],lens:19},{key:"lx_end6",title:"\u6765\u79C0\u697C\u5916\u5ECA\u5019\u9009 \xB7 \u91D1\u5C5E\u7AEF\u76D6\u4E0E\u767D\u7816\u95E8\u6D1E",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V016","P332","P085"],eye:[113.17,218.54,9.45],aim:[109.33278,219.66345,9.56672],lens:19.5},{key:"west_gate6",title:"\u5B9E\u9A8C\u533A\u4E00\u4FA7 \xB7 \u534A\u5E73\u53F0\u53CC\u6247\u7AD6\u680F\uFF08\u6784\u9020\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P100","P069"],eye:[83.59,218.37,11.3],aim:[80.60049,219.99393,9.19627],lens:17},{key:"lx_pass6",title:"\u6765\u79C0\u697C\u5019\u9009 \xB7 \u7C73\u767D\u5899\u88D9\u5185\u5ECA\u8F6C\u5411\u5357\u5ECA\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P129","P180","P276"],eye:[112.085,218.65,13.3],aim:[116.08009,218.66549,13.10247],lens:22},{key:"wc_turn6",title:"\u6587\u660C\u82D1\u4E00\u4FA7 \xB7 \u4E8C\u5C42\u8FDE\u6865\u4EA4\u53C9\u680F\u8F6C\u68AF\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P161","P054","P238","P173","P246"],eye:[163.16046,352.6011,6.31],aim:[166.60919,354.53752,5.71292],lens:17},{key:"dc_link_north",title:"\u5927\u6210\u697C \xB7 \u5317\u7FFC\u53CC\u7A97\u4E0E\u95E8\u67B6\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P062","P138","P115","P073"],eye:[94.31,183.04,9.45],aim:[94.21122,179.04244,9.35122],lens:20.5},{key:"dc_link_louvre",title:"\u5927\u6210\u697C \xB7 \u56FE\u4E66\u9986\u4E00\u4FA7\u94A2\u680F\u4E0E\u767E\u53F6\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P193","P371","P021"],eye:[93.84,200.24,13.34],aim:[94.40934,196.2828,13.21177],lens:18.8},{key:"dc_link_notice",title:"\u5927\u6210\u697C\u4E0E\u6765\u79C0\u697C\u95F4 \xB7 \u53CD\u5411\u770B\u5C55\u677F\u6BB5\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P021","P362","P193"],eye:[94.17,207.89,9.51],aim:[94.11658,203.89221,9.38821],lens:19.8},{key:"dc_link_mail",title:"\u5927\u6210\u697C\u4E0E\u6765\u79C0\u697C\u95F4 \xB7 \u4FE1\u7BB1\u4E0E\u5C55\u680F\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u590D\u539F \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P154","P193"],eye:[94.05,207.64,5.65],aim:[94.20293,203.64468,5.53148],lens:18.6},{key:"dorm_two",title:"\u5BBF\u820D 2 \u53F7\u697C \xB7 \u6298\u89D2\u9633\u53F0\u4E0E\u84DD\u724C",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V005","V017","V011"],eye:[90.72,74.82001,1.76],aim:[93.50508,72.40637,3.31489],lens:17.3},{key:"dorm_gate",title:"\u5BBF\u820D\u533A \xB7 \u751F\u7BA1\u7EC4\u53CA\u7A7F\u5802",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V011","V012","V006","V023"],eye:[98.43,83.39,1.72],aim:[97.12034,79.61293,1.85621],lens:23},{key:"dorm_bins",title:"\u5BBF\u820D 2 \u53F7\u697C \xB7 \u4FA7\u5899\u667E\u8863\u5DF7",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V005","V012","V017"],eye:[80.67,71.23,1.66],aim:[81.01284,67.24496,1.61563],lens:19.8},{key:"dorm_three",title:"\u5BBF\u820D 3 \u53F7\u697C \xB7 \u5916\u51F8\u697C\u68AF\u95F4\u4E0E\u84DD\u5E95\u697C\u724C",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P135","P379","V021"],eye:[70.88,77.84,1.6],aim:[68.14368,80.39389,3.01073],lens:19},{key:"dorm_gallery",title:"\u5BBF\u820D\u533A \xB7 \u9694\u9662\u516D\u5C42\u655E\u5ECA",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P027","P194","P200","P366","P041","V021","V006","V023","V011"],eye:[54.84,82.03999,1.63],aim:[53.15607,78.72556,3.1061],lens:16.8},{key:"dorm_path",title:"\u5BBF\u820D\u533A \xB7 \u5C71\u5899\u8FB9\u6811\u7BF1\u5939\u9053",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P230","P281","P379"],eye:[40.05,98.82,1.61],aim:[40.26208,94.82675,1.70488],lens:23},{key:"dorm_palm",title:"\u5BBF\u820D\u533A \xB7 \u68D5\u6988\u5C0F\u9662\u4E0E\u7070\u74E6\u5C0F\u697C",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P013","P272","V018","P046"],eye:[34.18,98.46,1.61],aim:[32.21997,101.92407,2.00813],lens:23},{key:"dorm_riser",title:"\u5BBF\u820D\u533A \xB7 \u5C0F\u697C\u9996\u5C42\u6298\u8FD4\u68AF",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P013","P272","V018"],eye:[28.82,106.48,1.65],aim:[28.65769,110.47596,1.57271],lens:19},{key:"dorm_tv",title:"\u5BBF\u820D\u533A \xB7 \u5C0F\u697C\u4E8C\u5C42\u65E7\u7535\u89C6\u4E0E\u6728\u684C",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V018"],eye:[25.59,113.619,5.23],aim:[23.18925,116.78512,4.76944],lens:21},{key:"dorm_blue",title:"\u5BBF\u820D\u533A \xB7 \u84DD\u7A97\u957F\u51F3\u4E0E\u6797\u4E0B\u5C0F\u8DEF",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P228"],eye:[24.69,84.09,1.62],aim:[24.74448,88.08955,1.64564],lens:23},{key:"dorm_steps",title:"\u5BBF\u820D\u533A \xB7 \u505C\u8F66\u576A\u6298\u89D2\u77F3\u9636",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P389"],eye:[31.77,88.31,1.68],aim:[33.9933,85.01286,1.24895],lens:22},{key:"dorm_court",title:"\u5BBF\u820D\u533A \xB7 \u767D\u7816\u82B1\u6C60\u4E0E\u9662\u89D2\u6811\u4E1B",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P020","P192","P281","P046","P379"],eye:[33.13,97.67,1.65],aim:[36.37595,95.36097,2.01351],lens:22},{key:"east_turf",title:"\u4E1C\u5BBF\u820D \xB7 \u9694\u6805\u671B\u8349\u76AE\u7A84\u9662\uFF08\u7FFC\u4F4D\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P269","P243"],eye:[301.16,114.54,1.67],aim:[297.16681,114.38564,1.49532],lens:22},{key:"east_stools",title:"\u4E1C\u5BBF\u820D \xB7 \u6843\u8272\u7816\u5ECA\u4E0E\u53E0\u51F3",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P243","P269"],eye:[287.07001,113.23,1.63],aim:[291.0329,113.47952,1.14711],lens:21},{key:"east_workroom",title:"\u4E1C\u5BBF\u820D\u65C1 \xB7 \u4F4E\u77EE\u9644\u623F\u548C\u767D\u95E8\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P326","P337","P269"],eye:[280.87,133.77,1.78],aim:[282.14145,129.97929,1.89816],lens:21},{key:"east_panel",title:"\u4E1C\u5BBF\u820D\u65C1 \xB7 \u767D\u94C1\u4FA7\u95E8\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P337","P326"],eye:[295.12,130.88,1.65],aim:[296.40761,127.09293,1.63485],lens:27},{key:"archive_lane",title:"\u6821\u53F2\u9648\u5217\u5BA4\u65C1 \xB7 \u82B1\u5E26\u4E0E\u767D\u7816\u4FA7\u5DF7",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P318","P114","P381","P261","V031"],eye:[46.93,156.63,1.65],aim:[45.26396,153.00574,1.35161],lens:18.5},{key:"archive_turn",title:"\u6821\u53F2\u9662 \xB7 \u9752\u7EFF\u95E8\u4E0E\u5F27\u68AF\uFF08\u65B9\u5411\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P261","P318","P141","P137"],eye:[47.47,145.47,1.62],aim:[50.84528,143.32738,1.74907],lens:16},{key:"dc_arch_shed",title:"\u5927\u6210\u697C\u4E00\u4FA7 \xB7 \u4E09\u8DE8\u62F1\u68DA\u548C\u63A8\u8F66\u659C\u9053\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P360","P347","V002","V019","V031","V034"],eye:[23.81,188.96,1.63],aim:[19.84097,188.46547,1.67786],lens:19},{key:"dc_bins",title:"\u5927\u6210\u697C\u4E00\u4FA7 \xB7 \u697C\u540E\u5206\u7C7B\u4EAD\u4E0E\u6311\u53F0\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P147","P279","P342","V031","V034"],eye:[36.43,185.56,1.65],aim:[39.39285,187.82781,3.09171],lens:15.5},{key:"hall_swim",title:"\u4F53\u80B2\u9986\u4E00\u5C42 \xB7 \u6E38\u6CF3\u9986\u95E8\u5385",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P074","P142","P188","P225"],eye:[278.2,183.57,1.62],aim:[278.96533,179.64487,1.70747],lens:14.6},{key:"hall_wenchang",title:"\u6587\u660C\u697C \xB7 \u671B\u6765\u79C0\u697C\u7684\u5916\u5ECA\uFF08\u56DB\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P089","P299","P112","P182"],eye:[149.87,242.28,12.86],aim:[148.62443,238.48267,12.69029],lens:15.95},{key:"hall_laixiu",title:"\u6587\u660C\u697C \xB7 \u5706\u67F1\u4E0E\u7EFF\u95E8\uFF08\u56DB\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P309","P299","P089"],eye:[149.52,226.28,12.84],aim:[149.46411,230.27738,12.70635],lens:21.8},{key:"lx_flags",title:"\u6FC2\u6EAA\u697C \xB7 \u4E0A\u5C42\u4E07\u56FD\u65D7\u8D70\u5ECA\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P005","P044","P126","P213","P031","V001"],eye:[167.09827,315.86226,6.36787],aim:[165.91323,319.68253,6.40182],lens:21},{key:"lx_english",title:"\u6FC2\u6EAA\u697C \xB7 \u5B57\u6BCD\u540A\u9876\u4E0E\u591A\u5A92\u4F53\u6559\u5BA4\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V001","V030"],eye:[164.22174,319.14311,6.42787],aim:[162.13724,322.55697,6.44932],lens:19},{key:"lx_backboard",title:"\u6FC2\u6EAA\u697C \xB7 \u5F69\u7EBF\u677F\u62A5\u548C\u7EFF\u6846\u7A97\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V001","V030","P031"],eye:[156.91473,326.96903,6.48787],aim:[158.99164,323.55059,6.5145],lens:20},{key:"lx_stairs",title:"\u6FC2\u6EAA\u697C \xB7 \u82F1\u6587\u683C\u8A00\u5F69\u9636\uFF08\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V001","P213"],eye:[159.64116,316.70933,4.33787],aim:[163.60266,317.22397,4.54204],lens:20},{key:"reading_laixiu",title:"\u6765\u79C0\u697C\u9996\u5C42 \xB7 \u9605\u8BFB\u89D2\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P167","P223","P104","P331"],eye:[120.8,221.77,2.18],aim:[116.89426,220.91999,2.02937],lens:16.3},{key:"reading_landing",title:"\u6765\u79C0\u697C \xB7 \u4E66\u67B6\u4E0E\u5916\u68AF\u8F6C\u53F0\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["P245","P150","P163","P215","P112"],eye:[120.27,220.37,2.3],aim:[124.20928,221.00568,2.02069],lens:18.6},{key:"notice_frames",title:"\u9986\u524D\u8FDE\u5ECA \xB7 \u5065\u5EB7\u6559\u80B2\u5C55\u677F\uFF08\u65B9\u4F4D\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V025","V009"],eye:[99.347,200.792,1.611],aim:[95.488,201.83524,1.75148],lens:23.2},{key:"notice_phone",title:"\u9986\u524D\u8FDE\u5ECA \xB7 \u7EFF\u7535\u8BDD\u4E0E\u516C\u793A\u680F\uFF08\u65B9\u4F4D\u63A8\u5B9A\uFF09",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V009","V025"],eye:[92.864,197.367,1.609],aim:[94.64746,200.94697,1.5539],lens:24},{key:"square_cross",title:"\u56FE\u4E66\u9986\u5E7F\u573A \xB7 \u5706\u67F1\u5ECA\u4E0E\u5927\u6210\u697C\u65B9\u5411",kind:"\u6821\u56ED\u6A21\u578B \xB7 \u4F4D\u7F6E\u63A8\u5B9A",refs:["V003","V025","P257","V020","P082"],eye:[105.534,202.187,1.689],aim:[104.91549,198.27584,2.25495],lens:18.5},{key:"chengda_f000048",title:"\u6210\u8FBE\u697C \xB7 \u53CC\u67F1\u6B63\u95E8",camera:"C01 \xB7 \u6210\u8FBE\u697C \xB7 \u53CC\u67F1\u6B63\u95E8",frame:48,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["CD44","CD45"],eye:[149.87358,109.06337,1.658],aim:[146.10804,108.64548,2.94101],lens:16},{key:"chengda_f000144",title:"\u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3 \xB7 \u6D6E\u96D5\u4E0E\u6311\u7A7A\u95E8\u5385",camera:"C02 \xB7 \u79D1\u521B\u4E2D\u5FC3 \xB7 \u6D6E\u96D5\u4E0E\u6311\u7A7A\u95E8\u5385",frame:144,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["CD46"],eye:[136.46116,107.75579,2.354],aim:[132.58541,107.80428,3.34206],lens:15},{key:"chengda_f000240",title:"\u6210\u8FBE\u697C \xB7 \u56DB\u5C42\u8FDE\u5ECA\u4E0E\u8349\u576A",camera:"C03 \xB7 \u6210\u8FBE\u697C \xB7 \u56DB\u5C42\u8FDE\u5ECA\u4E0E\u8349\u576A",frame:240,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["CD32","CD39","CD42","P219","CD29","P297"],eye:[112.73,101.72,12.85],aim:[113.47476,105.62833,13.26264],lens:22},{key:"f000048",title:"\u4E3B\u7247 \xB7 \u5357\u95E8 \xB7 \u65B0\u6C11\u897F\u8DEF",camera:"01 \xB7 \u5357\u95E8 \xB7 \u65B0\u6C11\u897F\u8DEF",frame:48,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:[],eye:[117.70484,398.90222,1.658],aim:[118.47653,395.01256,2.18237],lens:28},{key:"f000144",title:"\u4E3B\u7247 \xB7 \u781A\u6C60 \xB7 \u4E1C\u6865",camera:"02 \xB7 \u781A\u6C60 \xB7 \u4E1C\u6865",frame:144,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P312"],eye:[122.81063,249.76347,1.663],aim:[118.85991,249.16625,1.47567],lens:50},{key:"f000240",title:"\u4E3B\u7247 \xB7 \u6765\u79C0\u697C \xB7 \u5916\u5ECA\u4E0E\u665A\u81EA\u4E60",camera:"03 \xB7 \u6765\u79C0\u697C \xB7 \u5916\u5ECA\u4E0E\u665A\u81EA\u4E60",frame:240,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P112"],eye:[146.02179,248.16916,1.718],aim:[143.86363,244.91572,2.58832],lens:28},{key:"f000024",title:"\u5357\u95E8 \xB7 \u65B0\u6C11\u897F\u8DEF \xB7 \u6821\u95E8\u4E0E\u6587\u660C\u82D1",camera:"S01 \xB7 \u65B0\u6C11\u897F\u8DEF \xB7 \u6821\u95E8\u4E0E\u6587\u660C\u82D1",frame:24,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:[],eye:[109.59723,396.68639,1.658],aim:[111.71978,393.33952,2.19953],lens:28},{key:"f000072",title:"\u5357\u95E8 \xB7 \u94ED\u5899\u4FA7\u9762 \xB7 \u503C\u73ED\u5BA4",camera:"S02 \xB7 \u94ED\u5899\u4FA7\u9762 \xB7 \u503C\u73ED\u5BA4",frame:72,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:[],eye:[125.89511,373.05022,1.71851],aim:[122.17165,371.58878,1.72471],lens:28},{key:"f000120",title:"\u5357\u95E8 \xB7 \u95E8\u5185 \xB7 \u6797\u836B\u4E3B\u8DEF",camera:"S03 \xB7 \u95E8\u5185 \xB7 \u6797\u836B\u4E3B\u8DEF",frame:120,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P201","P304"],eye:[125.31128,359.85234,1.718],aim:[125.90982,355.90865,2.01645],lens:28},{key:"f000168",title:"\u5357\u95E8 \xB7 \u5357\u82D1 \xB7 \u4E07\u7406\u6F84\u6F88\u574A",camera:"S04 \xB7 \u5357\u82D1 \xB7 \u4E07\u7406\u6F84\u6F88\u574A",frame:168,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P144","P181","P395"],eye:[117.5083,340.62936,1.79285],aim:[113.57057,340.0316,2.16296],lens:28},{key:"f000216",title:"\u5357\u95E8 \xB7 \u6587\u660C\u82D1 \xB7 \u98DF\u5802\u4E0E\u67B6\u7A7A\u5ECA",camera:"S05 \xB7 \u6587\u660C\u82D1 \xB7 \u98DF\u5802\u4E0E\u67B6\u7A7A\u5ECA",frame:216,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P251","P266","P335","P173","P175","P238","P246"],eye:[133.07106,363.75404,1.658],aim:[137.00468,363.69118,2.38099],lens:28},{key:"f000264",title:"\u5357\u95E8 \xB7 \u6FC2\u6EAA\u697C \xB7 \u667A\u6167\u82F1\u8BED\u8BFE\u7A0B\u57FA\u5730",camera:"S06 \xB7 \u6FC2\u6EAA\u697C \xB7 \u667A\u6167\u82F1\u8BED\u8BFE\u7A0B\u57FA\u5730",frame:264,kind:"\u8DEF\u7EBF\u6838\u5BF9\u5E27",refs:["P015","P086","P171","P273","P307","P313","P355"],eye:[131.80851,302.24617,1.718],aim:[135.71608,302.6804,2.45446],lens:28},{key:"canteen",title:"\u6210\u8FBE\u697C \xB7 \u5411\u897F\u770B\u5B66\u751F\u98DF\u5802",kind:"\u6821\u5185\u673A\u4F4D",refs:["CD51","V015\xB705:53"],eye:[107.43,113.37,13.03],aim:[104.08163,114.90616,11.47158],lens:18},{key:"theatre",title:"\u6210\u8FBE\u697C \xB7 \u62A5\u544A\u5385\u5E03\u7F6E\u63A8\u6F14",kind:"\u5E03\u5C40\u63A8\u6F14",refs:[],eye:[127.57,107.9,7.15],aim:[123.57576,107.88669,6.93586],lens:28},{key:"court",title:"\u6210\u8FBE\u697C \xB7 \u897F\u8349\u576A\u4E0E\u52B1\u5FD7\u6A2A\u5E45",kind:"\u6821\u5185\u673A\u4F4D",refs:["CD34","CD35","CD41","CD43","P330"],eye:[112.1,101.72,12.85],aim:[113.89993,105.27518,13.19786],lens:19},{key:"truss",title:"\u6210\u8FBE\u697C \xB7 \u4E1C\u8349\u576A\u4E0E\u94F6\u8272\u62A4\u7F51",kind:"\u6821\u5185\u673A\u4F4D",refs:["CD36","CD37","CD38","CD40"],eye:[129.98,102.04,12.85],aim:[132.7212,104.95305,12.84581],lens:19.5},{key:"chengda_desks",title:"\u6210\u8FBE\u697C \xB7 \u9AD8\u4E09\u6559\u5BA4\u4E0E\u5012\u6263\u6905",kind:"\u6821\u5185\u673A\u4F4D",refs:["P087","P042","P344","P038"],eye:[116.1,96.12,12.76],aim:[120.06197,95.57434,12.83117],lens:24},{key:"chengda_timber",title:"\u6210\u8FBE\u697C \xB7 \u9732\u53F0\u671B\u5411\u6728\u5730\u677F\u6559\u5BA4",kind:"\u6821\u5185\u673A\u4F4D",refs:["P158","CD25","P350","CD26","P146","P060"],eye:[123.844,100.27,12.74],aim:[125.04881,96.4575,12.62462],lens:23},{key:"chengda_countdown",title:"\u6210\u8FBE\u697C \xB7 \u9AD8\u8003\u5012\u8BA1\u65F6",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P391","P268","P196","P283"],eye:[120.08,97.91,12.58],aim:[124.03593,98.08015,13.14716],lens:34},{key:"chengda_cabinets",title:"\u6210\u8FBE\u697C \xB7 \u540E\u9ED1\u677F\u4E0E\u50A8\u7269\u7BB1",kind:"\u6821\u5185\u673A\u4F4D",refs:["P325"],eye:[127.94,97.07,12.8],aim:[124.25887,95.51381,12.63411],lens:26},{key:"cd_office",title:"\u6210\u8FBE\u697C \xB7 \u96C6\u5907\u5BA4\u95E8\u5916",kind:"\u6821\u5185\u673A\u4F4D",refs:["P004","P143"],eye:[136.98,100.46,12.68],aim:[136.83075,96.46394,12.58371],lens:22},{key:"cd_iron",title:"\u6210\u8FBE\u697C \xB7 \u9ED1\u94C1\u5377\u82B1\u4E0E\u6728\u6276\u624B",kind:"\u6821\u5185\u673A\u4F4D",refs:["CD31","CD50"],eye:[133.66,98.63,5.15],aim:[133.3397,94.67112,5.62404],lens:22},{key:"cd_landing",title:"\u6210\u8FBE\u697C \xB7 \u697C\u68AF\u671B\u5411\u8349\u576A\u5ECA",kind:"\u6821\u5185\u673A\u4F4D",refs:["P324","CD30","CD33"],eye:[131.72,92.22,10.97],aim:[131.85122,96.14156,11.74725],lens:21},{key:"cd_threshold",title:"\u6210\u8FBE\u697C \xB7 \u9732\u53F0\u4E0E\u9AD8\u4E09\u6559\u5BA4",kind:"\u6821\u5185\u673A\u4F4D",refs:["P042"],eye:[131.32,101.33,12.7],aim:[128.94957,98.11186,12.54302],lens:22},{key:"cd_exit",title:"\u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u56DE\u671B\u53CC\u67F1\u73BB\u7483\u95E8",kind:"\u6821\u5185\u673A\u4F4D",refs:["CD47"],eye:[132.72,107.68,2.334],aim:[136.70947,107.80843,2.59408],lens:20},{key:"stele",title:"\u73AF\u9752\u6865 \xB7 \u7891\u4E0E\u83B2\u82B1\u5EA7",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[98.25,236.34,1.66],aim:[98.77192,240.25442,1.02366],lens:35},{key:"stone",title:"\u6865\u9762 \xB7 \u957F\u5706\u5B54\u680F\u4E0E\u62FC\u82B1",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[98.74,241.39,1.72],aim:[98.45827,245.12937,.32798],lens:29},{key:"pond",title:"\u781A\u6C60 \xB7 \u680F\u677F\u4E0E\u6D6E\u5E8A",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P218","P221","P166","P239","P140","P253","V014"],eye:[114.11,238.35,1.91],aim:[111.62979,241.37141,1.06168],lens:30},{key:"gate",title:"\u5357\u95E8 \xB7 \u6D88\u9632\u6807\u7EBF\u4E0E\u4E1C\u9662",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[136.2,462,37.5],aim:[136.40141,458.14299,36.45938],lens:26},{key:"wenchang",title:"\u6587\u660C\u697C \xB7 \u5706\u6D1E\u548C\u6311\u68DA",kind:"\u6821\u5185\u673A\u4F4D",refs:["P220"],eye:[130.05,257.92,2.34],aim:[133.7812,257.10187,3.52694],lens:20.5},{key:"gym",title:"\u4F53\u80B2\u9986 \xB7 \u5E55\u5899\u4E0E\u53CC\u68AF",kind:"\u6821\u5185\u673A\u4F4D",refs:["P014","P057","P188","P225","P398"],eye:[277.31,203.6,2.68],aim:[277.30784,199.7149,3.63185],lens:15.6},{key:"tiles",title:"\u6765\u79C0\u697C \xB7 \u65B9\u7816\u4E0E\u7BA1\u680F",kind:"\u6821\u5185\u673A\u4F4D",refs:["P215","P150","P163"],eye:[125.62,232.53,2.6],aim:[127.25113,228.89413,2.94627],lens:36},{key:"gallery",title:"\u7B14\u67B6\u5C71 \xB7 \u91D1\u69FD\u5ECA\u67F1\u548C\u957F\u51F3",kind:"\u6821\u5185\u673A\u4F4D",refs:["P077","P206","P271","P373","P136"],eye:[75.78,275.51,8.744],aim:[71.81026,275.50743,8.25285],lens:23},{key:"beast",title:"\u77F3\u517D\u7FFC\u9970\u4E0E\u68D5\u6988",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[69.35,268.75,8.63],aim:[65.59264,270.07055,8.25791],lens:27.5},{key:"steps",title:"\u4E1C\u4E0A\u5C71\u9636",kind:"\u6821\u5185\u673A\u4F4D",refs:["P067","P291"],eye:[93.14258,262.44949,2.1319],aim:[91.30003,265.96975,2.59318],lens:24},{key:"sign",title:"\u6797\u4E0B\u6307\u8DEF\u724C",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[78.004,265.46,6.04176],aim:[74.70535,266.28094,3.93345],lens:25.5},{key:"xuesi",title:"\u5B66\u601D\u6865 \xB7 \u671B\u5411\u724C\u574A\u548C\u5F27\u9636",kind:"\u6821\u5185\u673A\u4F4D",refs:["P037","P072","P079"],eye:[90.54,300.87,1.855],aim:[90.78747,304.84607,1.49493],lens:26},{key:"xuesi_name",title:"\u5B66\u601D\u6865 \xB7 \u9898\u540D\u4E0E\u72EE\u67F1",kind:"\u6821\u5185\u673A\u4F4D",refs:["P012"],eye:[91.99,307.99,2.61],aim:[88.22233,308.64763,1.4386],lens:33},{key:"sunken",title:"\u5357\u82D1 \xB7 \u516D\u91CD\u5F27\u9636\u4E0E\u6865\u580D\u706F",kind:"\u6821\u5185\u673A\u4F4D",refs:["P083","P292","P310","P319"],eye:[92.62,322.11,3.143],aim:[91.46251,318.77406,1.26371],lens:19},{key:"library",title:"\u56FE\u4E66\u9986 \xB7 \u9986\u524D\u5E7F\u573A",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P371","P257","P174"],eye:[121.4,199.8,1.72],aim:[121.82052,195.90843,2.54393],lens:26},{key:"library_entry",title:"\u56FE\u4E66\u9986 \xB7 \u4E24\u5F00\u95F4\u95E8\u5385",kind:"\u6821\u5185\u673A\u4F4D",refs:["P207"],eye:[127.15,186.7,1.76],aim:[126.37425,182.90171,2.74549],lens:27},{key:"laixiu_class",title:"\u6765\u79C0\u697C \xB7 \u6559\u5BA4\u540E\u6392\u770B\u8BB2\u53F0",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[115.91,213.56,9.435],aim:[119.90676,213.40484,9.3922],lens:26},{key:"laixiu_rear",title:"\u6765\u79C0\u697C \xB7 \u6559\u5BA4\u540E\u5899\u4E0E\u73ED\u7EA7\u56ED\u5730",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[122.23,211.75,9.465],aim:[118.33091,212.64236,9.43658],lens:24},{key:"laixiu_gallery",title:"\u6765\u79C0\u697C \xB7 \u4E09\u5C42\u5357\u5ECA",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[129.69,218.9,9.475],aim:[125.69468,218.72396,9.39464],lens:24},{key:"laixiu_landing",title:"\u6765\u79C0\u697C \xB7 \u897F\u68AF\u8F6C\u89D2",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[90.52,218.38,9.465],aim:[86.55056,218.81501,9.23196],lens:24},{key:"grandstand",title:"\u4F53\u80B2\u9986\u897F\u9762 \xB7 \u4E3B\u5E2D\u53F0\u4E0E\u53CC\u4FA7\u9636\u68AF",kind:"\u6821\u5185\u673A\u4F4D",refs:["P039","P092","P229","P241","P352"],eye:[230.4,160.15,1.62],aim:[234.31133,160.22697,2.45404],lens:20.5},{key:"trackside",title:"\u4E1C\u76F4\u9053 \xB7 \u65D7\u6746\u4E0E\u5F2F\u9053",kind:"\u6821\u5185\u673A\u4F4D",refs:["P109","P323","P368","P151","P165","P203","P232","P349"],eye:[251.93,189.1,2.04],aim:[250.56208,185.38267,2.59697],lens:20.3},{key:"backboard",title:"\u7BEE\u7403\u573A \xB7 \u7EFF\u67B6\u767D\u677F",kind:"\u6821\u5185\u673A\u4F4D",refs:["P078","P160","P184","P274","P348"],eye:[251.79,258.25,1.65],aim:[248.69484,260.77719,1.83237],lens:23.5},{key:"canopy",title:"\u4E3B\u5E2D\u53F0 \xB7 \u60AC\u6311\u7F51\u67B6",kind:"\u6821\u5185\u673A\u4F4D",refs:["P055","P286"],eye:[250.59,175.29,2.1],aim:[251.7373,171.55773,2.96823],lens:19.2},{key:"art_north",title:"\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 \u7403\u573A\u4E00\u4FA7",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P098","P117","P132","P275","P353","P235"],eye:[217.00494,248.57846,2.61],aim:[215.63987,252.29565,3.17488],lens:22},{key:"art_glazing",title:"\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 \u4E00\u697C\u5916\u7A97\u4E0E\u5899\u9762",kind:"\u6821\u5185\u673A\u4F4D",refs:["P061","P155","P176","P178","P317","P327","P156","P240","V007\xB700:25"],eye:[204.31102,308.55093,2.2],aim:[203.27394,304.68948,2.31713],lens:27},{key:"art_music",title:"\u97F3\u7F8E\u8054\u5ECA \xB7 \u8DF3\u8DC3\u7684\u97F3\u7B26",kind:"\u6821\u5185\u673A\u4F4D",refs:["P377","V007","V007\xB700:01"],eye:[210.53423,300.88659,2.284],aim:[207.80779,297.96638,2.08677],lens:23},{key:"art_wall",title:"\u97F3\u7F8E\u8054\u5ECA \xB7 \u5F69\u8272\u68A6\u60F3",kind:"\u6821\u5185\u673A\u4F4D",refs:["P040","P328","V007\xB700:29"],eye:[193.59985,298.42651,2.314],aim:[196.7705,295.99278,2.15916],lens:24},{key:"art_studies",title:"\u97F3\u7F8E\u8054\u5ECA \xB7 \u5B66\u751F\u4F5C\u54C1",kind:"\u6821\u5185\u673A\u4F4D",refs:["P008","P157","P380","V007\xB700:16"],eye:[193.05884,298.32543,2.284],aim:[191.53548,294.62924,2.15155],lens:26},{key:"curve",title:"\u82F1\u6587\u5F27\u5385\u4E0E\u827A\u672F\u5C55\u5ECA",kind:"\u6821\u5185\u673A\u4F4D",refs:["P260","P106","P191","P329","P066","P148","P295","P339","P118"],eye:[182.10369,320.95472,2.07],aim:[180.37725,317.39806,2.67796],lens:21},{key:"dc_tower",title:"\u5927\u6210\u697C \xB7 \u96E8\u540E\u5185\u5EAD\u4E0E\u7AEF\u5854",kind:"\u6821\u5185\u673A\u4F4D",refs:["P082","V020","V020\xB700:02"],eye:[72.41,196.78,1.64],aim:[69.03581,195.3092,3.20576],lens:15.8},{key:"dc_porch",title:"\u5927\u6210\u697C \xB7 \u4E1C\u5411\u4E09\u7EA7\u53F0\u9636",kind:"\u6821\u5185\u673A\u4F4D",refs:["P345","P388","V020\xB700:14"],eye:[63.87,196.61,1.6],aim:[60.31924,194.85238,2.15037],lens:25},{key:"dc_window",title:"\u5927\u6210\u697C \xB7 \u6CBF\u7A97\u8D70\u5ECA\u4E0E\u7EA2\u7BA1",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[54.987,192.17,2.051],aim:[54.90913,196.16889,1.99824],lens:22},{key:"dc_court",title:"\u5927\u6210\u697C \xB7 \u5185\u5EAD\u67F1\u5ECA",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P063","V003","V020\xB700:33"],eye:[56.72,183.296,1.832],aim:[60.71936,183.36416,1.81024],lens:24},{key:"wenchang_steps",title:"\u6587\u660C\u697C \xB7 \u9752\u82B1\u74F6\u4E0E\u5927\u53F0\u9636",kind:"\u6821\u5185\u673A\u4F4D",refs:["P034","P149","P370"],eye:[153.73,253.17,1.77],aim:[153.89316,249.18474,2.07185],lens:19},{key:"wenchang_atrium",title:"\u6587\u660C\u697C \xB7 \u5782\u5E18\u4E0E\u901A\u9AD8\u73BB\u7483",kind:"\u6821\u5185\u673A\u4F4D",refs:["P152"],eye:[156.89,249.53,1.75],aim:[154.98648,252.72477,3.22311],lens:16},{key:"wenchang_round",title:"\u6587\u660C\u697C \xB7 \u5706\u6D1E\u8FDE\u5ECA",kind:"\u6821\u5185\u673A\u4F4D",refs:["P019","P070"],eye:[157.35,250.14,1.68],aim:[161.34722,250.04738,1.56301],lens:18},{key:"wenchang_302",title:"\u6587\u660C\u697C \xB7 \u8BED\u6587\u7EC4\u95E8\u5916\uFF08\u697C\u5C42\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P058","P081","P358","P378"],eye:[164.14,249.34,9.09],aim:[167.72972,251.10353,9.15266],lens:19},{key:"dining_balcony",title:"\u5B66\u751F\u98DF\u5802 \xB7 \u84DD\u6A90\u4E8C\u5C42\u5916\u5ECA",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["V002","V015\xB707:18","V015\xB707:58","V015\xB708:10"],eye:[90.88,114.55,6.35],aim:[90.10431,118.47333,6.27378],lens:19},{key:"dining_students",title:"\u5B66\u751F\u98DF\u5802 \xB7 \u5F69\u8272\u8FDE\u6392\u684C\u4E0E\u540A\u6247",kind:"\u6821\u5185\u673A\u4F4D",refs:["V015","V015\xB708:50"],eye:[83.54,119.87,6.33],aim:[79.55214,120.18048,6.30582],lens:22},{key:"dining_service",title:"\u98DF\u5802 \xB7 \u7EA2\u5C4F\u552E\u9910\u53E3\uFF08\u697C\u5740\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P064","P159","P164","P183","P198"],eye:[191.08079,371.69788,1.74],aim:[187.08737,371.92714,1.73453],lens:20},{key:"dining_tables",title:"\u98DF\u5802 \xB7 \u4E34\u7A97\u56FA\u5B9A\u684C\u6905\uFF08\u697C\u5740\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P341","P354","P359"],eye:[163.8719,364.7296,1.6],aim:[167.68509,363.52457,1.51331],lens:21},{key:"gym_stage",title:"\u4F53\u80B2\u9986 \xB7 \u6BD5\u4E1A\u5178\u793C\u4E0E\u5206\u8272\u770B\u53F0",kind:"\u6821\u5185\u673A\u4F4D",refs:["P101","P237","P244","P252","P254","P277","P333"],eye:[266.95,147.46,7.43],aim:[270.25273,149.71418,7.53316],lens:18.2},{key:"gym_diamonds",title:"\u4F53\u80B2\u9986 \xB7 \u60AC\u81C2\u7BEE\u67B6\u4E0E\u83F1\u5F62\u540A\u9876",kind:"\u6821\u5185\u673A\u4F4D",refs:["P120"],eye:[278.60001,153.5,7.23],aim:[275.39523,151.22536,7.9753],lens:19.4},{key:"gym_glass",title:"\u4F53\u80B2\u9986 \xB7 \u7531\u573A\u5185\u671B\u5357\u4FA7\u5E37\u5E55",kind:"\u6821\u5185\u673A\u4F4D",refs:[],eye:[278.10001,147.6,7.44],aim:[278.00874,151.59283,7.66132],lens:24},{key:"pingpong",title:"\u4E52\u4E53\u7403\u6D3B\u52A8\u5BA4 \xB7 \u9AD8\u7A97\u4E0E\u84DD\u7403\u53F0\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P009","P025","P103","P124","P210","P036"],eye:[269.7,157.15,1.77],aim:[272.62045,159.87922,1.6205],lens:22},{key:"service_ramp",title:"\u7403\u573A\u65C1 \xB7 \u5730\u4E0B\u5761\u9053\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P016","P234"],eye:[214.54654,273.62015,1.64],aim:[213.81204,277.45242,.76009],lens:24.4},{key:"service_bay",title:"\u5730\u4E0B\u975E\u673A\u52A8\u8F66\u5E93 \xB7 \u6881\u67F1\u4E0E\u505C\u8F66\u5E26\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P047","P051","P059","P195"],eye:[186.24403,289.93599,-1.52],aim:[190.18147,290.63988,-1.5533],lens:20.6},{key:"bike_vault",title:"\u5317\u82D1\u8F66\u68DA \xB7 \u84DD\u8272\u5F27\u9876\u4E0E\u81EA\u884C\u8F66\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P347","P360","V034"],eye:[106.3,82.08,1.55],aim:[109.43763,79.59981,1.61261],lens:22.1},{key:"archive_lattice",title:"\u6821\u53F2\u9648\u5217\u5BA4 \xB7 \u95E8\u5957\u4E0E\u6728\u68C2\u7A97",kind:"\u6821\u5185\u673A\u4F4D",refs:["P114","P141","P381","V015\xB702:00","V031"],eye:[58.41,161.42,1.64],aim:[57.55376,157.51305,1.69074],lens:21.5},{key:"archive_eighty",title:"\u6821\u53F2\u9648\u5217\u5BA4 \xB7 \u516B\u5341\u5468\u5E74\u7EAA\u5FF5\u666F\u724C",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P137","P384","V015\xB701:22"],eye:[65.83,169.1,1.62],aim:[66.23009,165.12722,1.38135],lens:25},{key:"plaza_kong",title:"\u5B54\u5B50\u5E7F\u573A \xB7 \u77F3\u50CF\u3001\u9898\u5B57\u4E0E\u56F4\u94FE",kind:"\u6821\u5185\u673A\u4F4D",refs:["P208","P263"],eye:[71.21651,333.66885,1.643],aim:[67.26672,333.07854,1.86805],lens:29},{key:"plaza_frame",title:"\u5B54\u5B50\u5E7F\u573A \xB7 \u8BBA\u8BED\u666F\u5899\u4E0E\u6846\u666F\u77F3",kind:"\u6821\u5185\u673A\u4F4D",refs:["P028","P247"],eye:[62.81162,332.36022,1.624],aim:[58.8522,331.79244,1.59906],lens:12.55},{key:"plaza_grid",title:"\u5B54\u5B50\u5E7F\u573A \xB7 \u9ED1\u77F3\u5206\u683C\u4E0E\u6811\u6C60",kind:"\u6821\u5185\u673A\u4F4D",refs:["P258","P303","P375"],eye:[96.9688,341.58833,1.77],aim:[100.01313,344.17963,1.63874],lens:23},{key:"vine_walk",title:"\u781A\u6C60\u4E1C\u5CB8 \xB7 \u85E4\u8513\u4E0E\u82B1\u67B6\u957F\u51F3",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P374"],eye:[124.42456,261.64347,1.62],aim:[124.09775,265.62956,1.68552],lens:23},{key:"hill_pause",title:"\u7B14\u67B6\u5C71 \xB7 \u6797\u4E0B\u5F27\u5F62\u5750\u51F3\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P018","P029","P197","P217","P259"],eye:[77.4913,272.30012,8.58],aim:[73.85083,270.9174,7.66617],lens:20.5},{key:"ink_rock",title:"\u4E3B\u8DEF\u897F\u4FA7 \xB7 \u9898\u77F3\u4E0E\u884C\u4E66\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D \xB7 \u542B\u5C40\u90E8\u53C2\u7167",refs:["P035","P097"],eye:[133.15,254.96,1.56],aim:[129.2081,254.31555,1.34518],lens:31.5},{key:"board_walk",title:"\u4E3B\u8DEF\u897F\u4FA7 \xB7 \u6821\u56ED\u5C55\u677F\uFF08\u4F4D\u7F6E\u63A8\u5B9A\uFF09",kind:"\u6821\u5185\u673A\u4F4D",refs:["P401"],eye:[135.55786,265.45094,1.55],aim:[135.24399,261.46488,1.66337],lens:25.5}];var dd={\u9999\u6A1F:["233d21","809450"],\u6CD5\u6850:["354421","a1a255"],\u94F6\u674F:["83903c","e0b63a"],\u5782\u67F3:["435e2c","a1ac5e"],\u96EA\u677E:["1c3730","64816e"],\u7EFF\u7BF1:["243a22","668044"],\u843D\u53F6:["976528","dfad42"]},fd={\u9999\u6A1F:["564d3e","78705a","918875"],\u6CD5\u6850:["6d6c56","8b8770","c4b797"],\u94F6\u674F:["504936","73634d","968671"],\u5782\u67F3:["474335","665b46","8e8167"],\u96EA\u677E:["534c41","6e6555","8e846f"],\u7EFF\u7BF1:["493f31","675842","81705a"]},pd={ash:[[.12,.126,.099],[.56,.545,.472]],light:[[.27,.263,.223],[.63,.609,.524]],edge:[[.122,.123,.097],[.4,.39,.332]],mortar:[[.104,.113,.084],[.227,.225,.182]],bank:[[.194,.176,.125],[.624,.563,.422]],bank2:[[.185,.18,.139],[.558,.513,.386]],wet:[[.052,.069,.04],[.39,.375,.275]],agedcap:[[.102,.122,.072],[.518,.503,.413]],script:[[.027,.034,.025],[.114,.125,.083]],engrave:[[.15,.149,.128],[.314,.303,.264]]},md={"\u6210\u8FBE\u9732\u53F0\xB7\u7C73\u9EC4\u7AD6\u6761\u7816":[.055,.214,.0022],"\u6210\u8FBE\u9732\u53F0\xB7\u767D\u91C9\u5185\u5899\u7816":[.269,.279,.00178],"\u6210\u8FBE\xB7\u9732\u53F0\u98CE\u5316\u74F7\u7816":[.212,.214,.0032],"\u6210\u8FBE\xB7\u5ECA\u5185\u6D45\u74F7\u7816":[.206,.209,.0018],"\u6210\u8FBE\xB7\u5185\u9662\u6DE1\u8D6D\u6761\u7816":[.067,.197,.0021],"\u6210\u8FBE\xB7\u68AF\u95F4\u5C0F\u767D\u7816":[.203,.203,.0014],"\u4E2D\u5ECA\u68AF\u53E3\xB7\u91C9\u9762\u7816":[.22,.3,.0025],"\u6559\u5B66\u5E73\u53F0\xB7\u4E73\u767D\u5899\u88D9":[.221,.298,.0025],"\u897F\u5ECA\xB7\u7EC6\u91C9\u7816":[.103,.103,.0026],"\u897F\u5ECA\xB7\u7070\u84DD\u8272\u7816":[.103,.103,.0026],"\u897F\u5ECA\xB7\u91C9\u9762\u52D2\u811A":[.101,.101,.0022],"\u5927\u6210\xB7\u80CC\u5149\u8D70\u5ECA\u91C9\u7816":[.199,.299,.0028],"\u5927\u6210\xB7\u84DD\u7070\u5C0F\u7816":[.098,.098,.002],"\u5927\u6210\xB7\u56DB\u5C42\u767D\u91C9\u7816":[.22,.3,.0025],"\u5927\u6210\xB7\u6D45\u7070\u5916\u5899\u65B9\u7816":[.098,.098,.002],"\u5927\u6210\xB7\u6D45\u84DD\u8170\u7EBF":[.098,.098,.002],"\u5927\u6210\xB7\u8C61\u7259\u5C0F\u7816":[.1,.1,.0022],"\u5927\u6210\xB7\u84DD\u7070\u91C9\u9762\u5C0F\u7816":[.1,.1,.0023],"\u5927\u6210\xB7\u96E8\u540E\u82B1\u5C97\u77F3":[4.45/6,4.45/6,.0026],"\u5BBF\u820D\xB7\u65B9\u7816\u82B1\u6C60":[.139,.14,.004],"\u5BBF\u820D\xB7\u7C73\u8272\u5730\u7816":[.6,.6,.0024],"\u5BBF\u820D\xB7\u77F3\u9636\u8E0F\u9762":[.762,.33,.002],"\u5C0F\u9662\xB7pink":[.079,.079,.0019],"\u5C0F\u9662\xB7tile":[.078,.078,.0019],"\u5C0F\u9662\xB7blue":[.078,.078,.0019],"\u5C0F\u9662\xB7paving":[.395,.395,.0028],"\u9986\u524D\u5ECA\xB7\u84DD\u7070\u5C0F\u65B9\u7816":[.105,.105,.003],"\u9986\u524D\u5ECA\xB7\u6A2A\u5E26\u7070\u677F":[4.689,.413,.004],"\u5916\u5ECA\xB7\u4E73\u767D\u65B9\u7816":[.104,.104,.002],"\u5916\u5ECA\xB7\u96FE\u84DD\u74F7\u7816":[.103,.103,.002],"\u5916\u5ECA\xB7\u77F3\u677F\u8DEF":[.742,.742,.0031],"V7\u6765\u79C0\xB7\u7C73\u767D\u5899\u88D9":[.231,.316,.0025],"V7\u6765\u79C0\xB7\u6D45\u84DD\u5C0F\u7816":[.099,.099,.0018],"\u6587\u660C\xB7\u5185\u5899\u91C9\u7816":[.3,.3,.002],"\u6587\u660C\u82D1\xB7\u5C0F\u9662\u84DD\u7816":[.11,.11,.002]},gd={\u96E8\u540E\u67CF\u6CB9:1,\u9752\u77F3\u94FA\u88C5:2,\u6C34\u6D17\u9762\u7816:3,\u91C9\u9762\u5C0F\u65B9\u7816:4,\u6210\u8FBE\u697C\u7AD6\u6761\u91C9\u7816:5,\u6C60\u5CB8\u6E56\u77F3:6,\u6797\u5730:7,\u65E7\u6728:8,\u5929\u7136\u77F3\u6750:9,glass:10},_d={\u7EA2\u8272\u5851\u80F6\u9762\u5C42:7.6,\u7403\u573A\u7EFF\u8272\u9762\u5C42:2.8,\u7403\u573A\u84DD\u8272\u7F13\u51B2\u5E26:4.8,\u5916\u56F4\u9752\u7EFF\u5851\u80F6:4.4,\u5929\u7136\u8349\u576A\u6591\u9A73:.245},yd={tiles:[[.118,.118,.0036],"c9c7bf","cfccc4","777c77"],grid:[[.286,.286,.008],"c2b9a9","d5ccbb","736d62"],oldbrick:[[.367,.127,.005],"837c72","60564a","4b473e"]},$a=i=>new Ue("#"+i).toArray();function X_(i){let n=Math.ceil(i.length/256)*8,s=new Float32Array(256*n*4);i.forEach((a,l)=>{let o=(w,I)=>s.set(I,((l>>8)*8*256+(l&255)+w*256)*4),c=(a.name||"").replace(/\s/g,"").replace(/^教室·/,"").replace(/\.\d{3}$/,""),h=c.split("\xB7").pop(),u=(a.nodes||[]).join(" "),d=gd[a.role]||0,f=a.coat||0,g=a.coatRough??.03,_=0,p=[0,0,0,0],m=[0,0,0],T=[0,0,0],b=[0,0,0];if(!d)for(let[w,I]of Object.entries(gd))u.includes("\u6750\u8D28\u5E93 \xB7 "+w)&&(d=I);if(a.tile==="vertical"||u.includes("\u6210\u8FBE\u697C\u7AD6\u6761\u91C9\u7816")?d=5:(a.tile==="square"||u.includes("\u91C9\u9762\u5C0F\u65B9\u7816"))&&(d=4),(d===4||d===5)&&(f=.145,g=.291),!d)if(md[c])d=11,p=md[c];else if(/拼接人造草坪|短绒草毯/.test(c))d=12;else if(/水磨石|乳白预制方台|斑点花岗石|磨石子踏步|磨石颗粒|花岗岩踏步|浅灰磨石地坪/.test(c))d=13;else if(c.startsWith("\u56ED\u6797\u5199\u5B9E\xB7")){let w=h.replace(/(树皮|叶)$/,"");h.endsWith("\u6811\u76AE")&&fd[w]?(d=14,[m,T,b]=fd[w].map($a),p=[+(w==="\u6CD5\u6850"),...$a("a49c7f")]):h.endsWith("\u53F6")&&dd[w]&&(d=15,[m,T]=dd[w].map($a),_=.3)}else if(c.startsWith("\u6587\u660C\u5B9E\u62CD\u4E03\xB7")&&/^(wood|honey|chair|walnut|skin)$/.test(h))d=16,p=/wood|honey/.test(h)?[18,2,28]:[25,25,2];else if(c.startsWith("\u6210\u8FBE\u697C\u95E8\u5385\xB7")&&/香槟石墙|米色柱面|大堂磨石地坪|浮雕红棕石底/.test(h))d=17,p=h==="\u6D6E\u96D5\u7EA2\u68D5\u77F3\u5E95"?[24,.36]:h==="\u5927\u5802\u78E8\u77F3\u5730\u576A"?[165,.35]:[3.4,.095],f=.11,g=.235;else if(c==="\u5BBF\u820D\xB7\u96E8\u540E\u6C34\u6CE5")d=18;else if(c==="\u5B9E\u62CD\u95E8\u5385\xB7lino"||c==="\u68AF\u95F4\u5BF9\u7167\xB7stone"){d=19;let w=h==="lino";p=w?[196,.27,.71]:[235,.34,.66],m=w?[.116,.099,.085]:[.111,.103,.098],T=w?[.61,.584,.514]:[.615,.599,.56]}else if(c.startsWith("\u4F53\u80B2\u533A\u5B9E\u62CD\xB7")&&_d[h])d=20,p=[_d[h]];else if(c.startsWith("\u781A\u6C60\u590D\u539F\xB7")&&pd[h])d=21,[m,T]=pd[h];else if(c.startsWith("\u781A\u6C60\u590D\u539F\xB7")&&/^(leaf|reed)2?$/.test(h))_=.32;else if(c.startsWith("\u6821\u53F2\u4E0E\u7EAA\u5FF5\u5EAD\xB7")&&/^(bronze|patina|maroon|edge)$/.test(h))d=22,p=/bronze|patina/.test(h)?[141,.0026]:[169,44e-5];else if(c.startsWith("\u5916\u68AF\u5199\u751F\xB7"))/^(rim|tile)$/.test(h)&&(d=23),/^(stone|step|asphalt)$/.test(h)&&(d=24,p=[h==="asphalt"?28:92]),/^(glass|dusk)$/.test(h)&&(f=.68,g=.13);else if(c.startsWith("\u4F53\u80B2\u9986\u5185\xB7")&&/^(plank|board)$/.test(h))d=25,p=h==="plank"?[1.72,.095,.0017,.49]:[.31,.31,.0045,0],[m,T,b]=h==="plank"?[[.89,.693,.372],[.657,.446,.206],[.24,.112,.063]]:[[.72,.68,.6],[.66,.64,.58],[.95,.92,.88]];else if(c.startsWith("\u6C34\u5DF7\u4E0E\u8F66\u9662\xB7")&&yd[h]){d=h==="grid"?26:27;let[w,...I]=yd[h];p=[...w,h==="oldbrick"?.5:0],[m,T,b]=I.map($a)}else c==="\u6C34\u5DF7\u4E0E\u8F66\u9662\xB7water"?(d=28,f=.48,g=.087):/卵石折枝花心|白卵石与深色拼花/.test(c)&&(d=29,p=c.startsWith("\u73AF\u9752\u6865")?[-52.35,-33.22,1]:[-84.5,-62.5,0]);c.startsWith("\u5C4B\u9762\u5377\u6750\xB7")&&(d=30),c==="\u6210\u8FBE\u9732\u53F0\xB7\u5357\u4FA7\u6392\u7A97\u84DD\u7070\u73BB\u7483"&&(f=.38),c.startsWith("\u9876\u5ECA\xB7")&&(f=.39,g=.117),o(0,[d,a.rough??.5,a.metal??0,a.trans??(d===10?1:0)]);let A=/荧光管/.test(c)&&a.emit>0?[1.288,.946,.663]:a.glow||[0,0,0];o(1,[...A.slice(0,3),a.emit||0]),o(2,p),o(3,m),o(4,T),o(5,b);let C={\u7802\u78E8\u77F3\u6750:1,\u6728\u4F5C:2,\u7EC6\u62C9\u4E1D:3,\u91C9\u9762:4,\u7C89\u5237:5,\u538B\u7EB9\u5730\u9762:6,\u9540\u819C\u73BB\u7483:7,\u7EC7\u7269:8,\u70E4\u6F06:9,\u9ED1\u677F:10},R=C[a.surface78]||C[a.surface76]||0;R===7&&(a.trans??0)===0&&(f=Math.max(f,.39),g=.12),(R===1||R===2||R===4)&&(f=Math.max(f,.11),g=.22),R===9&&(f=Math.max(f,.16),g=a.coatRough??.255);let S=Number.isFinite(a.ior)&&a.ior>1?a.ior:d===10?1.52:1.5;o(6,[f,g,_,S]),o(7,[...a.rgb?.slice(0,3)||[1,1,1],R])});let r=new mn(s,256,n,Pt,qt);return r.name="V7 \xB7 Blender surface parameters",r.needsUpdate=!0,r}var q_=[[111.04,213.27,59.55,9.04,5,3.84],[59.4,217.4,37.6,19.3,5,3.76],[72.6,177.67,58.2,9.34,5,3.84],[48.9,196,9.3,23.8,5,3.84],[124.45,155.1,29.2,30.2,4,4.05],[123,95,32,10,5,3.7],[123.1,121.5,32.4,11.65,5,3.7],[155.6,232.4,9.35,38,5,3.74],[177.6,253.9,47.7,12.1,5,3.74]];function Y_(i){let e=new Map,t=i.filter(n=>/教室.*4000/.test(n.name));for(let[n,s,r,a,l,o]of q_){let c=r>=a?0:2,h=2-c,u=c===0?n-150:s-213,d=c===0?213-s:n-150,f=Math.min(r,a)*.5-.19,g=Math.round(Math.max(r,a)/8),_=(Math.max(r,a)-.38)/g,p=u-_*g*.5,m=f>7.31?[[-f,-.99],[.99,f]]:[[-f+1.44,f]];for(let[T,b]of m){let A=(d+(T+b)*.5)*(c===0?-1:1),C=(b-T)*.5,R=t.filter(({pos:w})=>Math.abs(w[h]-A)<.76&&Math.abs(w[c]-u)<_*g*.5&&w[1]<o*l&&Math.abs((w[1]+.432)/o-Math.round((w[1]+.432)/o))<.012),S=p;for(let w=0;w<g;w++){let I=R.filter(x=>Math.floor((x.pos[c]-p)/_)===w),y=p+(w+1)*_;if(I.length&&w<g-1){let x=2*I[0].pos[c]-S;Math.abs(x-y)<1.02&&(y=x)}for(let x of I){let N=x.pos[1]+.48-o-.035,U=x.pos[h],D=C+Math.abs(U-A);e.set(x,c===0?[S,N,U-D,y,x.pos[1],U+D]:[U-D,N,S,U+D,x.pos[1],y])}S=y}}}return e}function K_(i,e){let[t,n,s]=i.pos,r=/体育馆|比赛场|泳池/.test(i.name)&&n>6?Math.min(9,n):3.18,a=n-r,l=[];if(e?.heightAt)for(let[o,c]of[[0,0],[-1,0],[1,0],[0,1],[0,-1],[1,1],[-1,-1],[-1,1],[1,-1]]){let h=e.heightAt(t+o*1.17,s+c*1.17,a);Number.isFinite(h)&&h<n-1.72&&h>a-1.65&&l.push(h)}return l.length?l.sort((o,c)=>o-c)[l.length>>1]-.04:Math.abs(a)<.7?-.08:a-.24}function Z_(i,e,t){let n=(i||[]).filter(S=>S.type==="AREA"&&S.energy>0);if(!n.length||t===0)return null;let s=Y_(n),r=[],a=[0,1].map(()=>({lo:[1/0,1/0,1/0],hi:[-1/0,-1/0,-1/0],count:0})),l=Math.PI;for(let S of n){let[w,I,y]=S.pos,x=S.shape==="DISK"||S.shape==="ELLIPSE",N=Math.max(S.size,.001),U=Math.max(S.shape==="DISK"||S.shape==="SQUARE"?N:S.sizeY||N,.001),D=new k().fromArray(S.toward).normalize(),V=new k().fromArray(S.matrix,0).normalize().multiplyScalar(N*.5),B=new k().crossVectors(D,V).normalize().multiplyScalar(U*.5),H=s.get(S)||(()=>{let xe=K_(S,e),Y=Math.min(5,Math.max(1.8,(I-xe)*1.1)),K=Math.abs(V.x)+Math.abs(B.x)+Y,se=Math.abs(V.z)+Math.abs(B.z)+Y,re=Math.abs(V.y)+Math.abs(B.y);return[w-K,xe,y-se,w+K,I+re+(D.y>-.95?Y:0),y+se]})(),O=a[+(Math.abs(w)>400||I<-30||Math.abs(y)>450)],{lo:j,hi:Q}=O;O.count++;for(let xe=0;xe<3;xe++)j[xe]=Math.min(j[xe],H[xe]),Q[xe]=Math.max(Q[xe],H[xe+3]);let oe=/教室.*4000/.test(S.name)&&S.color.every(xe=>xe===1)?[1.414,.924,.534]:S.color,le=S.energy/(l*N*U*(x?l/4:1));r.push({bounds:H,grid:O,values:[w,I,y,Math.cos((S.spread||l)*.5),...D.toArray(),H[1],...V.toArray(),H[4],...B.toArray(),+x,...oe.map(xe=>xe*le),s.has(S)?.085:Math.min(1.45,Math.max(.35,.28*(I-H[1]))),H[0],H[2],H[3],H[5]]})}let o=2,c,h;for(;;){c=0,h=0;for(let S of a){S.count||(S.lo=[0,0,0],S.hi=[0,0,0]);let w=S.dims=S.hi.map((I,y)=>1+Math.floor((I-S.lo[y])/o));S.start=c,c+=w[0]*w[1]*w[2]}for(let S of r){let w=S.box=S.bounds.map((I,y)=>Math.floor((I-S.grid.lo[y%3])/o));h+=(1+w[3]-w[0])*(1+w[4]-w[1])*(1+w[5]-w[2])}if(c<=1572864&&c+1+h+r.length*24<=2097152)break;if(!Number.isFinite(c+h)||o>512)throw new Error("\u9762\u706F\u5750\u6807\u6216\u8303\u56F4\u65E0\u6548");o*=1.25}let u=r.length*24,d=u+c+1,f=1024,g=Math.ceil((d+h)/(f*4)),_=new Float32Array(f*g*4),p=new Uint32Array(c+1);function m(S){for(let w=0;w<r.length;w++){let[I,y,x,N,U,D]=r[w].box,V=r[w].grid,B=V.dims;for(let H=x;H<=D;H++)for(let O=y;O<=U;O++){let j=V.start+(H*B[1]+O)*B[0];for(let Q=I;Q<=N;Q++)S(j+Q,w)}}}r.forEach((S,w)=>_.set(S.values,24*w)),m(S=>p[S]++);for(let S=0,w=d;S<=c;S++)w+=p[S],p[S]=w;m((S,w)=>{_[--p[S]]=w});let T=Math.max(1,Math.ceil(Math.log2(h+1))),b=2**T,A=0;for(let S=0;S<c;S++)A=Math.max(A,p[S+1]-p[S]);let C=A*b+h<16777216;if(C)for(let S=0;S<c;S++){let w=p[S],I=p[S+1]-w;_[u+S]=I?I===1?-1-_[w]:I*b+w-d:0}else _.set(p,u);let R=new mn(_,f,g,Pt,qt);return R.name="V7 \xB7 Blender area lights",R.needsUpdate=!0,{texture:R,packed:C,bits:T,indices:d,count:n.length,onsite:a[0].count,rooms:s.size,uniforms:{sdzAreas:{value:R},sdzAreaPower:{value:t},sdzOriginStep:{value:new Ze(...a[0].lo,1/o)},sdzGrid:{value:new Ze(...a[0].dims,u)},sdzAnnexStep:{value:new Ze(...a[1].lo,1/o)},sdzAnnexGrid:{value:new Ze(...a[1].dims,u+a[1].start)}}}}var j_=`
uniform highp sampler2D sdzAreas;
uniform vec4 sdzOriginStep;
uniform vec4 sdzGrid;
uniform vec4 sdzAnnexStep;
uniform vec4 sdzAnnexGrid;
uniform float sdzAreaPower;
vec4 sdzLightData(int i) {
  return texelFetch(sdzAreas,ivec2(i&1023,i>>10),0);
}
int sdzIndex(int i) {return int(sdzLightData(i>>2)[i&3]);}
vec3 sdzEdge(vec3 p,vec3 q) {
  vec3 edge=cross(p,q);
  float sine=max(1.e-10,length(edge));
  return edge*(atan(sine,dot(p,q))/sine);
}
// Integrate the area light's projected solid angle, avoiding point-source
// singularities at close range. Each edge contributes a great-circle arc.
vec3 sdzSolidAngle(vec3 d,vec3 u,vec3 v,bool disk) {
  vec3 solid=vec3(0.);
  if(disk) {
    vec2 dir=vec2(1.013001,0.);
    vec3 prev=normalize(d+dir.x*u);
    for(int j=0;j<16;j++) {
      dir=mat2(.92387953,-.38268343,.38268343,.92387953)*dir;
      vec3 nextDir=normalize(d+dir.x*u+dir.y*v);
      solid+=sdzEdge(prev,nextDir);
      prev=nextDir;
    }
  } else {
    vec3 a=normalize(d-u-v),b=normalize(d-u+v);
    vec3 c=normalize(d+u+v),e=normalize(d+u-v);
    solid=sdzEdge(a,b)+sdzEdge(b,c)+sdzEdge(c,e)+sdzEdge(e,a);
  }
  return .5*solid;
}
vec3 sdzAreaIrradiance(vec3 p,vec3 n) {
  bool annex=abs(p.x)>400.||p.y< -30.||abs(p.z)>450.;
  vec4 origin=annex?sdzAnnexStep:sdzOriginStep, grid=annex?sdzAnnexGrid:sdzGrid;
  vec3 cell=floor((p-origin.xyz)*origin.w);
  if(any(lessThan(cell,vec3(0.)))||any(greaterThanEqual(cell,grid.xyz)))return vec3(0.);
  int key=int(grid.w+cell.x+grid.x*(cell.y+grid.y*cell.z));
  #ifdef SDZ_PACK_BITS
    int record=sdzIndex(key);
    if(record==0)return vec3(0.);
    int first=record<0?0:SDZ_PACK_START+(record&((1<<SDZ_PACK_BITS)-1));
    int last=record<0?1:first+(record>>SDZ_PACK_BITS);
  #else
    int first=sdzIndex(key),last=sdzIndex(key+1);
  #endif
  vec3 irradiance=vec3(0.);
  for(int k=first;k<last;k++) {
    #ifdef SDZ_PACK_BITS
      int indexL=(record<0?-record-1:sdzIndex(k))*6;
    #else
      int indexL=sdzIndex(k)*6;
    #endif
    vec4 source=sdzLightData(indexL), forward=sdzLightData(indexL+1);
    vec4 halfU=sdzLightData(indexL+2),bounds=sdzLightData(indexL+5);
    vec3 d=source.xyz-p;
    float depth=-dot(d,forward.xyz);
    vec2 dist=min(p.xz-bounds.xy,bounds.zw-p.xz);
    float edge=min(dist.x,dist.y);
    if(p.y<forward.w||p.y>halfU.w||depth<.0001||edge<=0.)continue;
    float spread=depth/max(length(d),.0001);
    if(spread<source.w)continue;
    vec4 halfV=sdzLightData(indexL+3),lum=sdzLightData(indexL+4);
    float fade=smoothstep(0.,lum.w,edge)*smoothstep(0.,.03,p.y-forward.w);
    vec3 integral=sdzSolidAngle(d,halfU.xyz,halfV.xyz,halfV.w>.5);
    irradiance+=lum.rgb*(fade*max(dot(n,integral),0.));
  }
  return irradiance*sdzAreaPower;
}
`,$_=`
  if(sdzAreaPower>0.) {
    vec3 sdzNN=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 sdzE=sdzAreaIrradiance(vec3(wp.x,wp.z,-wp.y),sdzNN);
    reflectedLight.directDiffuse+=sdzE*material.diffuseColor*RECIPROCAL_PI;
  }
`,J_=`
attribute vec2 _matid;
flat out highp int sdzId;
flat out highp float sdzSeed;
out highp vec3 sdzWorld;
out highp vec3 sdzLocal;
out highp vec3 sdzLeaf;
`,Q_=`
  vec4 sdzPos = vec4(transformed, 1.0);
  vec4 sdzOrigin = vec4(0.0,0.0,0.0,1.0);
  #ifdef USE_INSTANCING
    sdzPos = instanceMatrix * sdzPos;
    sdzOrigin = instanceMatrix[3];
  #elif defined(USE_BATCHING)
    sdzPos = batchingMatrix * sdzPos;
    sdzOrigin = batchingMatrix[3];
  #endif
  sdzPos = modelMatrix * sdzPos;
  sdzOrigin = modelMatrix * sdzOrigin;
  // Inverse of Blender Z-up -> glTF Y-up, without normalising the campus bounds.
  sdzWorld = vec3(sdzPos.x, -sdzPos.z, sdzPos.y);
  sdzLocal = vec3(transformed.x, -transformed.z, transformed.y);
  sdzId = int(_matid.x);
  sdzLeaf = vec3(0.0, 0.0, _matid.y / 65535.0);
  sdzLeaf.xy = uv;
  sdzSeed=fract(dot(sdzOrigin.xyz,vec3(.1031,.11369,.13787)));
`,ey=`
uniform highp sampler2D sdzSurface;
#ifdef SDZ_LATTICE_CACHE
  uniform highp usampler2D sdzLattice;
#endif
uniform bool sdzUsesUV;
uniform int sdzPane;
flat in highp int sdzId;
flat in highp float sdzSeed;
in highp vec3 sdzWorld;
in highp vec3 sdzLocal;
in highp vec3 sdzLeaf;
vec4 sdzRead(int r) {
  return texelFetch(sdzSurface,ivec2(sdzId&255,(sdzId>>8)*8+r),0);
}
float sdzRange(float v,float a,float b,float c,float d) {return mix(c,d,clamp((v-a)/(b-a),0.,1.));}

// Four lattice corners at a time. The 32-bit integer hash and 16 signed
// gradients keep the 3D noise continuous at negative world coordinates too.
uvec4 sdzRot(uvec4 x,uint k) {return (x<<k)|(x>>(32u-k));}
uvec4 sdzHash(uvec4 a,uvec4 b,uvec4 c) {
  const uint seed=0xdeadbeefu+12u+13u;
  a+=seed;b+=seed;c+=seed;
  c=(c^b)-sdzRot(b,14u);a=(a^c)-sdzRot(c,11u);
  b=(b^a)-sdzRot(a,25u);c=(c^b)-sdzRot(b,16u);
  a=(a^c)-sdzRot(c,4u);b=(b^a)-sdzRot(a,14u);
  return (c^b)-sdzRot(b,24u);
}
vec4 sdzLayer(uvec3 cell,vec3 f) {
  uvec4 h;
  #ifdef SDZ_LATTICE_CACHE
    if(all(lessThan(cell,uvec3(80u,80u,2u)))) {
      h=(texelFetch(sdzLattice,ivec2(cell.xy),0)>>(4u*cell.z))&15u;
    } else
  #endif
  {
    h=sdzHash(cell.x+uvec4(0,1,0,1),cell.y+uvec4(0,0,1,1),uvec4(cell.z))&15u;
  }
  vec4 x=f.x-vec4(0.,1.,0.,1.), y=f.y-vec4(0.,0.,1.,1.);
  vec4 a=mix(y,x,lessThan(h,uvec4(8u)));
  vec4 b=mix(mix(vec4(f.z),x,equal(h&13u,uvec4(12u))),y,lessThan(h,uvec4(4u)));
  return mix(a,-a,notEqual(h&1u,uvec4(0u)))+mix(b,-b,notEqual(h&2u,uvec4(0u)));
}
float sdzPerlin(vec3 p) {
  vec3 f=fract(p), w=f*f*f*(f*(6.*f-15.)+10.);
  uvec3 cell=uvec3(ivec3(floor(p)));
  vec4 layer=mix(sdzLayer(cell,f),sdzLayer(cell+uvec3(0,0,1),f-vec3(0.,0.,1.)),w.z);
  vec2 line=mix(layer.xy,layer.zw,w.y);
  return .982*mix(line.x,line.y,w.x);
}
// Normalised fBm, including the fractional octave of e.g. leaf veins and wet cement.
// Screen-space integration attenuates energy above Nyquist to prevent crawling.
float sdzNoise(vec3 p,float detail,float persistence) {
  float size=max(length(dFdx(p)),length(dFdy(p)));
  float weight=1.,sum=0.,total=0.;
  float partial=fract(detail);
  for(int j=0;j<=int(ceil(detail));++j) {
    float octave=sdzPerlin(p)*(1.-smoothstep(.30,1.10,size));
    float prev=sum/max(total,.00001);
    sum+=weight*octave; total+=weight;
    if(float(j)>detail)return .5+.5*mix(prev,sum/total,partial);
    p*=2.;weight*=persistence;size*=2.;
  }
  return .5+.5*sum/total;
}
vec3 sdzRandom(vec3 cell) {
  uvec3 k=uvec3(ivec3(cell));
  return vec3(sdzHash(k.xyxz,k.yzzx,k.zxyy).xyz)/4294967295.;
}
float sdzTerrazzo(vec3 pos) {
  vec3 base=floor(pos), f=fract(pos);
  float r2=2.;
  for(int k=-1;k<=1;k++) for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec3 cell=vec3(i,j,k);
    vec3 d=cell+sdzRandom(base+cell)-f;
    r2=min(r2,dot(d,d));
  }
  float spot=sdzRange(sqrt(r2),.195,.245,1.,0.);
  return mix(spot,.045,smoothstep(.16,1.,length(fwidth(pos))));
}
// Distance from the centre of the recurrent mortar line, with filtered
// coverage in both axes so the physical spacing survives oblique views.
float sdzJoint(vec2 xy,vec3 tile,float softness,float stagger) {
  vec2 fw=max(fwidth(xy),vec2(.000001));
  xy.x+=mod(floor(xy.y/tile.y),2.)*stagger*tile.x;
  vec2 d=abs(fract(xy/tile.xy+.5)-.5)*tile.xy;
  vec2 width=max(.5*fw,vec2(.5*softness*tile.z));
  float halfBand=tile.z*(1.-.5*softness);
  vec2 seam=smoothstep(-width,width,halfBand-d)-smoothstep(-width,width,-halfBand-d);
  seam=mix(seam,2.*halfBand/tile.xy,smoothstep(.40,1.,fw/tile.xy));
  return seam.x+seam.y-seam.x*seam.y;
}
vec3 sdzBump(vec3 n,vec3 pt,float height,float strength,float depth) {
  vec3 ex=dFdx(pt),ey=dFdy(pt);
  vec3 r1=cross(ey,n),r2=cross(n,ex);
  float det=dot(ex,r1);
  vec3 grad=sign(det)*(dFdx(height)*r1+dFdy(height)*r2);
  vec3 nn=normalize(max(abs(det),1.e-16)*n-depth*grad);
  return normalize(mix(n,nn,strength));
}
bool sdzBand(float x,float center,float width) {return abs(x-center)<width;}
// Eight-petal pebble inlay on the bridge and hillside. Select a whole pebble
// at once, so border curves follow the joints instead of bisecting stones.
vec3 sdzPebble(vec2 uv,out float relief,out float stoneRough) {
  vec2 p=uv*23.4, base=floor(p),f=fract(p), offset=vec2(0.), delta=vec2(0.);
  float near2=100.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) {
    vec2 cell=vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    float r=dot(d,d);
    if(r<near2){near2=r;delta=d;offset=cell;}
  }
  float border=10.;
  for(int j=-2;j<=2;j++) for(int i=-2;i<=2;i++) {
    if(i==0&&j==0)continue;
    vec2 cell=offset+vec2(i,j);
    vec2 d=cell+.91*sdzRandom(vec3(base+cell,12.)).xy-f;
    border=min(border,dot(.5*(delta+d),normalize(d-delta)));
  }
  vec2 center=(p+delta)/23.4;
  float x=mod(center.x+.54,1.08)-.54, y=center.y;
  float rho=length(vec2(x,y));
  bool inlay=sdzBand(rho+cos(atan(y,x)*8.)*.067,.193,.027)||
    sdzBand(rho,.351,.018)||sdzBand(rho,.082,.018)||sdzBand(abs(y),.477,.027)||
    sdzBand(abs(y),.545,.015)||sdzBand(abs(y)+sin(x*11.6355)*.037,.672,.019);
  vec2 shade=sdzRandom(vec3(base+offset,93.)).xy;
  vec3 rock=mix(vec3(.215,.193,.166),vec3(.721,.658,.509),shade.x);
  vec3 coal=mix(vec3(.051,.047,.045),vec3(.194,.159,.111),shade.y);
  float edge=sdzRange(border,.033,.076,0.,1.);
  relief=edge*(.45+.55*sdzRange(sqrt(near2),.045,.71,1.,.19));
  stoneRough=sdzRange(edge,.02,.91,.812,.417);
  return mix(vec3(.302,.274,.232),inlay?coal:rock,edge);
}
`,ty=`
  vec4 sdzBase=sdzRead(0), sdzLight=sdzRead(1), sdzArg=sdzRead(2), sdzFinish=sdzRead(6);
  #ifdef SDZ_PROVEN_KIND
    const int sdzKind=SDZ_PROVEN_KIND;
  #else
    int sdzKind=int(sdzBase.x);
  #endif
  roughnessFactor=sdzBase.y;metalnessFactor=sdzBase.z;
  totalEmissiveRadiance=sdzLight.rgb*sdzLight.w;
  vec3 sdzPigment=diffuseColor.rgb;
  #ifndef USE_COLOR
    sdzPigment=sdzRead(7).rgb;
  #endif
  vec3 wp=sdzWorld, op=sdzLocal;
  vec3 sdzViewN=cross(dFdx(vViewPosition),dFdy(vViewPosition))*faceDirection;
  vec3 sdzTrueN=normalize((vec4(sdzViewN,0.)*viewMatrix).xyz);
  vec3 fn=vec3(sdzTrueN.x,-sdzTrueN.z,sdzTrueN.y);
  float bh=0.,bs=0.,bd=0.;
  #ifndef SDZ_BOTANY_ONLY
  if(sdzKind>=1&&sdzKind<=9) {
    bool asphalt=sdzKind==1, paving=sdzKind==2, wall=sdzKind>=3&&sdzKind<=5;
    bool glaze=sdzKind==4||sdzKind==5, stone=sdzKind==6;
    float macro=sdzNoise(wp*(asphalt?.66:.42),6.,.68);
    float grain=sdzNoise(wp*(asphalt?165.:wall?96.:54.),3.,.67);
    float streak=sdzNoise(wp*vec3(4.35,4.35,.245)*1.4,4.,.64);
    float sill=sdzRange(mod(wp.z-.89,3.84),2.49,3.83,.02,1.);
    float crest=sdzRange(wp.z,13.6,20.,.03,1.);
    float fall=sdzRange(streak,.43,.72,0.,1.)*max(sill,crest);
    float wet=sdzRange(wp.z+(macro-.5)*.41,stone?-1.24:.06,stone?-.72:.71,1.,0.);
    // The contact pass supplies surrounding geometry occlusion. Here the wall
    // base and stone undercuts retain their separate damp pigment.
    float contact=clamp(1.-abs(wp.z)/(wall?.68:.32),0.,1.)*(1.-abs(fn.z));
    float moss=wet*(.24+.76*contact);
    sdzPigment*=sdzRange(macro,.19,.82,wall?.74:.51,1.08);
    sdzPigment*=mix(vec3(1.),vec3(.38,.31,.24),fall*(wall?.28:.17));
    sdzPigment*=mix(vec3(1.),vec3(.18,.26,.097),moss*(stone?.75:.51));
    sdzPigment*=mix(vec3(1.),vec3(.39,.395,.33),contact*.32);
    roughnessFactor=sdzRange(grain,.21,.76,wall?.415:.49,wall?.72:.87);
    bh=grain;bs=stone?.55:glaze?.58:.32;
    bd=stone?.017:glaze?.0024:wall?.00145:asphalt?.007:.005;
    if(wall||paving) {
      vec3 tile=sdzKind==5?vec3(.049,.168,.00184):glaze?vec3(.093,.093,.00272):
                wall?vec3(.095,.045,.0014):vec3(.89,.46,.0037);
      vec2 xy=wall?vec2(wp.x*fn.y-wp.y*fn.x,wp.z):wp.xy;
      float seam=sdzJoint(xy,tile,glaze?.35:.72,wall?0.:.5);
      if(wall)seam*=sdzRange(abs(fn.z),.1,.78,1.,0.);
      sdzPigment*=mix(vec3(1.),vec3(.36,.343,.303),seam*(glaze?.93:.31));
      bh=grain*.41-seam*(glaze?1.34:.75);
      if(glaze)roughnessFactor=mix(sdzRange(grain,.2,.8,.24,.386),.723,seam);
    }
    if(asphalt||paving) {
      float pool=sdzNoise(wp*vec3(.73,1.21,1.)*.69,5.,.65);
      float puddle=sdzRange(pool+macro*.32,asphalt?.718:.752,asphalt?.736:.785,0.,1.);
      roughnessFactor=mix(sdzRange(grain,.2,.8,.44,.66),.02,puddle);
      sdzPigment*=mix(vec3(1.),vec3(.39,.43,.445),puddle);
      bh=mix(bh,grain*.024,puddle);
    } else if(stone) {
      float pores=sdzNoise(wp*12.2,6.,.68);
      sdzPigment*=mix(1.,sdzRange(pores,.282,.70,.51,1.2),.68);
      roughnessFactor=mix(roughnessFactor,.105,wet);bh+=pores*2.54;
    } else if(sdzKind==7) {
      sdzPigment*=vec3(.45,.59,.347);roughnessFactor=sdzRange(macro,.2,.8,.67,.95);
    } else if(sdzKind==8) {
      bh=sdzNoise(wp*vec3(3.,3.,25.)*4.1,3.,.64);
      sdzPigment*=sdzRange(bh,.2,.82,.46,1.18);
    }
  } else if(sdzKind==10) {
    bh=sdzNoise(wp*vec3(1.62,1.62,.42)*5.08,5.,.68);bs=.12;bd=.00027;
    roughnessFactor=sdzRange(bh,.26,.73,.03,.08);
    float dust77=smoothstep(.51,.75,bh);
    float rise77=sdzPerlin(wp*vec3(.48,.48,.164));
    // The per-vertex linear RGB is the surveyed glass tint, even for
    // fully transmitting materials. Keep the low-frequency surface variation.
    sdzPigment*=.998+.024*rise77;
    roughnessFactor=clamp(roughnessFactor+.075*dust77+.026*rise77,.036,.196);
    bh+=.042*rise77;
  } else if(sdzKind==11) {
    vec2 tc=vec2(mix(wp.x,wp.y,abs(fn.x)),mix(wp.z,wp.y,abs(fn.z)));
    float seam=sdzJoint(tc,sdzArg.xyz,.46,0.);
    float wash=sdzNoise(wp*vec3(3.6,3.6,.35)*1.45,5.,.59);
    float fleck=sdzNoise(wp*61.,3.,.61);
    sdzPigment=mix(sdzPigment*sdzRange(wash,.21,.71,.75,1.05),vec3(.207,.181,.15),.78*seam);
    roughnessFactor=sdzRange(fleck,.2,.8,.32,.56);bh=fleck*.12-seam;bs=.30;bd=.0047;
    // Ceramic dust in recesses and rain runs below flashings.
    float width77=max(length(dFdx(tc)),length(dFdy(tc)));
    float bead77=smoothstep(.48,.77,wash)*(1.-abs(fn.z));
    float edge77=sdzPerlin(wp*vec3(1.7,1.7,.36));
    float base77=(1.-smoothstep(.04,.75,abs(wp.z)+.063*edge77))*(1.-abs(fn.z));
    sdzPigment*=vec3(1.,1.007,1.021)*(1.-.145*bead77-.174*base77+.069*edge77);
    roughnessFactor=mix(roughnessFactor,.762,clamp(.71*seam+.31*bead77,0.,1.));
    bh+=.13*(fleck-.5)*(1.-smoothstep(.005,.04,width77));
  } else if(sdzKind==12) {
    bh=sdzNoise(wp*vec3(.84,1.95,1.)*193.,3.,.56);bs=.53;bd=.0067;
    float broad=sdzNoise(wp*.96,5.,.57);
    sdzPigment*=sdzRange(bh,.17,.83,.54,1.48)*sdzRange(broad,.28,.75,.77,1.09);
  } else if(sdzKind==13) {
    bh=sdzNoise(wp*62.,3.,.58);bs=.22;bd=.00042;
    sdzPigment=mix(vec3(.741,.744,.712),vec3(.264,.298,.295),sdzTerrazzo(wp*131.))
                 *sdzRange(bh,.18,.8,.75,1.01);
  } else
  #endif
  if(sdzKind==14) {
    bool planeTree=sdzArg.x>.5;
    vec3 q=op*(planeTree?vec3(5.,5.,3.5):vec3(23.,23.,3.2));
    q+=.27*vec3(sdzPerlin(q+123.21),sdzPerlin(q+144.47),sdzPerlin(q+162.58));
    bh=sdzNoise(q,3.,.5);bs=.17;bd=planeTree?.014:.021;
    vec3 a=sdzRead(3).rgb,b=sdzRead(4).rgb,c=sdzRead(5).rgb;
    if(planeTree)sdzPigment=bh<.50?a:bh<.57?b:bh<.72?sdzArg.yzw:c;
    else sdzPigment=mix(mix(a,b,sdzRange(bh,.27,.50,0.,1.)),c,sdzRange(bh,.50,.72,0.,1.));
  } else if(sdzKind==15) {
    vec2 tc=sdzLeaf.xy;
    // Fade subpixel veins into their area means instead of aliasing as the
    // camera moves. The original leaf tint and all near detail remain.
    vec2 leafPixel=fwidth(tc);
    float edge=abs(tc.y-.5), phase=(tc.x-edge*.36)*8.;
    float midRaw=max(0.,1.-edge*49.), veinRaw=max(0.,1.-fract(phase)*10.);
    float midBlur=smoothstep(.012,.061,leafPixel.y), veinBlur=smoothstep(.05,.48,fwidth(phase));
    float mid=mix(midRaw,1./49.,midBlur), veins=mix(veinRaw,.05,veinBlur);
    float flecks=mix(sdzNoise(vec3(tc,0.)*9.,2.4,.5),.5,smoothstep(.036,.18,max(leafPixel.x,leafPixel.y)));
    float fac=sdzLeaf.z*.72+sdzSeed*.12+flecks*.22+mid*.22+veins*.08;
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,clamp(fac,0.,1.));
    float canopy77=smoothstep(1.7,11.5,wp.z+.46*sdzSeed);
    sdzPigment*=mix(vec3(.835,.929,.884),vec3(1.025,1.09,1.035),canopy77);
    // Height goes through dFdx/dFdy inside sdzBump. Apply the footprint to
    // bump strength, never differentiate the derivatives themselves.
    bh=midRaw+veinRaw*.25;bs=.14;bd=.00032*(1.-max(midBlur,veinBlur));
  }
  #ifndef SDZ_BOTANY_ONLY
  else if(sdzKind==16) {
    sdzPigment*=mix(.50,1.39,sdzNoise(op*sdzArg.xyz*4.,2.,.5));
  } else if(sdzKind==17) {
    float chips=sdzNoise(wp*sdzArg.x,3.2,.61);
    sdzPigment*=sdzRange(chips,.29,.72,1.-sdzArg.y,1.+sdzArg.y);
  } else if(sdzKind==18) {
    bh=sdzNoise(op*2.8,6.2,.5);bs=1.;bd=.009;
    sdzPigment=mix(vec3(.107,.108,.097),vec3(.417,.398,.368),sdzRange(bh,.30,.69,0.,1.));
  } else if(sdzKind==19) {
    float chips=sdzNoise(op*sdzArg.x,2.,.5);
    sdzPigment=mix(sdzRead(3).rgb,sdzRead(4).rgb,sdzRange(chips,sdzArg.y,sdzArg.z,0.,1.));
  } else if(sdzKind==20) {
    bool grass=sdzArg.x<1.;
    float variation=grass?.35:.78;
    sdzPigment*=sdzRange(sdzNoise(wp*sdzArg.x,5.,.5),.265,.735,variation,2.-variation);
    bh=sdzNoise(wp*(grass?49.:235.),2.,.5);bs=.27;bd=grass?.011:.002;
    if(grass) {
      // Old campus, stadium footage 10\u201318s. Fade the mowing ridges before aliasing at distance.
      vec2 pitch77=vec2(wp.x+150.,213.-wp.y);
      float broad77=sdzNoise(vec3(pitch77*vec2(.115,.081),3.76),4.,.59);
      float grain77=sdzNoise(vec3(pitch77*vec2(1.52,.95),5.12),2.,.51);
      float px77=max(fwidth(pitch77.x),fwidth(pitch77.y));
      float lip77=(grain77-.5)*.24+(broad77-.5)*.49;
      vec2 d77=abs(pitch77-vec2(217.15,143.25))-vec2(12.45,45.42);
      float fill77=1.-smoothstep(-.09-px77,.09+px77,max(d77.x,d77.y)+lip77);
      float wear77=smoothstep(.30,.69,broad77+.39*(grain77-.5));
      float row77=sin(30.05*pitch77.x+1.86*lip77+.081*pitch77.y)*(1.-smoothstep(.035,.126,px77));
      float side77=smoothstep(228.6,232.,pitch77.x)+1.-smoothstep(172.,179.,pitch77.x);
      vec3 dry77=mix(vec3(.143,.172,.038),vec3(.424,.286,.132),wear77);
      dry77=mix(dry77,vec3(.382,.309,.184),.49*side77);
      vec3 wet77=mix(vec3(.065,.125,.032),vec3(.142,.244,.059),wear77);
      vec3 turf77=mix(dry77,wet77,fill77);
      if(pitch77.y>204.) turf77=mix(vec3(.065,.095,.028),vec3(.205,.245,.08),wear77);
      // Thin retained pitch markings are only weakly visible on the flight.
      if(wp.z>.14&&pitch77.y<198.)turf77=mix(turf77,vec3(.54,.54,.35),.13);
      float tuft77=sdzPerlin(vec3(pitch77*vec2(9.2,5.4),7.7));
      float blades77=1.+.86*(bh-.5)*(1.-smoothstep(.018,.11,px77))+.265*tuft77*(1.-smoothstep(.064,.245,px77));
      sdzPigment=turf77*blades77*(.919+.151*grain77+.066*row77*(1.-.83*fill77));
      bs=.34;bd=.008;roughnessFactor=.925;
    }
  } else if(sdzKind==21) {
    float stain=sdzNoise(wp*2.8,5.,.74);
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzPigment,sdzRange(stain,.22,.55,0.,1.)),
                   sdzRead(4).rgb,sdzRange(stain,.55,.77,0.,1.));
    bh=sdzNoise(wp*153.,2.7,.5);bs=.22;bd=.0028;
  } else if(sdzKind==22) {
    bh=sdzNoise(wp*sdzArg.x,4.7,.5);bs=.36;bd=sdzArg.y;
    sdzPigment*=mix(.52,1.62,bh);
  } else if(sdzKind==23) {
    vec2 st=sdzLeaf.xy;
    if(!sdzUsesUV)st=vec2(mix(op.x,op.y,abs(fn.x)),mix(op.z,op.y,abs(fn.z)));
    float seam=sdzJoint(st,vec3(.096,.096,.0026),.28,0.);
    sdzPigment*=mix(mix(1.,.92,sdzRandom(vec3(floor(st/.096),2.)).x),.32,seam);
    bh=-seam;bs=.38;bd=.002;
  } else if(sdzKind==24) {
    bh=sdzNoise(op*sdzArg.x,3.,.5);bs=.235;bd=.006;sdzPigment*=mix(.52,1.4,bh);
  } else if(sdzKind>=25&&sdzKind<=27) {
    vec2 tc=sdzKind==27?vec2(op.x+op.y,op.z):op.xy;
    bh=sdzJoint(tc,sdzArg.xyz,0.,sdzArg.w);
    tc/=sdzArg.xy;tc.x+=mod(floor(tc.y),2.)*sdzArg.w;
    float rnd=sdzRandom(vec3(floor(tc),7.)).x;
    sdzPigment=mix(mix(sdzRead(3).rgb,sdzRead(4).rgb,rnd),sdzRead(5).rgb,bh);
    if(sdzKind==25&&sdzArg.w>0.)sdzPigment*=mix(1.,sdzNoise(op*vec3(1.,44.,2.)*4.5,2.,.5),.26);
    bs=sdzKind==25?.24:.23;bd=sdzKind==25?.0012:.002;
  } else if(sdzKind==28) {
    bh=sdzNoise(op*3.57,2.6,.5);bs=.156;bd=.0072;
  } else if(sdzKind==30) {
    // Granulated roll roofing. Vary the brightness along individual strips.
    float span77=max(length(dFdx(wp)),length(dFdy(wp)));
    float close77=1.-smoothstep(.007,.055,span77);
    float age77=sdzNoise(wp*vec3(.51,1.24,.46),4.,.58);
    float worn77=sdzPerlin(wp*vec3(.82,6.46,.43));
    float gran77=sdzPerlin(wp*145.)*close77;
    float roll77=sdzRandom(vec3(floor(wp.y/.94),floor(wp.x/8.),13.)).x-.5;
    sdzPigment*=clamp(.93+.78*(age77-.42)+.41*worn77+.35*gran77+roll77*.119,.47,1.56);
    roughnessFactor=clamp(.837+.23*gran77-.24*(age77-.52),.57,.965);
    bh=.25*age77+.53*gran77;bs=.27;bd=.006;
  } else if(sdzKind==29) {
    vec2 tc=wp.xy-sdzArg.xy;
    if(sdzArg.z>.5)tc=vec2(-tc.y,tc.x);
    tc.y*=1.18;
    sdzPigment=sdzPebble(tc,bh,roughnessFactor);bs=.52;bd=.0046;
    float sand=sdzNoise(vec3(tc,0.)*267.,3.,.62);
    sdzPigment*=sdzRange(sand,.24,.75,.71,1.09);
    normal=sdzBump(normal,-vViewPosition,sand,.3,.00128);
  }
  #endif
  // Profile index lives in the previously unused alpha of row seven.
  // All distances are world metres. Filtered detail is applied over existing finishes.
  #ifndef SDZ_BOTANY_ONLY
  int patch76=int(sdzRead(7).w+.1);
  if(patch76>0){
    vec2 uv76=abs(fn.z)>.7?wp.xy:vec2(wp.x*fn.y-wp.y*fn.x,wp.z);
    vec2 footprint=max(fwidth(uv76),vec2(.00001));
    float px=max(footprint.x,footprint.y);
    float detail=1.-smoothstep(.0028,.016,px);
    float coarse=1.-smoothstep(.023,.14,px);
    float f76=0.;
    if(patch76==1) {
      // Pale and dark mineral chips at two scales, kept out of the joints.
      float chip76=sdzPerlin(wp*122.5+2.);
      float sand76=sdzPerlin(wp*247.);
      float dark76=1.-smoothstep(-.34,-.22,chip76);
      float pale76=smoothstep(.19,.31,chip76);
      f76=(pale76*.36-dark76*.58+sand76*.37)*detail;
      float haze76=sdzPerlin(wp*5.6)*coarse;
      sdzPigment*=vec3(.91,.906,.89)*(1.+f76+.077*haze76);
      roughnessFactor=clamp(roughnessFactor*.87+.062*f76+.058*haze76,.193,.81);
      if(sdzKind!=11&&sdzKind!=4)bh+=.12*f76;
    } else if(patch76==2) {
      vec2 grain76=uv76*vec2(2.6,17.2);
      float step76=sdzPerlin(vec3(grain76*.34,2.3));
      grain76.y+=step76*1.9;
      float stripe76=sin(grain76.y*7.8+step76)*.085+sdzPerlin(vec3(grain76*vec2(1.,2.4),7.))*.34;
      f76=coarse*.2*step76+detail*stripe76;
      sdzPigment*=vec3(1.05,.99,.93)*(1.+f76);
      roughnessFactor=clamp(roughnessFactor+.14*f76,.205,.77);
      if(bs==0.){bh=f76;bs=.22;bd=.00048;}
    } else if(patch76==3) {
      f76=sdzPerlin(vec3(uv76*vec2(16.,302.),4.))*detail;
      sdzPigment*=1.+f76*.134;
      roughnessFactor=clamp(roughnessFactor+.105*f76,.142,.58);
    } else if(patch76==4) {
      // Preserve dedicated ceramic grids and existing modelled joints.
      vec2 tile76=sdzKind==11?sdzArg.xy:sdzKind==5?vec2(.049,.168):vec2(.093);
      if(sdzKind==4||sdzKind==5||sdzKind==11){
        float batch76=sdzRandom(vec3(floor(uv76/tile76),31.)).x-.5;
        f76=batch76*(1.-smoothstep(.24,.91,max(footprint.x/tile76.x,footprint.y/tile76.y)));
      }
      float flow76=sdzPerlin(wp*vec3(4.6,4.6,.89));
      sdzPigment*=1.+f76*.107+.058*flow76;
      roughnessFactor=clamp(roughnessFactor+.084*f76+.061*flow76,.23,.81);
    } else if(patch76==5) {
      float plaster76=sdzPerlin(wp*35.)*detail;
      float wash76=sdzPerlin(wp*vec3(1.6,1.6,.48))*.115;
      sdzPigment*=1.+wash76+.12*plaster76;
      roughnessFactor=clamp(.72+.14*plaster76,.49,.89);
      if(bs==0.){bh=plaster76;bs=.35;bd=.0018;}
    } else if(patch76==6) {
      float fleck76=sdzPerlin(wp*116.)*detail;
      sdzPigment*=1.+fleck76*.3;
      roughnessFactor=clamp(roughnessFactor+fleck76*.086,.02,1.);
    } else if(patch76==7) {
      float ribbon76=sdzPerlin(wp*vec3(.75,.75,.36));
      if(sdzPane==0){
        vec3 v76=normalize(vViewPosition);
        float fres76=pow(1.-clamp(abs(dot(normal,v76)),0.,1.),3.);
        sdzPigment=mix(sdzPigment,vec3(.167,.246,.268),fres76*.38);
        roughnessFactor=clamp(.81*roughnessFactor+.03*ribbon76,.068,.43);
      }
      sdzPigment*=1.+.049*ribbon76;
    } else if(patch76==8) {
      // Alternating warp and weft, measured in metres. Filter each axis
      // independently so the foreshortened thread disappears first.
      vec2 freq78=vec2(294.,273.42);
      vec2 resolved78=1.-smoothstep(vec2(.18),vec2(.49),footprint*freq78);
      vec2 raw78=cos(uv76*freq78*6.2831853);
      vec2 wave78=raw78*resolved78;
      float thread78=.38*(wave78.x+wave78.y)+.24*wave78.x*wave78.y;
      roughnessFactor=clamp(max(roughnessFactor,.729)+.073*thread78,.63,.965);
      if(bs==0.){bh=.38*(raw78.x+raw78.y)+.24*raw78.x*raw78.y;bs=.27;bd=.000195*min(resolved78.x,resolved78.y);}
    } else if(patch76==9) {
      // Orange peel changes the clear lobe and the base lobe together.
      float raw78=sdzPerlin(wp*244.), resolved78=1.-smoothstep(.00094,.0039,px);
      float peel78=raw78*resolved78;
      roughnessFactor=clamp(roughnessFactor+.069*peel78,.085,.89);
      sdzFinish.y=clamp(sdzFinish.y+.065*peel78,.079,.65);
      if(bs==0.){bh=raw78;bs=.27;bd=.000061*resolved78;}
    } else if(patch76==10) {
      float raw78=sdzPerlin(wp*245.), resolved78=1.-smoothstep(.00094,.00392,px);
      float grit78=raw78*resolved78;
      float grain78=sdzPerlin(wp*65.)*detail;
      roughnessFactor=clamp(max(.596,roughnessFactor)+.116*grit78+.053*grain78,.48,.949);
      if(bs==0.){bh=raw78;bs=.27;bd=.000089*resolved78;}
    }
  }
  #endif

  if(bs>0.)normal=sdzBump(normal,-vViewPosition,bh,bs,bd);
  diffuseColor.rgb=sdzPigment;
  float sdzR0=0.;
  float sdzScatter=0.;
  if(sdzPane==1){
    sdzR0=pow2((sdzFinish.w-1.)/(sdzFinish.w+1.));
    float sdzCos=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    if(sdzKind==28){
      // The water-lane mesh shares the transparent draw group. Its original
      // interface stays separate from the new pane absorption model.
      float sdzF=sdzR0+(1.-sdzR0)*pow(1.-sdzCos,5.);
      diffuseColor.a=1.-sdzBase.w*(1.-sdzF);
      diffuseColor.a+=.062*(1.-diffuseColor.a)*(.36+.64*smoothstep(.42,.69,bh));
    } else {
      // Snell path length and unpolarised dielectric Fresnel at the entry
      // surface. Each modelled face already contributes its own interface.
      float eta78=sdzFinish.w;
      float ct78=sqrt(max(1.e-5,1.-(1.-sdzCos*sdzCos)/(eta78*eta78)));
      vec2 a78=vec2(sdzCos,eta78*sdzCos), b78=vec2(eta78*ct78,ct78);
      vec2 r78=(a78-b78)/(a78+b78);
      float fresnel78=.5*dot(r78,r78);
      float coat78=sdzFinish.x*(.04+.96*pow(1.-sdzCos,5.));
      // A single alpha channel approximates absorption by luminance. Preserve
      // chroma in the small scattered component and in coated specular tints.
      float light78=clamp(dot(sdzPigment,vec3(.2126,.7152,.0722)),0.,1.);
      float dust78=smoothstep(.42,.69,bh);
      float density78=.026+.31*pow2(1.-sqrt(light78))+.029*dust78;
      float loss78=1.-exp(-density78/ct78);
      float through78=(1.-fresnel78)*(1.-coat78)*(1.-metalnessFactor);
      diffuseColor.a=1.-sdzBase.w*through78*(1.-loss78);
      sdzScatter=through78*loss78*(.118+.039*dust78);
    }
  }
  if(sdzPane==2){
    diffuseColor.a=.055;
  }
`,ny=`
  #ifdef USE_CLEARCOAT
    material.clearcoat=sdzFinish.x;
    material.clearcoatRoughness=clamp(sdzFinish.y+geometryRoughness,.0525,1.);
  #endif
  #ifdef USE_SHEEN
    material.sheenColor=sdzKind==12?vec3(.149):vec3(0.);
  #endif
  if(sdzKind==15)material.specularColor*=.56;
  #ifdef USE_SHEEN
    #ifndef SDZ_BOTANY_ONLY
      if(patch76==8){
        material.sheenColor=.12*sdzPigment;
        material.sheenRoughness=.825;
      }
    #endif
  #endif
  if(sdzPane==1){
    material.specularColor=mix(vec3(sdzR0),diffuseColor.rgb,metalnessFactor);
    material.diffuseColor*=1.-sdzBase.w*(1.-sdzScatter);
  }
`;function iy(){let i=He.lights_fragment_begin,e=i.indexOf("getDirectionalLightInfo("),t=i.indexOf("RE_Direct(",e);if(e<0||t<0)throw new Error("\u7F3A\u5C11 Three.js \u5B9A\u5411\u5149\u7740\u8272\u6BB5");return`vec3 sdzBack=vec3(0.);
`+i.slice(0,t)+`if(sdzFinish.z>0.)sdzBack+=directLight.color*max(0.,dot(-normal,directLight.direction));
`+i.slice(t)}var sy=`
  if(sdzFinish.z>0.) {
    reflectedLight.directDiffuse=mix(reflectedLight.directDiffuse,sdzBack*sdzPigment*RECIPROCAL_PI,sdzFinish.z);
    reflectedLight.directSpecular*=1.-sdzFinish.z;
    reflectedLight.indirectSpecular*=1.-sdzFinish.z;
  }
`,ry=`
  if(sdzPane==1)outgoingLight/=max(diffuseColor.a,.001);
`;function ay(){let e=new Uint8Array(25600),t=(r,a)=>r<<a|r>>>32-a;function n(r,a,l){let c=3735928584+r|0,h=3735928584+a|0,u=3735928584+l|0;return u=(u^h)-t(h,14)|0,c=(c^u)-t(u,11)|0,h=(h^c)-t(c,25)|0,u=(u^h)-t(h,16)|0,c=(c^u)-t(u,4)|0,h=(h^c)-t(c,14)|0,(u^h)-t(h,24)&15}for(let r=0;r<80;r++)for(let a=0;a<80;a++)for(let l=0;l<4;l++){let o=a+(l&1),c=r+(l>>1);e[(r*80+a)*4+l]=n(o,c,0)|n(o,c,1)<<4}let s=new mn(e,80,80,wr,dn);return s.name="V7 \xB7 exact 3D lattice",s.internalFormat="RGBA8UI",s.magFilter=s.minFilter=ft,s.generateMipmaps=!1,s.needsUpdate=!0,s}function oy(i,e){let t=i.attributes._matid;if(!t||t.normalized||t.isInterleavedBufferAttribute||t.itemSize!==2||!(t.array instanceof Uint16Array)||t.count===0)return 0;let n=t.array,s=e.image.data,r=-1,a=0;for(let l=0;l<n.length;l+=2){let o=n[l];if(o===r)continue;r=o;let c=((o>>8)*8*256+(o&255))*4,h=s[c];if(h!==14&&h!==15||s[c+6*256*4]!==0)return 0;a|=h===14?1:2}return a}function ly(i,e,t,n,s){let r=i.name,a=r==="Glass"||r==="GlassClear",l=new Jt({name:r,color:16777215,side:Bt,vertexColors:!!e.attributes.color,flatShading:!e.attributes.normal,transparent:a,depthWrite:!a,clearcoat:.145,clearcoatRoughness:.291,sheen:.149,sheenColor:16777215,sheenRoughness:.5});return l.forceSinglePass=!0,l.defaultAttributeValues={uv:[0,0]},n&&(l.defines.SDZ_AREA_LIGHTS=1),n?.packed&&(l.defines.SDZ_PACK_BITS=n.bits,l.defines.SDZ_PACK_START=n.indices),l.customProgramCacheKey=()=>"sdz-v78-blender-surfaces-cached",l.onBeforeCompile=o=>{o.uniforms.sdzSurface={value:t},l.defines.SDZ_LATTICE_CACHE&&(o.uniforms.sdzLattice={value:s.lattice}),o.uniforms.sdzUsesUV={value:!!e.attributes.uv},o.uniforms.sdzPane={value:r==="Glass"?1:r==="GlassClear"?2:0},n&&Object.assign(o.uniforms,n.uniforms),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+J_).replace("#include <project_vertex>",`#include <project_vertex>
`+Q_),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+ey+(n?j_:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+ty).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+ny).replace("#include <lights_fragment_begin>",iy()).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+(n?$_:"")+sy).replace("#include <opaque_fragment>",ry+`
#include <opaque_fragment>`)},l}function xd(i,e,{terrain:t,areaIntensity:n=1}={}){let s=i.userData?.materials;if(!s?.length)throw new Error("\u7F3A\u5C11 v7 Blender \u6750\u8D28\u7D22\u5F15");let r=Z_(i.userData.lights,t,n),a=X_(s),l=new Map,o=new Map,c=new WeakMap,h=new Map,u={lattice:null};function d(f,g){if(!f||f.name==="Water375845")return f;let _=[f.name,!!g.attributes.uv,!!g.attributes.normal,!!g.attributes.color].join("/");l.has(_)||l.set(_,ly(f,g,a,r,u));let p=l.get(_);if(f.name==="Canopy"){c.has(g)||c.set(g,oy(g,a));let m=c.get(g);h.set(p,(h.get(p)||0)|(m||4))}return p}i.traverse(f=>{if(!f.isMesh||!f.geometry?.attributes._matid)return;let g=f.material,_=Array.isArray(g)?g.map(p=>d(p,f.geometry)):d(g,f.geometry);_!==g&&(o.set(f,g),f.material=_)});for(let[f,g]of h)g&4||(f.defines.SDZ_BOTANY_ONLY=1,g!==3&&(f.defines.SDZ_PROVEN_KIND=g===1?14:15),f.clearcoat=0,f.sheen=0,f.vertexColors=!1,g&2&&(u.lattice??(u.lattice=ay()),f.defines.SDZ_LATTICE_CACHE=1));return{areaCount:r?.count??0,onsiteAreaCount:r?.onsite??0,areaBytes:r?.texture.image.data.byteLength??0,setAreaIntensity(f){r&&(r.uniforms.sdzAreaPower.value=Math.max(0,f))},dispose(){for(let[f,g]of o)f.material=g;for(let f of l.values())f.dispose();o.clear(),l.clear(),a.dispose(),r?.texture.dispose(),u.lattice?.dispose()}}}var cy={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv",COLOR_0:"color",_MATID:"_matid"},hy={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},uy={5126:Float32Array,5125:Uint32Array,5123:Uint16Array};function vd(i,e){let t=new DataView(i),n=20+t.getUint32(12,!0),s=n+8;if(t.getUint32(n+4,!0)!==5130562||s+t.getUint32(n,!0)!==i.byteLength)throw Error("\u6821\u56ED\u6A21\u578B\u6570\u636E\u4E0D\u5B8C\u6574");let r=new un,a=new Map;r.userData=e.scenes[0].extras;let l=e.materials.map(d=>{let f=d.pbrMetallicRoughness;return new Gn({name:d.name,vertexColors:!0,side:Bt,transparent:d.alphaMode==="BLEND",depthWrite:d.alphaMode!=="BLEND",opacity:f.baseColorFactor[3],roughness:f.roughnessFactor,metalness:f.metallicFactor,emissive:new Ue(...d.emissiveFactor||[0,0,0])})});function o(d){let f=e.accessors[d],g=e.bufferViews[f.bufferView],_=uy[f.componentType],p=hy[f.type];if(g.byteStride||f.count*p*_.BYTES_PER_ELEMENT!==g.byteLength)throw Error("\u6A21\u578B\u5C5E\u6027\u957F\u5EA6\u4E0D\u4E00\u81F4");return new ut(new _(i,s+g.byteOffset,f.count*p),p)}let c=e.meshes.map(d=>d.primitives.map(f=>{let g=new Vt;for(let[p,m]of Object.entries(f.attributes))g.setAttribute(cy[p],o(m));g.setIndex(o(f.indices));let _=e.accessors[f.attributes.POSITION];return g.boundingBox=new gt(new k(..._.min),new k(..._.max)),g.boundingSphere=g.boundingBox.getBoundingSphere(new jt),{g,m:l[f.material]}})),h=0;for(let d of e.scenes[0].nodes){let f=e.nodes[d],g=c[f.mesh].map(({g:p,m})=>(h+=p.index.count/3,new ot(p,m))),_=g.length===1?g[0]:new un().add(...g);_.matrixAutoUpdate=!1,_.matrix.fromArray(f.matrix),_.name=f.name,_.userData=f.extras,a.set(_,{nodes:d}),r.add(_)}let u=e.asset.extras;if(h!==u.sceneTris+u.plantTris)throw Error("\u573A\u666F\u4E09\u89D2\u9762\u6821\u9A8C\u5931\u8D25");return{scene:r,parser:{json:e,associations:a},animations:[]}}async function Md(i){let e=Array.from(document.querySelectorAll("script.glbPart")),t,n;if(e.length){if(n=Number(e[0].dataset.size),!globalThis.DecompressionStream)throw Error("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u538B\u6A21\u578B\uFF0C\u8BF7\u4F7F\u7528\u65B0\u7248 Edge \u6216 Chrome\u3002");t=new ReadableStream({pull(o){let c=e.shift();if(!c){o.close();return}let h=c.textContent.trim();if(c.remove(),c.textContent="",Uint8Array.fromBase64)o.enqueue(Uint8Array.fromBase64(h));else{let u=atob(h),d=new Uint8Array(u.length);for(let f=0;f<u.length;f++)d[f]=u.charCodeAt(f);o.enqueue(d)}}}).pipeThrough(new DecompressionStream("gzip"))}else{if(location.protocol==="file:"){i("\u8BF7\u9009\u62E9\u540C\u76EE\u5F55\u7684\u6821\u56ED\u6A21\u578B campus.glb\u3002",!0);return}let o=await fetch("./campus.glb?v=7-full",{credentials:"omit",cache:"no-store"});if(!o.ok)throw Error("\u6A21\u578B\u8BFB\u53D6\u5931\u8D25");if(n=Number(o.headers.get("Content-Length")),t=o.body,!n||o.headers.get("Content-Encoding"))return await o.arrayBuffer()}let s=new Uint8Array(n),r=t.getReader(),a=0,l=-1;for(;;){let{done:o,value:c}=await r.read();if(o)break;s.set(c,a),a+=c.length;let h=Math.floor(100*a/n);h!==l&&(l=h,i("\u6B63\u5728\u8F7D\u5165\u5B8C\u6574\u6821\u56ED\u6A21\u578B\u3000"+h+"%"))}if(a!==n)throw Error("\u6821\u56ED\u6A21\u578B\u672A\u4F20\u8F93\u5B8C\u6574");return s.buffer}var Ja=[{key:"air77_ring",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u6B63\u9762\u6A2A\u5ECA",refs:["\u822A\u62CD\u4E00 01:46"],eye:[75,206,19.65],aim:[75,184.45,17.24],lens:23.311688,air77:!0},{key:"air77_close",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u5706\u6D1E\u8FD1\u666F",refs:["\u822A\u62CD\u4E00 01:57"],eye:[62,194.5,19.1],aim:[66,184.5,19.37],lens:25.689006,air77:!0},{key:"air77_deck77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u9876\u5ECA\u5185\u4FA7",refs:["\u822A\u62CD\u4E00 01:46"],eye:[60.09,183.3,20.84],aim:[85,184,20.9],lens:14.550867,air77:!0},{key:"air77_corr",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u4E0B\u5C42\u8D70\u5ECA",refs:["\u822A\u62CD\u4E00 01:39"],eye:[61.72,183.33,17.1],aim:[93.11,183.3,16.4],lens:15.681007,air77:!0},{key:"air77_patio",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u9662\u5185\u4EF0\u671B",refs:["\u822A\u62CD\u4E00 02:36"],eye:[81,202,1.65],aim:[73,184,11.6],lens:17.27361,air77:!0},{key:"air77_east77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u4E1C\u7AEF \xB7 \u9898\u540D\u4E0E\u5E73\u53F0",refs:["\u822A\u62CD\u4E00 01:34"],eye:[114.5,190.8,15.68],aim:[101.28,180.3,14],lens:19.115799,air77:!0},{key:"air77_corn",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u4E1C\u7AEF \xB7 \u8FDE\u5ECA\u8F6C\u89D2",refs:["\u822A\u62CD\u4E00 01:35"],eye:[106.5,203.3,18.1],aim:[96.4,182.9,13.67],lens:19.115799,air77:!0},{key:"air77_roof",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5C4B\u9762 \xB7 \u683C\u72B6\u5C4B\u9762",refs:["\u822A\u62CD\u4E00 00:34"],eye:[48,199,35],aim:[78,177.4,20],lens:21.28017,air77:!0},{key:"air77_back",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5927\u6210\u697C\u5C4B\u9762 \xB7 \u697C\u540E\u56DE\u671B",refs:["\u822A\u62CD\u4E00 02:39"],eye:[51,163,24],aim:[78,174,17],lens:16.609924,air77:!0},{key:"air77_laixiu",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u6765\u79C0\u697C\u5C4B\u9876",refs:["\u822A\u62CD\u4E00 02:42"],eye:[56,255,37],aim:[106,211,15],lens:22.257907,air77:!0},{key:"air77_west",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u897F\u7FFC\u5C4B\u9762",refs:["\u822A\u62CD\u4E8C 00:06"],eye:[28,239,32],aim:[63,212,17],lens:22.774708,air77:!0},{key:"air77_entry",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u697C\u524D\u6811\u4E0B",refs:["\u822A\u62CD\u4E00 02:54"],eye:[104,238,1.69],aim:[118,220,5.3],lens:16.937041,air77:!0},{key:"air77_steps",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u897F\u7AEF\u5F27\u9636",refs:["\u822A\u62CD\u4E8C 00:06"],eye:[59.37,237.37,1.8],aim:[59.37,227.56,1.89],lens:26.348708,air77:!0},{key:"air77_lib77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u56FE\u4E66\u9986\u5357\u95E8 \xB7 \u5357\u95E8\u8FD1\u666F",refs:["\u822A\u62CD\u4E00 01:31"],eye:[121.5,193.7,8.4],aim:[110.3,177.4,8.1],lens:18.72427,air77:!0},{key:"air77_front",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u56FE\u4E66\u9986\u5357\u95E8 \xB7 \u5E7F\u573A\u6B63\u9762",refs:["\u822A\u62CD\u4E00 01:27"],eye:[126,203,2],aim:[119,172,6.2],lens:20.369998,air77:!0},{key:"air77_side",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u56FE\u4E66\u9986\u5357\u95E8 \xB7 \u4E8C\u5C42\u5916\u5ECA",refs:["\u822A\u62CD\u4E00 00:49"],eye:[112,203,7],aim:[107,174,9.4],lens:16.291817,air77:!0},{key:"air77_southD",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u7530\u5F84\u573A \xB7 \u5357\u5F27\u573A\u5730",refs:["\u822A\u62CD\u4E00 01:15"],eye:[205.4,235.4,7.88],aim:[205.1,192,0],lens:20.369998,air77:!0},{key:"air77_grass",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u7530\u5F84\u573A \xB7 \u8349\u576A\u4E0E\u7403\u95E8",refs:["\u822A\u62CD\u4E00 00:12"],eye:[223.48,178.7,5.63],aim:[213,119,.12],lens:19.520121,air77:!0},{key:"air77_track",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u7530\u5F84\u573A \xB7 \u5168\u573A\u4FEF\u77B0",refs:["\u822A\u62CD\u4E00 00:08"],eye:[250.6,224.8,31.4],aim:[201,149,0],lens:19.520121,air77:!0},{key:"air77_gym",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u7530\u5F84\u573A \xB7 \u56DE\u770B\u4F53\u80B2\u9986",refs:["\u822A\u62CD\u4E00 00:12"],eye:[185,183,5.56],aim:[267,160,8.4],lens:25.0572,air77:!0},{key:"air77_lane",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u7530\u5F84\u573A \xB7 \u770B\u53F0\u80CC\u5DF7",refs:["\u822A\u62CD\u4E00 00:08"],eye:[258,188.3,1.7],aim:[257.52,177.11,1.7],lens:18.72427,air77:!0},{key:"air77_stone77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u94FA\u88C5\u8F74\u7EBF",refs:["\u822A\u62CD\u4E8C 00:23"],eye:[53.05,330.94,42],aim:[103.49,338.48,.15],lens:22.774708,air77:!0},{key:"air77_gate77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u724C\u574A\u524D",refs:["\u822A\u62CD\u4E8C 00:21"],eye:[112.27,340.61,1.85],aim:[93.6,337,2.31],lens:20.817118,air77:!0},{key:"air77_axis77",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u5706\u53F0\u4E0E\u82B1\u6C60",refs:["\u822A\u62CD\u4E8C 00:19"],eye:[91,331,2.1],aim:[91,317,.5],lens:17.977011,air77:!0},{key:"air77_plaza",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u6797\u7F18\u8FDC\u773A",refs:["\u822A\u62CD\u4E8C 00:19"],eye:[105,278,38],aim:[121,348,1],lens:20.817118,air77:!0},{key:"air77_plaza2",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u4FA7\u5411\u4FEF\u77B0",refs:["\u822A\u62CD\u4E8C 00:24"],eye:[165,311,30],aim:[113,331,0],lens:18.72427,air77:!0},{key:"air77_over",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6821\u56ED\u5168\u666F \xB7 \u897F\u5357\u9E1F\u77B0",refs:["\u822A\u62CD\u4E8C 00:04"],eye:[22,324,93],aim:[114,185,10],lens:19.937935,air77:!0},{key:"air77_tree",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6821\u56ED\u5168\u666F \xB7 \u6797\u5E26\u4E0E\u5C4B\u9762",refs:["\u822A\u62CD\u4E8C 00:12"],eye:[147,283,46],aim:[93,248,5],lens:17.977011,air77:!0},{key:"air77_air",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6821\u56ED\u5168\u666F \xB7 \u5357\u4FA7\u5168\u666F",refs:["\u822A\u62CD\u4E8C 00:25"],eye:[139,364,91],aim:[152,236,12],lens:15.982308,air77:!0},{key:"air77_wen",kind:"\u822A\u62CD\u6838\u9A8C \xB7 \u7EC6\u90E8\u63A8\u5B9A",title:"\u6821\u56ED\u5168\u666F \xB7 \u4E1C\u4FA7\u697C\u7FFC",refs:["\u822A\u62CD\u4E00 01:04"],eye:[222,268,35],aim:[176,252,14],lens:19.115799,air77:!0},{key:"air77_lit_over",title:"\u6821\u56ED\u5168\u666F \xB7 \u897F\u5357\u9E1F\u77B0",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[22,324,93],aim:[114,185,10],lens:19.937935,air77:!0,light78:!0,evening:!1},{key:"air77_lit_air",title:"\u6821\u56ED\u5168\u666F \xB7 \u5357\u4FA7\u5168\u666F",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[139,364,91],aim:[152,236,12],lens:15.982308,air77:!0,light78:!0,evening:!1},{key:"air77_lit_track",title:"\u7530\u5F84\u573A \xB7 \u5168\u573A\u4FEF\u77B0",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[250.6,224.8,31.4],aim:[201,149,0],lens:19.520121,air77:!0,light78:!0,evening:!1},{key:"air77_lit_grass",title:"\u7530\u5F84\u573A \xB7 \u8349\u576A\u4E0E\u7403\u95E8",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[223.48,178.7,5.63],aim:[213,119,.12],lens:19.520121,air77:!0,light78:!0,evening:!1},{key:"air77_lit_southD",title:"\u7530\u5F84\u573A \xB7 \u5357\u5F27\u573A\u5730",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[205.4,235.4,7.88],aim:[205.1,192,0],lens:20.369998,air77:!0,light78:!0,evening:!1},{key:"air77_lit_tree",title:"\u6821\u56ED\u5168\u666F \xB7 \u6797\u5E26\u4E0E\u5C4B\u9762",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[147,283,46],aim:[93,248,5],lens:17.977011,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cdentrance78",title:"\u6210\u8FBE\u697C \xB7 \u53CC\u67F1\u95E8\u5ECA",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[143.92,109.1,1.755],aim:[137.55,107.84,1.58],lens:18.72427,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cdstep78",title:"\u6210\u8FBE\u697C \xB7 \u5165\u53E3\u67F1\u811A\u548C\u95E8\u9636",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[141.96,105.06,1.26],aim:[139.28,103.35,1.02],lens:24.451468,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cd_exit",title:"\u6210\u8FBE\u697C \xB7 \u79D1\u521B\u4E2D\u5FC3\u56DE\u671B\u53CC\u67F1\u73BB\u7483\u95E8",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[132.72,107.68,2.334],aim:[136.70947,107.80843,2.59408],lens:20,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cdcap78",title:"\u6210\u8FBE\u697C \xB7 \u5C4B\u9762\u5C0F\u65B9\u53F0",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[133.37,103.32,12.53],aim:[135.8,104.92,11.97],lens:19.520121,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cd6_bridge",title:"\u6210\u8FBE\u697C \xB7 \u56DB\u5C42\u4E2D\u5ECA\u671B\u5357\u7FFC",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[127.3,100.78,12.76],aim:[127.53007,104.77024,12.60183],lens:20,air77:!0,light78:!0,evening:!1},{key:"air77_lit_cd6_grass",title:"\u6210\u8FBE\u697C \xB7 \u4ECE\u897F\u8349\u576A\u671B\u8FDE\u5ECA\u5C55\u677F",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[114.65,101.36,12.78],aim:[117.68746,103.96162,12.85376],lens:20,air77:!0,light78:!0,evening:!1},{key:"air77_lit_canteen",title:"\u6210\u8FBE\u697C \xB7 \u5411\u897F\u770B\u5B66\u751F\u98DF\u5802",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[107.43,113.37,13.03],aim:[104.08163,114.90616,11.47158],lens:18,air77:!0,light78:!0,evening:!1},{key:"air77_lit_ring",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u6B63\u9762\u6A2A\u5ECA",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[75,206,19.65],aim:[75,184.45,17.24],lens:23.311688,air77:!0,light78:!0,evening:!1},{key:"air77_lit_laixiu",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u6765\u79C0\u697C\u5C4B\u9876",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[56,255,37],aim:[106,211,15],lens:22.257907,air77:!0,light78:!0,evening:!1},{key:"air77_lit_deck77",title:"\u5927\u6210\u697C\u5706\u6D1E\u5ECA \xB7 \u9876\u5ECA\u5185\u4FA7",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[60.09,183.3,20.84],aim:[85,184,20.9],lens:14.550867,air77:!0,light78:!0,evening:!1},{key:"air77_lit_lib77",title:"\u56FE\u4E66\u9986\u5357\u95E8 \xB7 \u5357\u95E8\u8FD1\u666F",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[121.5,193.7,8.4],aim:[110.3,177.4,8.1],lens:18.72427,air77:!0,light78:!0,evening:!1},{key:"air77_lit_wen",title:"\u6821\u56ED\u5168\u666F \xB7 \u4E1C\u4FA7\u697C\u7FFC",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[222,268,35],aim:[176,252,14],lens:19.115799,air77:!0,light78:!0,evening:!1},{key:"air77_lit_west",title:"\u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u897F\u7FFC\u5C4B\u9762",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[28,239,32],aim:[63,212,17],lens:22.774708,air77:!0,light78:!0,evening:!1},{key:"air77_lit_lx7_front",title:"\u6765\u79C0\u697C \xB7 \u56DB\u8054\u677F\u4E0E\u6570\u5B57\u949F\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[115.97,213.32,9.44],aim:[119.96982,213.3254,9.47779],lens:26,air77:!0,light78:!0,evening:!1},{key:"air77_lit_west_lab6",title:"\u5B9E\u9A8C\u6559\u5B66\u533A \xB7 \u4E00\u5C42\u5B9E\u9A8C\u53F0\u4E0E\u9E45\u9888\u9F99\u5934\uFF08\u897F\u7FFC\u63A8\u5B9A\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[50.12,219.1,1.61],aim:[51.79153,222.72272,1.32382],lens:20,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dc7_office",title:"\u5927\u6210\u697C \xB7 \u6559\u7814\u5BA4\u3001\u82B1\u675F\u4E0E\u6761\u7EB9\u9694\u65AD\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[84.087,178.764,9.273],aim:[80.60857,176.79697,9.09604],lens:21,air77:!0,light78:!0,evening:!1},{key:"air77_lit_wc_meet7",title:"\u6587\u660C\u697C \xB7 \u957F\u684C\u548C\u8BB2\u53F0\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[191.92,256.58,16.66],aim:[188.15769,255.23085,16.50253],lens:17.6,air77:!0,light78:!0,evening:!1},{key:"air77_lit_wy_glass7",title:"\u6587\u660C\u82D1 \xB7 \u5706\u73BB\u7483\u4E0E\u5916\u673A\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[176.6559,357.39868,5.29],aim:[177.56414,353.56651,4.59026],lens:16.2,air77:!0,light78:!0,evening:!1},{key:"air77_lit_lx_english",title:"\u6FC2\u6EAA\u697C \xB7 \u5B57\u6BCD\u540A\u9876\u4E0E\u591A\u5A92\u4F53\u6559\u5BA4\uFF08\u63A8\u5B9A\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[164.22174,319.14311,6.42787],aim:[162.13724,322.55697,6.44932],lens:19,air77:!0,light78:!0,evening:!1},{key:"air77_lit_gate77",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u724C\u574A\u524D",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[112.27,340.61,1.85],aim:[93.6,337,2.31],lens:20.817118,air77:!0,light78:!0,evening:!1},{key:"air77_lit_stone77",title:"\u5357\u82D1\u5E7F\u573A \xB7 \u94FA\u88C5\u8F74\u7EBF",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[53.05,330.94,42],aim:[103.49,338.48,.15],lens:22.774708,air77:!0,light78:!0,evening:!1},{key:"air77_lit_f000120",title:"\u5357\u95E8 \xB7 \u95E8\u5185 \xB7 \u6797\u836B\u4E3B\u8DEF",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[125.31128,359.85234,1.718],aim:[125.90982,355.90865,2.01645],lens:28,air77:!0,light78:!0,evening:!1},{key:"air77_lit_pond",title:"\u781A\u6C60 \xB7 \u680F\u677F\u4E0E\u6D6E\u5E8A",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[114.11,238.35,1.91],aim:[111.62979,241.37141,1.06168],lens:30,air77:!0,light78:!0,evening:!1},{key:"air77_lit_f000144",title:"\u4E3B\u7247 \xB7 \u781A\u6C60 \xB7 \u4E1C\u6865",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[122.81063,249.76347,1.663],aim:[118.85991,249.16625,1.47567],lens:50,air77:!0,light78:!0,evening:!1},{key:"air77_lit_xuesi",title:"\u5B66\u601D\u6865 \xB7 \u671B\u5411\u724C\u574A\u548C\u5F27\u9636",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[90.54,300.87,1.855],aim:[90.78747,304.84607,1.49493],lens:26,air77:!0,light78:!0,evening:!1},{key:"air77_lit_gallery",title:"\u7B14\u67B6\u5C71 \xB7 \u91D1\u69FD\u5ECA\u67F1\u548C\u957F\u51F3",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[75.78,275.51,8.744],aim:[71.81026,275.50743,8.25285],lens:23,air77:!0,light78:!0,evening:!1},{key:"air77_lit_gym",title:"\u7530\u5F84\u573A \xB7 \u56DE\u770B\u4F53\u80B2\u9986",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[185,183,5.56],aim:[267,160,8.4],lens:25.0572,air77:!0,light78:!0,evening:!1},{key:"air77_lit_gym7_entry",title:"\u4F53\u80B2\u9986 \xB7 \u6843\u8272\u65B9\u7816\u4E0E\u53CC\u9053\u94DD\u95E8\uFF08\u5C42\u4F4D\u793A\u610F\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[258.111,178.57,1.603],aim:[261.95576,179.53492,1.06749],lens:15,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dining_balcony",title:"\u5B66\u751F\u98DF\u5802 \xB7 \u84DD\u6A90\u4E8C\u5C42\u5916\u5ECA",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[90.88,114.55,6.35],aim:[90.10431,118.47333,6.27378],lens:19,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dining_students",title:"\u5B66\u751F\u98DF\u5802 \xB7 \u5F69\u8272\u8FDE\u6392\u684C\u4E0E\u540A\u6247",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[83.54,119.87,6.33],aim:[79.55214,120.18048,6.30582],lens:22,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dining_service",title:"\u98DF\u5802 \xB7 \u7EA2\u5C4F\u552E\u9910\u53E3\uFF08\u697C\u5740\u63A8\u5B9A\uFF09",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[191.08079,371.69788,1.74],aim:[187.08737,371.92714,1.73453],lens:20,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dorm_two",title:"\u5BBF\u820D 2 \u53F7\u697C \xB7 \u6298\u89D2\u9633\u53F0\u4E0E\u84DD\u724C",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[90.72,74.82001,1.76],aim:[93.50508,72.40637,3.31489],lens:17.3,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dorm_path",title:"\u5BBF\u820D\u533A \xB7 \u5C71\u5899\u8FB9\u6811\u7BF1\u5939\u9053",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[40.05,98.82,1.61],aim:[40.26208,94.82675,1.70488],lens:23,air77:!0,light78:!0,evening:!1},{key:"air77_lit_dorm_three",title:"\u5BBF\u820D 3 \u53F7\u697C \xB7 \u5916\u51F8\u697C\u68AF\u95F4\u4E0E\u84DD\u5E95\u697C\u724C",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[70.88,77.84,1.6],aim:[68.14368,80.39389,3.01073],lens:19,air77:!0,light78:!0,evening:!1},{key:"air77_lit_evenover",title:"\u66AE\u8272 \xB7 \u6821\u56ED\u5168\u666F \xB7 \u897F\u5357\u9E1F\u77B0",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[22,324,93],aim:[114,185,10],lens:19.937935,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evenlaixiu",title:"\u66AE\u8272 \xB7 \u6765\u79C0\u697C\u4E0E\u897F\u7FFC \xB7 \u6765\u79C0\u697C\u5C4B\u9876",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[56,255,37],aim:[106,211,15],lens:22.257907,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evencdentrance78",title:"\u66AE\u8272 \xB7 \u6210\u8FBE\u697C \xB7 \u53CC\u67F1\u95E8\u5ECA",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[143.92,109.1,1.755],aim:[137.55,107.84,1.58],lens:18.72427,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evengate77",title:"\u66AE\u8272 \xB7 \u5357\u82D1\u5E7F\u573A \xB7 \u724C\u574A\u524D",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[112.27,340.61,1.85],aim:[93.6,337,2.31],lens:20.817118,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evenpond",title:"\u66AE\u8272 \xB7 \u781A\u6C60 \xB7 \u680F\u677F\u4E0E\u6D6E\u5E8A",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[114.11,238.35,1.91],aim:[111.62979,241.37141,1.06168],lens:30,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evengym",title:"\u66AE\u8272 \xB7 \u7530\u5F84\u573A \xB7 \u56DE\u770B\u4F53\u80B2\u9986",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[185,183,5.56],aim:[267,160,8.4],lens:25.0572,air77:!0,light78:!0,evening:!0},{key:"air77_lit_evendorm_two",title:"\u66AE\u8272 \xB7 \u5BBF\u820D 2 \u53F7\u697C \xB7 \u6298\u89D2\u9633\u53F0\u4E0E\u84DD\u724C",kind:"\u5149\u5F71\u7CBE\u4FEE \xB7 \u5C40\u90E8\u63A8\u5B9A",refs:[],eye:[90.72,74.82001,1.76],aim:[93.50508,72.40637,3.31489],lens:17.3,air77:!0,light78:!0,evening:!0}];var eo=i=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+i+"</svg>",bd=eo('<circle cx="12" cy="12" r="9.5"/><path d="m13.4 2.6 5.5 9.5M4.6 6.1h10.9M2.9 15.1l5.3-9M10.7 21.3l-5.4-9.2M19.4 17.9H8.6m12.5-9.1-5.3 9.1"/>'),Sd=eo('<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><circle cx="8" cy="9" r="1.6"/><path d="m3 18 5-5 3 3 5-6 5 5"/>'),wd=eo('<path d="M4 12h16m-9-7-7 7 7 7"/>'),dy=eo('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>'),fy=`
#cyclesBar{position:fixed;display:flex;align-items:center;top:88px;left:33px;z-index:3;padding:4px;font-size:13px}
.loading #cyclesBar{display:none}
#cyclesBar button,#cyclesDialog :is(button,a){border-radius:28px;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;padding:10px 15px;line-height:18px}
#cyclesBar button{padding:8px 12px}
#cyclesBar button:hover{background:#ffffff20}
#cyclesBar #cyclesFirst{color:var(--sand);position:relative}
#cyclesFirst:before{position:absolute;left:0;top:8px;bottom:8px;width:1px;background:var(--line);content:''}
#cyclesBar[data-active] #cyclesTrigger svg{color:#f0de9c;animation:cySpin 6s linear infinite}
#cyclesDialog{border:0;position:fixed;inset:0;margin:auto;box-sizing:border-box;max-width:96vw;max-height:94vh;max-height:94dvh;width:450px;padding:0;background:#f8f8f2;color:var(--ink);border-radius:18px;box-shadow:0 22px 100px #00100b69;overscroll-behavior:contain}
#cyclesDialog::backdrop{background:#061a17a6;backdrop-filter:blur(5px)}
#cyclesDialog button:hover{background:#1a3d3310}
#cyclesDialog .cy-card{padding:24px;display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}
#cyclesDialog header,#cyclesDialog footer,.cy-tray{display:flex;align-items:center;justify-content:space-between;gap:8px}
#cyclesDialog h2{font:600 22px/1.3 'Songti SC',SimSun,serif;letter-spacing:.04em;margin:0}
#cyclesDialog .cy-exit{font-size:12px;padding:7px 9px}
#cyclesDialog .cy-exit svg{width:16px}
#cyclesDialog p{margin:0;font-size:13px;line-height:1.8;color:#4f6c63}
#cyclesDialog .cy-inset{padding:16px 17px;background:#e8eee5;border-radius:12px;display:grid;gap:7px}
#cyclesDialog .cy-inset b{font-size:15px;line-height:1.55}
#cyclesDialog small{font-size:12px;line-height:1.6;font-variant-numeric:tabular-nums;color:#547569}
#cyclesDialog #cyProgress{display:block;width:100%;margin:5px 0 2px;height:5px;accent-color:#326957}
#cyclesDialog .cy-primary{font-size:14px;letter-spacing:.03em;color:#fff;background:#235749;padding:12px 20px}
#cyclesDialog .cy-primary:hover{background:#2e6d5a}
#cyclesDialog .cy-library{border-top:1px solid #1a3e3226;padding-top:14px}
#cyList{max-height:min(24vh,220px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;margin-top:5px}
#cyclesDialog #cyList button{display:flex;justify-content:flex-start;width:100%;font-size:13px;gap:10px;border-radius:7px;padding:10px 7px}
#cyList button:focus-visible{outline-offset:-2px}
#cyList span{overflow:hidden;text-overflow:ellipsis;text-align:left;flex:1}
#cyList svg{flex:none;width:16px;color:#658478}
#cyclesDialog .cy-photo{display:flex;flex-direction:column;height:100%;background:#10221f;color:#fff}
#cyclesDialog[data-photo]{max-width:100vw;width:100vw;max-height:100vh;max-height:100dvh;height:100vh;height:100dvh;border-radius:0}
#cyclesDialog .cy-photo button:hover{background:#ffffff1f}
#cyclesDialog .cy-photo footer{padding:10px max(14px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));font-size:13px}
#cyclesDialog .cy-photo small{color:#d6e1d7}
#cyclesDialog .cy-photo a{font-size:13px;background:#f3e6bf;color:#20382e;text-decoration:none}
#cyclesDialog .cy-photo a:hover{background:#fff3cf}
#cyCaption{display:grid;gap:2px;text-align:center;min-width:0}
#cyCaption :is(b,small){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
#cyStage{display:grid;flex:1;min-height:0;overflow:auto;place-items:center;background:#081513;overscroll-behavior:contain}
#cyStage img{display:block;cursor:zoom-in;width:100%;height:100%;object-fit:contain;min-width:0;min-height:0}
#cyStage[data-zoom] img{width:auto;height:auto;cursor:zoom-out}
#cyStage:not([data-zoom]){grid-template:100%/100%}
@keyframes cySpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#cyclesBar[data-active] #cyclesTrigger svg{animation:none}}
@media(max-width:1130px){#cyclesBar{left:20px;top:77px}}
@media(max-width:870px){#cyclesBar{left:16px;top:73px;font-size:12px}#cyclesBar button{padding:8px 10px}#cyclesBar svg{width:16px;height:16px}}
@media(max-width:670px){#cyclesBar{left:9px;top:69px}#cyclesDialog .cy-card{padding:17px;gap:14px}#cyclesDialog h2{font-size:19px}
#cyclesDialog .cy-photo footer{flex-wrap:wrap;justify-content:space-evenly;gap:5px}
#cyCaption{order:-1;flex:0 0 100%}#cyclesDialog .cy-photo :is(button,a){padding:9px 11px;font-size:12px}}
@media(pointer:coarse){.walk #cyclesBar{left:auto;right:16px;top:141px}}
@media(pointer:coarse) and (max-height:600px){.walk #cyclesBar{left:auto;right:14px;top:74px}}
`,Os=i=>typeof i=="string"&&/^[0-9a-f]{64}$/.test(i),Ac="\u8BF7\u53CC\u51FB\u672C\u673A\u7684\u201C\u542F\u52A8\u6821\u56ED\u6F2B\u6E38_v7.8.cmd\u201D\uFF0C\u5728\u6253\u5F00\u7684\u7F51\u9875\u4E2D\u4F7F\u7528 Blender \u6E32\u67D3\u3002",Qa=(i,e)=>i+" \xD7 "+e,Ec=([i,e,t])=>[i-150,t,e-213];function py(i,e,t){let n=i.getWorldPosition(i.position.clone()),s=i.getWorldDirection(i.position.clone()),r=i.aspect,a=i.getEffectiveFOV(),l=Math.max(9,Math.abs(n.y)/Math.max(.12,-s.y)),o=n.clone().addScaledVector(s,Math.min(l,1500)),c=document.getElementById("light")?.getAttribute("aria-pressed")==="true",h={eye:n.toArray(),aim:o.toArray(),fov:a,aspect:r,frame:c?240:48},u=t.get(e.dataset.shot);if(u){let d=n.clone().fromArray(Ec(u.eye)),f=n.clone().fromArray(Ec(u.aim)).sub(d).normalize();n.distanceTo(d)<1e-5&&s.distanceTo(f)<1e-6&&(h.eye=d.toArray(),h.aim=Ec(u.aim),h.cameraKey=u.key,u.frame&&(h.frame=u.frame))}return h}async function Tc(i,e){if(location.protocol!=="http:"||location.hostname!=="127.0.0.1")throw Error(Ac);let t=new AbortController,n=setTimeout(()=>t.abort(),15e3);try{let s={cache:"no-store",signal:t.signal,redirect:"error"};e&&Object.assign(s,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});let r=await fetch("/render"+i,s),a=await r.json();if(!r.ok&&!a.message)throw Error();return{...a,code:r.status}}catch{throw Error("\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5\u672C\u673A\u6E32\u67D3\u670D\u52A1\u3002"+Ac)}finally{clearTimeout(n)}}function Ed(i,e,t,n){let s=new Map(t.map($=>[$.key,$])),r=document.createElement("style");r.textContent=fy,document.head.append(r);let a=document.createElement("div");a.id="cyclesBar",a.className="glass hud free",a.innerHTML=`
    <button id="cyclesTrigger" aria-haspopup="dialog" title="\u4F7F\u7528 Blender Cycles \u6E32\u67D3\u5F53\u524D\u89C6\u89D2">${bd}<span>Blender \u6E32\u67D3</span></button>
    <button id="cyclesFirst" aria-haspopup="dialog" title="\u76F4\u63A5\u67E5\u770B\u6765\u79C0\u697C\u7684 Blender \u539F\u56FE" hidden>${Sd}\u67E5\u770B\u539F\u56FE</button>`;let l=document.createElement("dialog");l.id="cyclesDialog",l.setAttribute("aria-labelledby","cyHeading"),l.innerHTML=`
    <section class="cy-card">
      <header><h2 id="cyHeading">Blender \u539F\u56FE</h2><button class="cy-exit" autofocus>${wd}\u8FD4\u56DE\u6F2B\u6E38</button></header>
      <div class="cy-inset" role="status"><b id="cyName"></b><small id="cyInfo"></small><progress id="cyProgress" hidden></progress></div>
      <p id="cyNote"></p>
      <button class="cy-primary" id="cySubmit" hidden>${bd}<span>\u6E32\u67D3\u5F53\u524D\u89C6\u89D2</span></button>
      <div class="cy-library" hidden><small id="cyCount"></small><div id="cyList"></div></div>
    </section>
    <section class="cy-photo" hidden>
      <div id="cyStage"><img alt="Blender \u6E32\u67D3\u539F\u56FE"></div>
      <footer>
        <button class="cy-exit">${wd}\u8FD4\u56DE\u6F2B\u6E38</button>
        <div id="cyCaption"><b></b><small></small></div>
        <div class="cy-tray"><button id="cyZoom">\u539F\u5C3A\u5BF8</button><a id="cySave" download>${dy}\u4E0B\u8F7D\u539F\u56FE</a></div>
      </footer>
    </section>`,document.body.append(a,l);let o=$=>l.querySelector($),c=a.querySelector("#cyclesTrigger"),h=a.querySelector("#cyclesFirst"),u=o(".cy-card"),d=o(".cy-photo"),f=o("#cySubmit"),g=o("#cyProgress"),_=o("#cyStage"),p=o("img"),m=o("#cySave"),T=o("#cyZoom"),b=o(".cy-library"),A=o("#cyList"),C=[],R=null,S=null,w=null,I="",y=0,x,N=!1,U=null,D="",V=0,B=!1,H=$=>s.get($)?.title||"\u81EA\u7531\u89C6\u89D2";function O(){let $=S||N?"\u67E5\u770B\u8FDB\u5EA6":D?"\u6E32\u67D3\u63D0\u793A":U?"\u539F\u56FE\u5DF2\u5C31\u7EEA":"Blender \u6E32\u67D3";c.querySelector("span").textContent=$,c.title=S?"\u67E5\u770B Blender \u6E32\u67D3\u8FDB\u5EA6":"\u4F7F\u7528 Blender Cycles \u6E32\u67D3\u5F53\u524D\u89C6\u89D2",a.toggleAttribute("data-active",!!S||N),h.hidden=!R}function j(){A.replaceChildren(),b.hidden=!C.length,o("#cyCount").textContent="\u672C\u673A\u539F\u56FE \xB7 "+C.length+" \u5F20";for(let[$,ie]of C.entries()){let ce=document.createElement("button");ce.innerHTML=Sd+"<span></span><small></small>";let L=ie.cameraKey?H(ie.cameraKey):"\u81EA\u7531\u89C6\u89D2 \xB7 "+String(C.length-$).padStart(2,"0");ce.querySelector("span").textContent=L,ce.querySelector("small").textContent=Qa(ie.width,ie.height),ce.title=L,ce.onclick=()=>K(ie.id),A.append(ce)}}function Q($,ie,ce,L=!1,Ve=""){u.hidden=!1,d.hidden=!0,l.removeAttribute("data-photo"),l.setAttribute("aria-labelledby","cyHeading"),o("#cyName").textContent=$,o("#cyInfo").textContent=ie,o("#cyNote").textContent=ce,o("#cyNote").hidden=!ce,f.hidden=!Ve,f.querySelector("span").textContent=Ve,g.hidden=!L;let Me=ie.match(/(\d+)\s*\/\s*(\d+)/);Me&&+Me[2]>0?(g.max=+Me[2],g.value=+Me[1]):g.removeAttribute("value")}function oe($=""){let ie=w.aspect,ce=ie>=1?Qa(3840,Math.round(3840/ie)):Qa(Math.round(3840*ie),3840);I="details",Q(H(w.cameraKey),ce+" \xB7 16 \u4F4D PNG \xB7 Cycles 512 \u91C7\u6837\u4E0A\u9650",$||"\u4F7F\u7528\u672C\u673A v7.8 \u5B8C\u6574\u573A\u666F\u7684\u706F\u5149\u3001\u6750\u8D28\u548C\u666F\u6DF1\u3002\u6E32\u67D3\u53EF\u80FD\u9700\u8981\u51E0\u5206\u949F\uFF0C\u5DF2\u6709\u540C\u89C6\u89D2\u539F\u56FE\u4F1A\u76F4\u63A5\u6253\u5F00\u3002",!1,"\u6E32\u67D3\u5F53\u524D\u89C6\u89D2")}function le($){I="error",Q("\u6682\u65F6\u65E0\u6CD5\u67E5\u770B","Blender \xB7 \u672C\u673A\u6E32\u67D3",$,!1,"\u91CD\u65B0\u68C0\u67E5")}function xe($){I="progress",Q("\u6B63\u5728\u6E32\u67D3",$,"\u4F60\u53EF\u4EE5\u5148\u8FD4\u56DE\u6F2B\u6E38\u3002\u8BF7\u4FDD\u6301\u672C\u673A\u670D\u52A1\u8FD0\u884C\uFF0C\u7A0D\u540E\u70B9\u201C\u67E5\u770B\u8FDB\u5EA6\u201D\u5373\u53EF\u3002",!0)}function Y($){_.toggleAttribute("data-zoom",$),T.textContent=$?"\u9002\u5408\u7A97\u53E3":"\u539F\u5C3A\u5BF8",T.setAttribute("aria-pressed",String($)),$&&(_.scrollLeft=(_.scrollWidth-_.clientWidth)/2,_.scrollTop=(_.scrollHeight-_.clientHeight)/2)}function K($){if(!Os($)||!l.open)return;let ie=++y,ce=C.find(Ve=>Ve.id===$),L=H(ce?.cameraKey);I="photo",Q("\u6B63\u5728\u8BFB\u53D6\u539F\u56FE",L,"",!0),p.onload=()=>{ie!==y||!l.open||(U===$&&(U=null),O(),u.hidden=!0,d.hidden=!1,l.setAttribute("data-photo",""),l.setAttribute("aria-labelledby","cyCaption"),o("#cyCaption b").textContent=L,o("#cyCaption small").textContent=Qa(p.naturalWidth,p.naturalHeight)+" \xB7 Cycles \xB7 16 \u4F4D PNG",m.href=p.src,m.download="\u7701\u4E39\u4E2D_v7_"+(ce?.cameraKey||"\u81EA\u7531\u89C6\u89D2")+"_"+$.slice(0,8)+".png",Y(!1),d.querySelector("button").focus({preventScroll:!0}))},p.onerror=()=>{ie===y&&l.open&&le("\u539F\u56FE\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u672C\u673A\u670D\u52A1\u548C jobs \u76EE\u5F55\u3002")},p.alt=L+" \xB7 Blender \u6E32\u67D3\u539F\u56FE",p.src="/render/"+$+".png"}async function se(){let $=await Tc("");if(!Array.isArray($.images))throw Error(Ac);C=$.images.filter(ie=>Os(ie.id)),R=Os($.first)?$.first:null,Os($.active)&&$.active!==S&&re($.active),O(),l.open&&j()}function re($){clearTimeout(x),S=$,D="",U=null,O();let ie=++V;async function ce(){let L;try{L=await Tc("/"+$)}catch(Ve){L={state:"error",message:Ve.message}}if(ie===V){if(L.state==="queued"||L.state==="running"){l.open&&I==="progress"&&xe(L.message),x=setTimeout(ce,2500);return}S=null,L.state==="done"?(U=$,await se().catch(()=>{}),l.open&&I==="progress"&&K($)):(D=L.message||"\u65E0\u6CD5\u53D6\u5F97\u672C\u673A\u6E32\u67D3\u8FDB\u5EA6\u3002",l.open&&I==="progress"&&le(D)),O()}}ce()}async function Te($){let ie=++y;B=$,I=$?"first":"check",Q("\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u539F\u56FE","Blender Cycles","",!0),l.open||(n?.release(),n?.resetInput(),l.showModal()),$||(w=py(i,e,s));try{if(await se(),ie!==y||!l.open)return;$?R?K(R):Q("\u6765\u79C0\u697C\u539F\u56FE\u5C1A\u672A\u5C31\u7EEA","\u8BF7\u7A0D\u540E\u518D\u67E5\u770B\u3002","",!1,"\u91CD\u65B0\u68C0\u67E5"):S||N?xe("\u6B63\u5728\u67E5\u8BE2\u8FDB\u5EA6\u2026"):U&&C.some(ce=>ce.id===U)?K(U):(oe(D),D="",O())}catch(ce){ie===y&&l.open&&le(ce.message)}}f.onclick=async()=>{if(N)return;if(I!=="details"||S)return Te(B);N=!0,O(),xe("\u6B63\u5728\u63D0\u4EA4\u5F53\u524D\u89C6\u89D2\u2026");let $=y;try{let ie=await Tc("",w);if(ie.state==="done"&&Os(ie.id))U=ie.id,await se().catch(()=>{}),$===y&&l.open&&K(ie.id);else if(ie.code===409){if(await se(),!S)throw Error(ie.message);$===y&&l.open&&xe("\u5DF2\u6709\u89C6\u89D2\u6B63\u5728\u6E32\u67D3\uFF0C\u5F53\u524D\u89C6\u89D2\u5C1A\u672A\u63D0\u4EA4\u3002")}else if(Os(ie.id)&&["queued","running"].includes(ie.state))$===y&&l.open&&xe(ie.message),re(ie.id);else throw Error(ie.message||"\u672A\u80FD\u542F\u52A8\u672C\u673A\u6E32\u67D3\u3002")}catch(ie){D=ie.message,$===y&&l.open&&le(D)}finally{N=!1,O()}},c.onclick=()=>Te(!1),h.onclick=()=>Te(!0),document.addEventListener("show-original",()=>Te(!0)),p.onclick=T.onclick=()=>Y(!_.hasAttribute("data-zoom"));for(let $ of l.querySelectorAll(".cy-exit"))$.onclick=()=>l.close();l.addEventListener("keydown",$=>$.stopPropagation()),l.addEventListener("click",$=>{$.target===l&&l.close()}),l.addEventListener("close",()=>{++y,I="",p.onload=p.onerror=null,p.removeAttribute("src"),e.focus({preventScroll:!0})});async function te(){try{!document.hidden&&!l.open&&!S&&!N&&await se(),R||setTimeout(te,3e4)}catch{}}te()}function Td(i){let e=new ze,t=new Ct(1,1,{minFilter:Mt,magFilter:Mt,type:tn,samples:Math.min(4,i.capabilities.maxSamples),depthTexture:new Pi(1,1,fn)}),n=new ai,s=new Vn(-1,1,1,-1,0,2),r={hdr:{value:t.texture},zMap:{value:t.depthTexture},size:{value:e},focal:{value:new ze},logFar:{value:1}},a=new $t({uniforms:r,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D hdr,zMap;
    uniform vec2 size,focal;
    uniform float logFar;
    varying vec2 coord;
    vec3 readPoint(vec2 p){
      float z=exp2(texture2D(zMap,p).r*logFar)-1.;
      return vec3((2.*p-1.)*z/focal,-z);
    }
    void main(){
      vec3 c=texture2D(hdr,coord).rgb;
      vec3 P=readPoint(coord);
      float depth=-P.z;
      if(depth<178.){
        vec2 px=1./size;
        vec3 a=readPoint(coord+vec2(px.x,0.))-P,b=P-readPoint(coord-vec2(px.x,0.));
        vec3 d=readPoint(coord+vec2(0.,px.y))-P,e=P-readPoint(coord-vec2(0.,px.y));
        vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(d.z)<abs(e.z)?d:e));
        if(dot(n,P)>0.)n=-n;
        float radius=clamp(.31+depth*.038,.39,2.6);
        float range=clamp(size.y*focal.y*.5*radius/max(.1,depth),4.,clamp(size.y*.059,55.,120.));
        float occlusion=0.;
        float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        vec2 v=vec2(cos(6.283185*seed),sin(6.283185*seed));
        for(int j=0;j<24;j++){
          float k=(float(j)+.55)/24.;
          vec2 ofst=round(v*(1.14+range*k*k));
          vec3 delta=readPoint(coord+ofst*px)-P;
          float r2=dot(delta,delta)+.000001;
          float facing=max(0.,dot(delta,n)*inversesqrt(r2)-.075);
          occlusion+=facing*(1.-smoothstep(.03,1.,r2/(radius*radius)));
          v=mat2(-.73737,.67549,-.67549,-.73737)*v;
        }
        c*=1.-clamp(occlusion*.097,0.,.57)*(1.-smoothstep(78.,178.,depth));
      }
      vec2 edge=coord-.5;
      c*=1.021-.36*dot(edge,edge);
      c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.024);
      gl_FragColor=vec4(max(c,vec3(0.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),l=new ot(new Hn(2,2),a);return l.frustumCulled=!1,n.add(l),function(c,h){i.getDrawingBufferSize(e),(t.width!==e.x||t.height!==e.y)&&t.setSize(e.x,e.y),r.focal.value.set(h.projectionMatrix.elements[0],h.projectionMatrix.elements[5]),r.logFar.value=Math.log2(h.far+1),i.setRenderTarget(t),i.render(c,h);let{calls:u,triangles:d}=i.info.render;return i.setRenderTarget(null),i.render(n,s),{calls:u,triangles:d}}}var Bs=3,Sn=.18,Ad=.34,my=.52,Rd=1.69,Tr=1e-7,Pd=(i,e)=>i+e*65536,Un=new k,Cd=new gt,Rc=new Ne,Id=new Float64Array(18),Ji=new Float64Array(18),Gs=13,Hs=(1<<Gs)-1,Vs=17,Ld=1,Dd=2,Nd=4,Pc=8;function Ud(i,e,t,n,s,r=0){let a=0;for(let l=0;l<e;l++){let o=r+(l+e-1)%e*3,c=r+l*3,h=s?i[c+1]>=n:i[c+1]<=n,u=s?i[o+1]>=n:i[o+1]<=n;if(h!==u){let d=(n-i[o+1])/(i[c+1]-i[o+1]);t[a++]=i[o]+d*(i[c]-i[o]),t[a++]=n,t[a++]=i[o+2]+d*(i[c+2]-i[o+2])}h&&(t[a++]=i[c],t[a++]=i[c+1],t[a++]=i[c+2])}return a/3}function Cc(i,e,t,n,s,r,a){if(t<i[e+11]-Sn||t>i[e+12]+Sn||n<i[e+13]-Sn||n>i[e+14]+Sn||s>=i[e+10]||r<=i[e+9])return!1;let l=Ud(i,3,Id,s,!0,e);if(!l||(l=Ud(Id,l,Ji,r,!1),!l))return!1;let o=1/0,c=0,h=0,u=!1,d=!1;for(let g=0;g<l;g++){let _=g*3,p=(g+1)%l*3,m=Ji[p]-Ji[_],T=Ji[p+2]-Ji[_+2],b=t-Ji[_],A=n-Ji[_+2],C=m*A-T*b;u||(u=C>1e-8),d||(d=C<-1e-8);let R=Math.max(0,Math.min(1,(b*m+A*T)/(m*m+T*T||1))),S=b-m*R,w=A-T*R,I=S*S+w*w;I<o&&(o=I,c=S,h=w)}if(o>Sn*Sn&&(u===d||!i[e+15]))return!1;let f=Math.sqrt(o);return f>1e-6?(a.x=c/f,a.z=h/f):(a.x=0,a.z=0),!0}function Ic(i,e,t,n){if(t<i[e+11]-1e-5||t>i[e+12]+1e-5||n<i[e+13]-1e-5||n>i[e+14]+1e-5)return null;let s=t-i[e],r=n-i[e+2],a=i[e+15],l=(s*(i[e+8]-i[e+2])-r*(i[e+6]-i[e]))*a,o=((i[e+3]-i[e])*r-(i[e+5]-i[e+2])*s)*a;return l<-1e-5||o<-1e-5||l+o>1.00001?null:i[e+1]+l*(i[e+4]-i[e+1])+o*(i[e+7]-i[e+1])}function zd(i){let e=new Map,t=new Map,n=[],s={x:0,z:0},r=[],a=0,l=i.children.some(w=>/总图|教学区|来秀楼/.test(w.userData?.name||w.name)),o=new gt;function c(w,I,y,x,N,U,D=0){let V=Math.floor((I+D)/Bs),B=Math.floor((x+D)/Bs);for(let H=Math.floor((w-D)/Bs);H<=V;H++)for(let O=Math.floor((y-D)/Bs);O<=B;O++){let j=Pd(H,O),Q=e.get(j);Q||(Q={floor:[],wall:[],shell:[],proxy:[]},e.set(j,Q)),Q[N].push(U)}}let h=(w,I)=>e.get(Pd(Math.floor(w/Bs),Math.floor(I/Bs)));function u(w,I){let y=[];if(w.traverse(ce=>{ce.isMesh&&y.push(ce)}),!y.length)return;let x=y[0].geometry.uuid,N=t.get(x);if(!N){let ce=new gt,L=w.matrixWorld.clone().invert(),Ve=I==="tree";for(let Me of y){if(Ve&&Me!==y[0])continue;let fe=Me.geometry;if(Rc.multiplyMatrices(L,Me.matrixWorld),Ve){let Ce=fe.getAttribute("position");for(let Oe=0;Oe<Ce.count;Oe++)Un.fromBufferAttribute(Ce,Oe).applyMatrix4(Rc),Un.y>.4&&Un.y<1.35&&ce.expandByPoint(Un)}else fe.boundingBox||fe.computeBoundingBox(),Cd.copy(fe.boundingBox).applyMatrix4(Rc),ce.union(Cd)}ce.isEmpty()&&ce.set(new k(-.24,0,-.24),new k(.24,1,.24)),N={box:ce},t.set(x,N)}let U=N.box,D=w.matrixWorld.elements,V=(U.min.x+U.max.x)*.5,B=(U.min.z+U.max.z)*.5;Un.set(V,0,B).applyMatrix4(w.matrixWorld);let H=Un.x,O=Un.z,j=Math.hypot(D[0],D[2])||1,Q=Math.hypot(D[8],D[10])||1,oe=D[0]/j,le=D[2]/j,xe=D[8]/Q,Y=D[10]/Q,K=I==="hedge"?.67:I==="car"?.93:1,se=Math.max(.07,(U.max.x-U.min.x)*.5*j*K),re=Math.max(.07,(U.max.z-U.min.z)*.5*Q*K),Te=Math.abs(oe)*se+Math.abs(xe)*re,te=Math.abs(le)*se+Math.abs(Y)*re,$=D[13],ie=$+(I==="tree"?0:U.min.y)*D[5];c(H-Te,H+Te,O-te,O+te,"proxy",{x:H,z:O,ux:oe,uz:le,vx:xe,vz:Y,rx:se,rz:re,lo:ie,hi:I==="tree"?$+3.5*D[5]:$+U.max.y*D[5],round:I!=="car"},Sn)}let d=new Float32Array(65536);function f(w,I){let y=w.geometry,x=y?.attributes.position;if(!x||/Water375845|砚池.*@|@375845/i.test(w.material?.name||""))return;let N=/林下山径|读书长廊 · 拼花卵石/.test(I),U=/林下山径与原山脊/.test(I),D=/锁翠桥|环青桥 · 卵石|学思桥 · (单拱|下沉)/.test(I),V=/总图|田径场|球场｜|岸线与环山水道|池北扶栏与小径|环池步道|禁停黄格/.test(I),B=/^(?:0[1-4] .*｜|06 南苑｜校史陈列室|南门 · 西侧)/.test(I),H=/车库|球场坡道|学思桥/.test(I),O=!D&&!N&&/梯|台阶|横向大阶|短阶|接阶|踏步|四级石阶|银灰砖门架与跨路通廊/.test(I),j=/教室 · 排列课桌椅|^课桌组合/.test(I),Q=j?.011:N||D?1e-6:/窗帘与教室构造/.test(I)?.09:/梯|步|坡道|台阶|挑台|看台|车库/.test(I)?.0036:.018,oe=j||/活动布置 · 塑料凳|折椅 · 共享|连体桌椅|八人桌|自行车|踏板车/.test(I);d.length<x.count*3&&(d=new Float32Array(x.count*3));let le=w.matrixWorld.elements;for(let K=0;K<x.count;K++){let se=x.getX(K),re=x.getY(K),Te=x.getZ(K);d[3*K]=le[0]*se+le[4]*re+le[8]*Te+le[12],d[3*K+1]=le[1]*se+le[5]*re+le[9]*Te+le[13],d[3*K+2]=le[2]*se+le[6]*re+le[10]*Te+le[14]}let xe=y.index?.array,Y=y.index?.count??x.count;for(let K=0;K<Y;K+=3){let se=(xe?xe[K]:K)*3,re=(xe?xe[K+1]:K+1)*3,Te=(xe?xe[K+2]:K+2)*3,te=d[se],$=d[se+1],ie=d[se+2],ce=d[re],L=d[re+1],Ve=d[re+2],Me=d[Te],fe=d[Te+1],Ce=d[Te+2],Oe=Math.min($,L,fe),Le=Math.max($,L,fe);if(l&&!H&&Le<-.15)continue;let P=ce-te,M=L-$,X=Ve-ie,q=Me-te,ae=fe-$,J=Ce-ie,_e=M*J-X*ae,pe=X*q-P*J,be=P*ae-M*q,Be=_e*_e+pe*pe+be*be,he=O&&Le-Oe<2e-4&&pe>.037;if(Be<Q&&!he||j&&pe>-.103)continue;let ye=Math.sqrt(Be),Re=pe/ye,ke=!oe&&(Re>.57||V&&Le<.34&&Re<-.98)&&(N||D||V&&Le<.4||pe>.049||he)&&(!l||H||Oe>=-.15),Ee=B&&Math.abs(Re)>.97&&ye>.065,qe=Math.abs(Re)<.58&&(Le-Oe>.08||ye>.056)||Re<-.58&&ye>.048&&(!l||H||Le>.36);if(!ke&&!qe&&!Ee)continue;let Fe=Math.min(te,ce,Me),Ke=Math.max(te,ce,Me),G=Math.min(ie,Ve,Ce),Se=Math.max(ie,Ve,Ce),Z=a++,ee=(Z&Hs)*Vs;ee||r.push(new Float32Array((Hs+1)*Vs));let ge=r[Z>>Gs];ge[ee]=te,ge[ee+1]=$,ge[ee+2]=ie,ge[ee+3]=ce,ge[ee+4]=L,ge[ee+5]=Ve,ge[ee+6]=Me,ge[ee+7]=fe,ge[ee+8]=Ce,ge[ee+9]=Oe,ge[ee+10]=Le,ge[ee+11]=Fe,ge[ee+12]=Ke,ge[ee+13]=G,ge[ee+14]=Se,ge[ee+15]=Math.abs(pe)>1e-8?-1/pe:0;let ve=N||D&&Le<1.23||Le<.39;ge[ee+16]=(O?Pc:0)|(ve?Ld:0)|(U?Dd:0)|(!B&&!V&&pe>.22?Nd:0),ke&&(c(Fe,Ke,G,Se,"floor",Z),o.expandByPoint(Un.set(Fe,Oe,G)),o.expandByPoint(Un.set(Ke,Le,Se)),ye>3&&(V||!l)&&n.push([(te+ce+Me)/3,(ie+Ve+Ce)/3])),qe&&c(Fe,Ke,G,Se,"wall",Z,Sn),Ee&&c(Fe,Ke,G,Se,"shell",Z)}}for(let w of i.children){let I=w.userData?.name||w.name||"";if(/底景|路缘与山径落叶/.test(I)||w.userData?.plant&&w.userData.part&&!w.userData.part.includes("\u539F\u679D\u5E72\u4E0E\u57FA\u5EA7")||w.userData?.plant&&/^园林写实/.test(I))continue;let y=/^~?car[0-9]/i.test(I)?"car":/^~?hedge|修剪灌木/i.test(I)?"hedge":w.userData?.plant||/^~?(cam[012]|cedar|willow|gold)(?:[.\d_]|$)/i.test(I)?"tree":null;if(y){u(w,y);continue}l&&/^(?:09 街景|实景题字|字 · |铭牌|笔架山 · (?:常青藤|灰筒瓦|棕榈|长廊两侧))|菖蒲芒苇|岸坡低灌|零星荷叶|檐顶校庆|四盏红灯笼|青蓝网格植生|石缝垂藤|浅灰绿池床|金秋落叶|悬吊吸声板|圆形吊灯|常绿乔木/.test(I)||w.traverse(x=>{x.isMesh&&f(x,x.userData?.name||I)})}d=null,t.clear();let g=0;function _(w,I,y,x,N){let U=h(w,I);if(!U)return null;let D=-1/0,V=1/0;g=0;for(let B of U.floor){let H=r[B>>Gs],O=(B&Hs)*Vs,j=H[O+16];if(j&Dd&&H[O+10]>y+1e-4){let le=Ic(H,O,w,I);if(le!==null&&le>y+1e-4)return null}if(H[O+9]>y||H[O+10]<x)continue;let Q=Ic(H,O,w,I);if(Q===null||Q>y+1e-4||Q<x-1e-4)continue;let oe=N===null&&l?j&Ld?-Q:5+Math.abs(Q):Number.isFinite(N)?Math.max(0,Math.abs(Q-N)-.25)-.001*Q:-Q;oe<V?(V=oe,D=Q,g=j):Math.abs(Q-D)<.012&&(g|=j)}return D===-1/0?null:D}let p={x:0,z:0};function m(w,I){if(!(I>0)||!Number.isFinite(I))return 0;let y=h(w.x,w.z);if(!y)return 0;let x=w.y+Rd,N=I;for(let U of y.wall){let D=r[U>>Gs],V=(U&Hs)*Vs;if(D[V+10]<x||D[V+9]>=x+N||!Cc(D,V,w.x,w.z,x-1e-4,x+N,p))continue;let B=0,H=N;for(;H-B>5e-4;){let O=(B+H)*.5;Cc(D,V,w.x,w.z,x-1e-4,x+O,p)?H=O:B=O}if(N=B,!N)break}return N}function T(w,I,y,x=-1/0){let N=h(w,y);if(!N)return!0;s.x=0,s.z=0;let U=I+Ad+.02,D=Math.max(I,x)+Rd;for(let H of N.proxy){if(U>=H.hi||D<=H.lo)continue;let O=w-H.x,j=y-H.z,Q=O*H.ux+j*H.uz,oe=O*H.vx+j*H.vz,le,xe;if(H.round){let K=H.rx+Sn,se=H.rz+Sn;if((Q/K)**2+(oe/se)**2>=1)continue;le=Q/(K*K),xe=oe/(se*se)}else if(le=Q-Math.max(-H.rx,Math.min(H.rx,Q)),xe=oe-Math.max(-H.rz,Math.min(H.rz,oe)),le*le+xe*xe>=Sn*Sn)continue;let Y=Math.hypot(le,xe)||1;return s.x=(le*H.ux+xe*H.vx)/Y,s.z=(le*H.uz+xe*H.vz)/Y,!0}for(let H of N.wall)if(Cc(r[H>>Gs],(H&Hs)*Vs,w,y,U,D,s))return!0;if(I>.38||I<-.15||g&Nd)return!1;let V=0,B=I+.88;for(let H of N.shell){let O=r[H>>Gs],j=(H&Hs)*Vs;if(O[j+9]>B)continue;let Q=Ic(O,j,w+19e-5,y+13e-5);Q!==null&&Q<B&&(V+=O[j+15]>0?1:-1)}return V>0}function b(w,I,y){if(!Number.isFinite(w)||!Number.isFinite(I))return null;let x=Number.isFinite(y)?_(w,I,y+1.65,y-1.65,y):_(w,I,l?10:1/0,l?-1.06:-1/0,null);return x===null||T(w,x,I)?null:x}function A(w,I,y){for(let x=0;x<8;x++){let N=Math.PI*x/4,U=.174*Math.cos(N),D=.174*Math.sin(N);if(R(Un.set(w,I,y),U,D)&&R(Un,U,D))return!0}return!1}function C(w,I,y){if(o.isEmpty())return null;let x=Number.isFinite(y);w=Math.max(o.min.x,Math.min(o.max.x,Number.isFinite(w)?w:0)),I=Math.max(o.min.z,Math.min(o.max.z,Number.isFinite(I)?I:0));let N=null,U=1/0;function D(V,B,H){if(H>=U)return;let O=b(V,B,y);if(O===null)return;let j=H+(x?4*Math.max(0,Math.abs(O-y)-.32)**2:0);j<U&&(!x||A(V,O,B))&&(U=j,N=new k(V,O,B))}D(w,I,0);for(let V=.18;V<=(x?2:24)&&V*V<U;V+=V<1?.18:.46){let B=Math.ceil(2*Math.PI*V/(V<1.4?.2:.48));for(let H=0;H<B;H++){let O=2*Math.PI*H/B;D(w+V*Math.cos(O),I+V*Math.sin(O),V*V)}}if(N||x)return N;for(let[V,B]of n)D(V,B,(w-V)**2+(I-B)**2);return N}function R(w,I,y,x){s.x=0,s.z=0;let N=w.x+I,U=w.z+y,D=_(N,U,w.y+Ad,w.y-my);if(D===null||D<w.y-.065){let V=g,B=!1;for(let H of[0,.007]){let O=.007-H,j=_(N-H,U-O,w.y+.202,w.y-.202),Q=g;if(j===null||!(Q&Pc))continue;let oe=_(N+H,U+O,w.y+.202,w.y-.202);if(!(oe===null||!(g&Pc)||Math.abs(j-oe)>.202)&&!(D!==null&&Math.max(j,oe)<=D+.004)){D=Math.max(j,oe),g|=Q,B=!0;break}}B||(g=V)}if(D===null)for(let V of[0,.045]){let B=.045-V,H=_(N-V,U-B,w.y+.045,w.y-.045);if(H===null)continue;let O=_(N+V,U+B,w.y+.045,w.y-.045);if(O!==null){D=(H+O)*.5;break}}return D===null||T(N,D,U,x)?!1:(w.set(N,D,U),!0)}function S(w,I,y,x=-1/0){if(!w||!Number.isFinite(I)||!Number.isFinite(y))return w;let N=Math.hypot(I,y);if(!Number.isFinite(N)||N<Tr)return w;let U=Math.ceil(N/.19),D=I/U,V=y/U;for(let B=0;B<U;B++){if(R(w,D,V,x))continue;let H=s.x,O=s.z,j=D*H+V*O;if(!(j<0&&Math.hypot(D-H*j,V-O*j)>1e-5&&R(w,D-H*j,V-O*j,x))){if(Math.abs(D)>Math.abs(V)){if(Math.abs(D)>Tr&&R(w,D,0,x)||Math.abs(V)>Tr&&R(w,0,V,x))continue}else if(Math.abs(V)>Tr&&R(w,0,V,x)||Math.abs(D)>Tr&&R(w,D,0,x))continue;break}}return w}return{spawn:C,move:S,heightAt:b,limitLift:m}}var Lc=[["wing76","\u897F\u7AEF\u697C\u7FFC \xB7 \u5F27\u9636\u95E8\u5385\u5230\u4E24\u5EA7\u5317\u68AF\u4E4B\u95F4",[[59.4,232.68,.067],[59.4,227.7,.713],[59.4,225.67,.713],[59.4,223.5,.048],[59.4,217.42,.048],[56.98,217.42,.048],[56.98,215.65,.048]],["P351","P084","V010"],[59.4,227.5,1.95]],["lane76","\u4F53\u80B2\u9986 \xB7 \u770B\u53F0\u80CC\u5DF7\u5357\u53E3\u5230\u5317\u7AEF",[[257.55,190.08,.08],[257.55,131.31,.08]],["P177","P168","P039","P229"],[257.82,181.1,1.64]],["water76","\u5B66\u751F\u98DF\u5802 \xB7 \u5317\u4FA7\u6D17\u624B\u5ECA",[[85.25,104.28,.135],[66.98,104.28,.135]],["V015","CD\xB7bb4271"],[80.33,105.18,1.29]],["dorm76","\u5317\u82D1\u5BBF\u820D \xB7 \u6CBF\u5BBF\u820D\u5357\u7A97\u5411\u897F",[[79.52,104.28,.135],[66.98,104.28,.135]],["P013","P379","V015"],[72.64,99.43,5.18]],["south76","\u6587\u660C\u82D1 \xB7 \u8D70\u4E0A\u897F\u95E8\u9000\u53F0",[-32.45,-29.58,-28.47,-27.5].map((i,e)=>[187.2+i*Math.cos(8.5*Math.PI/180),370.4+i*Math.sin(8.5*Math.PI/180),e<2?.008:.194]),["P251","P335","P201","P266"],[159.8,366.25,1.77]],["southwash76","\u5B66\u751F\u98DF\u5802 \xB7 \u5357\u5ECA\u4E0E\u6392\u6C34\u6C9F",[[67.37,135.13,.353],[85.23,135.13,.353]],["V015"],[72.48,134.01,1.38]],...[114.38,122.23,131.82,137.93].map((i,e)=>["cd76_"+(e+1),"\u6210\u8FBE\u697C \xB7 \u56DB\u5C42\u9732\u53F0\u8FDB\u6559\u5BA4 "+(e+1),[[i,114.36,11.2],[i,116.86,11.148]],["CD\xB7f25aa8","CD\xB798d371","CD\xB7eb1c1d"],[i,116.1,12.48]])];function gy(i){for(let[e,t,n]of Lc)i(e,t,n)}function _y(i){let e=[145,107.84,.068],t=[134.32,107.84,.704];function n(o,c){let h=107.84+o*5.385,u=107.84+o*6.871,d=[e,t,[134.32,h,.704]];for(let _=1;_<=c;_++){let p=_==1?2.587:6.175,m=_==1?4.47:7.88;d.push([130.05,h,p],[130.05,u,p],[134.32,u,m]),_<c&&d.push([134.32,h,m])}let f=[.704,4.47,7.88][c],g=.048+c*3.7;return o<0?d.push([134.32,c?101.2:101.55,f],[136.51,c?101.2:101.55,f],[136.51,100.46,f],[136.51,98.82,g],[133.68,98.82,g+.052],[133.68,96.86,g+.052]):c?d.push([134.67,114.72,f],[134.67,116.73,g],[131.98,116.73,g],[131.98,125.02,g],[138.18,125.02,g],[138.18,126.39,g]):d.push([134.47,114.58,f],[134.47,116.45,f],[131.98,116.45,g],[131.98,125.02,g],[138.18,125.02,g],[138.18,126.39,g]),d}let s=(o,c,h,u)=>{let d=c-h*.7,f=c+h*4.32,g=[[o+.945,d,.1+3.7*u]];for(let _=u;_<4;_++){let p=.1+_*3.7;g.push([o+.945,f,p+1.85],[o-.95,f,p+1.85],[o-.95,d,p+3.7]),_<3&&g.push([o+.945,d,p+3.7])}return g},r=s(132.74,96.16,-1,0),a=s(127.68,118.15,1,2);function l(o){let c=.048+3.7*o;return[[126.73,117.35,c+.052],[130.17,117.35,c+.052],[130.17,124.66,c],[129.369,124.66,c],[129.369,125.19,c],[129.99,125.65,c],[129.99,126.4,c]]}for(let o=0;o<3;o++)i("cd_hn"+(o+1),"\u6210\u8FBE\u697C \xB7 \u4E1C\u95E8\u7ECF\u5317\u95E8\u5385\u68AF\u81F3\u5317\u7FFC"+(o+1)+"\u5C42",n(-1,o)),i("cd_hs"+(o+1),"\u6210\u8FBE\u697C \xB7 \u4E1C\u95E8\u7ECF\u5357\u95E8\u5385\u68AF\u81F3\u5357\u7FFC"+(o+1)+"\u5C42",n(1,o));i("cd_north","\u6210\u8FBE\u697C \xB7 \u4E1C\u95E8\u81F3\u5317\u7FFC\u6298\u68AF\u4E00\u81F3\u4E94\u5C42",[...n(-1,0),...r]),i("cd_south","\u6210\u8FBE\u697C \xB7 \u4E1C\u95E8\u7ECF\u5357\u95E8\u5385\u68AF\u4E0E\u5357\u7FFC\u6298\u68AF\u4E00\u81F3\u4E94\u5C42",[...n(1,2),...l(2).reverse(),...a]);for(let o=0;o<5;o++){let c=.1+o*3.7,h=c-.052,u=o==0?98.82:99.1;i("cd_n"+(o+1),"\u6210\u8FBE\u697C \xB7 \u5317\u7FFC"+(o+1)+"\u5C42\u51FA\u68AF\u53CC\u5411\u6A2A\u5ECA",o==3?[[131.79,96.86,c],[131.79,98.9,c],[133.35,98.9,c],[133.35,101.33,c],[107.6,101.33,c],[138.5,101.33,c]]:[[131.79,96.86,c],[131.79,u,c],[107.6,u,h],[138.5,u,h]]),i("cd_s"+(o+1),"\u6210\u8FBE\u697C \xB7 \u5357\u7FFC"+(o+1)+"\u5C42\u53CC\u5411\u540E\u5ECA",[...o<2?[]:l(o),[107.6,126.4,h],[138.5,126.4,h]]),o===4&&i("cd_n5deck","\u6210\u8FBE\u697C \xB7 \u5317\u7FFC\u4E94\u5C42\u9732\u53F0\u4FA7\u5916\u5ECA",[[127.36,101.33,c],[107.6,101.33,c],[138.5,101.33,c]]),o>=3&&i("cd_sdeck"+(o+1),"\u6210\u8FBE\u697C \xB7 \u5357\u7FFC"+(o+1)+"\u5C42\u9732\u53F0\u4FA7\u5916\u5ECA",[[127.36,114.38,c],[107.6,114.38,c],[138.5,114.38,c]]),o>=3&&i("cd_link"+(o+1),"\u6210\u8FBE\u697C \xB7 "+(o+1)+"\u5C42\u5317\u68AF\u7ECF\u8FDE\u5ECA\u81F3\u5357\u68AF",[[131.79,96.86,c],[131.79,98.9,c],[133.35,98.9,c],[133.35,101.33,c],[127.36,101.33,c],[127.36,117.35,c],[126.73,117.35,c]])}}function yy(i){let e=[],t=[];for(let n=0;n<5;n++){let s=.23+3.84*n,r=n?.089+3.84*n:.511,a=.048+3.76*n,l=s+.015,o=s-.182,c=n+1+"F",h=[93.9,170,s],u=[55.33,205.79,r];if(e.push(h),t.push(u),n<4){let f=s+1.92,g=.089+3.84*(n+1),_=(r+g)*.5;e.push([89.1,170,f],[89.1,168.415,f],[93.9,168.415,s+3.84]),t.push([56.97,205.79,r],[56.97,200.51,_],[58.45,200.51,_],[58.45,205.79,g])}let d=(f,g,_)=>i("dc_"+f+(n+1),"\u5927\u6210\u697C \xB7 "+c+" "+g,_);d("cross","\u5317\u68AF\u81F3\u8DE8\u9662\u5357\u5ECA",[h,[93.9,181.47,s],...n?[[93.9,207.9,s]]:[[93.9,194,.121],[93.09,194,.121],[93.09,207.9,.008]]]),d("northwest","\u5317\u5ECA\u897F\u6BB5",[h,[93.9,181.47,s],[45.2,181.47,o]]),d("northeast","\u5317\u5ECA\u4E1C\u6BB5",[[93.9,181.47,s],[100.8,181.47,o]]),d("balcony","\u5317\u7FFC\u5916\u5ECA",[[45.2,183.45,s],[93.9,183.45,s],[100.8,183.45,s]]),d("wing","\u897F\u7FFC\u5185\u5ECA",[[45.2,206.81,o],[45.2,183.45,s],[54.91,183.45,s]]),d("stair","\u897F\u68AF\u81F3\u5317\u5ECA",[[55.15,206.76,r],u,[55.33,193.25,r],...n?[[54.56,193.25,r],[54.56,187,r],[54.56,183.45,s],[45.2,183.45,s]]:[[58.81,193.25,.145],[58.81,183.45,s],[45.2,183.45,s]]]),d("end","\u897F\u7AEF\u697C\u7FFC\u4E2D\u5ECA\u4E0E\u8FDE\u6865",[[41.2,217.39,a],[78.5,217.39,a],...n?[[79.92,217.39,a],[79.92,218.55,a],[79.92,219.56,l],[79.92,221.15,l],[89.69,221.15,l],[89.69,218.68,l]]:[]])}i("dc_north","\u5927\u6210\u697C \xB7 \u5317\u68AF\u4E00\u81F3\u4E94\u5C42",e),i("dc_west","\u5927\u6210\u697C \xB7 \u897F\u68AF\u4E00\u81F3\u4E94\u5C42",t)}function xy(i){let e=[.155,3.895,7.635,11.268,15.008],t=[.048,3.788,7.528,11.268,15.008];i("wc_main","\u6587\u660C\u697C \xB7 \u897F\u95E8\u3001\u5927\u53F0\u9636\u548C\u4E8C\u5C42\u8F6C\u53F0\u81F3\u4E09\u5C42",[[148.8,252.21,.008],[153.66,252.21,.155],[153.66,249.97,.155],[153.66,244.67,1.175],[153.66,237.59,3.895],[158.9,237.59,3.895],[158.9,248.05,7.635],[158.81,249.97,7.635]]);let n=[[162.58,258.98,e[0]]];for(let s=0;s<5;s++)s>0&&n.push([169.22,258.98,e[s]]),s>0&&s<4&&n.push([169.22,257.92,e[s]],[162.58,257.92,e[s]],[162.58,258.98,e[s]]),i("wc_e"+(s+1),"\u6587\u660C\u697C \xB7 \u6A2A\u7FFC"+(s+1)+"\u5C42\u4E1C\u8D70\u5ECA",[[169.22,258.98,e[s]],[200.8,258.98,t[s]]]),i("wc_n"+(s+1),"\u6587\u660C\u697C \xB7 \u5317\u7FFC"+(s+1)+"\u5C42\u8D70\u5ECA",[[151.8,214.3,t[s]],[151.8,217.4,t[s]],[151.8,s<3?235.8:250.5,t[s]]]),s<3?i("wc_link"+(s+1),"\u6587\u660C\u697C \xB7 \u897F\u5385\u81F3\u5357\u68AF"+(s+1)+"\u5C42",[[158.81,249.97,e[s]],[158.81,258.94,e[s]],[162.58,258.98,e[s]]]):i("wc_corner"+(s+1),"\u6587\u660C\u697C \xB7 \u5317\u7FFC\u8F6C\u89D2\u5230\u5357\u68AF"+(s+1)+"\u5C42",[[151.8,250.5,t[s]],[154.7,250.5,t[s]],[154.7,258.98,t[s]],[162.58,258.98,t[s]],[162.58,257.92,t[s]],[169.22,257.92,t[s]],[169.22,258.98,t[s]]]),s>=2&&i("wc_bridge"+(s+1),"\u6587\u660C\u697C \xB7 \u6765\u79C0\u8FDE\u5ECA\u81F3\u5317\u7FFC"+(s+1)+"\u5C42",[[143.75,s===4?214.8:217.4,[0,0,7.897,11.783,15.735][s]],[151.8,s===4?214.8:217.4,t[s]]]);i("wc_n1_gate","\u6587\u660C\u697C \xB7 \u4E00\u5C42\u5317\u7FFC\u7ECF\u5927\u9636\u4E0B\u901A\u9053\u81F3\u897F\u5385",[[151.8,235.8,.048],[151.8,237.81,.155],[158.9,237.81,.155],[158.9,247.96,.155],[157.16,247.96,.155],[157.16,249.97,.155],[153.66,249.97,.155],[158.81,249.97,.155]]),i("wc_n2_gate","\u6587\u660C\u697C \xB7 \u4E8C\u5C42\u5317\u7FFC\u81F3\u5927\u9636\u8F6C\u53F0",[[151.8,235.8,3.788],[151.8,237.81,3.895],[153.66,237.59,3.895]]),i("wc_south","\u6587\u660C\u697C \xB7 \u5357\u68AF\u4E00\u81F3\u4E94\u5C42",n),i("wc_out4","\u6587\u660C\u697C \xB7 \u56DB\u5C42\u5916\u5ECA",[[149.4,225.33,t[3]],[149.4,246.24,t[3]],[149.4,244.7,t[3]],[151.8,244.7,t[3]]])}function vy(i){let e=kd(201.3,293.45,8.5),t=kd(162.75,306.8,98.5),n=[[122.42,176.5,.155],[122.42,171.1,.626],[122.42,168.2,.048],[124.5,168.2,.048],[124.5,142.51,.048],[122.69,142.51,.048]],s=[[12.6,8.5,.142],[12.6,4.58,.704],[22.09,4.58,.704],[22.09,-.39,.704],[21.16,-.39,.704]];for(let r=0;r<4;r++){let a=.048+4.05*r,l=.704+4.05*r;r<3&&(n.push([122.69,147.3,a+2.025],[121.32,147.3,a+2.025],[121.32,142.51,a+4.05],[122.69,142.51,a+4.05]),s.push([21.16,-5.24,l+2.025],[23.02,-5.24,l+2.025],[23.02,-.39,l+4.05],[21.16,-.39,l+4.05])),i("lib_"+r,"\u56FE\u4E66\u9986 \xB7 "+(r+1)+"\u5C42\u5317\u68AF\u81F3\u5357\u7AEF",[[122.69,142.51,a],[124.5,142.51,a],[124.5,168.2,a]]),i("art_"+r,"\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 "+(r+1)+"\u5C42\u68AF\u5385\u81F3\u5C55\u5ECA",[[21.16,-.39,l],[22.09,-.39,l],[22.09,4.58,l],[-28,4.58,l]].map(e)),i("art_e"+r,"\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 "+(r+1)+"\u5C42\u4E1C\u6BB5",[[22.09,4.58,l],[28,4.58,l]].map(e))}i("lib_main","\u56FE\u4E66\u9986 \xB7 \u5165\u9986\u81F3\u56DB\u5C42",n),i("art_main","\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 \u9662\u5185\u77F3\u9636\u81F3\u56DB\u5C42",s.map(e)),i("eng_main","\u6FC2\u6EAA\u697C \xB7 \u82F1\u8BED\u5F69\u9636\u4E00\u81F3\u4E8C\u5C42",[[8.744,-4.86,1.245],[8.744,-3.31,1.245],[8.744,1.69,3.031435],[10.446,1.69,3.031435],[10.446,-4.86,4.81787],[12.308,-4.86,4.81787],[12.308,-3.2,4.81787]].map(t));for(let r=0;r<2;r++)i("eng_"+r,"\u6FC2\u6EAA\u697C \xB7 "+(r+1)+"\u5C42\u76F4\u7FFC",[[-8.5,-4.86,r?4.81787:1.245],[8.744,-4.86,r?4.81787:1.245],[23.1,-4.86,r?4.81787:1.245]].map(t))}function kd(i,e,t){let n=t*Math.PI/180,s=Math.sin(n),r=Math.cos(n);return([a,l,o])=>[i+a*r-l*s,e+a*s+l*r,o]}function My(i){let e=s=>192.15+(s-95.45)*14.05/49.4,t=(s,r)=>[s,e(s),r],n=[[94,192.15,4.088],t(100.3,4.088),t(109.25,4.088),t(112.9,3.638),t(130.2,3.638),t(136.25,3.638),[141.8,205.14,3.638],[144.25,205.25,3.638],[144.25,208.34,4.085],[144.25,215.74,4.085],[141.94,215.74,4.085],[141.94,218.68,4.085],[136,218.68,4.085]];i("bridge_main","\u5927\u6210\u697C \xB7 \u4E8C\u5C42\u5916\u8FDE\u5ECA\u81F3\u6765\u79C0\u697C\u4E8C\u5C42",n),i("bridge_view","\u5927\u6210\u697C \xB7 \u7EA2\u7EBF\u5E7F\u573A\u770B\u4E8C\u5C42\u5916\u8FDE\u5ECA",[[146.8,201.38,.068],[138.5,201.38,.008],[134,201.13,.121],[126,199.45,.121],[119,197.23,.121],[113,195.43,.121]]),i("bridge_side","\u5927\u6210\u697C \xB7 \u5706\u67F1\u5916\u5ECA\u4E0E\u6865\u4E0B\u901A\u9053",[[137.12,197.13,.008],[123.95,197.04,.121],[119.44,196.62,.121],[119.44,204.5,.121],[114.6,204.5,.121]]),i("bridge_back","\u6765\u79C0\u697C \xB7 \u4E8C\u5C42\u5916\u8FDE\u5ECA\u8FD4\u56DE\u5927\u6210\u697C",n.slice(1,9).reverse().concat([n[0],[94,187.14,4.088]])),i("court_stair","\u5927\u6210\u697C \xB7 \u534A\u5706\u697C\u65C1\u5185\u9662\u6298\u8FD4\u68AF",[[94,189.55,.121],[88.34,189.15,.121],[84.45,189.15,2.1045],[83.5,189.15,2.1045],[83.5,187.14,2.1045],[84.14,187.14,2.1045],[88.05,187.14,4.088],[94,187.14,4.088],[94,192.15,4.088]])}function by(i){i("fw75_arc","\u897F\u7AEF\u697C\u7FFC \xB7 \u53CC\u74F6\u95E8\u524D\u56DB\u7EA7\u5F27\u9636",[[59.4,232.68,.067],[59.4,228.26,.716]]);let e=[.121,4.088,7.929,11.768,15.608],t=93.43;for(let[n,s,r,a]of[[55.75,1,"west","\u4E2D\u90E8"],[69.64,-1,"east","\u4E1C\u6BB5"]]){let l=n+1.23,o=l-s*.615,c=l+s*.615,h=[[o,217.39,.048]];for(let u=0;u<5;u++){let d=.048+u*3.76;u<4&&h.push([o,215.63,d],[o,210.82,d+1.88],[c,210.82,d+1.88],[c,215.63,d+3.76]),i("fw75_"+r+(u+1),"\u897F\u7AEF\u697C\u7FFC \xB7 "+a+"\u68AF\u5385\u81F3\u4E2D\u5ECA "+(u+1)+"F",[[c,215.63,d],[c,217.39,d],[s>0?49.5:76.69,217.39,d]])}h.push([c,217.39,15.088]),i("fw75_"+r,"\u897F\u7AEF\u697C\u7FFC \xB7 "+a+"\u5317\u68AF\u4E00\u81F3\u4E94\u5C42",h)}e.forEach((n,s)=>{let r=s===0?.12:.245+3.84*s,a=s?[[93.9,182.3,r],[93.9,201.38,n],[t,207.81,n]]:[[t,201.38,.121],[t,207.67,.008]];i("north75_"+(s+1),"\u5927\u6210\u697C \xB7 \u8DE8\u9662\u5ECA\u81F3\u6765\u79C0\u697C\u5357\u5916\u5ECA "+(s+1)+"F",[...a,[t,209.52,n],[t,218.68,r],[89.69,218.68,r]])})}function Sy(i){let e=[.23,3.929,7.769,11.609,15.449],t=[[54.56,183.45,.23],[54.56,186.048,.23]];e.forEach((n,s)=>{let r=.23+3.84*s,a=(n+e[s+1])/2,l=[[56.56,186.048,n],[54.56,186.048,n],[54.56,183.45,r],[45.2,183.45,r]];i("dc75_landing"+(s+1),"\u5927\u6210\u697C \xB7 \u897F\u7FFC\u5317\u7AEF\u5854 "+(s+1)+"F \u697C\u68AF\u53E3\u81F3\u5317\u5ECA\u897F\u7AEF",l),s<4&&t.push([55.605,186.048,n],[55.605,189.85,a],[56.56,189.85,a],[56.56,186.048,e[s+1]])}),t.push([54.56,186.048,e[4]],[54.56,183.45,15.59]),i("dc75_tower","\u5927\u6210\u697C \xB7 \u897F\u7FFC\u5317\u7AEF\u5854\u4E00\u81F3\u4E94\u5C42\u8FDE\u7EED\u6298\u8FD4",t)}function wy(i){i("cd75_side1","\u6210\u8FBE\u697C \xB7 \u98DF\u5802\u4FA7\u5C0F\u95E8\u7ECF\u4E00\u5C42\u4FA7\u5ECA\u5230\u95E8\u5385",[[103.65,116.53,.008],[104.69,116.53,.025],[105.73,116.53,.048],[131.98,116.53,.048],[131.98,116.45,.048],[134.47,116.45,.704],[134.47,114.58,.704]]),i("cd75_side2","\u6210\u8FBE\u697C \xB7 \u4E8C\u5C42\u897F\u7A97\u7ECF\u4FA7\u5ECA\u53CA\u63A5\u9636\u81F3\u95E8\u5385",[[107.56,116.53,3.748],[131.98,116.53,3.748],[131.98,116.73,3.748],[134.67,116.73,3.748],[134.67,114.72,4.47]]),i("cd75_side3","\u6210\u8FBE\u697C \xB7 \u4E09\u5C42\u897F\u7A97\u7ECF\u5357\u68AF\u68AF\u5385\u81F3\u95E8\u5385",[[107.56,116.53,7.448],[123.13,116.53,7.448],[124.25,116.53,7.5],[124.25,117.35,7.5],[130.17,117.35,7.5],[130.17,116.53,7.5],[131.98,116.53,7.448],[131.98,116.73,7.448],[134.67,116.73,7.448],[134.67,114.72,7.88]]);for(let t=3;t<5;t++){let n=.1+t*3.7;i("cd75_deck"+(t+1),"\u6210\u8FBE\u697C \xB7 "+(t+1)+"\u5C42\u4ECE\u5317\u7FFC\u897F\u7AEF\u7ECF\u4E2D\u6865\u8F6C\u81F3\u5357\u7FFC\u4E1C\u7AEF",[[107.65,101.33,n],[127.36,101.33,n],[127.36,114.38,n],[138.46,114.38,n]])}}function Ey(i){let e=5.4*Math.PI/180,t=Math.cos(e),n=Math.sin(e),s=(a,l,o=4.74)=>[161.2+t*a-n*l,342.1+n*a+t*l,o],r=[[164.14,330.26,4.81787],s(.06,-12.055,4.81787),s(.06,-10.45),s(0,8.84)];i("east75_dining","\u6FC2\u6EAA\u4E8C\u697C \xB7 \u73BB\u7483\u4E3B\u5ECA\u7ECF\u8F6C\u89D2\u5230\u6587\u660C\u82D1\u88D9\u623F\u95E8\u524D",[...r,s(10.58,8.84),s(10.58,12.89)]),i("east75_turn","\u6587\u660C\u82D1 \xB7 \u68AF\u4E0B\u7ECF\u4E24\u8DD1\u81F3\u6FC2\u6EAA\u697C\u4E8C\u5C42",[s(3.35,12.53,.16),s(7.23,12.53,2.442),s(7.23,10.875,2.442),s(3.22,10.875),s(0,10.875),...r.slice().reverse()]),i("east75_glass5","\u6765\u79C0\u4E94\u5C42 \xB7 \u4E1C\u68AF\u8F6C\u5165\u7F51\u67B6\u4E0B\u7684\u73BB\u7483\u6865\u81F3\u6587\u660C\u697C",[[139.01,218.68,15.605],[142.65,218.68,15.735],[142.65,215.58,15.735],[144.35,215.58,15.735],[144.35,211.37,15.735],[149.005,211.37,15.735],[149.005,214.8,15.735],[151.8,214.8,15.008],[151.8,225.3,15.008]]);for(let a=2;a<5;a++){let l=.048+3.74*a,o=[[143.75,a===4?214.8:217.4,[0,0,7.897,11.783,15.735][a]],[151.8,a===4?214.8:217.4,l],[151.8,a===2?235.8:244.7,l]];a===3&&o.push([149.4,244.7,l],[149.4,225.33,l]),a===4&&o.push([151.8,250.5,l],[154.7,250.5,l],[154.7,258.98,l]),i("east75_wenchang"+a,"\u6587\u660C\u697C \xB7 "+(a+1)+"\u5C42\u8FC7\u8857\u5ECA\u4E1C\u63A5\u5317\u7FFC"+(a===3?"\u53CA\u5706\u67F1\u5916\u5ECA":""),o)}}var Ar=[],Ty=[...Lc.map(i=>i[0]),"north75_2","east75_glass5","fw75_west","fw75_east","fw75_arc","dc75_tower","cd75_side1","east75_dining","east75_turn","bridge_main","bridge_view","bridge_side","bridge_back","court_stair","cd_south","cd_north","dc_west","dc_north","wc_main","wc_south","lib_main","art_main","eng_main"];for(let i of[gy,by,Sy,wy,Ey,My,_y,yy,xy,vy])i((e,t,n)=>{let s=Ty.indexOf(e),[r,a,l]=n[0],o=n.find(([_,p])=>Math.hypot(_-r,p-a)>.2),[c,h,u]=o,d=n.slice(1).reduce((_,[p,m,T],b)=>_+Math.hypot(p-n[b][0],m-n[b][1],T-n[b][2]),0),f={key:"walk73_"+e,title:t,climb:!0,walk73:!0,kind:"\u9010\u5C42\u6B65\u884C \xB7 "+Math.round(d)+" \u7C73 \xB7 \u7EBF\u8DEF\u63A8\u5B9A",refs:[],eye:[r,a,l+1.675],aim:[c,h,u+1.675-.11*Math.hypot(c-r,h-a)],lens:16};e==="bridge_view"&&(f.aim=[112.8,199.1,3.41]),e==="bridge_side"&&(f.aim=[118.1,202.9,3.05]),e==="bridge_back"&&(f.aim=[120,198.91,3.39]),e==="bridge_main"&&(f.aim=[116.2,198.05,4.31]),e==="court_stair"&&(f.aim=[84.44,189.11,2.77]),e.startsWith("bridge_")&&(f.refs=["P214","P397","V003"]),e==="court_stair"&&(f.refs=["P110","P125","P209","P270"]),e.startsWith("north75_")&&(f.refs=["P021","P154","P193","P362","V020"]),(e==="dc75_tower"||e.startsWith("dc75_landing"))&&(f.refs=["P082","P345","V020"]),e.startsWith("cd75_side")&&(f.refs=["V015"]),e==="east75_turn"&&(f.refs=["P161","P054"]),e==="east75_dining"&&(f.refs=["P173","P175","P238","P246"]),(e==="east75_glass5"||e.startsWith("east75_wenchang"))&&(f.refs=["V024"]),e==="fw75_arc"&&(f.refs=["P351","P084","V010"],f.aim=[59.4,227.64,.815]),e.startsWith("fw75_")&&!/\d$/.test(e)&&e!=="fw75_arc"&&(f.aim=[r,212.92,2.38]),e==="east75_glass5"&&(f.aim=[142.58,217.33,17.17]);let g=Lc.find(_=>_[0]===e);g&&(f.refs=g[3],f.aim=g[4]),Ar.push({view:f,ps:n,length:d,priority:s<0?100:s})});Ar.sort((i,e)=>i.priority-e.priority);function Hd(i,e,t,n,s,r){let a=t*Math.PI/180;return[i+n*Math.cos(a)-s*Math.sin(a),e+n*Math.sin(a)+s*Math.cos(a),r]}var Fd=(...i)=>Hd(201.3,293.45,8.5,...i),Od=(...i)=>Hd(162.75,306.8,98.5,...i),Ay=[["cd","\u6210\u8FBE\u697C \xB7 \u5357\u7FFC\u4E94\u5C42\u51FA\u68AF\u53E3","\u897F\u4FA7\u901A\u884C\uFF0C\u4E1C\u4FA7\u8BBE\u680F",[126.73,117.42,16.53],[127.29,121.68,13.84]],["foyer","\u6210\u8FBE\u697C \xB7 \u4E00\u5C42\u95E8\u5385\u4FA7\u95E8","\u95E8\u540E\u8F6C\u5411\u63A5\u9636\u4E3A\u63A8\u5B9A",[134.47,113.85,2.334],[134.47,116.72,1.86]],["lx","\u6765\u79C0\u697C \xB7 \u4E94\u5C42\u8DE8\u697C\u63A5\u9636","\u63A5\u53E3\u4F4D\u7F6E\u53CA\u4E94\u7EA7\u77ED\u9636\u4E3A\u63A8\u5B9A",[148.14,214.8,17.365],[151.66,214.8,15.98]],["west","\u897F\u7AEF\u697C\u7FFC \xB7 \u56DB\u5C42\u8FDE\u6865","\u8DE8\u697C\u8F6C\u53F0\u4E3A\u63A8\u5B9A",[79.92,217.27,12.958],[79.95,221.12,12.46]],["dc","\u5927\u6210\u697C \xB7 \u5317\u7FFC\u56DB\u5C42\u4E0A\u884C","\u8E0F\u9762\u4E0E\u659C\u677F\u63A5\u7F1D",[93.9,170,13.38],[88.96,170,14.24]],["wc","\u6587\u660C\u697C \xB7 \u56DB\u5C42\u8F6C\u89D2\u6559\u5BA4","\u8C03\u6574\u684C\u6905\u6392\u5E03\uFF0C\u4FDD\u7559\u5EA7\u4F4D",[153.7,244.49,12.898],[157.34,248.85,12.04]],["wstairs","\u6587\u660C\u697C \xB7 \u897F\u5385\u56DB\u5C42\u5357\u4FA7","\u8865\u5145\u68AF\u4F4D\u4E0E\u8D70\u5411\u4E3A\u63A8\u5B9A",[162.57,258.98,12.898],[168.63,258.98,16.42]],["lib","\u56FE\u4E66\u9986 \xB7 \u9996\u5C42\u5185\u95E8\u63A5\u9636","\u697C\u4F53\u5F52\u5C5E\u4E0E\u5BA4\u5185\u683C\u5C40\u4E3A\u63A8\u5B9A",[122.42,171.43,2.256],[122.42,168.18,1.03]],["art","\u97F3\u7F8E\u6559\u5B66\u7FFC \xB7 \u4E8C\u5C42\u6298\u8FD4\u68AF","\u68AF\u4F4D\u4E0E\u95E8\u4F4D\u4E3A\u63A8\u5B9A",Fd(21.16,.35,6.384),Fd(21.16,-5.2,7.73)],["english","\u6FC2\u6EAA\u697C \xB7 \u82F1\u8BED\u6559\u5BA4\u65C1\u7684\u697C\u68AF","\u76F4\u7FFC\u65B9\u4F4D\u4E3A\u63A8\u5B9A",Od(10.446,1.69,4.661),Od(10.446,-2.91,5.37)]].map(([i,e,t,n,s])=>({key:"verify_"+i,title:e+"\uFF08"+t+"\uFF09",kind:"\u6559\u5B66\u697C\u6838\u9A8C",eye:n,aim:s,lens:16,refs:[],review:!0})),Ui=[[132.04,225.045,.124],[130.16,225.045,.143],[123.012,225.045,1.437],[123.012,222.817,1.437],[129.94,222.817,2.589],[136,222.817,4.07],[136,218.68,4.085],[142.102,218.68,4.085],[142.102,215.872,4.085],[141.495,215.872,4.085]];for(let i=1;i<4;i++){let e=[.746,4.085,7.897,11.783,15.735],t=(e[i]+e[i+1])/2,n=e[i+1];Ui.push([141.495,211.066,t],[142.65,211.066,t],[142.65,215.872,n]),i<3&&Ui.push([141.495,215.872,n])}Ui.push([142.65,218.68,15.735],[139.01,218.68,15.605]);var to=[[88.82,218.316,.12]],Bd=[.12,4.085,7.925,11.765,15.605];for(let i=0;i<4;i++){let e=Bd[i+1],t=(Bd[i]+e)*.5-(i?.015:.0075);to.push([83.407,218.316,t],[83.407,219.18,t],[88.82,219.18,e],[88.82,218.316,e])}to.push([83.38,218.316,17.09],[83.38,218.995,17.09]);var Vd=[[141.533,220.53,.068],[141.495,215.872,.746],[141.495,211.066,2.4155],[142.65,211.066,2.4155],[142.65,215.872,4.085],...Ui.slice(9)],no={...Object.fromEntries(Ar.map(({view:i,ps:e})=>[i.key,e])),lx72_start:Ui,lx72_west1:to,lx72_east1:Vd},Ry=[["start","\u95E8\u53E3\u5927\u697C\u68AF",0,[125,225.045,2.06]],["turn","\u5927\u9636\u6298\u8FD4\u5E73\u53F0",3,[132,222.817,4.7]],["arrival","\u4E8C\u5C42\u5165\u53E3",5,[136,218.68,5.32]],["east1","\u4E00\u5C42\u4E1C\u4FA7\u77ED\u9636",Vd[0],[141.495,215.872,2.04]],["east","\u4E8C\u5C42\u4E1C\u68AF",9,[141.495,211.066,6.52]],["three","\u4E09\u5C42\u4E1C\u68AF",13,[141.495,211.066,10.32]],["four","\u56DB\u5C42\u4E1C\u68AF",17,[141.495,211.066,14.22]],["top","\u4E94\u5C42\u4E1C\u68AF\u51FA\u53E3",20,[142.65,218.68,17.07]],["west1","\u4E00\u5C42\u897F\u68AF",to[0],[84,218.316,2.36]],["west","\u4E8C\u5C42\u897F\u68AF",[88.82,218.316,4.085],[84,218.316,6.37]],["roof","\u4E94\u5C42\u897F\u4FA7\u4E0A\u5E73\u53F0",[88.82,218.316,15.605],[84,218.316,18.04]]].map(([i,e,t,n])=>{let[s,r,a]=Array.isArray(t)?t:Ui[t];return{key:"lx72_"+i,title:"\u6765\u79C0\u697C \xB7 "+e,kind:"\u6765\u79C0\u697C\u4E0A\u884C \xB7 \u8DEF\u7EBF\u53CA\u5C3A\u5BF8\u63A8\u5B9A",refs:[],climb:!0,eye:[s,r,a+1.675],aim:n,lens:16}}),mt=i=>document.getElementById(i),di=(i,e,t)=>{let n=document.createElement(i);return n.className=e,t&&(n.textContent=t),n},Py=/^(?:gym7_|dc7_|lx7_|w[cy]_\w+7$)/,Gd=[["\u5149\u5F71\u7CBE\u4FEE",/^air77_lit_/],["\u822A\u62CD\u6838\u9A8C",/^air77_/],["\u9010\u5C42\u6B65\u884C",/^walk73_/],["\u6765\u79C0\u697C\u4E0A\u884C",/^lx72_/],["\u6559\u5B66\u697C\u6838\u9A8C",/^verify_/],["\u6765\u79C0\u697C",/^(?:lx7_|laixiu_|lx_(?:shelf|pass|end)|reading_|west_bell|tiles$|f000240)/],["\u6210\u8FBE\u697C",/^(?:cd|chengda|canteen$|theatre$|court$|truss$)/],["\u5927\u6210\u697C",/^(?:dc|north_|xu_)/],["\u6587\u660C\u697C",/^(?:wenchang|wc_(?!turn)|hall_(?:wenchang|laixiu))/],["\u6587\u660C\u82D1",/^(?:wy_|wc_turn|f000216)/],["\u4F53\u80B2\u9986\u4E0E\u7403\u573A",/^(?:gym|pingpong|trackside|grandstand|canopy|backboard|hall_swim)/],["\u5BBF\u820D\u533A",/^(?:dorm_|east_)/],["\u6FC2\u6EAA\u697C\u4E0E\u97F3\u7F8E\u697C",/^(?:art_|lx_|curve$|f000264)/],["\u56FE\u4E66\u9986\u4E0E\u6821\u53F2\u9986",/^(?:library|archive_|notice_|square_)/],["\u5B9E\u9A8C\u6559\u5B66\u533A",/^west_/],["\u5B66\u751F\u98DF\u5802",/^dining_/],["\u781A\u6C60\u4E0E\u7B14\u67B6\u5C71",/^(?:stele|stone|pond|vine_walk|beast|steps|sign|gallery|hill_|f000144)/],["\u5357\u95E8\u4E0E\u5357\u82D1",/^(?:gate|plaza_|xuesi|sunken|f0000|f0001)/]];function Wd(i){return i.normalize("NFKC").toLowerCase().replace(/[\s·]/g,"").replace(/([1-9])(?:层|楼|f)/g,(e,t)=>"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[+t-1]+"\u5C42").replace(/([一二三四五六七八九])楼/g,"$1\u5C42").replace(/首层/g,"\u4E00\u5C42")}function Cy(i){let e=i.title.replace(/（[^）]+）$/,""),t=i.title.match(/（([^）]+)）$/)?.[1],n=i.walk73?i.kind.slice(7):t||(/推定|示意|推演|待核/.test(i.kind)?i.kind.split(" \xB7 ").pop():""),s=Gd.find(([,l])=>l.test(i.key))?.[0]||"\u6821\u56ED\u5176\u4ED6\u533A\u57DF",r=Py.test(i.key),a=Wd([i.title,s,i.key,i.kind,...i.refs,r?"v7":""].join(" "));return{view:i,title:e,group:s,recent:r,note:n,terms:a}}function Xd({views:i,position:e,choose:t,close:n}){i=[...i,...Ay,...Ry,...Ar.map(C=>C.view),...Ja];let s=i.map(Cy),r=mt("shotSearch"),a=mt("shotGroup"),l=mt("shotList"),o=mt("shotPin"),c=null,h=s,u=s,d=new Map;for(let C of s)d.set(C.group,(d.get(C.group)||0)+1);let f=s.filter(C=>C.recent).length;a.add(new Option("\u5168\u90E8\u533A\u57DF","")),f&&a.add(new Option("v7 \u5B9E\u62CD \xB7 "+f,"v7"));for(let[C]of[...Gd,["\u6821\u56ED\u5176\u4ED6\u533A\u57DF"]])d.has(C)&&a.add(new Option(C+" \xB7 "+d.get(C),C));function g(C){o.hidden=!C,C&&(e(C.view.eye[0],C.view.eye[1],o),o.title=C.view.title)}function _(C){C&&(u=h.length>1?h:s,t(C.view))}for(let C of s){let{view:R,title:S,note:w,recent:I}=C,y=di("button","shotRow");y.dataset.key=R.key,y.title=[R.title,R.kind,R.refs.join(" ")].filter(Boolean).join(`
`);let x=di("span","shotName",S),N=di("span","shotMeta");R.air77&&N.append(di("b","newShot",R.light78?"v7.8":"v7.7")),R.review&&N.append(di("b","newShot","v7.1")),I&&N.append(di("b","newShot","v7"));let U=R.refs.join("  ");U&&N.append(di("span","shotRefs",U)),w&&N.append(di("span","shotNote",w)),!U&&!w&&N.append(di("span","shotRefs",R.kind)),y.append(x,N),y.onclick=()=>_(C),y.onmouseenter=y.onfocus=()=>g(C),y.onkeydown=D=>{let V=D.key==="ArrowDown"?1:D.key==="ArrowUp"?-1:0;if(!V)return;D.preventDefault();let B=h.indexOf(C)+V;B<0?r.focus():h[B]?.button.focus()},C.button=y,l.append(y)}function p(C=!1){let R=a.value,S=r.value.trim().split(/\s+/).map(Wd);h=[];for(let I of s){let y=(!R||(R==="v7"?I.recent:I.group===R))&&S.every(x=>I.terms.includes(x));I.button.hidden=!y,I.button.setAttribute("aria-current",String(I===c)),y&&h.push(I)}mt("shotCount").textContent=h.length+(R==="\u9010\u5C42\u6B65\u884C"?" \u6761\u8DEF\u7EBF":" \u4E2A\u673A\u4F4D"),mt("shotEmpty").hidden=!!h.length;let w=C&&h.includes(c)?c:h[0];l.scrollTop=w?.button.offsetTop||0,g(w)}r.addEventListener("input",()=>p()),a.onchange=()=>p(),r.onkeydown=C=>{C.isComposing||C.keyCode===229||(C.key==="Enter"&&(C.preventDefault(),_(h[0])),C.key==="ArrowDown"&&(C.preventDefault(),h[0]?.button.focus()))},mt("shotReset").onclick=()=>{a.value=r.value="",p(),r.focus()};function m(C,R=!0){mt("atlas").classList.toggle("shotMode",C),mt("tabShots").setAttribute("aria-pressed",String(C)),mt("tabMap").setAttribute("aria-pressed",String(!C)),mt("shotPanel").hidden=!C,mt("mapStops").hidden=C,C?(p(!0),R&&matchMedia("(pointer: fine)").matches?r.focus({preventScroll:!0}):R&&mt("tabShots").focus({preventScroll:!0})):(o.hidden=!0,R&&mt("tabMap").focus({preventScroll:!0}))}mt("tabMap").onclick=()=>m(!1),mt("tabShots").onclick=()=>m(!0),mt("mapClose").onclick=n;function T(C){if(c=s.find(I=>I.view===C)||null,mt("shotBar").hidden=!c,!c)return;C.climb&&(u===s||!u.includes(c))&&(u=s.filter(I=>I.view.climb&&!!I.view.walk73==!!C.walk73)),C.review&&(u===s||!u.includes(c))&&(u=s.filter(I=>I.view.review)),u.includes(c)||(u=s);let{title:R,note:S}=c;mt("shotCaption").textContent=R,mt("shotName").title=[C.title,C.kind,C.refs.join(" ")].join(`
`);let w=C.refs.slice(0,2).join("  ");mt("shotDetails").textContent=[w,S||(w?"":C.kind)].filter(Boolean).join(" \xB7 "),mt("shotPrev").disabled=mt("shotNext").disabled=u.length<2}function b(C){!c||u.length<2||t(u[(u.indexOf(c)+C+u.length)%u.length].view)}mt("shotPrev").onclick=()=>b(-1),mt("shotNext").onclick=()=>b(1);function A(C){let R=C.toLowerCase();return i.find(S=>S.key.toLowerCase()===R)||i.find(S=>S.refs.some(w=>w.toLowerCase()===R))}return{changeTab:m,step:b,show:T,find:A}}var nt=i=>document.getElementById(i),nn=pt.clamp,Iy=pt.degToRad,qd=matchMedia("(prefers-reduced-motion: reduce)"),Ly=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,Qi=[["\u65B0\u6C11\u897F\u8DEF \xB7 \u5357\u95E8",120.88,393.1,124.27,370.8,.143],["\u4E07\u91CC\u6F84\u6F88\u574A",115.9,341.6,93.6,337,.077],["\u7B14\u67B6\u5C71",80.1,253.1,79,274,.27],["\u781A\u6C60 \xB7 \u53CC\u6865",83.3,239.3,97.65,246.3,-.045],["\u6765\u79C0\u697C",147.1,239.7,132.9,214.1,.205],["\u64CD\u573A\u4E0E\u949F\u697C",193.1,175.3,139.3,154.7,.07],["\u56FD\u9645\u90E8",133.55,304.5,162.8,306.6,.143],["\u6821\u53F2\u9648\u5217\u5BA4",58.5,168.7,57.1,150.6,.064],["\u5317\u82D1 \xB7 \u5B66\u751F\u98DF\u5802",106.3,119.35,89.1,119.7,.218],["\u4E1C\u533A \xB7 \u4F53\u80B2\u9986",222.2,165,277.5,159.7,.094],["\u5317\u95E8\u5185",143.5,67,143.5,45,.036],["\u5927\u6210\u697C \xB7 \u4E2D\u5EAD",71.1,204.27,55.9,187.8,.39],["\u7BEE\u7403\u573A",220.8,266.9,233,247,.045],["\u5B54\u5B50\u50CF",77.6,334.2,64.6,332.68,.103]];function Dy(i,e){return e>366&&i<154?"\u65B0\u6C11\u897F\u8DEF \xB7 \u5357\u95E8":i>277&&e<138?"\u4E1C\u5BBF\u820D":i<106&&e>55&&e<105||i<53&&e>=105&&e<122?"\u5BBF\u820D\u533A":i>108&&i<146&&e>87&&e<119?"\u6210\u8FBE\u697C":i>143&&i<199&&e>222&&e<273?"\u6587\u660C\u697C":i>152&&i<176&&e>307&&e<341?"\u6FC2\u6EAA\u697C":i>172&&i<223&&e>287&&e<329?"\u97F3\u7F8E\u6559\u5B66\u533A":i>=99&&i<139&&e>=165&&e<202?"\u56FE\u4E66\u9986":i>=82.96&&i<91&&e>=217.76&&e<219.78?"\u6765\u79C0\u697C":i<91&&e>=210&&e<240?"\u5B9E\u9A8C\u6559\u5B66\u533A":i>252&&e<196?"\u4F53\u80B2\u9986":i>202&&e>232&&e<287||i>251&&e>=196&&e<=232?"\u7BEE\u7403\u573A":i>220&&e>141&&e<182?"\u4F53\u80B2\u9986\u770B\u53F0":i>=159&&e<232?"\u7530\u5F84\u573A":i>150&&e>=342?"\u6587\u660C\u82D1":i>145&&e>279?"\u56FD\u9645\u90E8":i<122&&e>=320?"\u5B54\u5B50\u5E7F\u573A":i<128&&e>233&&e<320?Math.abs(e-246)<5.7&&Math.abs(i-80.12)<2.5?"\u9501\u7FE0\u6865":Math.abs(e-246)<5.7&&Math.abs(i-97.65)<2.5?"\u73AF\u9752\u6865":i>29&&i<102&&e>255&&e<299?"\u7B14\u67B6\u5C71":"\u781A\u6C60":e>286&&e<321&&i>135?"\u56FD\u9645\u90E8":e>265&&i<146?"\u5357\u95E8\u6797\u836B\u9053":e<78?i<139?"\u5317\u82D1":"\u5317\u95E8":e<139&&i<118?"\u5B66\u751F\u98DF\u5802":e<166&&i<99||e<175&&i<80?"\u6821\u53F2\u9648\u5217\u5BA4":e<175?"\u4E34\u64CD\u573A\u949F\u697C":e<208&&i<110?"\u5927\u6210\u697C":e<253&&i<151?"\u6765\u79C0\u697C":"\u6821\u56ED\u4E3B\u8DEF"}var Ny=["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space","KeyE","KeyQ"];function Yd({cam:i,canvas:e,controls:t,invalidate:n,leave:s,light:r,views:a=[]}){let l=new Set,o=new k,c=new k,h=new ze,u=nt("mapimage"),d=nt("radar"),f=nt("mapdata").textContent.trim();u.src=d.src="data:image/jpeg;base64,"+f,nt("mapdata").remove();let g=nt("atlas"),_=nt("nub"),p=nt("stick"),m=nt("player"),T=nt("direction"),b=new ze,A=null,C=null,R=0,S=[0,0],w="",I=0,y=0,x=0,N=0,U=0,D=0,V=0,B=0,H=!1,O=null,j=!1,Q=!1,oe=!1,le=null,xe=!1,Y=0,K=!1,se=!0,re,Te,te,$=null,ie=NaN,ce=NaN,L=NaN,Ve=-1/0,Me=!1,fe=null,Ce=!1,Oe=1/0,Le=1.675,P=new Set,M=Xd({views:a,position:Nt,choose:yn,close:()=>ve(!1)});Ly&&document.body.classList.add("touch");let X=matchMedia("(pointer: coarse)"),q=v=>l.has(v)?1:0,ae=nt("ascend"),J=Ui,_e=0,pe=0,be="",Be=!1;function he(v){if(!v||Me)return!1;let[z,W,F]=v[v.length-1];return Math.hypot(o.x+150-z,o.z+213-W,o.y-F)<.05}function ye(){let v=no[fe?.key]?.[0],z=v&&Math.hypot(o.x+150-v[0],o.z+213-v[1],o.y-v[2])<1.8,W=fe?.key==="lx72_west1",F=J[_e]?.[2],ne=F>16?"\u9876\u53F0":F>11.81?"\u4E94\u697C":F>7.94?"\u56DB\u697C":F>4.1?"\u4E09\u697C":"\u4E8C\u697C",ue=no[fe?.key],de=he(ue),me=_e&&(fe.walk73||Be)?(Be?"\u8FD4\u7A0B ":"\u6B65\u884C ")+_e+"/"+(J.length-1)+" \xB7 \u505C\u6B62\u8DDF\u8D70":!_e&&de?"\u6CBF\u539F\u8DEF\u8FD4\u56DE":z&&fe.walk73&&!_e&&!Me?"\u5F00\u59CB\u6B65\u884C \xB7 "+fe.kind.split(" \xB7 ")[1]:_e?"\u524D\u5F80"+ne+" \xB7 \u505C\u6B62\u8DDF\u8D70":z?W?"\u6CBF\u897F\u68AF\u8D70\u5230\u9876\u53F0":fe.key==="lx72_east1"?"\u6CBF\u4E1C\u68AF\u8D70\u5230\u4E94\u697C":"\u6CBF\u697C\u68AF\u8D70\u5230\u4E94\u697C":"";me!==be&&(be=me,ae.hidden=!me,ae.setAttribute("aria-pressed",String(!!_e)),ae.textContent=me)}function Re(){_e&&(_e=0,pe=0,h.set(0,0),ye(),_i(!0),n())}ae.onclick=()=>{if(_e){Re();return}if(!(!H||j||!O)&&(J=no[fe?.key],!!J)){if(Be=he(J),Be?J=J.slice().reverse():yn(fe),Me){G("\u8BF7\u5148\u843D\u5230\u5165\u53E3\u5E73\u53F0\u3002");return}nt("notice").hidden=!0,le=null,_e=1,pe=0,_i(),n()}};function ke(v){let[z,W,F]=J[_e],ne=z-150-o.x,ue=W-213-o.z,de=Math.hypot(ne,ue),me=et=>Math.atan2(Math.sin(et),Math.cos(et));if(de<.006){if(Math.abs(o.y-F)>.045){Re(),G("\u843D\u811A\u9AD8\u5EA6\u5F02\u5E38\uFF0C\u8DDF\u8D70\u5DF2\u505C\u6B62\u3002");return}if(_e===J.length-1){let[et,Ge,Pe]=J[_e-1],wt=me(Math.atan2(z-et,W-Ge)-y);if(h.set(0,0),x+=((Pe<F-.1?-.32:-.12)-x)*(1-Math.exp(-4*v)),Math.abs(wt)>.025){y+=nn(wt,-v*1.95,v*1.95);return}Re(),G(Be?"\u5DF2\u6B65\u884C\u8FD4\u56DE\u8D77\u70B9\u3002":fe.walk73?"\u5DF2\u5230\u8FBE\u7EC8\u70B9\uFF0C\u53EF\u6CBF\u539F\u8DEF\u8FD4\u56DE\u3002":fe.key==="lx72_west1"?"\u5DF2\u5230\u897F\u4FA7\u9876\u53F0\uFF0C\u6309 R \u56DE\u5230\u8D77\u70B9\u3002":"\u5DF2\u5230\u6765\u79C0\u697C\u4E94\u5C42\uFF0C\u6309 R \u56DE\u5230\u8D77\u70B9\u3002");return}_e++,pe=0,h.set(0,0),ye();return}let Ie=Math.atan2(-ne,-ue),De=Ie,Ae=F>o.y+.1?.085:F<o.y-.1?-.34:-.13,Xe=J[_e+1];if(Xe&&de<1.4){let et=me(Math.atan2(z-Xe[0],W-Xe[1])-Ie),Ge=nn(1-de/1.4,0,1),Pe=Ge*Ge*(3-2*Ge);De+=nn(et,-1.45,1.45)*Pe,Ae+=((Xe[2]>F+.1?.085:Xe[2]<F-.1?-.34:-.13)-Ae)*Pe}let st=me(De-y);y+=nn(st,-v*2.15,v*2.15),x+=(Ae-x)*(1-Math.exp(-4*v));let rt=Math.min(de/v,1.62*nn(1.4-Math.abs(st)*1.6,0,1));h.set(ne*rt/de,ue*rt/de)}function Ee(){Re(),l.clear(),P.clear(),h.set(0,0),b.set(0,0),A=null,C=null,_.style.transform="",le=null}function qe(v){H=v,t.enabled=!H,document.body.classList.toggle("walk",H),Ot(),H?(e.focus({preventScroll:!0}),le=null,i.near=.047,i.far=5400,Fe()):(Ke(),ve(!1),Ee()),n()}function Fe(){$=null,H&&(i.fov=fe?.lens>0?pt.radToDeg(2*Math.atan(18/(fe.lens*Math.max(1,i.aspect)))):pt.clamp(pt.radToDeg(2*Math.atan(Math.tan(Iy(40))/i.aspect)),53,85),i.updateProjectionMatrix())}function Ke(){document.pointerLockElement===e&&document.exitPointerLock&&document.exitPointerLock(),document.body.classList.remove("locked")}function G(v){let z=nt("notice");z.textContent=v,z.hidden=!1,clearTimeout(te),te=setTimeout(()=>z.hidden=!0,2800)}function Se(){if(!(!H||j||X.matches||oe||document.pointerLockElement===e)){if(!e.requestPointerLock){G("\u6309\u4F4F\u9F20\u6807\u5DE6\u952E\u62D6\u52A8\u89C6\u89D2");return}oe=!0;try{let v=e.requestPointerLock();v?.catch&&v.catch(()=>{oe=!1,G("\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u89C6\u89D2\uFF0C\u4E5F\u53EF\u7528\u65B9\u5411\u952E\u8F6C\u8EAB")})}catch{oe=!1,G("\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u89C6\u89D2")}}}document.addEventListener("pointerlockchange",()=>{oe=!1;let v=document.pointerLockElement===e;document.body.classList.toggle("locked",v),!v&&Q&&Ee(),v&&(!H||j)&&Ke(),Q=v,C=null,H&&!j&&Zs()&&n()}),document.addEventListener("pointerlockerror",()=>{oe=!1,G("\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u89C6\u89D2\uFF0C\u4E5F\u53EF\u7528\u65B9\u5411\u952E\u8F6C\u8EAB")});function Z(v,z,W,F=.00205){!z&&!W||(Re(),le!==null&&v.timeStamp-le>=8&&An(v.timeStamp),y-=z*F,x=nn(x-W*F,-1.566,1.566),n())}document.addEventListener("mousemove",v=>{H&&!j&&document.pointerLockElement===e&&Z(v,v.movementX,v.movementY)}),e.addEventListener("pointerdown",v=>{!H||j||document.pointerLockElement===e||v.button!==0||C||(C={id:v.pointerId,x:v.clientX,y:v.clientY},S=[v.clientX,v.clientY],e.setPointerCapture(v.pointerId),R=performance.now())}),e.addEventListener("pointermove",v=>{!H||j||v.pointerId!==C?.id||document.pointerLockElement||(Z(v,v.clientX-C.x,v.clientY-C.y,v.pointerType==="touch"?.0046:.0037),C.x=v.clientX,C.y=v.clientY)}),e.addEventListener("pointerup",v=>{v.pointerId===C?.id&&(C=null,v.pointerType==="mouse"&&performance.now()-R<400&&Math.hypot(v.clientX-S[0],v.clientY-S[1])<5&&Se())}),e.addEventListener("pointercancel",v=>{v.pointerId===C?.id&&(C=null)});function ee(v){if(A!==v.pointerId)return;Re(),(le===null||v.timeStamp-le>=8)&&An(v.timeStamp);let z=$??($=p.getBoundingClientRect()),W=z.width*.34;b.set((v.clientX-z.x-z.width/2)/W,(v.clientY-z.y-z.height/2)/W).clampLength(0,1),_.style.transform="translate("+b.x*W+"px,"+b.y*W+"px)",n()}p.addEventListener("pointerdown",v=>{$=null,A=v.pointerId,p.setPointerCapture(A),ee(v)}),p.addEventListener("pointermove",ee);for(let v of["pointerup","pointercancel","lostpointercapture"])p.addEventListener(v,z=>{z.pointerId===A&&(An(z.timeStamp),A=null,b.set(0,0),_.style.transform="",n())});function ge(v){Re(),!Me&&N===0&&U===0&&(An(v.timeStamp),U=3.86,n())}nt("jump").onclick=ge;for(let v of["rise","sink"]){let z=nt(v);z.onpointerdown=W=>{z.setPointerCapture(W.pointerId),An(W.timeStamp),P.add(v),n()};for(let W of["pointerup","pointercancel","lostpointercapture"])z.addEventListener(W,F=>{P.has(v)&&(An(F.timeStamp),P.delete(v),n())})}function ve(v,z=!1){v&&!H||(j=v,g.hidden=!v,Ee(),v?(Ke(),M.changeTab(z)):H&&(e.focus({preventScroll:!0}),Zs()&&n()))}function je(){!H&&O&&nt("walk").click()}function _t(){je(),H&&ve(!0,!0)}nt("mapButton").onclick=()=>ve(!0),nt("shotsButton").onclick=_t,nt("shotName").onclick=_t,g.addEventListener("click",v=>{v.target===g&&ve(!1)});function Nt(v,z,W){W.style.left=nn(50+(v-150)/3.75,2,98)+"%",W.style.top=nn(50+(z-218)/4.6875,2,98)+"%"}let Je=[];for(let v=0;v<Qi.length;v++){let[z,W,F]=Qi[v],ne=String(v+1).padStart(2,"0"),ue=document.createElement("button"),de=document.createElement("button");ue.innerHTML="<span>"+ne+"</span>"+z,de.textContent=ne,de.title=z,de.setAttribute("aria-label",z),de.className="mapPin";let me={2:[71,274],3:[94,245],5:[188,161],7:[57,153],9:[270,156],11:[67,192]}[v];Nt(...me||[W,F],de),ue.onclick=de.onclick=()=>Tn(v),nt("stops").append(ue),nt("mapbody").append(de),Je.push([ue,de])}function Ot(){nt("walk").setAttribute("aria-pressed",String(H&&!Me)),nt("fly").setAttribute("aria-pressed",String(H&&Me)),nt("orbit").setAttribute("aria-pressed",String(!H)),document.body.classList.toggle("flying",H&&Me),e.dataset.flying=String(H&&Me)}function an(v,z=null){_e=0,clearTimeout(te),nt("notice").hidden=!0,K=!0,Me=v,fe=z,V=o.y,N=U=D=B=I=0,Oe=1/0,e.dataset.shot=z?.key||"",M.show(fe),Ot(),Fe(),ve(!1),_i(),n()}function gi(v){if(!(!H||j||!O||Me===v)){if(v)o.y=V+N;else{let z=O.spawn(o.x,o.z,o.y);if(!z||Math.abs(z.y-o.y)>1.65||Math.hypot(z.x-o.x,z.z-o.z)>2){G("\u9644\u8FD1\u6CA1\u6709\u53EF\u6B65\u884C\u7684\u697C\u9762\uFF0C\u8BF7\u98DE\u8FD1\u5730\u9762\uFF0C\u6216\u6309 M \u9009\u62E9\u843D\u811A\u70B9\u3002");return}o.copy(z)}an(v,fe)}}nt("walk").addEventListener("click",v=>{H?gi(!1):O&&v.isTrusted&&(Ce=!0)}),nt("fly").onclick=()=>{je(),gi(!0)};function Ys(v){let z="#"+v;if(location.hash!==z)try{history.replaceState(history.state,"",z)}catch{}}function yn(v,z=!0){if(!H||!O||!v)return;v.light78&&v.evening!==(nt("light").getAttribute("aria-pressed")==="true")&&r();let[W,F,ne]=v.eye,[ue,de,me]=v.aim;o.set(W-150,ne-Le,F-213),y=Math.atan2(W-ue,F-de),x=Math.atan2(me-ne,Math.hypot(W-ue,F-de));let Ie=v.climb&&O.spawn(o.x,o.z,o.y),De=Ie&&Math.abs(Ie.y-o.y)<.14&&Math.hypot(Ie.x-o.x,Ie.z-o.z)<.04;De&&o.copy(Ie),Y=v,an(!De,v),z&&Ys(v.key)}function ns(){let v=location.hash.slice(1),z=Number(v),W=v&&M.find(v);W?yn(W,!1):Tn(Number.isInteger(z)&&z>0&&z<=Qi.length?z-1:0,!1)}addEventListener("hashchange",()=>{O&&(je(),ns())});function Nr(v,z=!1){v!==O&&(K=!1,O=v),O&&(qe(!0),!z||!K?ns():(o.copy(c),ve(!1),_i(),n()),Ce&&(Ce=!1,gi(!1)))}function Ur(){H&&(c.copy(o),qe(!1),s())}function Tn(v,z=!0){if(!H||!O||!Qi[v])return;let[,W,F,ne,ue,de]=Qi[v],me=O.spawn(W-150,F-213);if(!me){G("\u8BE5\u70B9\u6682\u65F6\u65E0\u6CD5\u843D\u811A");return}o.copy(me),Y=v,y=Math.atan2(me.x+150-ne,me.z+213-ue),x=de,an(!1),z&&Ys(v+1)}function _i(v=!0){let z=qd.matches||Me?0:B,W=Math.min(V+N+Math.sin(2*D)*.022*z,Oe)+Le,F=Math.sin(D)*.0045*z,ne=i.position,ue=i.rotation;if(!v&&ne.x===o.x&&ne.y===W&&ne.z===o.z&&ue.x===x&&ue.y===y&&ue.z===F)return!1;if(ne.set(o.x,W,o.z),ue.set(x,y,F,"YXZ"),L!==y){L=y;let et=-y*180/Math.PI;T.style.transform="rotate("+et+"deg)",m.style.transform="translate(-50%,-50%) rotate("+et+"deg)"}let de=o.x+150,me=o.z+213,Ie=ie!==de||ce!==me;if(!Ie&&!v&&!fe)return!0;ye();let De=!_e&&fe&&Math.hypot(de-fe.eye[0],me-fe.eye[1],i.position.y-fe.eye[2])<6,Ae=(De||_e&&fe?.walk73)&&fe.title.split(" \xB7 ")[0],Xe=Ae&&Ae!=="\u4E3B\u7247"&&Ae.length<12?Ae:Dy(de,me);if(Xe!==w&&(nt("where").textContent=Xe,w=Xe),nt("shotBar").hidden===!!De&&(nt("shotBar").hidden=!De),!Ie)return!0;ie=de,ce=me;let st=.5+(de-150)/375,rt=.5+(me-218)/468.75;d.style.transform="translate("+-st*100+"%,"+-rt*100+"%)",Nt(de,me,m);for(let et=0;et<Je.length;et++){let Ge=(de-Qi[et][1])**2+(me-Qi[et][2])**2<36;if(Je[et][0].classList.contains("chosen")!==Ge)for(let Pe of Je[et])Pe.classList.toggle("chosen",Ge)}return!0}function is(){if(se=!se,!se)try{if(!re){re=new AudioContext,Te=re.createBuffer(1,Math.round(re.sampleRate*.16),re.sampleRate);let v=Te.getChannelData(0);for(let z=0;z<v.length;z++)v[z]=Math.random()*2-1}re.resume().catch(()=>{se=!0})}catch{se=!0,G("\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u811A\u6B65\u58F0")}nt("audio").setAttribute("aria-pressed",String(!se)),nt("audio").title=se?"\u5F00\u542F\u811A\u6B65\u58F0":"\u5173\u95ED\u811A\u6B65\u58F0"}nt("audio").onclick=is;function Ks(v){if(se||!re||re.state!=="running"||re.currentTime-Ve<.065)return;Ve=re.currentTime;let z=re.createBufferSource(),W=re.createBiquadFilter(),F=re.createGain();z.buffer=Te,z.playbackRate.value=.92+Math.random()*.13;let ne=/田径|笔架|砚池/.test(w),ue=re.currentTime;W.type="lowpass",W.frequency.value=(ne?1700:560)+Math.random()*175,F.gain.setValueAtTime(1e-4,ue),F.gain.exponentialRampToValueAtTime((ne?.078:.146)*nn(v/3,.4,1.42),ue+.009),F.gain.exponentialRampToValueAtTime(1e-4,ue+.142),z.connect(W).connect(F).connect(re.destination),z.start()}function zr(v){if(!(v.altKey||v.metaKey||v.ctrlKey||v.isComposing||v.keyCode===229)){if(!H){O&&!v.repeat&&(v.code==="KeyK"||v.code==="KeyM"||v.code==="KeyG")&&(v.preventDefault(),je(),v.code==="KeyG"?gi(!0):ve(!0,v.code==="KeyK"));return}if(v.code==="Escape"){j?(v.preventDefault(),ve(!1)):(Ee(),Ke());return}if(j&&v.code==="Tab"){let z=[...g.querySelectorAll("button:not(:disabled),input,select")].filter(ne=>ne.getClientRects().length),W=z[0],F=z[z.length-1];v.shiftKey&&document.activeElement===W?(v.preventDefault(),F?.focus()):!v.shiftKey&&document.activeElement===F&&(v.preventDefault(),W?.focus());return}if(v.target?.matches?.("input,select,textarea")){j&&v.stopImmediatePropagation();return}if(v.code==="KeyM"||v.code==="KeyK"){v.repeat||ve(!j,v.code==="KeyK"),v.preventDefault();return}if(j){v.stopImmediatePropagation();return}if(v.code==="KeyG"){v.repeat||gi(!Me),v.preventDefault();return}if(v.code==="BracketLeft"||v.code==="BracketRight"){!v.repeat&&fe&&M.step(v.code==="BracketLeft"?-1:1);return}if(v.code==="KeyR"||v.code==="Home"){v.repeat||(v.code==="Home"?Tn(0):typeof Y=="number"?Tn(Y,!1):yn(Y,!1)),v.preventDefault();return}if(/^Digit[0-9]$/.test(v.code)){v.repeat||Tn((Number(v.code.at(-1))||10)-1);return}if(v.code==="KeyL"){v.repeat||r();return}if(Ny.includes(v.code)){if(Re(),v.code==="Space"&&v.target.tagName==="BUTTON"||(v.preventDefault(),l.has(v.code)))return;An(v.timeStamp),l.add(v.code),v.code==="Space"&&!Me&&!v.repeat?ge(v):n()}}}addEventListener("keydown",zr),addEventListener("keyup",v=>{l.has(v.code)&&(An(v.timeStamp),l.delete(v.code),n())}),addEventListener("blur",Ee),document.addEventListener("visibilitychange",()=>{Ee(),document.hidden&&Ke()});function An(v){if(!H||j||document.hidden)return;if((!Number.isFinite(v)||v>1e12)&&(v=performance.now()),le===null){le=v;return}if(v<=le)return;let z=Math.min(.4,(v-le)/1e3);le=v;let W=Math.max(1,Math.ceil(z*60-1e-7));for(let F=0;F<W;F++)mo(z/W)}function mo(v){let z=q("ArrowLeft")-q("ArrowRight"),W=q("ArrowUp")-q("ArrowDown");y+=z*v*1.76,W&&(x=nn(x+W*v*1.32,-1.566,1.566));let F=q("KeyD")-q("KeyA")+b.x,ne=q("KeyW")-q("KeyS")-b.y,ue=q("ShiftLeft")||q("ShiftRight")||b.length()>.94,de=Me?ue?9.5:2.6:ue?6.85:3.12,me=de/Math.max(1,Math.hypot(F,ne)),Ie=Math.cos(y),De=Math.sin(y);if(Me){let Ge=q("KeyE")+q("Space")-q("KeyQ")+Number(P.has("rise"))-Number(P.has("sink")),Pe=ne*Math.cos(x);o.x=nn(o.x+(F*Ie-Pe*De)*me*v,-220,220),o.z=nn(o.z+(-F*De-Pe*Ie)*me*v,-280,290),o.y=V=nn(o.y+(ne*Math.sin(x)*me+nn(Ge,-1,1)*de)*v,-12,180);return}let Ae=1-Math.exp(-(ne||F?13:19)*v);h.x+=((F*Ie-ne*De)*me-h.x)*Ae,h.y+=((-F*De-ne*Ie)*me-h.y)*Ae,h.lengthSq()<1e-4&&h.set(0,0),_e&&ke(v);let Xe=o.x,st=o.z;(h.x||h.y)&&O.move(o,h.x*v,h.y*v,N>0?V+N:-1/0);let rt=Math.hypot(o.x-Xe,o.z-st);_e&&(pe=h.lengthSq()>.01&&rt<.05*v?pe+v:0,pe>.45&&(Re(),G("\u524D\u65B9\u53D7\u963B\uFF0C\u5DF2\u505C\u6B62\u8DDF\u8D70\u3002"))),V+=(o.y-V)*(1-Math.exp(-22*v)),(U!==0||N>0)&&(N+=U*v-5.5*v*v,U-=11*v,N<=0&&(N=U=0,Ks(4))),N||(D+=rt*(de>5?2.61:3.75)),Math.floor(D/Math.PI)!==I&&(I=Math.floor(D/Math.PI),Ks(rt/v)),B+=(Math.min(1,rt/v/3.5)*(N?0:1)-B)*(1-Math.exp(-12*v)),B<.003&&(B=0);let et=V+N-o.y+(qd.matches?0:Math.max(0,Math.sin(2*D)*.022*B));if(Oe=1/0,et>0){let Ge=O.limitLift(o,et);Ge<et&&(Oe=o.y+Ge,V=Math.min(V,Oe),V+N>Oe&&(N=Math.max(0,Oe-V),U=N>0?Math.min(U,0):0))}}function Zs(){return _e||q("ArrowLeft")!==q("ArrowRight")||q("ArrowUp")!==q("ArrowDown")||q("KeyD")-q("KeyA")+b.x||q("KeyW")-q("KeyS")-b.y?!0:Me?!!(q("KeyE")+q("Space")-q("KeyQ")+Number(P.has("rise"))-Number(P.has("sink"))):!!(N||B||h.lengthSq()||U||Math.abs(o.y-V)>.001)}function E(v){if(xe=!1,!H||j||document.hidden)return!1;An(v),xe=_i(!1);let z=Zs();return z||(le=null),z}return{enter:Nr,exit:Ur,teleport:Tn,resize:Fe,tick:E,resetInput:Ee,release:Ke,tip:G,get enabled(){return H},get paused(){return j},get changed(){return xe},get position(){return o},get angle(){return y},get running(){return!!(_e||l.size||P.size||A!==null||h.lengthSq()>.01)}}}var Uy={cam0:756,cam1:756,cam2:864,cedar:312,gold:702,willow:576,\u5CB8\u5761\u4F4E\u704C:336,\u8DEF\u8FB9\u77F3\u780C\u82B1\u6C60\u548C\u4FEE\u526A\u7EFF\u7BF1:336};function zy(i,e){let t=i.index.array,n=i.attributes.position.array,s=new Float32Array(t.length/e*6);for(let r=0,a=0;r<t.length;r+=e){let l=1/0,o=1/0,c=1/0,h=-1/0,u=-1/0,d=-1/0;for(let f=r;f<r+e;f++){let g=t[f]*3,_=n[g],p=n[g+1],m=n[g+2];_<l&&(l=_),_>h&&(h=_),p<o&&(o=p),p>u&&(u=p),m<c&&(c=m),m>d&&(d=m)}s[a++]=(l+h)*.5,s[a++]=(o+u)*.5,s[a++]=(c+d)*.5,s[a++]=(h-l)*.5+.004,s[a++]=(u-o)*.5+.004,s[a++]=(d-c)*.5+.004}return s}function ky(i,e){let t=new ot(i.geometry,i.material);t.matrixAutoUpdate=!1,t.matrix.copy(i.matrix),t.receiveShadow=i.receiveShadow,t.castShadow=!1,t.frustumCulled=!1,t.visible=!1,t.isBatchedMesh=!0,t._multiDrawInstances=null,t._colorsTexture=null,t.colorTexture=null,t._matricesTexture=new mn(i.instanceMatrix.array.slice(),4,i.count,Pt,qt),t._matricesTexture.needsUpdate=!0,t._multiDrawStarts=new Int32Array(e),t._multiDrawCounts=new Int32Array(e);let n=Math.ceil(e/256),s=new Uint32Array(n*256);return t._indirectTexture=new mn(s,256,n,Sr,fn),i.parent.add(t),t}function Kd(){let i=new Map,e=[],t=new Ne,n=new Float64Array(16),s=new Int32Array(0),r,a;function l(h){let u=h.geometry,d=3*Uy[h.userData.source];if(!d||!h.isInstancedMesh||!u.attributes.uv||u.index.count%d||h.material.name!=="Canopy")return null;i.has(u)||i.set(u,zy(u,d));let f=i.get(u),g=f.length/6*h.count;g>s.length&&(s=new Int32Array(g),r=new Int32Array(g),a=new Uint32Array(g));let _=[];for(let p=0;p<h.count;p++){let m=new Ne;h.getMatrixAt(p,m),_.push(m.premultiply(h.matrixWorld))}return{stride:d,boxes:f,ms:_,capacity:g,draw:null}}function o(h,u,d,f,g,_,p,m,T){let{o:b,leaf:A}=h,{stride:C,boxes:R,ms:S,capacity:w}=A,I=R.length/6*u.length,y=b.geometry.index.array.BYTES_PER_ELEMENT,x=0,N=0;for(let U of u){let D=t.multiplyMatrices(d,S[U]).elements;for(let B=0;B<16;B++)n[B]=Math.abs(D[B]);let V=-1;for(let B=0;B<R.length;B+=6){let H=R[B],O=R[B+1],j=R[B+2],Q=R[B+3],oe=R[B+4],le=R[B+5],xe=H*D[3]+O*D[7]+j*D[11]+D[15],Y=Q*n[3]+oe*n[7]+le*n[11],K=xe-Y,se=xe+Y,re=H*D[0]+O*D[4]+j*D[8]+D[12],Te=Q*n[0]+oe*n[4]+le*n[8],te=H*D[1]+O*D[5]+j*D[9]+D[13],$=Q*n[1]+oe*n[5]+le*n[9],ie=se>=0&&Math.abs(re)<=se+Te&&Math.abs(te)<=se+$;if(ie&&K>1){let ce=(re-Te)/(re<Te?K:se),L=(re+Te)/(re>-Te?K:se),Ve=(te-$)/(te<$?K:se),Me=(te+$)/(te>-$?K:se),fe=Math.max(0,Math.floor(((ce+1)*p*.5-1)/T)),Ce=Math.min(g-1,Math.floor(((L+1)*p*.5+1)/T)),Oe=Math.max(0,Math.floor(((Ve+1)*m*.5-1)/T)),Le=Math.min(_-1,Math.floor(((Me+1)*m*.5+1)/T)),P=K-.12;ie=!1;e:for(let M=Oe;M<=Le;M++)for(let X=M*g+fe,q=M*g+Ce;X<=q;X++)if(f[X]>=P){ie=!0;break e}}ie?V<0&&(V=B):V>=0&&(s[x]=V/6*C*y,r[x]=(B-V)/6*C,a[x++]=U,N+=(B-V)/6,V=-1)}V>=0&&(s[x]=V/6*C*y,r[x]=(R.length-V)/6*C,a[x++]=U,N+=(R.length-V)/6)}if(N>.83*I)return 0;if(x){A.draw||(A.draw=ky(b,w),e.push(A.draw));let U=A.draw;U._multiDrawStarts.set(s.subarray(0,x)),U._multiDrawCounts.set(r.subarray(0,x)),U._indirectTexture.image.data.set(a.subarray(0,x)),U._indirectTexture.needsUpdate=!0,U._multiDrawCount=x,U.visible=!0}return b.visible=!1,(I-N)*C/3}function c(){for(let h of e)h.removeFromParent(),h._matricesTexture.dispose(),h._indirectTexture.dispose();i.clear(),e.length=0}return{setup:l,select:o,dispose:c}}var Xn=2,Fy=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 void main(){
   vec3 transformed=position;
   #include <project_vertex>
   eyeDepth=1.+gl_Position.w;edgeDepth=eyeDepth;
 }`,Oy=`
 varying float eyeDepth;
 centroid varying float edgeDepth;
 uniform bool pond;
 uniform float logScale;
 void main(){
   // 4 monotone channels, each spanning a factor of four in eye depth.
   // A 4-sample resolve cannot hide even one uncovered sample, because
   // max(sample) <= 4 * mean(sample) independently in each channel.
   // A very thin triangle may cover a sample but not its pixel centre.
   // Never trust a depth extrapolated across that edge as an occluder.
   if(!pond&&(!(eyeDepth>1.)||!(abs(edgeDepth-eyeDepth)<.05*eyeDepth)))discard;
   vec4 v=clamp((max(eyeDepth,edgeDepth)-1.)*vec4(.25,.0625,.015625,.00390625),.25,1.);
   vec4 v2=v*v;
   gl_FragDepth=log2(eyeDepth)*logScale-(pond?.0006:0.);
   gl_FragColor=pond?vec4(1.,1.,1.,16.):v2*v2*v2*v;
 }`,By=`
 uniform sampler2D ranges;
 uniform float safety;
 uniform ivec2 last;
 void main(){
   ivec2 at=ivec2(gl_FragCoord.xy)*${Xn};
   vec4 worst=vec4(0.);
   for(int y=0;y<${Xn};y++)for(int x=0;x<${Xn};x++)
     worst=max(worst,texelFetch(ranges,min(at+ivec2(x,y),last),0));
   // Round away from the camera. Allow headroom for half-float resolves.
   float pond=step(2.,worst.a);
   worst*=safety;
   float p=worst.r<1.?2.+log2(worst.r)/7.:
           worst.g<1.?4.+log2(worst.g)/7.:
           worst.b<1.?6.+log2(worst.b)/7.:
           worst.a<1.?8.+log2(worst.a)/7.:10.;
   gl_FragColor=vec4(min(255.,ceil(p*30.)+1.)/255.,pond,0.,1.);
 }`;function Hy(i){let e=i.attributes.position.array,t=i.index.array,n=[];for(let r=0;r<t.length;r+=3){let a=t[r]*3,l=t[r+1]*3,o=t[r+2]*3,c=e[l]-e[a],h=e[l+1]-e[a+1],u=e[l+2]-e[a+2],d=e[o]-e[a],f=e[o+1]-e[a+1],g=e[o+2]-e[a+2],_=h*g-u*f,p=u*d-c*g,m=c*f-h*d;_*_+p*p+m*m>9e-4&&n.push(t[r],t[r+1],t[r+2])}if(!n.length)return;let s=new Vt;return s.setAttribute("position",i.attributes.position),s.setIndex(new ut(new t.constructor(n),1)),s.boundingSphere=i.boundingSphere,s.boundingBox=i.boundingBox,s}function Vy(i,e,t){let n=[],s=[],r=new ai,a=new Map,l=new gt;i.updateMatrixWorld(!0);let o=new Ne,c=0;return i.traverse(h=>{if(!h.isMesh||!h.geometry.index)return;let u=h.geometry,d=u.boundingBox;if(!d)return;if(h.material.name==="Water375845"){l.union(d.clone().applyMatrix4(h.matrixWorld));let _=new ot(u,t);_.matrixAutoUpdate=!1,_.matrix.copy(h.matrixWorld),_.renderOrder=1,_.frustumCulled=!1,r.add(_);return}if(!h.userData.plant&&!h.isSkinnedMesh&&!h.children.length){let _=h.isInstancedMesh?h.boundingBox:d;_&&!_.isEmpty()&&s.push({o:h,b:_.clone().applyMatrix4(h.matrixWorld).expandByScalar(.04)})}if(h.material.transparent)return;let f=h.userData.plant;if(!f&&!/路缘与山径落叶/.test(h.userData.name||h.name)){a.has(u)||a.set(u,Hy(u));let _=a.get(u);if(_){let p=h.isInstancedMesh?new oi(_,e,h.count):new ot(_,e);h.isInstancedMesh&&(p.instanceMatrix=h.instanceMatrix,p.boundingSphere=h.boundingSphere,p.boundingBox=h.boundingBox),p.matrixAutoUpdate=!1,p.matrix.copy(h.matrixWorld),r.add(p),c+=_.index.count/3*(h.count||1)}}if(!f)return;let g=[];for(let _=0;_<(h.isInstancedMesh?h.count:1);_++)h.isInstancedMesh?(h.getMatrixAt(_,o),o.premultiply(h.matrixWorld)):o.copy(h.matrixWorld),g.push(d.clone().applyMatrix4(o).expandByScalar(.005));n.push({o:h,bounds:g,original:g.length>1?h.instanceMatrix.array.slice():null,changed:!1})}),r.updateMatrixWorld(!0),r.matrixWorldAutoUpdate=!1,{groups:n,solids:r,geos:a,water:l,total:c,staticGroups:s}}function Zd(i,e){let t=Math.min(4,e.capabilities.maxSamples);if(!e.extensions.has("EXT_color_buffer_float")||t!==4)return;let n=new $t({vertexShader:Fy,fragmentShader:Oy,side:Bt,blending:Dn});n.uniforms={pond:{value:!1},logScale:{value:1}};let s=n.clone();s.uniforms.pond.value=!0;let{groups:r,solids:a,geos:l,water:o,total:c,staticGroups:h}=Vy(i,n,s),u=e.extensions.has("WEBGL_multi_draw")?Kd():null;if(u)for(let te of r)te.leaf=u.setup(te.o);let d=new ze,f=new Ct(1,1,{samples:t,type:tn,depthBuffer:!0,depthTexture:new Pi(1,1,fn),minFilter:ft,magFilter:ft}),g=new Ct(1,1,{type:tn,depthBuffer:!0,minFilter:ft,magFilter:ft}),_=new Ct(1,1,{depthBuffer:!1,minFilter:ft,magFilter:ft}),p=new ai,m=new Vn(-1,1,1,-1,0,2),T={safety:{value:4.04},ranges:{value:f.texture},last:{value:new ze}},b=new $t({uniforms:T,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:By,depthTest:!1,depthWrite:!1,blending:Dn}),A=new ot(new Hn(2,2),b);A.frustumCulled=!1,p.add(A);let C=new Ne,R=new ri,S=new Ue,w=new Float32Array(256);for(let te=0;te<256;te++)w[te]=te>=240||!te?1/0:2**(te/30);let I=0,y=0,x=0,N=0,U,D,V=!1,B=!1,H;function O(te,$=!1){e.getDrawingBufferSize(d),(d.x!==I||d.y!==y)&&(I=d.x,y=d.y,x=Math.ceil(I/Xn),N=Math.ceil(y/Xn),f.setSize(I,y),_.setSize(x,N),T.last.value.set(I-1,y-1),U=new Uint8Array(x*N*4),D=new Float32Array(x*N),H=new Float32Array(x*N));let ie=e.getRenderTarget(),ce=e.shadowMap.needsUpdate,L=e.getClearAlpha();e.getClearColor(S),e.shadowMap.needsUpdate=!1;try{n.uniforms.logScale.value=s.uniforms.logScale.value=1/Math.log2(te.far+1),e.setClearColor(16777215,1);let Ve=$?g:f;$&&Ve.setSize(I,y),T.ranges.value=Ve.texture,T.safety.value=$?1.01:4.04,s.visible=!$,e.setRenderTarget(Ve),e.render(a,te),e.setRenderTarget(_),e.render(p,m),U.fill(255),e.readRenderTargetPixels(_,0,0,x,N,U);let Me=0;for(let fe=0;fe<x*N;fe++)D[fe]=w[U[fe*4]],Me|=U[fe*4+1];B=!!Me}finally{s.visible=!0,e.setRenderTarget(ie),e.setClearColor(S,L),e.shadowMap.needsUpdate=ce}}let j=Array.from({length:11},()=>new gt);function Q(te,$=0){if(!R.intersectsBox(te))return!0;if(!V)return!1;let{min:ie,max:ce}=te,L=C.elements,Ve=1/0,Me=-1/0,fe=1/0,Ce=-1/0,Oe=1/0;for(let J=0;J<8;J++){let _e=J&1?ie.x:ce.x,pe=J&2?ie.y:ce.y,be=J&4?ie.z:ce.z,Be=_e*L[3]+pe*L[7]+be*L[11]+L[15];if(Be<=.06){Oe=0;break}let he=(_e*L[0]+pe*L[4]+be*L[8]+L[12])/Be,ye=(_e*L[1]+pe*L[5]+be*L[9]+L[13])/Be;he<Ve&&(Ve=he),he>Me&&(Me=he),ye<fe&&(fe=ye),ye>Ce&&(Ce=ye),Be<Oe&&(Oe=Be)}if(Oe>1){let J=Math.max(0,Math.floor(((Ve+1)*I*.5-1)/Xn)),_e=Math.min(x-1,Math.floor(((Me+1)*I*.5+1)/Xn)),pe=Math.max(0,Math.floor(((fe+1)*y*.5-1)/Xn)),be=Math.min(N-1,Math.floor(((Ce+1)*y*.5+1)/Xn)),Be=Oe-.12,he=!0;e:for(let ye=pe;ye<=be;ye++)for(let Re=ye*x+J,ke=ye*x+_e;Re<=ke;Re++)if(D[Re]>=Be){he=!1;break e}if(he)return!0}if(!$)return!1;let Le=ce.x-ie.x,P=ce.y-ie.y,M=ce.z-ie.z,X=Le>=P&&Le>=M?"x":P>=M?"y":"z",q=j[$].copy(te),ae=(ie[X]+ce[X])*.5;return q.max[X]=ae,Q(q,$-1)?(q.max[X]=ce[X],q.min[X]=ae,Q(q,$-1)):!1}let oe=[],le=[];function xe(te){te.updateMatrixWorld(),C.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),R.setFromProjectionMatrix(C)}function Y(te){return xe(te),V=te.isPerspectiveCamera&&te.position.y<60,V&&O(te),!V||o.isEmpty()||B}let K=[];function se(){let te=0,$=0;for(let{o:ie,b:ce}of h)ie.visible&&!R.intersectsBox(ce)&&(K.push(ie),ie.visible=!1,te++,$+=ie.geometry.index.count/3*(ie.isInstancedMesh?ie.count:1));for(let ie of r){let{o:ce,bounds:L,original:Ve}=ie;if(!ce.visible)continue;le.length=0;for(let fe=0;fe<L.length;fe++)Q(L[fe],6)||le.push(fe);if(V&&ie.leaf&&le.length){let fe=u.select(ie,le,C,D,x,N,I,y,Xn);if(fe){$+=fe+(L.length-le.length)*ce.geometry.index.count/3,te+=L.length-le.length,oe.push(ie);continue}}if(le.length===L.length)continue;if($+=(L.length-le.length)*(ce.geometry.index.count/3),te+=L.length-le.length,oe.push(ie),!le.length){ce.visible=!1;continue}let Me=ce.instanceMatrix;ce.count=le.length;for(let fe=0;fe<le.length;fe++)le[fe]!==fe&&Me.array.set(Ve.subarray(le[fe]*16,le[fe]*16+16),fe*16);Me.needsUpdate=!0,ie.changed=!0}return{skipped:te,removed:$}}function re(){for(let te of K)te.visible=!0;K.length=0;for(let te of oe){let{o:$,original:ie,bounds:ce}=te;te.leaf?.draw&&(te.leaf.draw.visible=!1),$.visible=!0,te.changed&&($.count=ce.length,$.instanceMatrix.array.set(ie),$.instanceMatrix.needsUpdate=!0,te.changed=!1)}oe.length=0}function Te(te,$,ie){if(!V)return ie();let ce=D;try{D=H,xe(te),O(te,!0),se(),ie()}finally{re(),D=ce,xe($)}}return{prepare:Y,cull:se,restore:re,renderMirror:Te,total:c,dispose(){u?.dispose(),g.dispose();for(let te of a.children)te.isInstancedMesh&&te.dispose();f.dispose(),_.dispose(),b.dispose(),A.geometry.dispose(),n.dispose(),s.dispose();for(let te of l.values())te&&(te.deleteAttribute("position"),te.dispose())}}}function jd(i,e,t=!1){let n;if(i.traverse(S=>{S.isMesh&&S.material?.name?.includes("375845")&&(n=S)}),!n)return{update:()=>!1,dispose:()=>{}};let s=new vt,r=new Ne,a=new k,l=new k,o=new Ct(1,1,{type:t?tn:dn,depthBuffer:!0,minFilter:Mt,magFilter:Mt}),c=n.material.clone();n.material=c,n.castShadow=!1,c.metalness=.02,c.roughness=.223;let h={value:0},u=-1.194,d=new k,f=new Yt,g=new Ne,_=new hn(new k(0,1,0),-u),p=new Ze,m=new Ze,T=new ri,b=new Ne;n.geometry.boundingBox||n.geometry.computeBoundingBox();let A=n.geometry.boundingBox.clone().applyMatrix4(n.matrixWorld),C=!1;c.customProgramCacheKey=()=>"yan-pond-78",c.onBeforeCompile=S=>{Object.assign(S.uniforms,{uWaterTime:e,uRefl:{value:o.texture},uReflMat:{value:r},uBlend:h}),S.vertexShader=`varying vec3 vWave;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vWave=(modelMatrix*vec4(transformed,1.)).xyz;`),S.fragmentShader=`varying vec3 vWave;
     uniform mat4 uReflMat;
     uniform sampler2D uRefl;
     uniform float uWaterTime;
     uniform float uBlend;
     // Wave derivatives drive both lighting and the projected reflection.
     vec2 slopes78(vec2 p,float t){
       vec2 wind=vec2(.84,.55);
       float q=dot(wind,p);
       float span=max(length(dFdx(p)),length(dFdy(p)));
       vec2 g=vec2(.005,.018)*cos(p.x*1.26+p.y*4.62-2.51*t+.7*sin(q*.49));
       g+=vec2(-.009,.013)*cos(-p.x*5.37+p.y*8.3+3.38*t);
       g+=vec2(.013,.008)*cos(q*17.6-4.8*t+sin(p.y*2.6))*(1.-smoothstep(.066,.172,span));
       g+=vec2(-.006,.010)*cos(-p.x*24.+p.y*37.3-6.15*t+sin(q*7.1))*(1.-smoothstep(.016,.067,span));
       return g*(.83+.21*sin(q*.91-.67*t)+.133*cos(p.x*.75+t*.22));
     }
     `+S.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 slope78=slopes78(vWave.xz,uWaterTime);
      vec3 wn78=normalize(vec3(-slope78.x,1.,-slope78.y));
      normal=normalize(mat3(viewMatrix)*wn78);`).replace("#include <opaque_fragment>",`vec3 eye78=normalize(cameraPosition-vWave);
      vec4 ref=uReflMat*vec4(vWave,1.);
      vec2 source=ref.xy/max(.0001,ref.w)*.5+.5;
      vec2 waveDir=(mat3(viewMatrix)*vec3(slope78.x,0.,slope78.y)).xy;
      float horizon78=1.-clamp(dot(wn78,eye78),0.,1.);
      vec2 diff78=vec2(.095,.17)*waveDir*(1.+.6*horizon78);
      float border78=min(min(source.x,source.y),min(1.-source.x,1.-source.y));
      vec2 uv=clamp(source+diff78*smoothstep(0.,.019,border78),vec2(.0001),vec2(.9999));
      vec3 reflection=texture2D(uRefl,uv).rgb;
      float fr=.02037+.97963*pow(horizon78,5.);
      float blend=(.145+.815*fr)*uBlend;
      vec3 jade=outgoingLight*vec3(.74,.93,.85)+vec3(.005,.015,.012);
      outgoingLight=mix(jade,reflection*vec3(.94,.984,.966),blend);
      #include <opaque_fragment>`)};function R(S,w,I,y,x,N,U){if(!x||I.position.y<u+.24)return h.value=0,C=!1,!1;if(I.updateMatrixWorld(),T.setFromProjectionMatrix(b.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),!T.intersectsBox(A))return C=!1,h.value=0,!1;if(h.value=1,C&&!N&&d.equals(I.position)&&f.equals(I.quaternion)&&g.equals(I.projectionMatrix)&&o.width===S.domElement.width&&o.height===S.domElement.height)return!0;o.setSize(S.domElement.width,S.domElement.height),g.copy(I.projectionMatrix),d.copy(I.position),f.copy(I.quaternion),s.position.copy(I.position),s.position.y=2*u-I.position.y,I.getWorldDirection(a),a.y*=-1,l.set(0,1,0).applyQuaternion(I.quaternion),l.y*=-1,s.up.copy(l).negate(),s.lookAt(a.add(s.position)),s.far=I.far,s.near=I.near,s.updateMatrixWorld(),s.projectionMatrix.copy(I.projectionMatrix),r.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let D=_.clone().applyMatrix4(s.matrixWorldInverse);p.set(D.normal.x,D.normal.y,D.normal.z,D.constant);let V=s.projectionMatrix.elements;m.set((Math.sign(p.x)+V[8])/V[0],(Math.sign(p.y)+V[9])/V[5],-1,(1+V[10])/V[14]),p.multiplyScalar(2/p.dot(m)),V[2]=p.x,V[6]=p.y,V[10]=p.z+1-12e-5,V[14]=p.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let B=S.getRenderTarget(),H=S.shadowMap.needsUpdate;n.visible=!1,S.shadowMap.needsUpdate=!1;try{let O=()=>{S.setRenderTarget(o),S.clear(),S.render(w,s)};U?U.renderMirror(s,I,O):O(),C=!0}finally{S.setRenderTarget(B),S.shadowMap.needsUpdate=H,n.visible=!0}return!0}return{update:R,dispose(){o.dispose(),c.dispose()}}}var $d={type:"change"},Nc={type:"start"},Qd={type:"end"},io=new Ri,Jd=new hn,Gy=Math.cos(70*pt.DEG2RAD),Dt=new k,sn=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,so=class extends Wa{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:$i.ROTATE,TWO:$i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Yt,this._lastTargetPosition=new k,this._quat=new Yt().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new k,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new k,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xy.bind(this),this._onPointerDown=Wy.bind(this),this._onPointerUp=qy.bind(this),this._onContextMenu=Qy.bind(this),this._onMouseWheel=Zy.bind(this),this._onKeyDown=jy.bind(this),this._onTouchStart=$y.bind(this),this._onTouchMove=Jy.bind(this),this._onMouseDown=Yy.bind(this),this._onMouseMove=Ky.bind(this),this._interceptControlDown=ex.bind(this),this._interceptControlUp=tx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($d),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Dt.copy(t).sub(this.target),Dt.applyQuaternion(this._quat),this._spherical.setFromVector3(Dt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),s<-Math.PI?s+=sn:s>Math.PI&&(s-=sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Dt.setFromSpherical(this._spherical),Dt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Dt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Dt.length();a=this._clampDistance(l*this._scale);let o=l-a;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),a=Dt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(io.origin.copy(this.object.position),io.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(io.direction))<Gy?this.object.lookAt(this.target):(Jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),io.intersectPlane(Jd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent($d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?sn/60*this.autoRotateSpeed*e:sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Dt.setFromMatrixColumn(t,0),Dt.multiplyScalar(-e),this._panOffset.add(Dt)}_panUp(e,t){this.screenSpacePanning===!0?Dt.setFromMatrixColumn(t,1):(Dt.setFromMatrixColumn(t,0),Dt.crossVectors(this.object.up,Dt)),Dt.multiplyScalar(e),this._panOffset.add(Dt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Dt.copy(s).sub(this.target);let r=Dt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Xy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function qy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qd),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Yy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case ji.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case ji.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Nc)}function Ky(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Zy(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(Nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qd))}function jy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function $y(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $i.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case $i.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case $i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case $i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(Nc)}function Jy(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function Qy(i){this.enabled!==!1&&i.preventDefault()}function ex(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Vt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=ef(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let g=ef(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(g)}}return o}function ef(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new ut(a,t,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=o/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);l.setComponent(d+u,g,_)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}function Uc(i,e){if(e===ju)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Er||e===qa){let t=i.getIndex();if(t===null){let a=[],l=i.getAttribute("position");if(l!==void 0){for(let o=0;o<l.count;o++)a.push(o);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Er)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ro=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(e);a=Ni.resolveURL(c,this.path)}else a=Ni.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new vr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===of){try{a[$e.KHR_BINARY_GLTF]=new ih(e)}catch(u){s&&s(u);return}r=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:a[u]=new Bc;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[u]=new sh(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[u]=new rh;break;case $e.KHR_MESH_QUANTIZATION:a[u]=new ah;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function nx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Oc=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],Tt);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new Di(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Va(h),c.distance=u;break;case"spot":c=new Ha(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),c.decay=2,fi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},Bc=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Hc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let l=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(l,l)}return Promise.all(r)}},Gc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Xc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let l=a.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],Tt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,zt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},qc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Yc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let l=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(l[0],l[1],l[2],Tt),Promise.all(r)}},Kc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zc=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let l=a.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(l[0],l[1],l[2],Tt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,zt)),Promise.all(r)}},jc=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},$c=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Jc=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Qc=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,o);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},eh=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,o);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},th=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},nh=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Ne,p=new k,m=new Yt,T=new k(1,1,1),b=new oi(g.geometry,g.material,d);for(let A=0;A<d;A++)o.TRANSLATION&&p.fromBufferAttribute(o.TRANSLATION,A),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,A),o.SCALE&&T.fromBufferAttribute(o.SCALE,A),b.setMatrixAt(A,_.compose(p,m,T));for(let A in o)if(A==="_COLOR_0"){let C=o[A];b.instanceColor=new Zi(C.array,C.itemSize,C.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,o[A]);yt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},of="glTF",Rr=12,nf={JSON:1313821514,BIN:5130562},ih=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Rr,r=new DataView(e,Rr),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===nf.JSON){let c=new Uint8Array(e,Rr+a,l);this.content=n.decode(c)}else if(o===nf.BIN){let c=Rr+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let u=lh[h]||h.toLowerCase();l[u]=a[h]}for(let h in e.attributes){let u=lh[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ws[d.componentType];c[u]=f.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],p=o[g];p!==void 0&&(_.normalized=p)}u(f)},l,c,Tt,d)})})}},rh=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ah=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},ao=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,T=1-p,b=m-d+u;for(let A=0;A!==l;A++){let C=a[_+A+l],R=a[_+A+o]*h,S=a[g+A+l],w=a[g+A]*h;r[A]=T*C+b*R+p*S+m*w}return r}},ix=new Yt,oh=class extends ao{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ix.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sf={9728:ft,9729:Mt,9984:dc,9985:ar,9986:vs,9987:kn},rf={33071:ti,33648:ur,10497:ii},zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sx={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Is},kc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),i.DefaultMaterial}function es(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ax(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function ox(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lx(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fc(t.attributes):e=i.indices+":"+Fc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Fc(i.targets[n]);return e}function Fc(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ch(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var hx=new Ne,hh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Oa(this.options.manager):this.textureLoader=new Ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return es(r,l,s),fi(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ni.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=zc[s.type],l=Ws[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new ut(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=zc[s.type],c=Ws[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==u){let m=Math.floor(d/f),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,b=t.cache.get(T);b||(_=new c(l,m*f,s.count*f/h),b=new mr(_,f/h),t.cache.add(T,b)),p=new gr(b,o,d%f/h,g)}else l===null?_=new c(s.count*o):_=new c(l,d,s.count*o),p=new ut(_,o,g);if(s.sparse!==void 0){let m=zc.SCALAR,T=Ws[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,A=s.sparse.values.byteOffset||0,C=new T(a[1],b,s.sparse.count*m),R=new c(a[2],A,s.sparse.count*o);l!==null&&(p=new ut(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,w=C.length;S<w;S++){let I=C[S];if(p.setX(I,R[S*o]),o>=2&&p.setY(I,R[S*o+1]),o>=3&&p.setZ(I,R[S*o+2]),o>=4&&p.setW(I,R[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=sf[d.magFilter]||Mt,h.minFilter=sf[d.minFilter]||kn,h.wrapS=rf[d.wrapS]||ii,h.wrapT=rf[d.wrapT]||ii,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1;if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return o=l.createObjectURL(d),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let p=new Ht(_);p.needsUpdate=!0,d(p)}),t.load(Ni.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&l.revokeObjectURL(o),fi(u,a),u.userData.mimeType=a.mimeType||cx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new xr,pn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new yr,pn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Gn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[$e.KHR_MATERIALS_UNLIT]){let u=s[$e.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,r,t))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new Ue(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],Tt),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,zt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=Bt);let h=r.alphaMode||kc.OPAQUE;if(h===kc.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===kc.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bn){let u=r.emissiveFactor;l.emissive=new Ue().setRGB(u[0],u[1],u[2],Tt)}return r.emissiveTexture!==void 0&&a!==Bn&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let u=new a(l);return r.name&&(u.name=r.name),fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&es(s,u,r),u})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return af(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=lx(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=af(new Vt,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?rx(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],p=a[f],m,T=c[f];if(p.mode===wn.TRIANGLES||p.mode===wn.TRIANGLE_STRIP||p.mode===wn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Ca(_,T):new ot(_,T),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===wn.TRIANGLE_STRIP?m.geometry=Uc(m.geometry,qa):p.mode===wn.TRIANGLE_FAN&&(m.geometry=Uc(m.geometry,Er));else if(p.mode===wn.LINES)m=new Na(_,T);else if(p.mode===wn.LINE_STRIP)m=new Us(_,T);else if(p.mode===wn.LINE_LOOP)m=new Ua(_,T);else if(p.mode===wn.POINTS)m=new za(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&ox(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),fi(m,r),p.extensions&&es(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&es(s,u[0],r),u[0];let d=new un;r.extensions&&es(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new vt(pt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){l.push(u);let d=new Ne;r!==null&&d.fromArray(r.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ia(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,T=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",T)),c.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let T=0,b=d.length;T<b;T++){let A=d[T],C=f[T],R=g[T],S=_[T],w=p[T];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let I=n._createAnimationTracks(A,C,R,S,w);if(I)for(let y=0;y<I.length;y++)m.push(I[y])}return new Fa(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,hx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new _r:c.length>1?h=new un:c.length===1?h=c[0]:h=new yt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),fi(h,r),r.extensions&&es(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new un;n.name&&(r.name=s.createUniqueName(n.name)),fi(r,n),n.extensions&&es(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++)r.add(o[h]);let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof pn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}):o.push(l);let c;switch(zi[r.path]){case zi.weights:c=li;break;case zi.rotation:c=ci;break;case zi.position:case zi.scale:c=hi;break;default:switch(n.itemSize){case 1:c=li;break;case 2:case 3:default:c=hi;break}break}let h=s.interpolation!==void 0?sx[s.interpolation]:Ls,u=this._getArrayFromAccessor(n);for(let d=0,f=o.length;d<f;d++){let g=new c(o[d]+"."+zi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ch(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?oh:ao;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ux(i,e,t){let n=e.attributes,s=new gt;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new k(o[0],o[1],o[2]),new k(c[0],c[1],c[2])),l.normalized){let h=ch(Ws[l.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new k,o=new k;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=ch(Ws[d.componentType]);o.multiplyScalar(_)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function af(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=lh[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return tt.workingColorSpace!==Tt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),fi(i,e),ux(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ax(i,e.targets,t):i})}function dx(i){let e=i.material,t=i.geometry;return!e||e.type!=="MeshStandardMaterial"||e.transparent||e.opacity!==1||e.alphaTest||e.vertexColors||Object.values(e).some(n=>n?.isTexture)||Object.keys(t.morphAttributes).length||t.getAttribute("color")?null:[e.roughness,e.metalness,e.side,e.flatShading,e.emissive.getHexString(),e.emissiveIntensity,e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits,!!t.index,Object.keys(t.attributes).sort().join(",")].join("/")}function fx(i,e){let t=new Map,n=[];for(let s of i){let r=dx(s);if(!r){n.push({geometry:s.geometry,material:s.material,matrix:s===e?new Ne:s.matrix});continue}t.has(r)||t.set(r,[]),t.get(r).push(s)}for(let s of t.values()){if(s.length===1){let o=s[0];n.push({geometry:o.geometry,material:o.material,matrix:o===e?new Ne:o.matrix});continue}let r=s.map(o=>{let c=o.geometry.clone();o!==e&&c.applyMatrix4(o.matrix);let h=o.material.color,u=new Float32Array(c.getAttribute("position").count*3);for(let d=0;d<u.length;d+=3)u[d]=h.r,u[d+1]=h.g,u[d+2]=h.b;return c.setAttribute("color",new ut(u,3)),c}),a=tf(r);for(let o of r)o.dispose();if(!a){for(let o of s)n.push({geometry:o.geometry,material:o.material,matrix:o===e?new Ne:o.matrix});continue}let l=s[0].material.clone();l.color.setRGB(1,1,1),l.vertexColors=!0,a.computeBoundingSphere(),a.computeBoundingBox(),n.push({geometry:a,material:l,matrix:new Ne})}return n}function lf(i){let e=i.scene,t=i.parser,n=new Map,s={sourceMeshes:0,instancedMeshes:0,templatePlacements:0};e.updateWorldMatrix(!0,!0),e.traverse(o=>{o.isMesh&&s.sourceMeshes++;let c=t.associations.get(o)?.nodes,h=t.json.nodes[c]?.mesh;if(h===void 0||i.animations.length)return;let u=o.isMesh&&!o.children.length?[o]:o.children;!u.length||!u.every(d=>d.isMesh&&!d.isSkinnedMesh&&!d.isInstancedMesh&&!d.children.length&&!d.morphTargetInfluences&&!Array.isArray(d.material))||(n.has(h)||n.set(h,[]),n.get(h).push({obj:o,parts:Array.from(u)}))});let r=e.matrixWorld.clone().invert(),a=new Ne;for(let[o,c]of n){let h=c[0],u=c.length>1;if(!u&&h.parts.length<2||u&&c.some(({obj:g})=>g.matrixWorld.determinant()<0))continue;let d=fx(h.parts,h.obj);if(!u){if(d.length===h.parts.length)continue;for(let g of h.parts)h.obj.remove(g);for(let g of d){let _=new ot(g.geometry,g.material);_.applyMatrix4(g.matrix),h.obj.add(_)}continue}let f=new Map;for(let{obj:g}of c){let _=r.clone().multiply(g.matrixWorld),p=_.elements,m=g.userData.plant?9:28,T=Math.floor(p[12]/m)+","+Math.floor(p[14]/m);f.has(T)||f.set(T,[]),f.get(T).push(_),g.removeFromParent()}s.templatePlacements+=c.length;for(let g of f.values())for(let _ of d){let p=new oi(_.geometry,_.material,g.length);p.name=t.json.meshes[o].name,p.userData=h.obj.userData,g.forEach((m,T)=>p.setMatrixAt(T,a.multiplyMatrices(m,_.matrix))),p.instanceMatrix.needsUpdate=!0,p.computeBoundingSphere(),p.computeBoundingBox(),e.add(p),s.instancedMeshes++}}let l=[];e.traverse(o=>{o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes._matid&&o.material.name!=="Water375845"&&o.matrix.determinant()>0&&l.push(o)});for(let o of l){let c=new oi(o.geometry,o.material,1);c.setMatrixAt(0,new Ne),c.matrix.copy(o.matrix),c.matrixAutoUpdate=!1,c.userData=o.userData,c.name=o.name,c.computeBoundingSphere(),c.computeBoundingBox(),o.parent.add(c),o.removeFromParent()}return s.singleLayouts=l.length,s}cd();var mi,px=new k(0,6,5),Pr=new k,Cr=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),ki,df=new vt(30,1,.1,2);df.position.set(0,1e4,0);var mx=new Ct(1,1),Ft=i=>document.getElementById(i),Qt=(i,e,t)=>new k(i-150,t,e-213),fo=[{name:"\u5168\u89C8"},{name:"\u6821\u95E8",target:Qt(123,370.8,5.2),eye:Qt(115,400,3)},{name:"\u724C\u574A",target:Qt(92,336.8,4.23),eye:Qt(118.41,342.1,1.79),horizontal:49.6},{name:"\u7B14\u67B6\u5C71",target:Qt(83.7,253.2,4.8),eye:Qt(115.8,317.1,54.1),horizontal:59},{name:"\u781A\u6C60",target:Qt(88.5,248.2,1.68),eye:Qt(115.3,243.3,2.04),horizontal:60},{name:"\u6559\u5B66\u533A",target:Qt(139.2,214.4,7.3),eye:Qt(146.1,238.4,1.87),horizontal:84},{name:"\u8FD0\u52A8\u573A",target:Qt(153,136.9,8.2),eye:Qt(249.1,210,10.6),horizontal:64},{name:"\u56FD\u9645\u90E8",target:Qt(169,323,14),eye:Qt(71,349,50),horizontal:65.5}],gx=Ft("locations"),_x=fo.map((i,e)=>{let t=document.createElement("button");return t.textContent=i.name,t.type="button",t.setAttribute("aria-pressed",String(e===0)),t.addEventListener("click",()=>uo(e)),gx.append(t),t}),rn=Ft("view"),mh,We,it,Qe,Rt,At,pi,Gt;var Fi,En=null,lo=0,qn=0,cf=0,gh=!0,_h=!1,ts=!1,bt,co,hf,yh,Ir,Lr,xt=!1,qs,ff={value:0},oo=new k(1e5,0,1e5),uh="",Dr=[];function po(i=!1){if(!At)return;let e=Sc(xt,qs);(i||!uh)&&(wc(mi,px,e,299,.112,-62e-6),Qe.shadowMap.needsUpdate=!0);let n=bt.enabled||We.position.distanceTo(it.target)<135?"near":"far",s=bt.enabled?We.position:it.target;if(bt.enabled&&We.position.y>25&&(We.getWorldDirection(Pr),Pr.y<-.08)){let l=Math.min(188,(We.position.y-6)/-Pr.y);Pr.multiplyScalar(l).add(We.position),s=Pr}let r=pt.clamp(s.x,-165,165),a=pt.clamp(s.z,-186,205);!i&&uh===n&&Math.hypot(r-oo.x,a-oo.z)<23||(uh=n,oo.set(Math.round(r/8)*8,6,Math.round(a/8)*8),wc(Gt,oo,e,89,.042,-2e-5),Qe.shadowMap.needsUpdate=!0)}function pf(i){xt=i,Ft("light").setAttribute("aria-pressed",String(xt)),Dr[+xt]||(Dr[+xt]=ud(xt,Sc(xt,qs))),Rt.environment=Rt.background=Dr[+xt],Rt.environmentIntensity=xt?.248:.362,Rt.backgroundIntensity=xt?1.085:1.035,Qe.toneMappingExposure=xt?.93:.957*2**(At?.userData.exposure??-.12),Ir.color.set(xt?16772570:15266559),Ir.groundColor.set(xt?11245963:6909031),Ir.intensity=xt?1.03:.814,Gt.color.set(xt?16757359:16775665),Gt.intensity=xt?3.49:2.62,!xt&&qs&&(Gt.color.fromArray(qs.color).lerp(new Ue(16776440),.695),Gt.intensity=qs.energy*.858),Lr.color.set(xt?9875157:13229299),Lr.intensity=xt?.54:.246,Rt.fog&&Rt.fog.color.set(xt?14988700:13360103),po(!0),gn()}function dh(){pf(!xt)}function mf(){it.enabled=!0,it.enableDamping=!1,it.update(),it.enableDamping=!0,We.near=.14,We.far=5400,uo(0,!0),po(!0)}function xh(){if(!bt.enabled){if(!co){At&&bt.tip("\u5F53\u524D\u6A21\u578B\u4EC5\u652F\u6301\u9E1F\u77B0");return}En=null,ho(-1),bt.enter(co,!0),po(!0)}}function yx(){bt.enabled?bt.exit():xh()}var gf=matchMedia("(prefers-reduced-motion: reduce)");function _n(i,e=!1){Ft("message").textContent=i,Ft("choose").hidden=!e,Ft("status").hidden=!i}function ho(i){lo=i,_x.forEach((e,t)=>e.setAttribute("aria-pressed",String(i===t)))}function _f(i){let e=document.body.classList.toggle("collapsed");document.body.classList.toggle("silent",e&&i?.code==="KeyH");let t=Ft("toggle");t.setAttribute("aria-expanded",String(!e)),t.title=e?"\u5C55\u5F00\u754C\u9762 H":"\u6536\u8D77\u754C\u9762 H"}Ft("toggle").addEventListener("click",_f);Ft("choose").addEventListener("click",()=>Ft("file").click());Ft("file").addEventListener("change",async i=>{let e=i.target.files[0];e&&await yf(e),i.target.value=""});document.addEventListener("dragover",i=>i.preventDefault());document.addEventListener("drop",i=>{i.preventDefault();let e=i.dataTransfer.files[0];e&&Qe&&yf(e)});function xx(i){if(i.byteLength<20)throw Error("\u6587\u4EF6\u8FC7\u77ED");let e=new DataView(i);if(e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2||e.getUint32(8,!0)!==i.byteLength)throw Error("GLB \u683C\u5F0F\u9519\u8BEF");let t=e.getUint32(12,!0);if(e.getUint32(16,!0)!==1313821514||t+20>i.byteLength)throw Error("GLB \u7ED3\u6784\u9519\u8BEF");let n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t)).trim());for(let s of[...n.buffers||[],...n.images||[]])if(s.uri&&!/^data:/i.test(s.uri))throw Error("\u6A21\u578B\u5F15\u7528\u4E86\u5916\u90E8\u8D44\u6E90\uFF0C\u8BF7\u4F7F\u7528\u5185\u5D4C\u7EB9\u7406\u7684 GLB");return n}async function yf(i){if(Qe)try{_n("\u6B63\u5728\u8F7D\u5165\u6A21\u578B\u2026"),await xf(await i.arrayBuffer())}catch(e){vh(e)}}function fh(i){let e=new Set,t=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.geometry&&e.add(s.geometry);for(let r of Array.isArray(s.material)?s.material:[s.material])if(r){t.add(r);for(let a of Object.values(r))a&&a.isTexture&&n.add(a)}});for(let s of n)s.dispose();for(let s of t)s.dispose();for(let s of e)s.dispose()}function vh(i){console.error(i);let e=i.message.includes("\u5916\u90E8\u8D44\u6E90")?"\u6A21\u578B\u5F15\u7528\u4E86\u5916\u90E8\u8D44\u6E90\uFF0C\u8BF7\u9009\u62E9\u5185\u5D4C\u7EB9\u7406\u7684 GLB\u3002":"\u8BF7\u91CD\u65B0\u9009\u62E9\u53EF\u8BFB\u53D6\u7684 GLB \u6A21\u578B\u3002";_n(i.message.includes("\u6B64\u6D4F\u89C8\u5668")?i.message:e,!0)}async function xf(i){if(new Uint8Array(i,0,2)[0]===31){if(_n("\u6B63\u5728\u89E3\u538B v7.8 \u6821\u56ED\u6A21\u578B\u2026"),!globalThis.DecompressionStream)throw Error("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u538B\u6A21\u578B\uFF0C\u8BF7\u4F7F\u7528\u65B0\u7248 Edge \u6216 Chrome\u3002");i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}_n("\u6B63\u5728\u8F7D\u5165\u6821\u5185\u5EFA\u7B51\u548C\u9648\u8BBE\u2026"),await Cr();let e=xx(i),t=++cf,n=e.asset?.extras?.full&&e.asset?.extras?.build==="danyang-1640-v7",s=n?vd(i,e):await new ro().parseAsync(i,"");if(t!==cf){fh(s.scene);return}let r=s.scene,a=s.parser.json.asset.extras||{},l=a.build==="danyang-1640-v7",o=l||s.parser.json.meshes?.some(d=>d.name?.includes("\u6765\u79C0\u697C"));r.updateMatrixWorld(!0),_n("\u6B63\u5728\u51C6\u5907\u5206\u5C42\u884C\u8D70\u548C\u673A\u4F4D\u2026"),await Cr();let c=o?zd(r):null,h=lf(s);Object.assign(rn.dataset,h);let u=n?new gt(new k(-174,-6.035,-198),new k(173,37,214)):new gt().setFromObject(r);if(u.isEmpty())throw fh(r),Error("\u6A21\u578B\u65E0\u6709\u6548\u51E0\u4F55");At&&(bt.enabled&&bt.exit(),ki?.dispose(),hf?.dispose(),yh?.dispose(),Rt.remove(At),fh(At)),co=c,At=r,Fi=u,Rt.add(At),At.traverse(d=>{d.isMesh&&(d.castShadow=!d.material.transparent,d.receiveShadow=!0)});for(let d of Dr)d?.dispose();Dr.length=0,qs=At.userData.lights?.find(d=>d.type==="SUN"),l&&Object.assign(rn.dataset,{build:a.build,views:ja.length,source:a.sourceSHA256,full:String(!!n),trianglesTotal:a.sceneTris+a.plantTris,trees:a.trees,lights:a.lights,materials:a.blenderMaterials}),hf=n?xd(At,Qe,{terrain:co,areaIntensity:1}):null,yh=o?jd(At,ff,Qe.extensions.has("EXT_color_buffer_float")):null,_n("\u6B63\u5728\u8BBE\u7F6E\u5149\u5F71\u2026"),await Cr(),ki=n?Zd(At,Qe):null,Mx(),pf(xt),o?xh():(document.body.classList.remove("walk"),mf()),_n("\u6B63\u5728\u7F16\u8BD1\u6750\u8D28\u5E76\u7ED8\u5236\u539F\u59CB\u679D\u53F6\u2026"),await Cr(),document.body.classList.remove("loading"),Qe.shadowMap.needsUpdate=!0,gn(),requestAnimationFrame(()=>{ts||(_n(""),Ft("opening")?.remove())})}function vx(i){let e=[];for(let t of[i.min.x,i.max.x])for(let n of[i.min.y,i.max.y])for(let s of[i.min.z,i.max.z])e.push(new k(t,n,s));return e}function vf(){let i=Fi.getSize(new k),e=Fi.getCenter(new k);e.y=Fi.min.y+i.y*.32;let t=(We.aspect<.75?new k(.16,1.75,.88):new k(.68,.98,1.14)).normalize(),n=new k(t.z,0,-t.x).normalize(),s=new k().crossVectors(t,n).normalize(),r=Math.tan(pt.degToRad(37/2)),a=r*We.aspect,l=vx(Fi);function o(){let c=10;for(let h of l){let u=h.clone().sub(e),d=u.dot(t);c=Math.max(c,d+Math.abs(u.dot(n))/a,d+Math.abs(u.dot(s))/r)}return c*1.09}for(let c=0;c<3;c++){let h=o(),u=1/0,d=-1/0,f=1/0,g=-1/0;for(let _ of l){let p=_.clone().sub(e),m=h-p.dot(t),T=p.dot(n)/m,b=p.dot(s)/m;u=Math.min(u,T),d=Math.max(d,T),f=Math.min(f,b),g=Math.max(g,b)}e.addScaledVector(n,(u+d)*h*.45),e.addScaledVector(s,(f+g)*h*.45)}return{target:e,eye:e.clone().addScaledVector(t,o())}}function Mx(){let i=Fi.getSize(new k),e=Fi.getCenter(new k),t=Math.max(i.x,i.z,25),n=.72*t+i.y*.4;pi&&(Rt.remove(pi),pi.geometry.dispose(),pi.material.dispose()),At.userData.lights||(pi=new ot(new Hn(t*9,t*9),new Gn({color:14804185,roughness:1})),pi.rotation.x=-Math.PI/2,pi.position.set(e.x,Fi.min.y-.2,e.z),pi.receiveShadow=!0,Rt.add(pi)),Gt.position.copy(e).add(new k(-.73*t,1.36*t,.75*t)),Gt.target.position.copy(e),Object.assign(Gt.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:t*4+i.y}),Gt.shadow.camera.updateProjectionMatrix(),it.maxDistance=t*5.3,it.minDistance=Math.max(2,t*.008),We.near=Math.max(.09,t/2300),We.far=t*12+700,We.updateProjectionMatrix(),Rt.fog=new Pa(14476252,.00148)}function bx(){let{eye:i,target:e}=fo[1],t=e.clone().sub(i).normalize(),n=new k().crossVectors(t,new k(0,1,0)).normalize(),s=new k().crossVectors(n,t),r=pt.degToRad(8.5),a=Math.cos(r),l=Math.sin(r),o=0;for(let[c,h,u]of[[-13.44,-3.79,7.85],[-13.44,3.79,7.85],[13.44,-3.79,7.85],[13.44,3.79,7.85],[-13.44,3.79,0],[13.44,3.79,0],[10,3,13.45],[7,-2,13.45]]){let d=Qt(123+a*c-l*h,370.8+l*c+a*h,u).sub(i),f=d.dot(t);o=Math.max(o,Math.abs(d.dot(s))/f,Math.abs(d.dot(n))/(f*We.aspect))}return pt.clamp(pt.radToDeg(2*Math.atan(o*1.25)),31,145)}function Mf(i){if(i===1)return bx();let e=fo[i]?.horizontal;return e?pt.clamp(pt.radToDeg(2*Math.atan(Math.tan(pt.degToRad(e/2))/We.aspect)),23,145):37}function uo(i,e=!1){if(!At||bt?.enabled)return;let t=i===0?vf():fo[i],n=t.eye.clone(),s=t.target.clone();if(!Number.isFinite(n.lengthSq()))return;ho(i);let r=Mf(i);if(e||gf.matches){En=null,We.fov=r,We.updateProjectionMatrix(),We.position.copy(n),it.target.copy(s),it.update(),gn();return}En={oldFov:We.fov,fov:r,from:We.position.clone(),oldTarget:it.target.clone(),to:n,target:s,start:performance.now(),ms:Math.min(1400,620+We.position.distanceTo(n)*1.15)},gn()}var Xs=null,uf=0,ph=0;function Mh(i){if(ts||!Qe||document.hidden||Ft("cyclesDialog")?.open){qn=0;return}let e=Qe.getContext();if(Xs){if(e.clientWaitSync(Xs,0,0)===e.TIMEOUT_EXPIRED&&performance.now()-uf<2e3){qn=requestAnimationFrame(Mh);return}e.deleteSync(Xs),Xs=null}Sx(i)&&(Xs=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),uf=performance.now(),e.flush())}function gn(){gh=!0,!qn&&!ts&&(qn=requestAnimationFrame(Mh))}function Sx(i){if(qn=0,ts||!Qe||document.hidden||Ft("cyclesDialog")?.open||(_h&&(_h=!1,bf()),!At||document.body.classList.contains("loading")))return;let e=bt.enabled,t=!1;if(En){let r=En,a=Math.max(0,Math.min(1,(i-r.start)/r.ms)),l=a*a*(3-2*a);We.fov=pt.lerp(r.oldFov,r.fov,l),We.updateProjectionMatrix(),We.position.lerpVectors(r.from,r.to,l),We.position.y+=Math.sin(Math.PI*l)*Math.min(38,r.from.distanceTo(r.to)*.08),it.target.lerpVectors(r.oldTarget,r.target,l),a>=1&&(En=null)}if(!e){let r=ph?pt.clamp((i-ph)*.06,.25,18):1;it.dampingFactor=1-Math.pow(.895,r)}let n=e?bt.tick(i):it.update();ph=!e&&n?i:0,e||(it.dampingFactor=.105);let s=e?bt.changed:n;if(gf.matches||(ff.value=i/1e3),gh||s||En){po();let r=Qe.shadowMap.needsUpdate,a=!!ki;if(a&&r){let c=Qe.getRenderTarget();try{Qe.setRenderTarget(mx),Qe.render(Rt,df)}finally{Qe.setRenderTarget(c)}}let l=ki?ki.prepare(We):!0,o=yh?.update(Qe,Rt,We,i,l,r,ki);try{if(a){let u=ki.cull();rn.dataset.occlusion=u.skipped+":"+u.removed}let c=!!mh,h;c?h=mh(Rt,We):(Qe.render(Rt,We),h=Qe.info.render),Object.assign(rn.dataset,{revision:"7.8",sunMode:xt?"evening":"day",shadowLevels:2,shading:c?"ambient":"standard",drawCalls:h.calls,triangles:h.triangles,mode:e?"walk":"orbit",x:(We.position.x+150).toFixed(3),z:(We.position.z+213).toFixed(3),eye:We.position.y.toFixed(3),yaw:We.rotation.y.toFixed(4),surface:o?"water":"dry"}),gh=!1,t=!0}finally{a&&ki.restore()}}return(En||n)&&!qn&&!ts&&(qn=requestAnimationFrame(Mh)),t}function bf(){if(Qe&&(We.aspect=innerWidth/Math.max(1,innerHeight),bt.enabled?bt.resize():lo>=0&&!En&&(We.fov=Mf(lo)),We.updateProjectionMatrix(),Qe.setSize(innerWidth,innerHeight,!1),!bt.enabled&&lo===0&&At&&!En)){let i=vf();We.position.copy(i.eye),it.target.copy(i.target)}}function wx(){try{Qe=new Ra({canvas:rn,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance",alpha:!1})}catch{return _n("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u7528\u4E09\u7EF4\u56FE\u5F62\u3002\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002"),!1}return Qe.extensions.has("EXT_color_buffer_float")&&(mh=Td(Qe)),Qe.setPixelRatio(Math.max(devicePixelRatio||1,1)),Qe.outputColorSpace=zt,Qe.toneMapping=uc,Qe.toneMappingExposure=.95,Qe.shadowMap.enabled=!0,Qe.shadowMap.type=hc,Qe.shadowMap.autoUpdate=!1,Rt=new ai,We=new vt(37,innerWidth/Math.max(1,innerHeight),.1,4e3),We.position.set(245,310,465),it=new so(We,rn),it.enableDamping=!0,it.dampingFactor=.105,it.rotateSpeed=.68,it.zoomSpeed=.92,it.panSpeed=.88,it.maxPolarAngle=Math.PI*.59,it.minPolarAngle=.065,it.screenSpacePanning=!1,it.listenToKeyEvents(rn),it.addEventListener("start",()=>{En=null,ho(-1),gn()}),it.addEventListener("change",gn),Ir=new Ba,Rt.add(Ir),Gt=new Di(16774119,2.04),Gt.castShadow=!0,Gt.shadow.mapSize.set(Math.min(Qe.capabilities.maxTextureSize,4096),Math.min(Qe.capabilities.maxTextureSize,4096)),Gt.shadow.normalBias=.14,Gt.shadow.bias=-38e-5,Rt.add(Gt,Gt.target),mi=new Di(16777215,0),mi.castShadow=!0,mi.shadow.mapSize.copy(Gt.shadow.mapSize),mi.shadow.autoUpdate=!1,mi.shadow.needsUpdate=!0,Rt.add(mi,mi.target),Lr=new Di(14544383,.34),Lr.position.set(130,65,-95),Rt.add(Lr),bt=Yd({cam:We,canvas:rn,controls:it,invalidate:gn,leave:mf,light:dh,views:ja}),Ed(We,rn,[...ja,...Ja],bt),Ft("cyclesDialog")?.addEventListener("close",gn),Ft("walk").onclick=xh,Ft("orbit").onclick=()=>bt.enabled?bt.exit():uo(0),Ft("light").onclick=dh,rn.addEventListener("pointerdown",()=>rn.focus({preventScroll:!0})),document.addEventListener("visibilitychange",()=>{document.hidden||gn()}),rn.addEventListener("webglcontextlost",i=>{i.preventDefault(),ts=!0,Xs=null,qn&&cancelAnimationFrame(qn),qn=0,_n("\u4E09\u7EF4\u56FE\u5F62\u6682\u65F6\u4E2D\u65AD\uFF0C\u6B63\u5728\u7B49\u5F85\u6062\u590D\u2026")}),rn.addEventListener("webglcontextrestored",()=>{ts=!1,mi.shadow.needsUpdate=!0,Qe.shadowMap.needsUpdate=!0,_n(""),gn()}),addEventListener("resize",()=>{_h=!0,gn()}),addEventListener("keydown",i=>{if(i.altKey||i.ctrlKey||i.metaKey||i.target.tagName==="INPUT")return;if(i.code==="KeyF"){i.preventDefault(),!i.repeat&&At&&yx();return}if(i.code==="KeyH"){i.repeat||_f(i);return}if(bt.enabled||!At)return;let e=i.key.toLowerCase();if(e==="home"){i.preventDefault(),uo(0);return}if(i.code==="KeyL"){i.repeat||dh();return}if(i.target!==rn||!At)return;let t=We.position.clone().sub(it.target);if(e==="a"||e==="d")t.applyAxisAngle(new k(0,1,0),e==="a"?.09:-.09);else if(e==="+"||e==="="||e==="-")t.setLength(pt.clamp(t.length()*(e==="-"?1.15:.87),it.minDistance,it.maxDistance));else return;i.preventDefault(),En=null,ho(-1),We.position.copy(it.target).add(t),gn()}),bf(),gn(),!0}async function Ex(){if(wx()){location.protocol==="http:"&&location.hostname==="127.0.0.1"&&location.hash==="#lx7_front"&&fetch("/render",{cache:"no-store"}).then(i=>i.json()).then(({first:i})=>{if(!/^[0-9a-f]{64}$/.test(i))return;let e=new Image;e.id="opening",e.alt="\u6765\u79C0\u697C \xB7 Blender \u539F\u59CB\u6E32\u67D3",e.onload=()=>{document.body.classList.contains("loading")&&document.body.append(e)},e.src="/render/"+i+".png"}).catch(()=>{}),_n("\u6B63\u5728\u8BFB\u53D6 v7.8 \u6821\u56ED\u6A21\u578B\u2026"),await Cr();try{let i=await Md(_n);i&&await xf(i)}catch(i){vh(i)}}}Ex().catch(vh);})();
