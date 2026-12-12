var TsuboAtlas=(()=>{var zs=Object.defineProperty;var Xc=Object.getOwnPropertyDescriptor;var Jc=Object.getOwnPropertyNames;var Zc=Object.prototype.hasOwnProperty;var jc=(r,e)=>{for(var t in e)zs(r,t,{get:e[t],enumerable:!0})},Kc=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Jc(e))!Zc.call(r,i)&&i!==t&&zs(r,i,{get:()=>e[i],enumerable:!(n=Xc(e,i))||n.enumerable});return r};var $c=r=>Kc(zs({},"__esModule",{value:!0}),r);var $g={};jc($g,{mount:()=>Kg});/**
 * @license
 * Copyright 2010-2021 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var On={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qc=0,Ka=1,eh=2;var gc=1,th=2,Ni=3,Bs=0,dt=1,vi=2,yc=1;var ki=0,Gi=1,$a=2,Qa=3,el=4,nh=5,ni=100,ih=101,rh=102,tl=103,nl=104,sh=200,oh=201,ah=202,lh=203,xc=204,vc=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=0,mh=1,gh=2,bo=3,yh=4,xh=5,vh=6,_h=7,Os=0,bh=1,wh=2,Hi=0,Mh=1,Sh=2,Th=3,Eh=4,Ah=5,_c=300,Na=301,za=302,il=303,rl=304,ka=306,Ga=307,wo=1e3,Gt=1001,Mo=1002,St=1003,sl=1004;var ol=1005;var It=1006,Lh=1007;var Ha=1008;var Ua=1009,Ch=1010,Rh=1011,$r=1012,Ph=1013,jr=1014,vn=1015,Qr=1016,Ih=1017,Dh=1018,Bh=1019,Ui=1020,Oh=1021,Rn=1022,Ht=1023,Fh=1024,Nh=1025;var oi=1026,Xi=1027,zh=1028,kh=1029,Gh=1030,Hh=1031,Uh=1032,Vh=1033,al=33776,ll=33777,cl=33778,hl=33779,ul=35840,dl=35841,fl=35842,pl=35843,Wh=36196,ml=37492,gl=37496,qh=37808,Yh=37809,Xh=37810,Jh=37811,Zh=37812,jh=37813,Kh=37814,$h=37815,Qh=37816,eu=37817,tu=37818,nu=37819,iu=37820,ru=37821,su=36492,ou=37840,au=37841,lu=37842,cu=37843,hu=37844,uu=37845,du=37846,fu=37847,pu=37848,mu=37849,gu=37850,yu=37851,xu=37852,vu=37853,_u=2200,bu=2201,wu=2202,es=2300,ts=2301,ks=2302,ii=2400,ri=2401,ns=2402,Va=2500,bc=2501,Mu=0;var _i=3e3,Wa=3001,wc=3007,Mc=3002,Su=3003,Sc=3004,Tc=3005,Ec=3006,Tu=3200,Eu=3201,bi=0,Au=1;var Gs=7680;var Lu=519,Ji=35044,is=35048;var yl="300 es",Vt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},mt=[];for(let r=0;r<256;r++)mt[r]=(r<16?"0":"")+r.toString(16);var Hs=Math.PI/180,So=180/Math.PI;function Ut(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mt[r&255]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[n&255]+mt[n>>8&255]+mt[n>>16&255]+mt[n>>24&255]).toUpperCase()}function Mt(r,e,t){return Math.max(e,Math.min(t,r))}function Cu(r,e){return(r%e+e)%e}function Us(r,e,t){return(1-t)*r+t*e}function xl(r){return(r&r-1)===0&&r!==0}function Ru(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Pu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}var $=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}};$.prototype.isVector2=!0;var ht=class{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],y=i[0],x=i[3],g=i[6],p=i[1],A=i[4],T=i[7],E=i[2],v=i[5],I=i[8];return s[0]=o*y+a*p+l*E,s[3]=o*x+a*A+l*v,s[6]=o*g+a*T+l*I,s[1]=c*y+h*p+d*E,s[4]=c*x+h*A+d*v,s[7]=c*g+h*T+d*I,s[2]=u*y+f*p+m*E,s[5]=u*x+f*A+m*v,s[8]=u*g+f*T+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=u*y,e[4]=(h*t-i*l)*y,e[5]=(i*s-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=t,n[4]*=t,n[7]*=t,this}rotate(e){let t=Math.cos(e),n=Math.sin(e),i=this.elements,s=i[0],o=i[3],a=i[6],l=i[1],c=i[4],h=i[7];return i[0]=t*s+n*l,i[3]=t*o+n*c,i[6]=t*a+n*h,i[1]=-n*s+t*l,i[4]=-n*o+t*c,i[7]=-n*a+t*h,this}translate(e,t){let n=this.elements;return n[0]+=e*n[2],n[3]+=e*n[5],n[6]+=e*n[8],n[1]+=t*n[2],n[4]+=t*n[5],n[7]+=t*n[8],this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ht.prototype.isMatrix3=!0;var zn,wn=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zn===void 0&&(zn=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),zn.width=e.width,zn.height=e.height;let n=zn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}},Iu=0,_t=class r extends Vt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Gt,i=Gt,s=It,o=Ha,a=Ht,l=Ua,c=1,h=_i){super(),Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ut(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){let i=this.image;if(i.uuid===void 0&&(i.uuid=Ut()),!t&&e.images[i.uuid]===void 0){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Vs(i[o].image)):s.push(Vs(i[o]))}else s=Vs(i);e.images[i.uuid]={uuid:i.uuid,url:s}}n.image=i.uuid}return t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case Gt:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case Gt:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&this.version++}};_t.DEFAULT_IMAGE=void 0;_t.DEFAULT_MAPPING=_c;_t.prototype.isTexture=!0;function Vs(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?wn.getDataURL(r):r.data?{data:Array.prototype.slice.call(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var We=class{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(f+1)/2,E=(g+1)/2,v=(h+u)/4,I=(d+y)/4,F=(m+x)/4;return A>T&&A>E?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=v/n,s=I/n):T>E?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=v/i,s=F/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=I/s,i=F/s),this.set(n,i,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(x-m)/p,this.y=(d-y)/p,this.z=(u-h)/p,this.w=Math.acos((c+f+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}};We.prototype.isVector4=!0;var on=class extends Vt{constructor(e,t,n){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t),n=n||{},this.texture=new _t(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:It,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};on.prototype.isWebGLRenderTarget=!0;var To=class extends on{constructor(e,t,n){super(e,t,n),this.samples=4}copy(e){return super.copy.call(this,e),this.samples=e.samples,this}};To.prototype.isWebGLMultisampleRenderTarget=!0;var ct=class{constructor(e=0,t=0,n=0,i=1){this._x=e,this._y=t,this._z=n,this._w=i}static slerp(e,t,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(e,t,i)}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],m=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==m){let x=1-a,g=l*u+c*f+h*m+d*y,p=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let E=Math.sqrt(A),v=Math.atan2(E,g*p);x=Math.sin(x*v)/E,a=Math.sin(a*v)/E}let T=a*p;if(l=l*x+u*T,c=c*x+f*T,h=h*x+m*T,d=d*x+y*T,x===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return t!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){this.copy(e).slerp(t,n)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};ct.prototype.isQuaternion=!0;var w=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return t!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return t!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=l*t+o*i-a*n,h=l*n+a*t-s*i,d=l*i+s*n-o*t,u=-s*t-o*n-a*i;return this.x=c*l+u*-s+h*-a-d*-o,this.y=h*l+u*-o+d*-s-c*-a,this.z=d*l+u*-a+c*-o-h*-s,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e,t){return t!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ws.copy(this).projectOnVector(e),this.sub(Ws)}reflect(e){return this.sub(Ws.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}};w.prototype.isVector3=!0;var Ws=new w,vl=new ct,Et=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.length;l<c;l+=3){let h=e[l],d=e[l+1],u=e[l+2];h<t&&(t=h),d<n&&(n=d),u<i&&(i=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,c=e.count;l<c;l++){let h=e.getX(l),d=e.getY(l),u=e.getZ(l);h<t&&(t=h),d<n&&(n=d),u<i&&(i=u),h>s&&(s=h),d>o&&(o=d),u>a&&(a=u)}return this.min.set(t,n,i),this.max.set(s,o,a),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return e===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new w),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new w),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);let t=e.geometry;t!==void 0&&(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox),qs.applyMatrix4(e.matrixWorld),this.union(qs));let n=e.children;for(let i=0,s=n.length;i<s;i++)this.expandByObject(n[i]);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new w),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),_r.subVectors(this.max,Li),kn.subVectors(e.a,Li),Gn.subVectors(e.b,Li),Hn.subVectors(e.c,Li),un.subVectors(Gn,kn),dn.subVectors(Hn,Gn),An.subVectors(kn,Hn);let t=[0,-un.z,un.y,0,-dn.z,dn.y,0,-An.z,An.y,un.z,0,-un.x,dn.z,0,-dn.x,An.z,0,-An.x,-un.y,un.x,0,-dn.y,dn.x,0,-An.y,An.x,0];return!Ys(t,kn,Gn,Hn,_r)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,kn,Gn,Hn,_r))?!1:(br.crossVectors(un,dn),t=[br.x,br.y,br.z],Ys(t,kn,Gn,Hn,_r))}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new w),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return Ai.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return e===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Et.prototype.isBox3=!0;var Qt=[new w,new w,new w,new w,new w,new w,new w,new w],Ai=new w,qs=new Et,kn=new w,Gn=new w,Hn=new w,un=new w,dn=new w,An=new w,Li=new w,_r=new w,br=new w,Ln=new w;function Ys(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ln.fromArray(r,s);let a=i.x*Math.abs(Ln.x)+i.y*Math.abs(Ln.y)+i.z*Math.abs(Ln.z),l=e.dot(Ln),c=t.dot(Ln),h=n.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Du=new Et,_l=new w,Xs=new w,Js=new w,Mn=class{constructor(e=new w,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Du.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new w),t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return e===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new Et),this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.add(Js.multiplyScalar(i/n)),this.radius+=i}return this}union(e){return Xs.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(_l.copy(e.center).add(Xs)),this.expandByPoint(_l.copy(e.center).sub(Xs)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new w,Zs=new w,wr=new w,fn=new w,js=new w,Mr=new w,Ks=new w,ln=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t===void 0&&(console.warn("THREE.Ray: .at() target is now required"),t=new w),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new w),t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.direction).multiplyScalar(t).add(this.origin),en.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zs.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),fn.copy(this.origin).sub(Zs);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wr),a=fn.dot(this.direction),l=-fn.dot(wr),c=fn.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.direction).multiplyScalar(d).add(this.origin),i&&i.copy(wr).multiplyScalar(u).add(Zs),f}intersectSphere(e,t){en.subVectors(e.center,this.origin);let n=en.dot(this.direction),i=en.dot(en)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return a<0&&l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i||((s>n||n!==n)&&(n=s),(o<i||i!==i)&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,n,i,s){js.subVectors(t,e),Mr.subVectors(n,e),Ks.crossVectors(js,Mr);let o=this.direction.dot(Ks),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fn.subVectors(this.origin,e);let l=a*this.direction.dot(Mr.crossVectors(fn,Mr));if(l<0)return null;let c=a*this.direction.dot(js.cross(fn));if(c<0||l+c>o)return null;let h=-a*fn.dot(Ks);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class r{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,n,i,s,o,a,l,c,h,d,u,f,m,y,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Un.setFromMatrixColumn(e,0).length(),s=1/Un.setFromMatrixColumn(e,1).length(),o=1/Un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;t[0]=u+y*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,y=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bu,e,Ou)}lookAt(e,t,n){let i=this.elements;return Ct.subVectors(e,t),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),pn.crossVectors(n,Ct),pn.lengthSq()===0&&(Math.abs(n.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),pn.crossVectors(n,Ct)),pn.normalize(),Sr.crossVectors(Ct,pn),i[0]=pn.x,i[4]=Sr.x,i[8]=Ct.x,i[1]=pn.y,i[5]=Sr.y,i[9]=Ct.y,i[2]=pn.z,i[6]=Sr.z,i[10]=Ct.z,this}multiply(e,t){return t!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],y=n[6],x=n[10],g=n[14],p=n[3],A=n[7],T=n[11],E=n[15],v=i[0],I=i[4],F=i[8],z=i[12],U=i[1],q=i[5],G=i[9],R=i[13],D=i[2],O=i[6],P=i[10],Q=i[14],se=i[3],ne=i[7],pe=i[11],fe=i[15];return s[0]=o*v+a*U+l*D+c*se,s[4]=o*I+a*q+l*O+c*ne,s[8]=o*F+a*G+l*P+c*pe,s[12]=o*z+a*R+l*Q+c*fe,s[1]=h*v+d*U+u*D+f*se,s[5]=h*I+d*q+u*O+f*ne,s[9]=h*F+d*G+u*P+f*pe,s[13]=h*z+d*R+u*Q+f*fe,s[2]=m*v+y*U+x*D+g*se,s[6]=m*I+y*q+x*O+g*ne,s[10]=m*F+y*G+x*P+g*pe,s[14]=m*z+y*R+x*Q+g*fe,s[3]=p*v+A*U+T*D+E*se,s[7]=p*I+A*q+T*O+E*ne,s[11]=p*F+A*G+T*P+E*pe,s[15]=p*z+A*R+T*Q+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],y=e[7],x=e[11],g=e[15];return m*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+y*(+t*l*f-t*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+x*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+g*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],y=e[13],x=e[14],g=e[15],p=d*x*c-y*u*c+y*l*f-a*x*f-d*l*g+a*u*g,A=m*u*c-h*x*c-m*l*f+o*x*f+h*l*g-o*u*g,T=h*y*c-m*d*c+m*a*f-o*y*f-h*a*g+o*d*g,E=m*d*l-h*y*l-m*a*u+o*y*u+h*a*x-o*d*x,v=t*p+n*A+i*T+s*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/v;return e[0]=p*I,e[1]=(y*u*s-d*x*s-y*i*f+n*x*f+d*i*g-n*u*g)*I,e[2]=(a*x*s-y*l*s+y*i*c-n*x*c-a*i*g+n*l*g)*I,e[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*I,e[4]=A*I,e[5]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*I,e[6]=(m*l*s-o*x*s-m*i*c+t*x*c+o*i*g-t*l*g)*I,e[7]=(o*u*s-h*l*s+h*i*c-t*u*c-o*i*f+t*l*f)*I,e[8]=T*I,e[9]=(m*d*s-h*y*s-m*n*f+t*y*f+h*n*g-t*d*g)*I,e[10]=(o*y*s-m*a*s+m*n*c-t*y*c-o*n*g+t*a*g)*I,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*f-t*a*f)*I,e[12]=E*I,e[13]=(h*y*i-m*d*i+m*n*u-t*y*u-h*n*x+t*d*x)*I,e[14]=(m*a*i-o*y*i-m*n*l+t*y*l+o*n*x-t*a*x)*I,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n){return this.set(1,t,n,0,e,1,n,0,e,t,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,m=s*d,y=o*h,x=o*d,g=a*d,p=l*c,A=l*h,T=l*d,E=n.x,v=n.y,I=n.z;return i[0]=(1-(y+g))*E,i[1]=(f+T)*E,i[2]=(m-A)*E,i[3]=0,i[4]=(f-T)*v,i[5]=(1-(u+g))*v,i[6]=(x+p)*v,i[7]=0,i[8]=(m+A)*I,i[9]=(x-p)*I,i[10]=(1-(u+y))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Un.set(i[0],i[1],i[2]).length(),o=Un.set(i[4],i[5],i[6]).length(),a=Un.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ft.copy(this);let c=1/s,h=1/o,d=1/a;return Ft.elements[0]*=c,Ft.elements[1]*=c,Ft.elements[2]*=c,Ft.elements[4]*=h,Ft.elements[5]*=h,Ft.elements[6]*=h,Ft.elements[8]*=d,Ft.elements[9]*=d,Ft.elements[10]*=d,t.setFromRotationMatrix(Ft),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o){o===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let a=this.elements,l=2*s/(t-e),c=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),u=-(o+s)/(o-s),f=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=c,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,n,i,s,o){let a=this.elements,l=1/(t-e),c=1/(n-i),h=1/(o-s),d=(t+e)*l,u=(n+i)*c,f=(o+s)*h;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=-2*h,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Se.prototype.isMatrix4=!0;var Un=new w,Ft=new Se,Bu=new w(0,0,0),Ou=new w(1,1,1),pn=new w,Sr=new w,Ct=new w,bl=new Se,wl=new ct,ai=class r{constructor(e=0,t=0,n=0,i=r.DefaultOrder){this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,n){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t=t||this._order,t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bl,t,n)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new w(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}};ai.prototype.isEuler=!0;ai.DefaultOrder="XYZ";ai.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];var rs=class{constructor(){this.mask=1}set(e){this.mask=1<<e|0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}},Fu=0,Ml=new w,Vn=new ct,tn=new Se,Tr=new w,Ci=new w,Nu=new w,zu=new ct,Sl=new w(1,0,0),Tl=new w(0,1,0),El=new w(0,0,1),ku={type:"added"},Al={type:"removed"},Je=class r extends Vt{constructor(){super(),Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ut(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DefaultUp.clone();let e=new w,t=new ai,n=new ct,i=new w(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Se},normalMatrix:{value:new ht}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=r.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.multiply(Vn),this}rotateOnWorldAxis(e,t){return Vn.setFromAxisAngle(e,t),this.quaternion.premultiply(Vn),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Ci,Tr,this.up):tn.lookAt(Tr,Ci,this.up),this.quaternion.setFromRotationMatrix(tn),i&&(tn.extractRotation(i.matrixWorld),Vn.setFromRotationMatrix(tn),this.quaternion.premultiply(Vn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ku)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Al)),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(Al)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getWorldPosition(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new w),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new ct),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,Nu),e}getWorldScale(e){return e===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new w),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,zu,e),e}getWorldDirection(e){e===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new w),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Je.DefaultUp=new w(0,1,0);Je.DefaultMatrixAutoUpdate=!0;Je.prototype.isObject3D=!0;var $s=new w,Gu=new w,Hu=new ht,Pt=class{constructor(e=new w(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$s.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new w),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){t===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new w);let n=e.delta($s),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(n).multiplyScalar(s).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new w),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hu.getNormalMatrix(e),i=this.coplanarPoint($s).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};Pt.prototype.isPlane=!0;var Nt=new w,nn=new w,Qs=new w,rn=new w,Wn=new w,qn=new w,Ll=new w,eo=new w,to=new w,no=new w,vt=class r{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new w),i.subVectors(n,t),Nt.subVectors(e,t),i.cross(Nt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Nt.subVectors(i,t),nn.subVectors(n,t),Qs.subVectors(e,t);let o=Nt.dot(Nt),a=Nt.dot(nn),l=Nt.dot(Qs),c=nn.dot(nn),h=nn.dot(Qs),d=o*c-a*a;if(s===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),s=new w),d===0)return s.set(-2,-1,-1);let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,rn),rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getUV(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,rn),l.set(0,0),l.addScaledVector(s,rn.x),l.addScaledVector(o,rn.y),l.addScaledVector(a,rn.z),l}static isFrontFacing(e,t,n,i){return Nt.subVectors(n,t),nn.subVectors(e,t),Nt.cross(nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nt.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Nt.cross(nn).length()*.5}getMidpoint(e){return e===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new w),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new Pt),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return r.getUV(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){t===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new w);let n=this.a,i=this.b,s=this.c,o,a;Wn.subVectors(i,n),qn.subVectors(s,n),eo.subVectors(e,n);let l=Wn.dot(eo),c=qn.dot(eo);if(l<=0&&c<=0)return t.copy(n);to.subVectors(e,i);let h=Wn.dot(to),d=qn.dot(to);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Wn,o);no.subVectors(e,s);let f=Wn.dot(no),m=qn.dot(no);if(m>=0&&f<=m)return t.copy(s);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(qn,a);let x=h*m-f*d;if(x<=0&&d-h>=0&&f-m>=0)return Ll.subVectors(s,i),a=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(Ll,a);let g=1/(x+y+u);return o=y*g,a=u*g,t.copy(n).addScaledVector(Wn,o).addScaledVector(qn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uu=0;function ft(){Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ut(),this.name="",this.type="Material",this.fog=!0,this.blending=Gi,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=xc,this.blendDst=vc,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}ft.prototype=Object.assign(Object.create(Vt.prototype),{constructor:ft,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(r){if(r!==void 0)for(let e in r){let t=r[e];if(t===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}if(e==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===yc;continue}let n=this[e];if(n===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}n&&n.isColor?n.set(t):n&&n.isVector3&&t&&t.isVector3?n.copy(t):this[e]=t}},toJSON:function(r){let e=r===void 0||typeof r=="string";e&&(r={textures:{},images:{}});let t={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(t.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(r).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(r).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(r).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(r).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(r).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(r).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(r).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(r).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(r).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(r).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(r).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(r).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(r).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(r).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(r).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(r).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(r).uuid),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(t.blending=this.blending),this.side!==Bs&&(t.side=this.side),this.vertexColors&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=this.transparent),t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.stencilWrite=this.stencilWrite,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(t.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(t.wireframe=this.wireframe),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(t.morphTargets=!0),this.morphNormals===!0&&(t.morphNormals=!0),this.skinning===!0&&(t.skinning=!0),this.flatShading===!0&&(t.flatShading=this.flatShading),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(t.userData=this.userData);function n(i){let s=[];for(let o in i){let a=i[o];delete a.metadata,s.push(a)}return s}if(e){let i=n(r.textures),s=n(r.images);i.length>0&&(t.textures=i),s.length>0&&(t.images=s)}return t},clone:function(){return new this.constructor().copy(this)},copy:function(r){this.name=r.name,this.fog=r.fog,this.blending=r.blending,this.side=r.side,this.vertexColors=r.vertexColors,this.opacity=r.opacity,this.transparent=r.transparent,this.blendSrc=r.blendSrc,this.blendDst=r.blendDst,this.blendEquation=r.blendEquation,this.blendSrcAlpha=r.blendSrcAlpha,this.blendDstAlpha=r.blendDstAlpha,this.blendEquationAlpha=r.blendEquationAlpha,this.depthFunc=r.depthFunc,this.depthTest=r.depthTest,this.depthWrite=r.depthWrite,this.stencilWriteMask=r.stencilWriteMask,this.stencilFunc=r.stencilFunc,this.stencilRef=r.stencilRef,this.stencilFuncMask=r.stencilFuncMask,this.stencilFail=r.stencilFail,this.stencilZFail=r.stencilZFail,this.stencilZPass=r.stencilZPass,this.stencilWrite=r.stencilWrite;let e=r.clippingPlanes,t=null;if(e!==null){let n=e.length;t=new Array(n);for(let i=0;i!==n;++i)t[i]=e[i].clone()}return this.clippingPlanes=t,this.clipIntersection=r.clipIntersection,this.clipShadows=r.clipShadows,this.shadowSide=r.shadowSide,this.colorWrite=r.colorWrite,this.precision=r.precision,this.polygonOffset=r.polygonOffset,this.polygonOffsetFactor=r.polygonOffsetFactor,this.polygonOffsetUnits=r.polygonOffsetUnits,this.dithering=r.dithering,this.alphaTest=r.alphaTest,this.alphaToCoverage=r.alphaToCoverage,this.premultipliedAlpha=r.premultipliedAlpha,this.visible=r.visible,this.toneMapped=r.toneMapped,this.userData=JSON.parse(JSON.stringify(r.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(ft.prototype,"needsUpdate",{set:function(r){r===!0&&this.version++}});var Ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zt={h:0,s:0,l:0},Er={h:0,s:0,l:0};function io(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function ro(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function so(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var be=class{constructor(e,t,n){return t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this}setRGB(e,t,n){return this.r=e,this.g=t,this.b=n,this}setHSL(e,t,n){if(e=Cu(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let i=n<=.5?n*(1+t):n+t-n*t,s=2*n-i;this.r=io(s,i,e+1/3),this.g=io(s,i,e),this.b=io(s,i,e-1/3)}return this}setStyle(e){function t(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let i,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,t(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,t(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){let a=parseFloat(i[1])/360,l=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return t(i[4]),this.setHSL(a,l,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=n[1],s=i.length;if(s===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(s===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){let t=Ac[e.toLowerCase()];return t!==void 0?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){let n=t>0?1/t:1;return this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){e===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});let t=this.r,n=this.g,i=this.b,s=Math.max(t,n,i),o=Math.min(t,n,i),a,l,c=(o+s)/2;if(o===s)a=0,l=0;else{let h=s-o;switch(l=c<=.5?h/(s+o):h/(2-s-o),s){case t:a=(n-i)/h+(n<i?6:0);break;case n:a=(i-t)/h+2;break;case i:a=(t-n)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(e,t,n){return this.getHSL(zt),zt.h+=e,zt.s+=t,zt.l+=n,this.setHSL(zt.h,zt.s,zt.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zt),e.getHSL(Er);let n=Us(zt.h,Er.h,t),i=Us(zt.s,Er.s,t),s=Us(zt.l,Er.l,t);return this.setHSL(n,i,s),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),e.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}};be.NAMES=Ac;be.prototype.isColor=!0;be.prototype.r=1;be.prototype.g=1;be.prototype.b=1;var Zi=class extends ft{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Os,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}};Zi.prototype.isMeshBasicMaterial=!0;var nt=new w,Ar=new $,ot=class{constructor(e,t,n){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n===!0,this.usage=Ji,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}copyColorsArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),o=new be),t[n++]=o.r,t[n++]=o.g,t[n++]=o.b}return this}copyVector2sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),o=new $),t[n++]=o.x,t[n++]=o.y}return this}copyVector3sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),o=new w),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z}return this}copyVector4sArray(e){let t=this.array,n=0;for(let i=0,s=e.length;i<s;i++){let o=e[i];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),o=new We),t[n++]=o.x,t[n++]=o.y,t[n++]=o.z,t[n++]=o.w}return this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nt.fromBufferAttribute(this,t),nt.applyMatrix3(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.applyMatrix4(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.applyNormalMatrix(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nt.x=this.getX(t),nt.y=this.getY(t),nt.z=this.getZ(t),nt.transformDirection(e),this.setXYZ(t,nt.x,nt.y,nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){return this.array[e*this.itemSize]}setX(e,t){return this.array[e*this.itemSize]=t,this}getY(e){return this.array[e*this.itemSize+1]}setY(e,t){return this.array[e*this.itemSize+1]=t,this}getZ(e){return this.array[e*this.itemSize+2]}setZ(e,t){return this.array[e*this.itemSize+2]=t,this}getW(e){return this.array[e*this.itemSize+3]}setW(e,t){return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ji&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}};ot.prototype.isBufferAttribute=!0;var ss=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Eo=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};Eo.prototype.isFloat16BufferAttribute=!0;var Qe=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}};function Lc(r){if(r.length===0)return-1/0;let e=r[0];for(let t=1,n=r.length;t<n;++t)r[t]>e&&(e=r[t]);return e}var Vu=0,Yt=new Se,oo=new Je,Yn=new w,Rt=new Et,Ri=new Et,ut=new w,qe=class r extends Vt{constructor(){super(),Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ut(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lc(e)>65535?os:ss)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Rt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Rt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ri.setFromBufferAttribute(a),this.morphTargetsRelative?(ut.addVectors(Rt.min,Ri.min),Rt.expandByPoint(ut),ut.addVectors(Rt.max,Ri.max),Rt.expandByPoint(ut)):(Rt.expandByPoint(Ri.min),Rt.expandByPoint(Ri.max))}Rt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ut.fromBufferAttribute(a,c),l&&(Yn.fromBufferAttribute(e,c),ut.add(Yn)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;t.tangent===void 0&&this.setAttribute("tangent",new ot(new Float32Array(4*a),4));let l=t.tangent.array,c=[],h=[];for(let U=0;U<a;U++)c[U]=new w,h[U]=new w;let d=new w,u=new w,f=new w,m=new $,y=new $,x=new $,g=new w,p=new w;function A(U,q,G){d.fromArray(i,U*3),u.fromArray(i,q*3),f.fromArray(i,G*3),m.fromArray(o,U*2),y.fromArray(o,q*2),x.fromArray(o,G*2),u.sub(d),f.sub(d),y.sub(m),x.sub(m);let R=1/(y.x*x.y-x.x*y.y);isFinite(R)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-y.y).multiplyScalar(R),p.copy(f).multiplyScalar(y.x).addScaledVector(u,-x.x).multiplyScalar(R),c[U].add(g),c[q].add(g),c[G].add(g),h[U].add(p),h[q].add(p),h[G].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let U=0,q=T.length;U<q;++U){let G=T[U],R=G.start,D=G.count;for(let O=R,P=R+D;O<P;O+=3)A(n[O+0],n[O+1],n[O+2])}let E=new w,v=new w,I=new w,F=new w;function z(U){I.fromArray(s,U*3),F.copy(I);let q=c[U];E.copy(q),E.sub(I.multiplyScalar(I.dot(q))).normalize(),v.crossVectors(F,q);let R=v.dot(h[U])<0?-1:1;l[U*4]=E.x,l[U*4+1]=E.y,l[U*4+2]=E.z,l[U*4+3]=R}for(let U=0,q=T.length;U<q;++U){let G=T[U],R=G.start,D=G.count;for(let O=R,P=R+D;O<P;O+=3)z(n[O+0]),z(n[O+1]),z(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new w,s=new w,o=new w,a=new w,l=new w,c=new w,h=new w,d=new w;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),y=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(e,t){if(!(e&&e.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}t===void 0&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let n=this.attributes;for(let i in n){if(e.attributes[i]===void 0)continue;let o=n[i].array,a=e.attributes[i],l=a.array,c=a.itemSize*t,h=Math.min(l.length,o.length-c);for(let d=0,u=c;d<h;d++,u++)o[u]=l[d]}return this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,x=l.length;y<x;y++){f=l[y]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new ot(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new r().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.prototype.isBufferGeometry=!0;var Cl=new Se,Xn=new ln,ao=new Mn,mn=new w,gn=new w,yn=new w,lo=new w,co=new w,ho=new w,Lr=new w,Cr=new w,Rr=new w,Pr=new $,Ir=new $,Dr=new $,uo=new w,Br=new w,yt=class extends Je{constructor(e=new qe,t=new Zi){super(),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),e.ray.intersectsSphere(ao)===!1)||(Cl.copy(s).invert(),Xn.copy(e.ray).applyMatrix4(Cl),n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1))return;let o;if(n.isBufferGeometry){let a=n.index,l=n.attributes.position,c=n.morphAttributes.position,h=n.morphTargetsRelative,d=n.attributes.uv,u=n.attributes.uv2,f=n.groups,m=n.drawRange;if(a!==null)if(Array.isArray(i))for(let y=0,x=f.length;y<x;y++){let g=f[y],p=i[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(g.start+g.count,m.start+m.count);for(let E=A,v=T;E<v;E+=3){let I=a.getX(E),F=a.getX(E+1),z=a.getX(E+2);o=Or(this,p,e,Xn,l,c,h,d,u,I,F,z),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{let y=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=y,p=x;g<p;g+=3){let A=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);o=Or(this,i,e,Xn,l,c,h,d,u,A,T,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(i))for(let y=0,x=f.length;y<x;y++){let g=f[y],p=i[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(g.start+g.count,m.start+m.count);for(let E=A,v=T;E<v;E+=3){let I=E,F=E+1,z=E+2;o=Or(this,p,e,Xn,l,c,h,d,u,I,F,z),o&&(o.faceIndex=Math.floor(E/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{let y=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=y,p=x;g<p;g+=3){let A=g,T=g+1,E=g+2;o=Or(this,i,e,Xn,l,c,h,d,u,A,T,E),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}};yt.prototype.isMesh=!0;function Wu(r,e,t,n,i,s,o,a){let l;if(e.side===dt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side!==vi,a),l===null)return null;Br.copy(a),Br.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:r}}function Or(r,e,t,n,i,s,o,a,l,c,h,d){mn.fromBufferAttribute(i,c),gn.fromBufferAttribute(i,h),yn.fromBufferAttribute(i,d);let u=r.morphTargetInfluences;if(e.morphTargets&&s&&u){Lr.set(0,0,0),Cr.set(0,0,0),Rr.set(0,0,0);for(let m=0,y=s.length;m<y;m++){let x=u[m],g=s[m];x!==0&&(lo.fromBufferAttribute(g,c),co.fromBufferAttribute(g,h),ho.fromBufferAttribute(g,d),o?(Lr.addScaledVector(lo,x),Cr.addScaledVector(co,x),Rr.addScaledVector(ho,x)):(Lr.addScaledVector(lo.sub(mn),x),Cr.addScaledVector(co.sub(gn),x),Rr.addScaledVector(ho.sub(yn),x)))}mn.add(Lr),gn.add(Cr),yn.add(Rr)}r.isSkinnedMesh&&e.skinning&&(r.boneTransform(c,mn),r.boneTransform(h,gn),r.boneTransform(d,yn));let f=Wu(r,e,t,n,mn,gn,yn,uo);if(f){a&&(Pr.fromBufferAttribute(a,c),Ir.fromBufferAttribute(a,h),Dr.fromBufferAttribute(a,d),f.uv=vt.getUV(uo,mn,gn,yn,Pr,Ir,Dr,new $)),l&&(Pr.fromBufferAttribute(l,c),Ir.fromBufferAttribute(l,h),Dr.fromBufferAttribute(l,d),f.uv2=vt.getUV(uo,mn,gn,yn,Pr,Ir,Dr,new $));let m={a:c,b:h,c:d,normal:new w,materialIndex:0};vt.getNormal(mn,gn,yn,m.normal),f.face=m}return f}var ji=class extends qe{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function m(y,x,g,p,A,T,E,v,I,F,z){let U=T/I,q=E/F,G=T/2,R=E/2,D=v/2,O=I+1,P=F+1,Q=0,se=0,ne=new w;for(let pe=0;pe<P;pe++){let fe=pe*q-R;for(let Me=0;Me<O;Me++){let Te=Me*U-G;ne[y]=Te*p,ne[x]=fe*A,ne[g]=D,c.push(ne.x,ne.y,ne.z),ne[y]=0,ne[x]=0,ne[g]=v>0?1:-1,h.push(ne.x,ne.y,ne.z),d.push(Me/I),d.push(1-pe/F),Q+=1}}for(let pe=0;pe<F;pe++)for(let fe=0;fe<I;fe++){let Me=u+fe+O*pe,Te=u+fe+O*(pe+1),J=u+(fe+1)+O*(pe+1),He=u+(fe+1)+O*pe;l.push(Me,Te,He),l.push(Te,J,He),se+=6}a.addGroup(f,se,z),f+=se,u+=Q}}};function li(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function xt(r){let e={};for(let t=0;t<r.length;t++){let n=li(r[t]);for(let i in n)e[i]=n[i]}return e}var qu={clone:li,merge:xt},Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends ft{constructor(e){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Yu,this.fragmentShader=Xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=li(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};cn.prototype.isShaderMaterial=!0;var Ki=class extends Je{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){e===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new w),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};Ki.prototype.isCamera=!0;var gt=class extends Ki{constructor(e=50,t=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};gt.prototype.isPerspectiveCamera=!0;var Jn=90,Zn=1,$i=class extends Je{constructor(e,t,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;let i=new gt(Jn,Zn,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new w(1,0,0)),this.add(i);let s=new gt(Jn,Zn,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new w(-1,0,0)),this.add(s);let o=new gt(Jn,Zn,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(new w(0,1,0)),this.add(o);let a=new gt(Jn,Zn,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(new w(0,-1,0)),this.add(a);let l=new gt(Jn,Zn,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new w(0,0,1)),this.add(l);let c=new gt(Jn,Zn,e,t);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new w(0,0,-1)),this.add(c)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,s,o,a,l,c]=this.children,h=e.xr.enabled,d=e.getRenderTarget();e.xr.enabled=!1;let u=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,s),e.setRenderTarget(n,2),e.render(t,o),e.setRenderTarget(n,3),e.render(t,a),e.setRenderTarget(n,4),e.render(t,l),n.texture.generateMipmaps=u,e.setRenderTarget(n,5),e.render(t,c),e.setRenderTarget(d),e.xr.enabled=h}},ci=class extends _t{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Na,a=a!==void 0?a:Rn,super(e,t,n,i,s,o,a,l,c,h),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};ci.prototype.isCubeTexture=!0;var as=class extends on{constructor(e,t,n){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=n),super(e,e,t),t=t||{},this.texture=new ci(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:It,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=Ht,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ji(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dt,blending:ki});s.uniforms.tEquirect.value=t;let o=new yt(i,s),a=t.minFilter;return t.minFilter===Ha&&(t.minFilter=It),new $i(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}};as.prototype.isWebGLCubeRenderTarget=!0;var ls=class extends _t{constructor(e,t,n,i,s,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,s,d,u),this.image={data:e||null,width:t||1,height:n||1},this.magFilter=c!==void 0?c:St,this.minFilter=h!==void 0?h:St,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};ls.prototype.isDataTexture=!0;var jn=new Mn,Fr=new w,hi=class{constructor(e=new Pt,t=new Pt,n=new Pt,i=new Pt,s=new Pt,o=new Pt){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7],u=n[8],f=n[9],m=n[10],y=n[11],x=n[12],g=n[13],p=n[14],A=n[15];return t[0].setComponents(a-i,d-l,y-u,A-x).normalize(),t[1].setComponents(a+i,d+l,y+u,A+x).normalize(),t[2].setComponents(a+s,d+c,y+f,A+g).normalize(),t[3].setComponents(a-s,d-c,y-f,A-g).normalize(),t[4].setComponents(a-o,d-h,y-m,A-p).normalize(),t[5].setComponents(a+o,d+h,y+m,A+p).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSprite(e){return jn.center.set(0,0,0),jn.radius=.7071067811865476,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fr.x=i.normal.x>0?e.max.x:e.min.x,Fr.y=i.normal.y>0?e.max.y:e.min.y,Fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cc(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ju(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let d=c.array,u=c.usage,f=r.createBuffer();r.bindBuffer(h,f),r.bufferData(h,d,u),c.onUploadCallback();let m=5126;return d instanceof Float32Array?m=5126:d instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):d instanceof Uint16Array?c.isFloat16BufferAttribute?t?m=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):m=5123:d instanceof Int16Array?m=5122:d instanceof Uint32Array?m=5125:d instanceof Int32Array?m=5124:d instanceof Int8Array?m=5120:d instanceof Uint8Array&&(m=5121),{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,h,d){let u=h.array,f=h.updateRange;r.bindBuffer(d,c),f.count===-1?r.bufferSubData(d,0,u):(t?r.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):r.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1)}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);d===void 0?n.set(c,i(c,h)):d.version<c.version&&(s(d.buffer,c,h),d.version=c.version)}return{get:o,remove:a,update:l}}var Ao=class extends qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],y=[],x=[];for(let g=0;g<h;g++){let p=g*u-o;for(let A=0;A<c;A++){let T=A*d-s;m.push(T,-p,0),y.push(0,0,1),x.push(A/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let p=0;p<a;p++){let A=p+c*g,T=p+c*(g+1),E=p+1+c*(g+1),v=p+1+c*g;f.push(A,T,v),f.push(T,E,v)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(x,2))}},Zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,$u=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ed="vec3 transformed = vec3( position );",td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`,id=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif`,pd=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,bd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,Ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,Pd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`,Bd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`,Od=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nd=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,Gd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`,Hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ud=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zd=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,nf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];
	#endif
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,of=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,af=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,lf=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xf=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,vf=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_f=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
#endif`,bf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,Sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rf=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,Pf=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,If=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Df=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Bf=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Of=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Ff=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Nf=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kf=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Wf=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,qf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qf=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,np=`#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ip=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,sp=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,ap=`#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lp=`#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
}`,cp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
}`,hp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,pp=`#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,gp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,ze={alphamap_fragment:Zu,alphamap_pars_fragment:ju,alphatest_fragment:Ku,aomap_fragment:$u,aomap_pars_fragment:Qu,begin_vertex:ed,beginnormal_vertex:td,bsdfs:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:rd,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:od,clipping_planes_vertex:ad,color_fragment:ld,color_pars_fragment:cd,color_pars_vertex:hd,color_vertex:ud,common:dd,cube_uv_reflection_fragment:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:yd,emissivemap_pars_fragment:xd,encodings_fragment:vd,encodings_pars_fragment:_d,envmap_fragment:bd,envmap_common_pars_fragment:wd,envmap_pars_fragment:Md,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Od,envmap_vertex:Td,fog_vertex:Ed,fog_pars_vertex:Ad,fog_fragment:Ld,fog_pars_fragment:Cd,gradientmap_pars_fragment:Rd,lightmap_fragment:Pd,lightmap_pars_fragment:Id,lights_lambert_vertex:Dd,lights_pars_begin:Bd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Nd,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Ud,lights_fragment_maps:Vd,lights_fragment_end:Wd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:Jd,map_fragment:Zd,map_pars_fragment:jd,map_particle_fragment:Kd,map_particle_pars_fragment:$d,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:ef,morphnormal_vertex:tf,morphtarget_pars_vertex:nf,morphtarget_vertex:rf,normal_fragment_begin:sf,normal_fragment_maps:of,normalmap_pars_fragment:af,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:cf,clearcoat_pars_fragment:hf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:xf,shadowmap_pars_vertex:vf,shadowmap_vertex:_f,shadowmask_pars_fragment:bf,skinbase_vertex:wf,skinning_pars_vertex:Mf,skinning_vertex:Sf,skinnormal_vertex:Tf,specularmap_fragment:Ef,specularmap_pars_fragment:Af,tonemapping_fragment:Lf,tonemapping_pars_fragment:Cf,transmissionmap_fragment:Rf,transmissionmap_pars_fragment:Pf,uv_pars_fragment:If,uv_pars_vertex:Df,uv_vertex:Bf,uv2_pars_fragment:Of,uv2_pars_vertex:Ff,uv2_vertex:Nf,worldpos_vertex:zf,background_frag:kf,background_vert:Gf,cube_frag:Hf,cube_vert:Uf,depth_frag:Vf,depth_vert:Wf,distanceRGBA_frag:qf,distanceRGBA_vert:Yf,equirect_frag:Xf,equirect_vert:Jf,linedashed_frag:Zf,linedashed_vert:jf,meshbasic_frag:Kf,meshbasic_vert:$f,meshlambert_frag:Qf,meshlambert_vert:ep,meshmatcap_frag:tp,meshmatcap_vert:np,meshtoon_frag:ip,meshtoon_vert:rp,meshphong_frag:sp,meshphong_vert:op,meshphysical_frag:ap,meshphysical_vert:lp,normal_frag:cp,normal_vert:hp,points_frag:up,points_vert:dp,shadow_frag:fp,shadow_vert:pp,sprite_frag:mp,sprite_vert:gp},de={common:{diffuse:{value:new be(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new ht},uv2Transform:{value:new ht},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ht}},sprite:{diffuse:{value:new be(15658734)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new ht}}},Xt={basic:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:xt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:xt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:xt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new be(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:xt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:xt([de.points,de.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:xt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:xt([de.common,de.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:xt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:ze.normal_vert,fragmentShader:ze.normal_frag},sprite:{uniforms:xt([de.sprite,de.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},cube:{uniforms:xt([de.envmap,{opacity:{value:1}}]),vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:xt([de.common,de.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:xt([de.lights,de.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Xt.physical={uniforms:xt([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new $(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new be(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};function yp(r,e,t,n,i){let s=new be(0),o=0,a,l,c=null,h=0,d=null;function u(m,y,x,g){let p=y.isScene===!0?y.background:null;p&&p.isTexture&&(p=e.get(p));let A=r.xr,T=A.getSession&&A.getSession();T&&T.environmentBlendMode==="additive"&&(p=null),p===null?f(s,o):p&&p.isColor&&(f(p,1),g=!0),(r.autoClear||g)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),p&&(p.isCubeTexture||p.mapping===ka)?(l===void 0&&(l=new yt(new ji(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:li(Xt.cube.uniforms),vertexShader:Xt.cube.vertexShader,fragmentShader:Xt.cube.fragmentShader,side:dt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,v,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p._needsFlipEnvMap?-1:1,(c!==p||h!==p.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,c=p,h=p.version,d=r.toneMapping),m.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new yt(new Ao(2,2),new cn({name:"BackgroundMaterial",uniforms:li(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||h!==p.version||d!==r.toneMapping)&&(a.material.needsUpdate=!0,c=p,h=p.version,d=r.toneMapping),m.unshift(a,a.geometry,a.material,0,0,null))}function f(m,y){t.buffers.color.setClear(m.r,m.g,m.b,y,i)}return{getClearColor:function(){return s},setClearColor:function(m,y=1){s.set(m),o=y,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,f(s,o)},render:u}}function xp(r,e,t,n){let i=r.getParameter(34921),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=y(null),c=l;function h(R,D,O,P,Q){let se=!1;if(o){let ne=m(P,O,D);c!==ne&&(c=ne,u(c.object)),se=x(P,Q),se&&g(P,Q)}else{let ne=D.wireframe===!0;(c.geometry!==P.id||c.program!==O.id||c.wireframe!==ne)&&(c.geometry=P.id,c.program=O.id,c.wireframe=ne,se=!0)}R.isInstancedMesh===!0&&(se=!0),Q!==null&&t.update(Q,34963),se&&(I(R,D,O,P),Q!==null&&r.bindBuffer(34963,t.get(Q).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function u(R){return n.isWebGL2?r.bindVertexArray(R):s.bindVertexArrayOES(R)}function f(R){return n.isWebGL2?r.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function m(R,D,O){let P=O.wireframe===!0,Q=a[R.id];Q===void 0&&(Q={},a[R.id]=Q);let se=Q[D.id];se===void 0&&(se={},Q[D.id]=se);let ne=se[P];return ne===void 0&&(ne=y(d()),se[P]=ne),ne}function y(R){let D=[],O=[],P=[];for(let Q=0;Q<i;Q++)D[Q]=0,O[Q]=0,P[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:R,attributes:{},index:null}}function x(R,D){let O=c.attributes,P=R.attributes,Q=0;for(let se in P){let ne=O[se],pe=P[se];if(ne===void 0||ne.attribute!==pe||ne.data!==pe.data)return!0;Q++}return c.attributesNum!==Q||c.index!==D}function g(R,D){let O={},P=R.attributes,Q=0;for(let se in P){let ne=P[se],pe={};pe.attribute=ne,ne.data&&(pe.data=ne.data),O[se]=pe,Q++}c.attributes=O,c.attributesNum=Q,c.index=D}function p(){let R=c.newAttributes;for(let D=0,O=R.length;D<O;D++)R[D]=0}function A(R){T(R,0)}function T(R,D){let O=c.newAttributes,P=c.enabledAttributes,Q=c.attributeDivisors;O[R]=1,P[R]===0&&(r.enableVertexAttribArray(R),P[R]=1),Q[R]!==D&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,D),Q[R]=D)}function E(){let R=c.newAttributes,D=c.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==R[O]&&(r.disableVertexAttribArray(O),D[O]=0)}function v(R,D,O,P,Q,se){n.isWebGL2===!0&&(O===5124||O===5125)?r.vertexAttribIPointer(R,D,O,Q,se):r.vertexAttribPointer(R,D,O,P,Q,se)}function I(R,D,O,P){if(n.isWebGL2===!1&&(R.isInstancedMesh||P.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();let Q=P.attributes,se=O.getAttributes(),ne=D.defaultAttributeValues;for(let pe in se){let fe=se[pe];if(fe>=0){let Me=Q[pe];if(Me!==void 0){let Te=Me.normalized,J=Me.itemSize,He=t.get(Me);if(He===void 0)continue;let Oe=He.buffer,_e=He.type,we=He.bytesPerElement;if(Me.isInterleavedBufferAttribute){let le=Me.data,ue=le.stride,Ce=Me.offset;le&&le.isInstancedInterleavedBuffer?(T(fe,le.meshPerAttribute),P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)):A(fe),r.bindBuffer(34962,Oe),v(fe,J,_e,Te,ue*we,Ce*we)}else Me.isInstancedBufferAttribute?(T(fe,Me.meshPerAttribute),P._maxInstanceCount===void 0&&(P._maxInstanceCount=Me.meshPerAttribute*Me.count)):A(fe),r.bindBuffer(34962,Oe),v(fe,J,_e,Te,0,0)}else if(pe==="instanceMatrix"){let Te=t.get(R.instanceMatrix);if(Te===void 0)continue;let J=Te.buffer,He=Te.type;T(fe+0,1),T(fe+1,1),T(fe+2,1),T(fe+3,1),r.bindBuffer(34962,J),r.vertexAttribPointer(fe+0,4,He,!1,64,0),r.vertexAttribPointer(fe+1,4,He,!1,64,16),r.vertexAttribPointer(fe+2,4,He,!1,64,32),r.vertexAttribPointer(fe+3,4,He,!1,64,48)}else if(pe==="instanceColor"){let Te=t.get(R.instanceColor);if(Te===void 0)continue;let J=Te.buffer,He=Te.type;T(fe,1),r.bindBuffer(34962,J),r.vertexAttribPointer(fe,3,He,!1,12,0)}else if(ne!==void 0){let Te=ne[pe];if(Te!==void 0)switch(Te.length){case 2:r.vertexAttrib2fv(fe,Te);break;case 3:r.vertexAttrib3fv(fe,Te);break;case 4:r.vertexAttrib4fv(fe,Te);break;default:r.vertexAttrib1fv(fe,Te)}}}}E()}function F(){q();for(let R in a){let D=a[R];for(let O in D){let P=D[O];for(let Q in P)f(P[Q].object),delete P[Q];delete D[O]}delete a[R]}}function z(R){if(a[R.id]===void 0)return;let D=a[R.id];for(let O in D){let P=D[O];for(let Q in P)f(P[Q].object),delete P[Q];delete D[O]}delete a[R.id]}function U(R){for(let D in a){let O=a[D];if(O[R.id]===void 0)continue;let P=O[R.id];for(let Q in P)f(P[Q].object),delete P[Q];delete O[R.id]}}function q(){G(),c!==l&&(c=l,u(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:q,resetDefaultState:G,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:U,initAttributes:p,enableAttribute:A,disableUnusedAttributes:E}}function vp(r,e,t,n){let i=n.isWebGL2,s;function o(c){s=c}function a(c,h){r.drawArrays(s,c,h),t.update(h,s,1)}function l(c,h,d){if(d===0)return;let u,f;if(i)u=r,f="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](s,c,h,d),t.update(h,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function _p(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(v){if(v==="highp"){if(r.getShaderPrecisionFormat(35633,36338).precision>0&&r.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(35633,36337).precision>0&&r.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&r instanceof WebGL2ComputeRenderingContext,a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=t.logarithmicDepthBuffer===!0,h=r.getParameter(34930),d=r.getParameter(35660),u=r.getParameter(3379),f=r.getParameter(34076),m=r.getParameter(34921),y=r.getParameter(36347),x=r.getParameter(36348),g=r.getParameter(36349),p=d>0,A=o||e.has("OES_texture_float"),T=p&&A,E=o?r.getParameter(36183):0;return{isWebGL2:o,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:p,floatFragmentTextures:A,floatVertexTextures:T,maxSamples:E}}function bp(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Pt,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u,f){let m=d.length!==0||u||n!==0||i;return i=u,t=h(d,f,0),n=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,c()},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,g=r.get(d);if(!i||m===null||m.length===0||s&&!x)s?h(null):c();else{let p=s?0:n,A=p*4,T=g.clippingState||null;l.value=T,T=h(m,u,A,f);for(let E=0;E!==A;++E)T[E]=t[E];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,m!==!0||x===null){let g=f+y*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,T=f;A!==y;++A,T+=4)o.copy(d[A]).applyMatrix4(p,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}function wp(r){let e=new WeakMap;function t(o,a){return a===il?o.mapping=Na:a===rl&&(o.mapping=za),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===il||a===rl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=r.getRenderTarget(),h=new as(l.height/2);return h.fromEquirectangularTexture(r,o),e.set(o,h),r.setRenderTarget(c),o.addEventListener("dispose",i),t(h.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Mp(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sp(r,e,t,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let m in u)e.update(u[m],34962);let f=d.morphAttributes;for(let m in f){let y=f[m];for(let x=0,g=y.length;x<g;x++)e.update(y[x],34962)}}function c(d){let u=[],f=d.index,m=d.attributes.position,y=0;if(f!==null){let p=f.array;y=f.version;for(let A=0,T=p.length;A<T;A+=3){let E=p[A+0],v=p[A+1],I=p[A+2];u.push(E,v,v,I,I,E)}}else{let p=m.array;y=m.version;for(let A=0,T=p.length/3-1;A<T;A+=3){let E=A+0,v=A+1,I=A+2;u.push(E,v,v,I,I,E)}}let x=new(Lc(u)>65535?os:ss)(u,1);x.version=y;let g=s.get(d);g&&e.remove(g),s.set(d,x)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Tp(r,e,t,n){let i=n.isWebGL2,s;function o(u){s=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,f){r.drawElements(s,f,a,u*l),t.update(f,s,1)}function d(u,f,m){if(m===0)return;let y,x;if(i)y=r,x="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[x](s,f,a,u*l,m),t.update(f,s,m)}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d}function Ep(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case 4:t.triangles+=a*(s/3);break;case 1:t.lines+=a*(s/2);break;case 3:t.lines+=a*(s-1);break;case 2:t.lines+=a*s;break;case 0:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ap(r,e){return r[0]-e[0]}function Lp(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Cp(r){let e={},t=new Float32Array(8),n=[];for(let s=0;s<8;s++)n[s]=[s,0];function i(s,o,a,l){let c=s.morphTargetInfluences,h=c===void 0?0:c.length,d=e[o.id];if(d===void 0){d=[];for(let x=0;x<h;x++)d[x]=[x,0];e[o.id]=d}for(let x=0;x<h;x++){let g=d[x];g[0]=x,g[1]=c[x]}d.sort(Lp);for(let x=0;x<8;x++)x<h&&d[x][1]?(n[x][0]=d[x][0],n[x][1]=d[x][1]):(n[x][0]=Number.MAX_SAFE_INTEGER,n[x][1]=0);n.sort(Ap);let u=a.morphTargets&&o.morphAttributes.position,f=a.morphNormals&&o.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let g=n[x],p=g[0],A=g[1];p!==Number.MAX_SAFE_INTEGER&&A?(u&&o.getAttribute("morphTarget"+x)!==u[p]&&o.setAttribute("morphTarget"+x,u[p]),f&&o.getAttribute("morphNormal"+x)!==f[p]&&o.setAttribute("morphNormal"+x,f[p]),t[x]=A,m+=A):(u&&o.hasAttribute("morphTarget"+x)===!0&&o.deleteAttribute("morphTarget"+x),f&&o.hasAttribute("morphNormal"+x)===!0&&o.deleteAttribute("morphNormal"+x),t[x]=0)}let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",y),l.getUniforms().setValue(r,"morphTargetInfluences",t)}return{update:i}}function Rp(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);return i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),t.update(l.instanceMatrix,34962),l.instanceColor!==null&&t.update(l.instanceColor,34962)),d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cs=class extends _t{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};cs.prototype.isDataTexture2DArray=!0;var hs=class extends _t{constructor(e=null,t=1,n=1,i=1){super(null),this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=Gt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};hs.prototype.isDataTexture3D=!0;var Rc=new _t,Pp=new cs,Ip=new hs,Pc=new ci,Rl=[],Pl=[],Il=new Float32Array(16),Dl=new Float32Array(9),Bl=new Float32Array(4);function wi(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Rl[i];if(s===void 0&&(s=new Float32Array(i),Rl[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function bt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ic(r,e){let t=Pl[e];t===void 0&&(t=new Int32Array(e),Pl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Dp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Bp(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2fv(this.addr,e),bt(t,e)}}function Op(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;r.uniform3fv(this.addr,e),bt(t,e)}}function Fp(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4fv(this.addr,e),bt(t,e)}}function Np(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,n))return;Bl.set(n),r.uniformMatrix2fv(this.addr,!1,Bl),bt(t,n)}}function zp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,n))return;Dl.set(n),r.uniformMatrix3fv(this.addr,!1,Dl),bt(t,n)}}function kp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Tt(t,n))return;Il.set(n),r.uniformMatrix4fv(this.addr,!1,Il),bt(t,n)}}function Gp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Hp(r,e){let t=this.cache;Tt(t,e)||(r.uniform2iv(this.addr,e),bt(t,e))}function Up(r,e){let t=this.cache;Tt(t,e)||(r.uniform3iv(this.addr,e),bt(t,e))}function Vp(r,e){let t=this.cache;Tt(t,e)||(r.uniform4iv(this.addr,e),bt(t,e))}function Wp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qp(r,e){let t=this.cache;Tt(t,e)||(r.uniform2uiv(this.addr,e),bt(t,e))}function Yp(r,e){let t=this.cache;Tt(t,e)||(r.uniform3uiv(this.addr,e),bt(t,e))}function Xp(r,e){let t=this.cache;Tt(t,e)||(r.uniform4uiv(this.addr,e),bt(t,e))}function Jp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTexture2D(e||Rc,i)}function Zp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ip,i)}function jp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.safeSetTextureCube(e||Pc,i)}function Kp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pp,i)}function $p(r){switch(r){case 5126:return Dp;case 35664:return Bp;case 35665:return Op;case 35666:return Fp;case 35674:return Np;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Gp;case 35667:case 35671:return Hp;case 35668:case 35672:return Up;case 35669:case 35673:return Vp;case 5125:return Wp;case 36294:return qp;case 36295:return Yp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function Qp(r,e){r.uniform1fv(this.addr,e)}function em(r,e){let t=wi(e,this.size,2);r.uniform2fv(this.addr,t)}function tm(r,e){let t=wi(e,this.size,3);r.uniform3fv(this.addr,t)}function nm(r,e){let t=wi(e,this.size,4);r.uniform4fv(this.addr,t)}function im(r,e){let t=wi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function rm(r,e){let t=wi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function sm(r,e){let t=wi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function om(r,e){r.uniform1iv(this.addr,e)}function am(r,e){r.uniform2iv(this.addr,e)}function lm(r,e){r.uniform3iv(this.addr,e)}function cm(r,e){r.uniform4iv(this.addr,e)}function hm(r,e){r.uniform1uiv(this.addr,e)}function um(r,e){r.uniform2uiv(this.addr,e)}function dm(r,e){r.uniform3uiv(this.addr,e)}function fm(r,e){r.uniform4uiv(this.addr,e)}function pm(r,e,t){let n=e.length,i=Ic(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTexture2D(e[s]||Rc,i[s])}function mm(r,e,t){let n=e.length,i=Ic(t,n);r.uniform1iv(this.addr,i);for(let s=0;s!==n;++s)t.safeSetTextureCube(e[s]||Pc,i[s])}function gm(r){switch(r){case 5126:return Qp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return rm;case 35676:return sm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35680:case 36300:case 36308:case 36293:return mm}}function ym(r,e,t){this.id=r,this.addr=t,this.cache=[],this.setValue=$p(e.type)}function Dc(r,e,t){this.id=r,this.addr=t,this.cache=[],this.size=e.size,this.setValue=gm(e.type)}Dc.prototype.updateCache=function(r){let e=this.cache;r instanceof Float32Array&&e.length!==r.length&&(this.cache=new Float32Array(r.length)),bt(e,r)};function Bc(r){this.id=r,this.seq=[],this.map={}}Bc.prototype.setValue=function(r,e,t){let n=this.seq;for(let i=0,s=n.length;i!==s;++i){let o=n[i];o.setValue(r,e[o.id],t)}};var fo=/(\w+)(\])?(\[|\.)?/g;function Ol(r,e){r.seq.push(e),r.map[e.id]=e}function xm(r,e,t){let n=r.name,i=n.length;for(fo.lastIndex=0;;){let s=fo.exec(n),o=fo.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ol(t,c===void 0?new ym(a,r,e):new Dc(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Bc(a),Ol(t,d)),t=d}}}function _n(r,e){this.seq=[],this.map={};let t=r.getProgramParameter(e,35718);for(let n=0;n<t;++n){let i=r.getActiveUniform(e,n),s=r.getUniformLocation(e,i.name);xm(i,s,this)}}_n.prototype.setValue=function(r,e,t,n){let i=this.map[e];i!==void 0&&i.setValue(r,t,n)};_n.prototype.setOptional=function(r,e,t){let n=e[t];n!==void 0&&this.setValue(r,t,n)};_n.upload=function(r,e,t,n){for(let i=0,s=e.length;i!==s;++i){let o=e[i],a=t[o.id];a.needsUpdate!==!1&&o.setValue(r,a.value,n)}};_n.seqWithValue=function(r,e){let t=[];for(let n=0,i=r.length;n!==i;++n){let s=r[n];s.id in e&&t.push(s)}return t};function Fl(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var vm=0;function _m(r){let e=r.split(`
`);for(let t=0;t<e.length;t++)e[t]=t+1+": "+e[t];return e.join(`
`)}function Oc(r){switch(r){case _i:return["Linear","( value )"];case Wa:return["sRGB","( value )"];case Mc:return["RGBE","( value )"];case Sc:return["RGBM","( value, 7.0 )"];case Tc:return["RGBM","( value, 16.0 )"];case Ec:return["RGBD","( value, 256.0 )"];case wc:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case Su:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",r),["Linear","( value )"]}}function Nl(r,e,t){let n=r.getShaderParameter(e,35713),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=r.getShaderSource(e);return"THREE.WebGLShader: gl.getShaderInfoLog() "+t+`
`+i+_m(s)}function Pi(r,e){let t=Oc(e);return"vec4 "+r+"( vec4 value ) { return "+t[0]+"ToLinear"+t[1]+"; }"}function bm(r,e){let t=Oc(e);return"vec4 "+r+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function wm(r,e){let t;switch(e){case Mh:t="Linear";break;case Sh:t="Reinhard";break;case Th:t="OptimizedCineon";break;case Eh:t="ACESFilmic";break;case Ah:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mm(r){return[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zi).join(`
`)}function Sm(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tm(r,e){let t={},n=r.getProgramParameter(e,35721);for(let i=0;i<n;i++){let o=r.getActiveAttrib(e,i).name;t[o]=r.getAttribLocation(e,o)}return t}function zi(r){return r!==""}function zl(r,e){return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kl(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lo(r){return r.replace(Em,Am)}function Am(r,e){let t=ze[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Lo(t)}var Lm=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(r){return r.replace(Cm,Fc).replace(Lm,Rm)}function Rm(r,e,t,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),Fc(r,e,t,n)}function Fc(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hl(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pm(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Im(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Na:case za:e="ENVMAP_TYPE_CUBE";break;case ka:case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dm(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case za:case Ga:e="ENVMAP_MODE_REFRACTION";break}return e}function Bm(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Os:e="ENVMAP_BLENDING_MULTIPLY";break;case bh:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function Om(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Pm(t),c=Im(t),h=Dm(t),d=Bm(t),u=r.gammaFactor>0?r.gammaFactor:1,f=t.isWebGL2?"":Mm(t),m=Sm(s),y=i.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=[m].filter(zi).join(`
`),x.length>0&&(x+=`
`),g=[f,m].filter(zi).join(`
`),g.length>0&&(g+=`
`)):(x=[Hl(t),"#define SHADER_NAME "+t.shaderName,m,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+u,"#define MAX_BONES "+t.maxBones,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.useVertexTexture?"#define BONE_TEXTURE":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zi).join(`
`),g=[f,Hl(t),"#define SHADER_NAME "+t.shaderName,m,t.alphaTest?"#define ALPHATEST "+t.alphaTest+(t.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.sheen?"#define USE_SHEEN":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?ze.tonemapping_pars_fragment:"",t.toneMapping!==Hi?wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",ze.encodings_pars_fragment,t.map?Pi("mapTexelToLinear",t.mapEncoding):"",t.matcap?Pi("matcapTexelToLinear",t.matcapEncoding):"",t.envMap?Pi("envMapTexelToLinear",t.envMapEncoding):"",t.emissiveMap?Pi("emissiveMapTexelToLinear",t.emissiveMapEncoding):"",t.lightMap?Pi("lightMapTexelToLinear",t.lightMapEncoding):"",bm("linearToOutputTexel",t.outputEncoding),t.depthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zi).join(`
`)),o=Lo(o),o=zl(o,t),o=kl(o,t),a=Lo(a),a=zl(a,t),a=kl(a,t),o=Gl(o),a=Gl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===yl?"":"out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=p+x+o,T=p+g+a,E=Fl(i,35633,A),v=Fl(i,35632,T);if(i.attachShader(y,E),i.attachShader(y,v),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y),r.debug.checkShaderErrors){let z=i.getProgramInfoLog(y).trim(),U=i.getShaderInfoLog(E).trim(),q=i.getShaderInfoLog(v).trim(),G=!0,R=!0;if(i.getProgramParameter(y,35714)===!1){G=!1;let D=Nl(i,E,"vertex"),O=Nl(i,v,"fragment");console.error("THREE.WebGLProgram: shader error: ",i.getError(),"35715",i.getProgramParameter(y,35715),"gl.getProgramInfoLog",z,D,O)}else z!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",z):(U===""||q==="")&&(R=!1);R&&(this.diagnostics={runnable:G,programLog:z,vertexShader:{log:U,prefix:x},fragmentShader:{log:q,prefix:g}})}i.deleteShader(E),i.deleteShader(v);let I;this.getUniforms=function(){return I===void 0&&(I=new _n(i,y)),I};let F;return this.getAttributes=function(){return F===void 0&&(F=Tm(i,y)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.name=t.shaderName,this.id=vm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=v,this}function Fm(r,e,t,n,i,s){let o=[],a=n.isWebGL2,l=n.logarithmicDepthBuffer,c=n.floatVertexTextures,h=n.maxVertexUniforms,d=n.vertexTextures,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},m=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function y(v){let F=v.skeleton.bones;if(c)return 1024;{let U=Math.floor((h-20)/4),q=Math.min(U,F.length);return q<F.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+F.length+" bones. This GPU supports "+q+"."),0):q}}function x(v){let I;return v&&v.isTexture?I=v.encoding:v&&v.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),I=v.texture.encoding):I=_i,I}function g(v,I,F,z,U){let q=z.fog,G=v.isMeshStandardMaterial?z.environment:null,R=e.get(v.envMap||G),D=f[v.type],O=U.isSkinnedMesh?y(U):0;v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let P,Q;if(D){let pe=Xt[D];P=pe.vertexShader,Q=pe.fragmentShader}else P=v.vertexShader,Q=v.fragmentShader;let se=r.getRenderTarget();return{isWebGL2:a,shaderID:D,shaderName:v.type,vertexShader:P,fragmentShader:Q,defines:v.defines,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,instancing:U.isInstancedMesh===!0,instancingColor:U.isInstancedMesh===!0&&U.instanceColor!==null,supportsVertexTextures:d,outputEncoding:se!==null?x(se.texture):r.outputEncoding,map:!!v.map,mapEncoding:x(v.map),matcap:!!v.matcap,matcapEncoding:x(v.matcap),envMap:!!R,envMapMode:R&&R.mapping,envMapEncoding:x(R),envMapCubeUV:!!R&&(R.mapping===ka||R.mapping===Ga),lightMap:!!v.lightMap,lightMapEncoding:x(v.lightMap),aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,emissiveMapEncoding:x(v.emissiveMap),bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===Au,tangentSpaceNormalMap:v.normalMapType===bi,clearcoatMap:!!v.clearcoatMap,clearcoatRoughnessMap:!!v.clearcoatRoughnessMap,clearcoatNormalMap:!!v.clearcoatNormalMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,alphaMap:!!v.alphaMap,gradientMap:!!v.gradientMap,sheen:!!v.sheen,transmissionMap:!!v.transmissionMap,combine:v.combine,vertexTangents:v.normalMap&&v.vertexTangents,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&U.geometry&&U.geometry.attributes.color&&U.geometry.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.displacementMap||!!v.transmissionMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.transmissionMap)&&!!v.displacementMap,fog:!!q,useFog:v.fog,fogExp2:q&&q.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:l,skinning:v.skinning&&O>0,maxBones:O,useVertexTexture:c,morphTargets:v.morphTargets,morphNormals:v.morphNormals,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:v.toneMapped?r.toneMapping:Hi,physicallyCorrectLights:r.physicallyCorrectLights,premultipliedAlpha:v.premultipliedAlpha,alphaTest:v.alphaTest,doubleSided:v.side===vi,flipSided:v.side===dt,depthPacking:v.depthPacking!==void 0?v.depthPacking:!1,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:a||t.has("EXT_frag_depth"),rendererExtensionDrawBuffers:a||t.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:a||t.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let I=[];if(v.shaderID?I.push(v.shaderID):(I.push(v.fragmentShader),I.push(v.vertexShader)),v.defines!==void 0)for(let F in v.defines)I.push(F),I.push(v.defines[F]);if(v.isRawShaderMaterial===!1){for(let F=0;F<m.length;F++)I.push(v[m[F]]);I.push(r.outputEncoding),I.push(r.gammaFactor)}return I.push(v.customProgramCacheKey),I.join()}function A(v){let I=f[v.type],F;if(I){let z=Xt[I];F=qu.clone(z.uniforms)}else F=v.uniforms;return F}function T(v,I){let F;for(let z=0,U=o.length;z<U;z++){let q=o[z];if(q.cacheKey===I){F=q,++F.usedTimes;break}}return F===void 0&&(F=new Om(r,I,v,i),o.push(F)),F}function E(v){if(--v.usedTimes===0){let I=o.indexOf(v);o[I]=o[o.length-1],o.pop(),v.destroy()}}return{getParameters:g,getProgramCacheKey:p,getUniforms:A,acquireProgram:T,releaseProgram:E,programs:o}}function Nm(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function zm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.program!==e.program?r.program.id-e.program.id:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function km(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ul(r){let e=[],t=0,n=[],i=[],s={id:-1};function o(){t=0,n.length=0,i.length=0}function a(u,f,m,y,x,g){let p=e[t],A=r.get(m);return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,program:A.program||s,groupOrder:y,renderOrder:u.renderOrder,z:x,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.program=A.program||s,p.groupOrder=y,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function l(u,f,m,y,x,g){let p=a(u,f,m,y,x,g);(m.transparent===!0?i:n).push(p)}function c(u,f,m,y,x,g){let p=a(u,f,m,y,x,g);(m.transparent===!0?i:n).unshift(p)}function h(u,f){n.length>1&&n.sort(u||zm),i.length>1&&i.sort(f||km)}function d(){for(let u=t,f=e.length;u<f;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.program=null,m.group=null}}return{opaque:n,transparent:i,init:o,push:l,unshift:c,finish:d,sort:h}}function Gm(r){let e=new WeakMap;function t(i,s){let o;return e.has(i)===!1?(o=new Ul(r),e.set(i,[o])):s>=e.get(i).length?(o=new Ul(r),e.get(i).push(o)):o=e.get(i)[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new be};break;case"SpotLight":t={position:new w,direction:new w,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new w,halfWidth:new w,halfHeight:new w};break}return r[e.id]=t,t}}}function Um(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Vm=0;function Wm(r,e){return(e.castShadow?1:0)-(r.castShadow?1:0)}function qm(r,e){let t=new Hm,n=Um(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let h=0;h<9;h++)i.probe.push(new w);let s=new w,o=new Se,a=new Se;function l(h){let d=0,u=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let m=0,y=0,x=0,g=0,p=0,A=0,T=0,E=0;h.sort(Wm);for(let I=0,F=h.length;I<F;I++){let z=h[I],U=z.color,q=z.intensity,G=z.distance,R=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=U.r*q,u+=U.g*q,f+=U.b*q;else if(z.isLightProbe)for(let D=0;D<9;D++)i.probe[D].addScaledVector(z.sh.coefficients[D],q);else if(z.isDirectionalLight){let D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let O=z.shadow,P=n.get(z);P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,i.directionalShadow[m]=P,i.directionalShadowMap[m]=R,i.directionalShadowMatrix[m]=z.shadow.matrix,A++}i.directional[m]=D,m++}else if(z.isSpotLight){let D=t.get(z);if(D.position.setFromMatrixPosition(z.matrixWorld),D.color.copy(U).multiplyScalar(q),D.distance=G,D.coneCos=Math.cos(z.angle),D.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),D.decay=z.decay,z.castShadow){let O=z.shadow,P=n.get(z);P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,i.spotShadow[x]=P,i.spotShadowMap[x]=R,i.spotShadowMatrix[x]=z.shadow.matrix,E++}i.spot[x]=D,x++}else if(z.isRectAreaLight){let D=t.get(z);D.color.copy(U).multiplyScalar(q),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=D,g++}else if(z.isPointLight){let D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),D.distance=z.distance,D.decay=z.decay,z.castShadow){let O=z.shadow,P=n.get(z);P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,P.shadowCameraNear=O.camera.near,P.shadowCameraFar=O.camera.far,i.pointShadow[y]=P,i.pointShadowMap[y]=R,i.pointShadowMatrix[y]=z.shadow.matrix,T++}i.point[y]=D,y++}else if(z.isHemisphereLight){let D=t.get(z);D.skyColor.copy(z.color).multiplyScalar(q),D.groundColor.copy(z.groundColor).multiplyScalar(q),i.hemi[p]=D,p++}}g>0&&(e.isWebGL2||r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;let v=i.hash;(v.directionalLength!==m||v.pointLength!==y||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==p||v.numDirectionalShadows!==A||v.numPointShadows!==T||v.numSpotShadows!==E)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=y,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotShadowMatrix.length=E,v.directionalLength=m,v.pointLength=y,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=p,v.numDirectionalShadows=A,v.numPointShadows=T,v.numSpotShadows=E,i.version=Vm++)}function c(h,d){let u=0,f=0,m=0,y=0,x=0,g=d.matrixWorldInverse;for(let p=0,A=h.length;p<A;p++){let T=h[p];if(T.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(T.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),a.identity(),o.copy(T.matrixWorld),o.premultiply(g),a.extractRotation(o),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),E.direction.normalize(),x++}}}return{setup:l,setupView:c,state:i}}function Vl(r,e){let t=new qm(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(){t.setup(n)}function c(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ym(r,e){let t=new WeakMap;function n(s,o=0){let a;return t.has(s)===!1?(a=new Vl(r,e),t.set(s,[a])):o>=t.get(s).length?(a=new Vl(r,e),t.get(s).push(a)):a=t.get(s)[o],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var us=class extends ft{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=Tu,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};us.prototype.isMeshDepthMaterial=!0;var ds=class extends ft{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new w,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ds.prototype.isMeshDistanceMaterial=!0;var Xm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function Nc(r,e,t){let n=new hi,i=new $,s=new $,o=new We,a=[],l=[],c={},h=t.maxTextureSize,d={0:dt,1:Bs,2:vi},u=new cn({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:Jm,fragmentShader:Xm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new yt(m,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc,this.render=function(v,I,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;let z=r.getRenderTarget(),U=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),G=r.state;G.setBlending(ki),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);for(let R=0,D=v.length;R<D;R++){let O=v[R],P=O.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let Q=P.getFrameExtents();if(i.multiply(Q),s.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,P.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,P.mapSize.y=s.y)),P.map===null&&!P.isPointLightShadow&&this.type===Ni){let ne={minFilter:It,magFilter:It,format:Ht};P.map=new on(i.x,i.y,ne),P.map.texture.name=O.name+".shadowMap",P.mapPass=new on(i.x,i.y,ne),P.camera.updateProjectionMatrix()}if(P.map===null){let ne={minFilter:St,magFilter:St,format:Ht};P.map=new on(i.x,i.y,ne),P.map.texture.name=O.name+".shadowMap",P.camera.updateProjectionMatrix()}r.setRenderTarget(P.map),r.clear();let se=P.getViewportCount();for(let ne=0;ne<se;ne++){let pe=P.getViewport(ne);o.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),G.viewport(o),P.updateMatrices(O,ne),n=P.getFrustum(),E(I,F,P.camera,O,this.type)}!P.isPointLightShadow&&this.type===Ni&&g(P,F),P.needsUpdate=!1}x.needsUpdate=!1,r.setRenderTarget(z,U,q)};function g(v,I){let F=e.update(y);u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(I,null,F,u,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(I,null,F,f,y,null)}function p(v,I,F){let z=v<<0|I<<1|F<<2,U=a[z];return U===void 0&&(U=new us({depthPacking:Eu,morphTargets:v,skinning:I}),a[z]=U),U}function A(v,I,F){let z=v<<0|I<<1|F<<2,U=l[z];return U===void 0&&(U=new ds({morphTargets:v,skinning:I}),l[z]=U),U}function T(v,I,F,z,U,q,G){let R=null,D=p,O=v.customDepthMaterial;if(z.isPointLight===!0&&(D=A,O=v.customDistanceMaterial),O===void 0){let P=!1;F.morphTargets===!0&&(P=I.morphAttributes&&I.morphAttributes.position&&I.morphAttributes.position.length>0);let Q=!1;v.isSkinnedMesh===!0&&(F.skinning===!0?Q=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",v));let se=v.isInstancedMesh===!0;R=D(P,Q,se)}else R=O;if(r.localClippingEnabled&&F.clipShadows===!0&&F.clippingPlanes.length!==0){let P=R.uuid,Q=F.uuid,se=c[P];se===void 0&&(se={},c[P]=se);let ne=se[Q];ne===void 0&&(ne=R.clone(),se[Q]=ne),R=ne}return R.visible=F.visible,R.wireframe=F.wireframe,G===Ni?R.side=F.shadowSide!==null?F.shadowSide:F.side:R.side=F.shadowSide!==null?F.shadowSide:d[F.side],R.clipShadows=F.clipShadows,R.clippingPlanes=F.clippingPlanes,R.clipIntersection=F.clipIntersection,R.wireframeLinewidth=F.wireframeLinewidth,R.linewidth=F.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(R.referencePosition.setFromMatrixPosition(z.matrixWorld),R.nearDistance=U,R.farDistance=q),R}function E(v,I,F,z,U){if(v.visible===!1)return;if(v.layers.test(I.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&U===Ni)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,v.matrixWorld);let R=e.update(v),D=v.material;if(Array.isArray(D)){let O=R.groups;for(let P=0,Q=O.length;P<Q;P++){let se=O[P],ne=D[se.materialIndex];if(ne&&ne.visible){let pe=T(v,R,ne,z,F.near,F.far,U);r.renderBufferDirect(F,null,R,pe,v,se)}}}else if(D.visible){let O=T(v,R,D,z,F.near,F.far,U);r.renderBufferDirect(F,null,R,O,v,null)}}let G=v.children;for(let R=0,D=G.length;R<D;R++)E(G[R],I,F,z,U)}}function Zm(r,e,t){let n=t.isWebGL2;function i(){let L=!1,M=new We,j=null,ce=new We(0,0,0,0);return{setMask:function(W){j!==W&&!L&&(r.colorMask(W,W,W,W),j=W)},setLocked:function(W){L=W},setClear:function(W,xe,De,je,pt){pt===!0&&(W*=je,xe*=je,De*=je),M.set(W,xe,De,je),ce.equals(M)===!1&&(r.clearColor(W,xe,De,je),ce.copy(M))},reset:function(){L=!1,j=null,ce.set(-1,0,0,0)}}}function s(){let L=!1,M=null,j=null,ce=null;return{setTest:function(W){W?Me(2929):Te(2929)},setMask:function(W){M!==W&&!L&&(r.depthMask(W),M=W)},setFunc:function(W){if(j!==W){if(W)switch(W){case ph:r.depthFunc(512);break;case mh:r.depthFunc(519);break;case gh:r.depthFunc(513);break;case bo:r.depthFunc(515);break;case yh:r.depthFunc(514);break;case xh:r.depthFunc(518);break;case vh:r.depthFunc(516);break;case _h:r.depthFunc(517);break;default:r.depthFunc(515)}else r.depthFunc(515);j=W}},setLocked:function(W){L=W},setClear:function(W){ce!==W&&(r.clearDepth(W),ce=W)},reset:function(){L=!1,M=null,j=null,ce=null}}}function o(){let L=!1,M=null,j=null,ce=null,W=null,xe=null,De=null,je=null,pt=null;return{setTest:function(ke){L||(ke?Me(2960):Te(2960))},setMask:function(ke){M!==ke&&!L&&(r.stencilMask(ke),M=ke)},setFunc:function(ke,it,et){(j!==ke||ce!==it||W!==et)&&(r.stencilFunc(ke,it,et),j=ke,ce=it,W=et)},setOp:function(ke,it,et){(xe!==ke||De!==it||je!==et)&&(r.stencilOp(ke,it,et),xe=ke,De=it,je=et)},setLocked:function(ke){L=ke},setClear:function(ke){pt!==ke&&(r.clearStencil(ke),pt=ke)},reset:function(){L=!1,M=null,j=null,ce=null,W=null,xe=null,De=null,je=null,pt=null}}}let a=new i,l=new s,c=new o,h={},d=null,u={},f=null,m=!1,y=null,x=null,g=null,p=null,A=null,T=null,E=null,v=!1,I=null,F=null,z=null,U=null,q=null,G=r.getParameter(35661),R=!1,D=0,O=r.getParameter(7938);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),R=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),R=D>=2);let P=null,Q={},se=new We(0,0,r.canvas.width,r.canvas.height),ne=new We(0,0,r.canvas.width,r.canvas.height);function pe(L,M,j){let ce=new Uint8Array(4),W=r.createTexture();r.bindTexture(L,W),r.texParameteri(L,10241,9728),r.texParameteri(L,10240,9728);for(let xe=0;xe<j;xe++)r.texImage2D(M+xe,0,6408,1,1,0,6408,5121,ce);return W}let fe={};fe[3553]=pe(3553,3553,1),fe[34067]=pe(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Me(2929),l.setFunc(bo),Ce(!1),V(Ka),Me(2884),le(ki);function Me(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function Te(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function J(L){L!==d&&(r.bindFramebuffer(36160,L),d=L)}function He(L,M){M===null&&d!==null&&(M=d),u[L]!==M&&(r.bindFramebuffer(L,M),u[L]=M,n&&(L===36009&&(u[36160]=M),L===36160&&(u[36009]=M)))}function Oe(L){return f!==L?(r.useProgram(L),f=L,!0):!1}let _e={[ni]:32774,[ih]:32778,[rh]:32779};if(n)_e[tl]=32775,_e[nl]=32776;else{let L=e.get("EXT_blend_minmax");L!==null&&(_e[tl]=L.MIN_EXT,_e[nl]=L.MAX_EXT)}let we={[sh]:0,[oh]:1,[ah]:768,[xc]:770,[fh]:776,[uh]:774,[ch]:772,[lh]:769,[vc]:771,[dh]:775,[hh]:773};function le(L,M,j,ce,W,xe,De,je){if(L===ki){m===!0&&(Te(3042),m=!1);return}if(m===!1&&(Me(3042),m=!0),L!==nh){if(L!==y||je!==v){if((x!==ni||A!==ni)&&(r.blendEquation(32774),x=ni,A=ni),je)switch(L){case Gi:r.blendFuncSeparate(1,771,1,771);break;case $a:r.blendFunc(1,1);break;case Qa:r.blendFuncSeparate(0,0,769,771);break;case el:r.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Gi:r.blendFuncSeparate(770,771,1,771);break;case $a:r.blendFunc(770,1);break;case Qa:r.blendFunc(0,769);break;case el:r.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}g=null,p=null,T=null,E=null,y=L,v=je}return}W=W||M,xe=xe||j,De=De||ce,(M!==x||W!==A)&&(r.blendEquationSeparate(_e[M],_e[W]),x=M,A=W),(j!==g||ce!==p||xe!==T||De!==E)&&(r.blendFuncSeparate(we[j],we[ce],we[xe],we[De]),g=j,p=ce,T=xe,E=De),y=L,v=null}function ue(L,M){L.side===vi?Te(2884):Me(2884);let j=L.side===dt;M&&(j=!j),Ce(j),L.blending===Gi&&L.transparent===!1?le(ki):le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);let ce=L.stencilWrite;c.setTest(ce),ce&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(32926):Te(32926)}function Ce(L){I!==L&&(L?r.frontFace(2304):r.frontFace(2305),I=L)}function V(L){L!==Qc?(Me(2884),L!==F&&(L===Ka?r.cullFace(1029):L===eh?r.cullFace(1028):r.cullFace(1032))):Te(2884),F=L}function ie(L){L!==z&&(R&&r.lineWidth(L),z=L)}function re(L,M,j){L?(Me(32823),(U!==M||q!==j)&&(r.polygonOffset(M,j),U=M,q=j)):Te(32823)}function K(L){L?Me(3089):Te(3089)}function te(L){L===void 0&&(L=33984+G-1),P!==L&&(r.activeTexture(L),P=L)}function S(L,M){P===null&&te();let j=Q[P];j===void 0&&(j={type:void 0,texture:void 0},Q[P]=j),(j.type!==L||j.texture!==M)&&(r.bindTexture(L,M||fe[L]),j.type=L,j.texture=M)}function _(){let L=Q[P];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function H(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(L){se.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function ve(L){ne.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),ne.copy(L))}function Ae(){r.disable(3042),r.disable(2884),r.disable(2929),r.disable(32823),r.disable(3089),r.disable(2960),r.disable(32926),r.blendEquation(32774),r.blendFunc(1,0),r.blendFuncSeparate(1,0,1,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(513),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(519,0,4294967295),r.stencilOp(7680,7680,7680),r.clearStencil(0),r.cullFace(1029),r.frontFace(2305),r.polygonOffset(0,0),r.activeTexture(33984),r.bindFramebuffer(36160,null),n===!0&&(r.bindFramebuffer(36009,null),r.bindFramebuffer(36008,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},P=null,Q={},d=null,u={},f=null,m=!1,y=null,x=null,g=null,p=null,A=null,T=null,E=null,v=!1,I=null,F=null,z=null,U=null,q=null,se.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Me,disable:Te,bindFramebuffer:He,bindXRFramebuffer:J,useProgram:Oe,setBlending:le,setMaterial:ue,setFlipSided:Ce,setCullFace:V,setLineWidth:ie,setPolygonOffset:re,setScissorTest:K,activeTexture:te,bindTexture:S,unbindTexture:_,compressedTexImage2D:H,texImage2D:Y,texImage3D:ee,scissor:ge,viewport:ve,reset:Ae}}function jm(r,e,t,n,i,s,o){let a=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,h=i.maxTextureSize,d=i.maxSamples,u=new WeakMap,f,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(S,_){return m?new OffscreenCanvas(S,_):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function x(S,_,H,Y){let ee=1;if((S.width>Y||S.height>Y)&&(ee=Y/Math.max(S.width,S.height)),ee<1||_===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let ge=_?Pu:Math.floor,ve=ge(ee*S.width),Ae=ge(ee*S.height);f===void 0&&(f=y(ve,Ae));let L=H?y(ve,Ae):f;return L.width=ve,L.height=Ae,L.getContext("2d").drawImage(S,0,0,ve,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+ve+"x"+Ae+")."),L}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function g(S){return xl(S.width)&&xl(S.height)}function p(S){return a?!1:S.wrapS!==Gt||S.wrapT!==Gt||S.minFilter!==St&&S.minFilter!==It}function A(S,_){return S.generateMipmaps&&_&&S.minFilter!==St&&S.minFilter!==It}function T(S,_,H,Y){r.generateMipmap(S);let ee=n.get(_);ee.__maxMipLevel=Math.log2(Math.max(H,Y))}function E(S,_,H){if(a===!1)return _;if(S!==null){if(r[S]!==void 0)return r[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=_;return _===6403&&(H===5126&&(Y=33326),H===5131&&(Y=33325),H===5121&&(Y=33321)),_===6407&&(H===5126&&(Y=34837),H===5131&&(Y=34843),H===5121&&(Y=32849)),_===6408&&(H===5126&&(Y=34836),H===5131&&(Y=34842),H===5121&&(Y=32856)),(Y===33325||Y===33326||Y===34842||Y===34836)&&e.get("EXT_color_buffer_float"),Y}function v(S){return S===St||S===sl||S===ol?9728:9729}function I(S){let _=S.target;_.removeEventListener("dispose",I),z(_),_.isVideoTexture&&u.delete(_),o.memory.textures--}function F(S){let _=S.target;_.removeEventListener("dispose",F),U(_),o.memory.textures--}function z(S){let _=n.get(S);_.__webglInit!==void 0&&(r.deleteTexture(_.__webglTexture),n.remove(S))}function U(S){let _=S.texture,H=n.get(S),Y=n.get(_);if(S){if(Y.__webglTexture!==void 0&&r.deleteTexture(Y.__webglTexture),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++)r.deleteFramebuffer(H.__webglFramebuffer[ee]),H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer[ee]);else r.deleteFramebuffer(H.__webglFramebuffer),H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&r.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer&&r.deleteRenderbuffer(H.__webglColorRenderbuffer),H.__webglDepthRenderbuffer&&r.deleteRenderbuffer(H.__webglDepthRenderbuffer);n.remove(_),n.remove(S)}}let q=0;function G(){q=0}function R(){let S=q;return S>=l&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+l),q+=1,S}function D(S,_){let H=n.get(S);if(S.isVideoTexture&&V(S),S.version>0&&H.__version!==S.version){let Y=S.image;if(Y===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(H,S,_);return}}t.activeTexture(33984+_),t.bindTexture(3553,H.__webglTexture)}function O(S,_){let H=n.get(S);if(S.version>0&&H.__version!==S.version){Me(H,S,_);return}t.activeTexture(33984+_),t.bindTexture(35866,H.__webglTexture)}function P(S,_){let H=n.get(S);if(S.version>0&&H.__version!==S.version){Me(H,S,_);return}t.activeTexture(33984+_),t.bindTexture(32879,H.__webglTexture)}function Q(S,_){let H=n.get(S);if(S.version>0&&H.__version!==S.version){Te(H,S,_);return}t.activeTexture(33984+_),t.bindTexture(34067,H.__webglTexture)}let se={[wo]:10497,[Gt]:33071,[Mo]:33648},ne={[St]:9728,[sl]:9984,[ol]:9986,[It]:9729,[Lh]:9985,[Ha]:9987};function pe(S,_,H){if(H?(r.texParameteri(S,10242,se[_.wrapS]),r.texParameteri(S,10243,se[_.wrapT]),(S===32879||S===35866)&&r.texParameteri(S,32882,se[_.wrapR]),r.texParameteri(S,10240,ne[_.magFilter]),r.texParameteri(S,10241,ne[_.minFilter])):(r.texParameteri(S,10242,33071),r.texParameteri(S,10243,33071),(S===32879||S===35866)&&r.texParameteri(S,32882,33071),(_.wrapS!==Gt||_.wrapT!==Gt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(S,10240,v(_.magFilter)),r.texParameteri(S,10241,v(_.minFilter)),_.minFilter!==St&&_.minFilter!==It&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let Y=e.get("EXT_texture_filter_anisotropic");if(_.type===vn&&e.has("OES_texture_float_linear")===!1||a===!1&&_.type===Qr&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(r.texParameterf(S,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function fe(S,_){S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",I),S.__webglTexture=r.createTexture(),o.memory.textures++)}function Me(S,_,H){let Y=3553;_.isDataTexture2DArray&&(Y=35866),_.isDataTexture3D&&(Y=32879),fe(S,_),t.activeTexture(33984+H),t.bindTexture(Y,S.__webglTexture),r.pixelStorei(37440,_.flipY),r.pixelStorei(37441,_.premultiplyAlpha),r.pixelStorei(3317,_.unpackAlignment),r.pixelStorei(37443,0);let ee=p(_)&&g(_.image)===!1,ge=x(_.image,ee,!1,h),ve=g(ge)||a,Ae=s.convert(_.format),L=s.convert(_.type),M=E(_.internalFormat,Ae,L);pe(Y,_,ve);let j,ce=_.mipmaps;if(_.isDepthTexture)M=6402,a?_.type===vn?M=36012:_.type===jr?M=33190:_.type===Ui?M=35056:M=33189:_.type===vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===oi&&M===6402&&_.type!==$r&&_.type!==jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=$r,L=s.convert(_.type)),_.format===Xi&&M===6402&&(M=34041,_.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Ui,L=s.convert(_.type))),t.texImage2D(3553,0,M,ge.width,ge.height,0,Ae,L,null);else if(_.isDataTexture)if(ce.length>0&&ve){for(let W=0,xe=ce.length;W<xe;W++)j=ce[W],t.texImage2D(3553,W,M,j.width,j.height,0,Ae,L,j.data);_.generateMipmaps=!1,S.__maxMipLevel=ce.length-1}else t.texImage2D(3553,0,M,ge.width,ge.height,0,Ae,L,ge.data),S.__maxMipLevel=0;else if(_.isCompressedTexture){for(let W=0,xe=ce.length;W<xe;W++)j=ce[W],_.format!==Ht&&_.format!==Rn?Ae!==null?t.compressedTexImage2D(3553,W,M,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t.texImage2D(3553,W,M,j.width,j.height,0,Ae,L,j.data);S.__maxMipLevel=ce.length-1}else if(_.isDataTexture2DArray)t.texImage3D(35866,0,M,ge.width,ge.height,ge.depth,0,Ae,L,ge.data),S.__maxMipLevel=0;else if(_.isDataTexture3D)t.texImage3D(32879,0,M,ge.width,ge.height,ge.depth,0,Ae,L,ge.data),S.__maxMipLevel=0;else if(ce.length>0&&ve){for(let W=0,xe=ce.length;W<xe;W++)j=ce[W],t.texImage2D(3553,W,M,Ae,L,j);_.generateMipmaps=!1,S.__maxMipLevel=ce.length-1}else t.texImage2D(3553,0,M,Ae,L,ge),S.__maxMipLevel=0;A(_,ve)&&T(Y,_,ge.width,ge.height),S.__version=_.version,_.onUpdate&&_.onUpdate(_)}function Te(S,_,H){if(_.image.length!==6)return;fe(S,_),t.activeTexture(33984+H),t.bindTexture(34067,S.__webglTexture),r.pixelStorei(37440,_.flipY),r.pixelStorei(37441,_.premultiplyAlpha),r.pixelStorei(3317,_.unpackAlignment),r.pixelStorei(37443,0);let Y=_&&(_.isCompressedTexture||_.image[0].isCompressedTexture),ee=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let W=0;W<6;W++)!Y&&!ee?ge[W]=x(_.image[W],!1,!0,c):ge[W]=ee?_.image[W].image:_.image[W];let ve=ge[0],Ae=g(ve)||a,L=s.convert(_.format),M=s.convert(_.type),j=E(_.internalFormat,L,M);pe(34067,_,Ae);let ce;if(Y){for(let W=0;W<6;W++){ce=ge[W].mipmaps;for(let xe=0;xe<ce.length;xe++){let De=ce[xe];_.format!==Ht&&_.format!==Rn?L!==null?t.compressedTexImage2D(34069+W,xe,j,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t.texImage2D(34069+W,xe,j,De.width,De.height,0,L,M,De.data)}}S.__maxMipLevel=ce.length-1}else{ce=_.mipmaps;for(let W=0;W<6;W++)if(ee){t.texImage2D(34069+W,0,j,ge[W].width,ge[W].height,0,L,M,ge[W].data);for(let xe=0;xe<ce.length;xe++){let je=ce[xe].image[W].image;t.texImage2D(34069+W,xe+1,j,je.width,je.height,0,L,M,je.data)}}else{t.texImage2D(34069+W,0,j,L,M,ge[W]);for(let xe=0;xe<ce.length;xe++){let De=ce[xe];t.texImage2D(34069+W,xe+1,j,L,M,De.image[W])}}S.__maxMipLevel=ce.length}A(_,Ae)&&T(34067,_,ve.width,ve.height),S.__version=_.version,_.onUpdate&&_.onUpdate(_)}function J(S,_,H,Y){let ee=_.texture,ge=s.convert(ee.format),ve=s.convert(ee.type),Ae=E(ee.internalFormat,ge,ve);Y===32879||Y===35866?t.texImage3D(Y,0,Ae,_.width,_.height,_.depth,0,ge,ve,null):t.texImage2D(Y,0,Ae,_.width,_.height,0,ge,ve,null),t.bindFramebuffer(36160,S),r.framebufferTexture2D(36160,H,Y,n.get(ee).__webglTexture,0),t.bindFramebuffer(36160,null)}function He(S,_,H){if(r.bindRenderbuffer(36161,S),_.depthBuffer&&!_.stencilBuffer){let Y=33189;if(H){let ee=_.depthTexture;ee&&ee.isDepthTexture&&(ee.type===vn?Y=36012:ee.type===jr&&(Y=33190));let ge=Ce(_);r.renderbufferStorageMultisample(36161,ge,Y,_.width,_.height)}else r.renderbufferStorage(36161,Y,_.width,_.height);r.framebufferRenderbuffer(36160,36096,36161,S)}else if(_.depthBuffer&&_.stencilBuffer){if(H){let Y=Ce(_);r.renderbufferStorageMultisample(36161,Y,35056,_.width,_.height)}else r.renderbufferStorage(36161,34041,_.width,_.height);r.framebufferRenderbuffer(36160,33306,36161,S)}else{let Y=_.texture,ee=s.convert(Y.format),ge=s.convert(Y.type),ve=E(Y.internalFormat,ee,ge);if(H){let Ae=Ce(_);r.renderbufferStorageMultisample(36161,Ae,ve,_.width,_.height)}else r.renderbufferStorage(36161,ve,_.width,_.height)}r.bindRenderbuffer(36161,null)}function Oe(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),D(_.depthTexture,0);let Y=n.get(_.depthTexture).__webglTexture;if(_.depthTexture.format===oi)r.framebufferTexture2D(36160,36096,3553,Y,0);else if(_.depthTexture.format===Xi)r.framebufferTexture2D(36160,33306,3553,Y,0);else throw new Error("Unknown depthTexture format")}function _e(S){let _=n.get(S),H=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Oe(_.__webglFramebuffer,S)}else if(H){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)t.bindFramebuffer(36160,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]=r.createRenderbuffer(),He(_.__webglDepthbuffer[Y],S,!1)}else t.bindFramebuffer(36160,_.__webglFramebuffer),_.__webglDepthbuffer=r.createRenderbuffer(),He(_.__webglDepthbuffer,S,!1);t.bindFramebuffer(36160,null)}function we(S){let _=S.texture,H=n.get(S),Y=n.get(_);S.addEventListener("dispose",F),Y.__webglTexture=r.createTexture(),Y.__version=_.version,o.memory.textures++;let ee=S.isWebGLCubeRenderTarget===!0,ge=S.isWebGLMultisampleRenderTarget===!0,ve=_.isDataTexture3D||_.isDataTexture2DArray,Ae=g(S)||a;if(a&&_.format===Rn&&(_.type===vn||_.type===Qr)&&(_.format=Ht,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),ee){H.__webglFramebuffer=[];for(let L=0;L<6;L++)H.__webglFramebuffer[L]=r.createFramebuffer()}else if(H.__webglFramebuffer=r.createFramebuffer(),ge)if(a){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=r.createRenderbuffer(),r.bindRenderbuffer(36161,H.__webglColorRenderbuffer);let L=s.convert(_.format),M=s.convert(_.type),j=E(_.internalFormat,L,M),ce=Ce(S);r.renderbufferStorageMultisample(36161,ce,j,S.width,S.height),t.bindFramebuffer(36160,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(36160,36064,36161,H.__webglColorRenderbuffer),r.bindRenderbuffer(36161,null),S.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),He(H.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(ee){t.bindTexture(34067,Y.__webglTexture),pe(34067,_,Ae);for(let L=0;L<6;L++)J(H.__webglFramebuffer[L],S,36064,34069+L);A(_,Ae)&&T(34067,_,S.width,S.height),t.bindTexture(34067,null)}else{let L=3553;ve&&(a?L=_.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),t.bindTexture(L,Y.__webglTexture),pe(L,_,Ae),J(H.__webglFramebuffer,S,36064,L),A(_,Ae)&&T(3553,_,S.width,S.height),t.bindTexture(3553,null)}S.depthBuffer&&_e(S)}function le(S){let _=S.texture,H=g(S)||a;if(A(_,H)){let Y=S.isWebGLCubeRenderTarget?34067:3553,ee=n.get(_).__webglTexture;t.bindTexture(Y,ee),T(Y,_,S.width,S.height),t.bindTexture(Y,null)}}function ue(S){if(S.isWebGLMultisampleRenderTarget)if(a){let _=S.width,H=S.height,Y=16384;S.depthBuffer&&(Y|=256),S.stencilBuffer&&(Y|=1024);let ee=n.get(S);t.bindFramebuffer(36008,ee.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,ee.__webglFramebuffer),r.blitFramebuffer(0,0,_,H,0,0,_,H,Y,9728),t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,ee.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function Ce(S){return a&&S.isWebGLMultisampleRenderTarget?Math.min(d,S.samples):0}function V(S){let _=o.render.frame;u.get(S)!==_&&(u.set(S,_),S.update())}let ie=!1,re=!1;function K(S,_){S&&S.isWebGLRenderTarget&&(ie===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),ie=!0),S=S.texture),D(S,_)}function te(S,_){S&&S.isWebGLCubeRenderTarget&&(re===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),re=!0),S=S.texture),Q(S,_)}this.allocateTextureUnit=R,this.resetTextureUnits=G,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=P,this.setTextureCube=Q,this.setupRenderTarget=we,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ue,this.safeSetTexture2D=K,this.safeSetTextureCube=te}function Km(r,e,t){let n=t.isWebGL2;function i(s){let o;if(s===Ua)return 5121;if(s===Ih)return 32819;if(s===Dh)return 32820;if(s===Bh)return 33635;if(s===Ch)return 5120;if(s===Rh)return 5122;if(s===$r)return 5123;if(s===Ph)return 5124;if(s===jr)return 5125;if(s===vn)return 5126;if(s===Qr)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Oh)return 6406;if(s===Rn)return 6407;if(s===Ht)return 6408;if(s===Fh)return 6409;if(s===Nh)return 6410;if(s===oi)return 6402;if(s===Xi)return 34041;if(s===zh)return 6403;if(s===kh)return 36244;if(s===Gh)return 33319;if(s===Hh)return 33320;if(s===Uh)return 36248;if(s===Vh)return 36249;if(s===al||s===ll||s===cl||s===hl)if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===al)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ll)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ul||s===dl||s===fl||s===pl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===ul)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===dl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===fl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if((s===ml||s===gl)&&(o=e.get("WEBGL_compressed_texture_etc"),o!==null)){if(s===ml)return o.COMPRESSED_RGB8_ETC2;if(s===gl)return o.COMPRESSED_RGBA8_ETC2_EAC}if(s===qh||s===Yh||s===Xh||s===Jh||s===Zh||s===jh||s===Kh||s===$h||s===Qh||s===eu||s===tu||s===nu||s===iu||s===ru||s===ou||s===au||s===lu||s===cu||s===hu||s===uu||s===du||s===fu||s===pu||s===mu||s===gu||s===yu||s===xu||s===vu)return o=e.get("WEBGL_compressed_texture_astc"),o!==null?s:null;if(s===su)return o=e.get("EXT_texture_compression_bptc"),o!==null?s:null;if(s===Ui)return n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}var fs=class extends gt{constructor(e=[]){super(),this.cameras=e}};fs.prototype.isArrayCamera=!0;var sn=class extends Je{constructor(){super(),this.type="Group"}};sn.prototype.isGroup=!0;var $m={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred")if(a!==null&&(i=t.getPose(e.targetRaySpace,n),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m))),c&&e.hand){o=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n);if(c.joints[y.jointName]===void 0){let p=new sn;p.matrixAutoUpdate=!1,p.visible=!1,c.joints[y.jointName]=p,c.add(p)}let g=c.joints[y.jointName];x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}},Co=class extends Vt{constructor(e,t){super();let n=this,i=e.state,s=null,o=1,a=null,l="local-floor",c=null,h=[],d=new Map,u=new gt;u.layers.enable(1),u.viewport=new We;let f=new gt;f.layers.enable(2),f.viewport=new We;let m=[u,f],y=new fs;y.layers.enable(1),y.layers.enable(2);let x=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let R=h[G];return R===void 0&&(R=new Vi,h[G]=R),R.getTargetRaySpace()},this.getControllerGrip=function(G){let R=h[G];return R===void 0&&(R=new Vi,h[G]=R),R.getGripSpace()},this.getHand=function(G){let R=h[G];return R===void 0&&(R=new Vi,h[G]=R),R.getHandSpace()};function p(G){let R=d.get(G.inputSource);R&&R.dispatchEvent({type:G.type,data:G.inputSource})}function A(){d.forEach(function(G,R){G.disconnect(R)}),d.clear(),x=null,g=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),q.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){l=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){s.addEventListener("select",p),s.addEventListener("selectstart",p),s.addEventListener("selectend",p),s.addEventListener("squeeze",p),s.addEventListener("squeezestart",p),s.addEventListener("squeezeend",p),s.addEventListener("end",A),s.addEventListener("inputsourceschange",T);let R=t.getContextAttributes();R.xrCompatible!==!0&&await t.makeXRCompatible();let D={antialias:R.antialias,alpha:R.alpha,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:o},O=new XRWebGLLayer(s,t,D);s.updateRenderState({baseLayer:O}),a=await s.requestReferenceSpace(l),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function T(G){let R=s.inputSources;for(let D=0;D<h.length;D++)d.set(R[D],h[D]);for(let D=0;D<G.removed.length;D++){let O=G.removed[D],P=d.get(O);P&&(P.dispatchEvent({type:"disconnected",data:O}),d.delete(O))}for(let D=0;D<G.added.length;D++){let O=G.added[D],P=d.get(O);P&&P.dispatchEvent({type:"connected",data:O})}}let E=new w,v=new w;function I(G,R,D){E.setFromMatrixPosition(R.matrixWorld),v.setFromMatrixPosition(D.matrixWorld);let O=E.distanceTo(v),P=R.projectionMatrix.elements,Q=D.projectionMatrix.elements,se=P[14]/(P[10]-1),ne=P[14]/(P[10]+1),pe=(P[9]+1)/P[5],fe=(P[9]-1)/P[5],Me=(P[8]-1)/P[0],Te=(Q[8]+1)/Q[0],J=se*Me,He=se*Te,Oe=O/(-Me+Te),_e=Oe*-Me;R.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(_e),G.translateZ(Oe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let we=se+Oe,le=ne+Oe,ue=J-_e,Ce=He+(O-_e),V=pe*ne/le*we,ie=fe*ne/le*we;G.projectionMatrix.makePerspective(ue,Ce,V,ie,we,le)}function F(G,R){R===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(R.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.getCamera=function(G){y.near=f.near=u.near=G.near,y.far=f.far=u.far=G.far,(x!==y.near||g!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),x=y.near,g=y.far);let R=G.parent,D=y.cameras;F(y,R);for(let P=0;P<D.length;P++)F(D[P],R);G.matrixWorld.copy(y.matrixWorld),G.matrix.copy(y.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);let O=G.children;for(let P=0,Q=O.length;P<Q;P++)O[P].updateMatrixWorld(!0);return D.length===2?I(y,u,f):y.projectionMatrix.copy(u.projectionMatrix),y};let z=null;function U(G,R){if(c=R.getViewerPose(a),c!==null){let O=c.views,P=s.renderState.baseLayer;i.bindXRFramebuffer(P.framebuffer);let Q=!1;O.length!==y.cameras.length&&(y.cameras.length=0,Q=!0);for(let se=0;se<O.length;se++){let ne=O[se],pe=P.getViewport(ne),fe=m[se];fe.matrix.fromArray(ne.transform.matrix),fe.projectionMatrix.fromArray(ne.projectionMatrix),fe.viewport.set(pe.x,pe.y,pe.width,pe.height),se===0&&y.matrix.copy(fe.matrix),Q===!0&&y.cameras.push(fe)}}let D=s.inputSources;for(let O=0;O<h.length;O++){let P=h[O],Q=D[O];P.update(Q,R,a)}z&&z(G,R)}let q=new Cc;q.setAnimationLoop(U),this.setAnimationLoop=function(G){z=G},this.dispose=function(){}}};function Qm(r){function e(g,p){g.fogColor.value.copy(p.color),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function t(g,p,A,T){p.isMeshBasicMaterial?n(g,p):p.isMeshLambertMaterial?(n(g,p),l(g,p)):p.isMeshToonMaterial?(n(g,p),h(g,p)):p.isMeshPhongMaterial?(n(g,p),c(g,p)):p.isMeshStandardMaterial?(n(g,p),p.isMeshPhysicalMaterial?u(g,p):d(g,p)):p.isMeshMatcapMaterial?(n(g,p),f(g,p)):p.isMeshDepthMaterial?(n(g,p),m(g,p)):p.isMeshDistanceMaterial?(n(g,p),y(g,p)):p.isMeshNormalMaterial?(n(g,p),x(g,p)):p.isLineBasicMaterial?(i(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?o(g,p,A,T):p.isSpriteMaterial?a(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap),p.specularMap&&(g.specularMap.value=p.specularMap);let A=r.get(p).envMap;if(A){g.envMap.value=A,g.flipEnvMap.value=A.isCubeTexture&&A._needsFlipEnvMap?-1:1,g.reflectivity.value=p.reflectivity,g.refractionRatio.value=p.refractionRatio;let v=r.get(A).__maxMipLevel;v!==void 0&&(g.maxMipLevel.value=v)}p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity);let T;p.map?T=p.map:p.specularMap?T=p.specularMap:p.displacementMap?T=p.displacementMap:p.normalMap?T=p.normalMap:p.bumpMap?T=p.bumpMap:p.roughnessMap?T=p.roughnessMap:p.metalnessMap?T=p.metalnessMap:p.alphaMap?T=p.alphaMap:p.emissiveMap?T=p.emissiveMap:p.clearcoatMap?T=p.clearcoatMap:p.clearcoatNormalMap?T=p.clearcoatNormalMap:p.clearcoatRoughnessMap&&(T=p.clearcoatRoughnessMap),T!==void 0&&(T.isWebGLRenderTarget&&(T=T.texture),T.matrixAutoUpdate===!0&&T.updateMatrix(),g.uvTransform.value.copy(T.matrix));let E;p.aoMap?E=p.aoMap:p.lightMap&&(E=p.lightMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uv2Transform.value.copy(E.matrix))}function i(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,A,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=T*.5,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let E;p.map?E=p.map:p.alphaMap&&(E=p.alphaMap),E!==void 0&&(E.matrixAutoUpdate===!0&&E.updateMatrix(),g.uvTransform.value.copy(E.matrix))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map),p.alphaMap&&(g.alphaMap.value=p.alphaMap);let A;p.map?A=p.map:p.alphaMap&&(A=p.alphaMap),A!==void 0&&(A.matrixAutoUpdate===!0&&A.updateMatrix(),g.uvTransform.value.copy(A.matrix))}function l(g,p){p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function d(g,p){g.roughness.value=p.roughness,g.metalness.value=p.metalness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),r.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p){d(g,p),g.reflectivity.value=p.reflectivity,g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.sheen&&g.sheen.value.copy(p.sheen),p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),g.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===dt&&g.clearcoatNormalScale.value.negate()),g.transmission.value=p.transmission,p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap)}function f(g,p){p.matcap&&(g.matcap.value=p.matcap),p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function m(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}function y(g,p){p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),g.referencePosition.value.copy(p.referencePosition),g.nearDistance.value=p.nearDistance,g.farDistance.value=p.farDistance}function x(g,p){p.bumpMap&&(g.bumpMap.value=p.bumpMap,g.bumpScale.value=p.bumpScale,p.side===dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,g.normalScale.value.copy(p.normalScale),p.side===dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias)}return{refreshFogUniforms:e,refreshMaterialUniforms:t}}function eg(){let r=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return r.style.display="block",r}function Ze(r){r=r||{};let e=r.canvas!==void 0?r.canvas:eg(),t=r.context!==void 0?r.context:null,n=r.alpha!==void 0?r.alpha:!1,i=r.depth!==void 0?r.depth:!0,s=r.stencil!==void 0?r.stencil:!0,o=r.antialias!==void 0?r.antialias:!1,a=r.premultipliedAlpha!==void 0?r.premultipliedAlpha:!0,l=r.preserveDrawingBuffer!==void 0?r.preserveDrawingBuffer:!1,c=r.powerPreference!==void 0?r.powerPreference:"default",h=r.failIfMajorPerformanceCaveat!==void 0?r.failIfMajorPerformanceCaveat:!1,d=null,u=null,f=[],m=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=_i,this.physicallyCorrectLights=!1,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,x=!1,g=0,p=0,A=null,T=-1,E=null,v=new We,I=new We,F=null,z=e.width,U=e.height,q=1,G=null,R=null,D=new We(0,0,z,U),O=new We(0,0,z,U),P=!1,Q=new hi,se=!1,ne=!1,pe=new Se,fe=new w,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Te(){return A===null?q:1}let J=t;function He(b,k){for(let N=0;N<b.length;N++){let Z=b[N],oe=e.getContext(Z,k);if(oe!==null)return oe}return null}try{let b={alpha:n,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if(e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",De,!1),J===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),J=He(k,b),J===null)throw He(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}J.getShaderPrecisionFormat===void 0&&(J.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Oe,_e,we,le,ue,Ce,V,ie,re,K,te,S,_,H,Y,ee,ge,ve,Ae,L,M,j;function ce(){Oe=new Mp(J),_e=new _p(J,Oe,r),Oe.init(_e),M=new Km(J,Oe,_e),we=new Zm(J,Oe,_e),le=new Ep(J),ue=new Nm,Ce=new jm(J,Oe,we,ue,_e,M,le),V=new wp(y),ie=new Ju(J,_e),j=new xp(J,Oe,ie,_e),re=new Sp(J,ie,le,j),K=new Rp(J,re,ie,le),ve=new Cp(J),Y=new bp(ue),te=new Fm(y,V,Oe,_e,j,Y),S=new Qm(ue),_=new Gm(ue),H=new Ym(Oe,_e),ge=new yp(y,V,we,K,a),ee=new Nc(y,K,_e),Ae=new vp(J,Oe,le,_e),L=new Tp(J,Oe,le,_e),le.programs=te.programs,y.capabilities=_e,y.extensions=Oe,y.properties=ue,y.renderLists=_,y.shadowMap=ee,y.state=we,y.info=le}ce();let W=new Co(y,J);this.xr=W,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let b=Oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(z,U,!1))},this.getSize=function(b){return b===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),b=new $),b.set(z,U)},this.setSize=function(b,k,N){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,U=k,e.width=Math.floor(b*q),e.height=Math.floor(k*q),N!==!1&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),b=new $),b.set(z*q,U*q).floor()},this.setDrawingBufferSize=function(b,k,N){z=b,U=k,q=N,e.width=Math.floor(b*N),e.height=Math.floor(k*N),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),b=new We),b.copy(v)},this.getViewport=function(b){return b.copy(D)},this.setViewport=function(b,k,N,Z){b.isVector4?D.set(b.x,b.y,b.z,b.w):D.set(b,k,N,Z),we.viewport(v.copy(D).multiplyScalar(q).floor())},this.getScissor=function(b){return b.copy(O)},this.setScissor=function(b,k,N,Z){b.isVector4?O.set(b.x,b.y,b.z,b.w):O.set(b,k,N,Z),we.scissor(I.copy(O).multiplyScalar(q).floor())},this.getScissorTest=function(){return P},this.setScissorTest=function(b){we.setScissorTest(P=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){R=b},this.getClearColor=function(b){return b===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),b=new be),b.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(b,k,N){let Z=0;(b===void 0||b)&&(Z|=16384),(k===void 0||k)&&(Z|=256),(N===void 0||N)&&(Z|=1024),J.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",De,!1),_.dispose(),H.dispose(),ue.dispose(),V.dispose(),K.dispose(),j.dispose(),W.dispose(),W.removeEventListener("sessionstart",jt),W.removeEventListener("sessionend",hn),Wt.stop()};function xe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let b=le.autoReset,k=ee.enabled,N=ee.autoUpdate,Z=ee.needsUpdate,oe=ee.type;ce(),le.autoReset=b,ee.enabled=k,ee.autoUpdate=N,ee.needsUpdate=Z,ee.type=oe}function je(b){let k=b.target;k.removeEventListener("dispose",je),pt(k)}function pt(b){ke(b),ue.remove(b)}function ke(b){let k=ue.get(b).programs;k!==void 0&&k.forEach(function(N){te.releaseProgram(N)})}function it(b,k){b.render(function(N){y.renderBufferImmediate(N,k)})}this.renderBufferImmediate=function(b,k){j.initAttributes();let N=ue.get(b);b.hasPositions&&!N.position&&(N.position=J.createBuffer()),b.hasNormals&&!N.normal&&(N.normal=J.createBuffer()),b.hasUvs&&!N.uv&&(N.uv=J.createBuffer()),b.hasColors&&!N.color&&(N.color=J.createBuffer());let Z=k.getAttributes();b.hasPositions&&(J.bindBuffer(34962,N.position),J.bufferData(34962,b.positionArray,35048),j.enableAttribute(Z.position),J.vertexAttribPointer(Z.position,3,5126,!1,0,0)),b.hasNormals&&(J.bindBuffer(34962,N.normal),J.bufferData(34962,b.normalArray,35048),j.enableAttribute(Z.normal),J.vertexAttribPointer(Z.normal,3,5126,!1,0,0)),b.hasUvs&&(J.bindBuffer(34962,N.uv),J.bufferData(34962,b.uvArray,35048),j.enableAttribute(Z.uv),J.vertexAttribPointer(Z.uv,2,5126,!1,0,0)),b.hasColors&&(J.bindBuffer(34962,N.color),J.bufferData(34962,b.colorArray,35048),j.enableAttribute(Z.color),J.vertexAttribPointer(Z.color,3,5126,!1,0,0)),j.disableUnusedAttributes(),J.drawArrays(4,0,b.count),b.count=0},this.renderBufferDirect=function(b,k,N,Z,oe,Fe){k===null&&(k=Me);let Le=oe.isMesh&&oe.matrixWorld.determinant()<0,Pe=gr(b,k,Z,oe);we.setMaterial(Z,Le);let Ye=N.index,Ie=N.attributes.position;if(Ye===null){if(Ie===void 0||Ie.count===0)return}else if(Ye.count===0)return;let Ge=1;Z.wireframe===!0&&(Ye=re.getWireframeAttribute(N),Ge=2),(Z.morphTargets||Z.morphNormals)&&ve.update(oe,N,Z,Pe),j.setup(oe,Z,Pe,N,Ye);let Re,Ue=Ae;Ye!==null&&(Re=ie.get(Ye),Ue=L,Ue.setIndex(Re));let Lt=Ye!==null?Ye.count:Ie.count,C=N.drawRange.start*Ge,B=N.drawRange.count*Ge,X=Fe!==null?Fe.start*Ge:0,ae=Fe!==null?Fe.count*Ge:1/0,me=Math.max(C,X),Ee=Math.min(Lt,C+B,X+ae)-1,he=Math.max(0,Ee-me+1);if(he!==0){if(oe.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*Te()),Ue.setMode(1)):Ue.setMode(4);else if(oe.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),we.setLineWidth(Be*Te()),oe.isLineSegments?Ue.setMode(1):oe.isLineLoop?Ue.setMode(2):Ue.setMode(3)}else oe.isPoints?Ue.setMode(0):oe.isSprite&&Ue.setMode(4);if(oe.isInstancedMesh)Ue.renderInstances(me,he,oe.count);else if(N.isInstancedBufferGeometry){let Be=Math.min(N.instanceCount,N._maxInstanceCount);Ue.renderInstances(me,he,Be)}else Ue.render(me,he)}},this.compile=function(b,k){u=H.get(b),u.init(),b.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights(),b.traverse(function(N){let Z=N.material;if(Z)if(Array.isArray(Z))for(let oe=0;oe<Z.length;oe++){let Fe=Z[oe];Mi(Fe,b,N)}else Mi(Z,b,N)})};let et=null;function pr(b){et&&et(b)}function jt(){Wt.stop()}function hn(){Wt.start()}let Wt=new Cc;Wt.setAnimationLoop(pr),typeof window<"u"&&Wt.setContext(window),this.setAnimationLoop=function(b){et=b,W.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},W.addEventListener("sessionstart",jt),W.addEventListener("sessionend",hn),this.render=function(b,k){let N,Z;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),N=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),Z=arguments[3]),k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;b.autoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(k=W.getCamera(k)),b.isScene===!0&&b.onBeforeRender(y,b,k,N||A),u=H.get(b,m.length),u.init(),m.push(u),pe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Q.setFromProjectionMatrix(pe),ne=this.localClippingEnabled,se=Y.init(this.clippingPlanes,ne,k),d=_.get(b,f.length),d.init(),f.push(d),mr(b,k,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(G,R),se===!0&&Y.beginShadows();let oe=u.state.shadowsArray;ee.render(oe,b,k),u.setupLights(),u.setupLightsView(k),se===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset(),N!==void 0&&this.setRenderTarget(N),ge.render(d,b,k,Z);let Fe=d.opaque,Le=d.transparent;Fe.length>0&&Nn(Fe,b,k),Le.length>0&&Nn(Le,b,k),A!==null&&(Ce.updateRenderTargetMipmap(A),Ce.updateMultisampleRenderTarget(A)),b.isScene===!0&&b.onAfterRender(y,b,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1),j.resetDefaultState(),T=-1,E=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,f.pop(),f.length>0?d=f[f.length-1]:d=null};function mr(b,k,N,Z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)N=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){Z&&fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe);let Le=K.update(b),Pe=b.material;Pe.visible&&d.push(b,Le,Pe,N,fe.z,null)}}else if(b.isImmediateRenderObject)Z&&fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe),d.push(b,null,b.material,N,fe.z,null);else if((b.isMesh||b.isLine||b.isPoints)&&(b.isSkinnedMesh&&b.skeleton.frame!==le.render.frame&&(b.skeleton.update(),b.skeleton.frame=le.render.frame),!b.frustumCulled||Q.intersectsObject(b))){Z&&fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pe);let Le=K.update(b),Pe=b.material;if(Array.isArray(Pe)){let Ye=Le.groups;for(let Ie=0,Ge=Ye.length;Ie<Ge;Ie++){let Re=Ye[Ie],Ue=Pe[Re.materialIndex];Ue&&Ue.visible&&d.push(b,Le,Ue,N,fe.z,Re)}}else Pe.visible&&d.push(b,Le,Pe,N,fe.z,null)}}let Fe=b.children;for(let Le=0,Pe=Fe.length;Le<Pe;Le++)mr(Fe[Le],k,N,Z)}function Nn(b,k,N){let Z=k.isScene===!0?k.overrideMaterial:null;for(let oe=0,Fe=b.length;oe<Fe;oe++){let Le=b[oe],Pe=Le.object,Ye=Le.geometry,Ie=Z===null?Le.material:Z,Ge=Le.group;if(N.isArrayCamera){let Re=N.cameras;for(let Ue=0,Lt=Re.length;Ue<Lt;Ue++){let C=Re[Ue];Pe.layers.test(C.layers)&&(we.viewport(v.copy(C.viewport)),u.setupLightsView(C),Kt(Pe,k,C,Ye,Ie,Ge))}}else Kt(Pe,k,N,Ye,Ie,Ge)}}function Kt(b,k,N,Z,oe,Fe){if(b.onBeforeRender(y,k,N,Z,oe,Fe),b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),b.isImmediateRenderObject){let Le=gr(N,k,oe,b);we.setMaterial(oe),j.reset(),it(b,Le)}else y.renderBufferDirect(N,k,Z,oe,b,Fe);b.onAfterRender(y,k,N,Z,oe,Fe)}function Mi(b,k,N){k.isScene!==!0&&(k=Me);let Z=ue.get(b),oe=u.state.lights,Fe=u.state.shadowsArray,Le=oe.state.version,Pe=te.getParameters(b,oe.state,Fe,k,N),Ye=te.getProgramCacheKey(Pe),Ie=Z.programs;Z.environment=b.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=V.get(b.envMap||Z.environment),Ie===void 0&&(b.addEventListener("dispose",je),Ie=new Map,Z.programs=Ie);let Ge=Ie.get(Ye);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===Le)return Si(b,Pe),Ge}else Pe.uniforms=te.getUniforms(b),b.onBuild(Pe,y),b.onBeforeCompile(Pe,y),Ge=te.acquireProgram(Pe,Ye),Ie.set(Ye,Ge),Z.uniforms=Pe.uniforms;let Re=Z.uniforms;(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Re.clippingPlanes=Y.uniform),Si(b,Pe),Z.needsLights=Ei(b),Z.lightsStateVersion=Le,Z.needsLights&&(Re.ambientLightColor.value=oe.state.ambient,Re.lightProbe.value=oe.state.probe,Re.directionalLights.value=oe.state.directional,Re.directionalLightShadows.value=oe.state.directionalShadow,Re.spotLights.value=oe.state.spot,Re.spotLightShadows.value=oe.state.spotShadow,Re.rectAreaLights.value=oe.state.rectArea,Re.ltc_1.value=oe.state.rectAreaLTC1,Re.ltc_2.value=oe.state.rectAreaLTC2,Re.pointLights.value=oe.state.point,Re.pointLightShadows.value=oe.state.pointShadow,Re.hemisphereLights.value=oe.state.hemi,Re.directionalShadowMap.value=oe.state.directionalShadowMap,Re.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Re.spotShadowMap.value=oe.state.spotShadowMap,Re.spotShadowMatrix.value=oe.state.spotShadowMatrix,Re.pointShadowMap.value=oe.state.pointShadowMap,Re.pointShadowMatrix.value=oe.state.pointShadowMatrix);let Ue=Ge.getUniforms(),Lt=_n.seqWithValue(Ue.seq,Re);return Z.currentProgram=Ge,Z.uniformsList=Lt,Ge}function Si(b,k){let N=ue.get(b);N.outputEncoding=k.outputEncoding,N.instancing=k.instancing,N.numClippingPlanes=k.numClippingPlanes,N.numIntersection=k.numClipIntersection,N.vertexAlphas=k.vertexAlphas}function gr(b,k,N,Z){k.isScene!==!0&&(k=Me),Ce.resetTextureUnits();let oe=k.fog,Fe=N.isMeshStandardMaterial?k.environment:null,Le=A===null?y.outputEncoding:A.texture.encoding,Pe=V.get(N.envMap||Fe),Ye=N.vertexColors===!0&&Z.geometry&&Z.geometry.attributes.color&&Z.geometry.attributes.color.itemSize===4,Ie=ue.get(N),Ge=u.state.lights;if(se===!0&&(ne===!0||b!==E)){let me=b===E&&N.id===T;Y.setState(N,b,me)}let Re=!1;N.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Ge.state.version||Ie.outputEncoding!==Le||Z.isInstancedMesh&&Ie.instancing===!1||!Z.isInstancedMesh&&Ie.instancing===!0||Ie.envMap!==Pe||N.fog&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Y.numPlanes||Ie.numIntersection!==Y.numIntersection)||Ie.vertexAlphas!==Ye)&&(Re=!0):(Re=!0,Ie.__version=N.version);let Ue=Ie.currentProgram;Re===!0&&(Ue=Mi(N,k,Z));let Lt=!1,C=!1,B=!1,X=Ue.getUniforms(),ae=Ie.uniforms;if(we.useProgram(Ue.program)&&(Lt=!0,C=!0,B=!0),N.id!==T&&(T=N.id,C=!0),Lt||E!==b){if(X.setValue(J,"projectionMatrix",b.projectionMatrix),_e.logarithmicDepthBuffer&&X.setValue(J,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),E!==b&&(E=b,C=!0,B=!0),N.isShaderMaterial||N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshStandardMaterial||N.envMap){let me=X.map.cameraPosition;me!==void 0&&me.setValue(J,fe.setFromMatrixPosition(b.matrixWorld))}(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&X.setValue(J,"isOrthographic",b.isOrthographicCamera===!0),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial||N.isShadowMaterial||N.skinning)&&X.setValue(J,"viewMatrix",b.matrixWorldInverse)}if(N.skinning){X.setOptional(J,Z,"bindMatrix"),X.setOptional(J,Z,"bindMatrixInverse");let me=Z.skeleton;if(me){let Ee=me.bones;if(_e.floatVertexTextures){if(me.boneTexture===null){let he=Math.sqrt(Ee.length*4);he=Ru(he),he=Math.max(he,4);let Be=new Float32Array(he*he*4);Be.set(me.boneMatrices);let Xe=new ls(Be,he,he,Ht,vn);me.boneMatrices=Be,me.boneTexture=Xe,me.boneTextureSize=he}X.setValue(J,"boneTexture",me.boneTexture,Ce),X.setValue(J,"boneTextureSize",me.boneTextureSize)}else X.setOptional(J,me,"boneMatrices")}}return(C||Ie.receiveShadow!==Z.receiveShadow)&&(Ie.receiveShadow=Z.receiveShadow,X.setValue(J,"receiveShadow",Z.receiveShadow)),C&&(X.setValue(J,"toneMappingExposure",y.toneMappingExposure),Ie.needsLights&&Ti(ae,B),oe&&N.fog&&S.refreshFogUniforms(ae,oe),S.refreshMaterialUniforms(ae,N,q,U),_n.upload(J,Ie.uniformsList,ae,Ce)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(_n.upload(J,Ie.uniformsList,ae,Ce),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&X.setValue(J,"center",Z.center),X.setValue(J,"modelViewMatrix",Z.modelViewMatrix),X.setValue(J,"normalMatrix",Z.normalMatrix),X.setValue(J,"modelMatrix",Z.matrixWorld),Ue}function Ti(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Ei(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return A},this.setRenderTarget=function(b,k=0,N=0){A=b,g=k,p=N,b&&ue.get(b).__webglFramebuffer===void 0&&Ce.setupRenderTarget(b);let Z=null,oe=!1,Fe=!1;if(b){let Le=b.texture;(Le.isDataTexture3D||Le.isDataTexture2DArray)&&(Fe=!0);let Pe=ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Z=Pe[k],oe=!0):b.isWebGLMultisampleRenderTarget?Z=ue.get(b).__webglMultisampledFramebuffer:Z=Pe,v.copy(b.viewport),I.copy(b.scissor),F=b.scissorTest}else v.copy(D).multiplyScalar(q).floor(),I.copy(O).multiplyScalar(q).floor(),F=P;if(we.bindFramebuffer(36160,Z),we.viewport(v),we.scissor(I),we.setScissorTest(F),oe){let Le=ue.get(b.texture);J.framebufferTexture2D(36160,36064,34069+k,Le.__webglTexture,N)}else if(Fe){let Le=ue.get(b.texture),Pe=k||0;J.framebufferTextureLayer(36160,36064,Le.__webglTexture,N||0,Pe)}},this.readRenderTargetPixels=function(b,k,N,Z,oe,Fe,Le){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Pe){we.bindFramebuffer(36160,Pe);try{let Ye=b.texture,Ie=Ye.format,Ge=Ye.type;if(Ie!==Ht&&M.convert(Ie)!==J.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Re=Ge===Qr&&(Oe.has("EXT_color_buffer_half_float")||_e.isWebGL2&&Oe.has("EXT_color_buffer_float"));if(Ge!==Ua&&M.convert(Ge)!==J.getParameter(35738)&&!(Ge===vn&&(_e.isWebGL2||Oe.has("OES_texture_float")||Oe.has("WEBGL_color_buffer_float")))&&!Re){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J.checkFramebufferStatus(36160)===36053?k>=0&&k<=b.width-Z&&N>=0&&N<=b.height-oe&&J.readPixels(k,N,Z,oe,M.convert(Ie),M.convert(Ge),Fe):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let Ye=A!==null?ue.get(A).__webglFramebuffer:null;we.bindFramebuffer(36160,Ye)}}},this.copyFramebufferToTexture=function(b,k,N=0){let Z=Math.pow(2,-N),oe=Math.floor(k.image.width*Z),Fe=Math.floor(k.image.height*Z),Le=M.convert(k.format);Ce.setTexture2D(k,0),J.copyTexImage2D(3553,N,Le,b.x,b.y,oe,Fe,0),we.unbindTexture()},this.copyTextureToTexture=function(b,k,N,Z=0){let oe=k.image.width,Fe=k.image.height,Le=M.convert(N.format),Pe=M.convert(N.type);Ce.setTexture2D(N,0),J.pixelStorei(37440,N.flipY),J.pixelStorei(37441,N.premultiplyAlpha),J.pixelStorei(3317,N.unpackAlignment),k.isDataTexture?J.texSubImage2D(3553,Z,b.x,b.y,oe,Fe,Le,Pe,k.image.data):k.isCompressedTexture?J.compressedTexSubImage2D(3553,Z,b.x,b.y,k.mipmaps[0].width,k.mipmaps[0].height,Le,k.mipmaps[0].data):J.texSubImage2D(3553,Z,b.x,b.y,Le,Pe,k.image),Z===0&&N.generateMipmaps&&J.generateMipmap(3553),we.unbindTexture()},this.copyTextureToTexture3D=function(b,k,N,Z,oe=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let{width:Fe,height:Le,data:Pe}=N.image,Ye=M.convert(Z.format),Ie=M.convert(Z.type),Ge;if(Z.isDataTexture3D)Ce.setTexture3D(Z,0),Ge=32879;else if(Z.isDataTexture2DArray)Ce.setTexture2DArray(Z,0),Ge=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}J.pixelStorei(37440,Z.flipY),J.pixelStorei(37441,Z.premultiplyAlpha),J.pixelStorei(3317,Z.unpackAlignment);let Re=J.getParameter(3314),Ue=J.getParameter(32878),Lt=J.getParameter(3316),C=J.getParameter(3315),B=J.getParameter(32877);J.pixelStorei(3314,Fe),J.pixelStorei(32878,Le),J.pixelStorei(3316,b.min.x),J.pixelStorei(3315,b.min.y),J.pixelStorei(32877,b.min.z),J.texSubImage3D(Ge,oe,k.x,k.y,k.z,b.max.x-b.min.x+1,b.max.y-b.min.y+1,b.max.z-b.min.z+1,Ye,Ie,Pe),J.pixelStorei(3314,Re),J.pixelStorei(32878,Ue),J.pixelStorei(3316,Lt),J.pixelStorei(3315,C),J.pixelStorei(32877,B),oe===0&&Z.generateMipmaps&&J.generateMipmap(Ge),we.unbindTexture()},this.initTexture=function(b){Ce.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){g=0,p=0,A=null,we.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var Ro=class extends Ze{};Ro.prototype.isWebGL1Renderer=!0;var Po=class r{constructor(e,t=25e-5){this.name="",this.color=new be(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}};Po.prototype.isFogExp2=!0;var Io=class r{constructor(e,t=1,n=1e3){this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}};Io.prototype.isFog=!0;var ui=class extends Je{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.background!==null&&(t.object.background=this.background.toJSON(e)),this.environment!==null&&(t.object.environment=this.environment.toJSON(e)),this.fog!==null&&(t.object.fog=this.fog.toJSON()),t}};ui.prototype.isScene=!0;var Pn=class r{constructor(e,t){this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ji,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Ut(),this.onUploadCallback=function(){}}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ut()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new r(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ut()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};Pn.prototype.isInterleavedBuffer=!0;var lt=new w,Qi=class r{constructor(e,t,n,i){this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)lt.x=this.getX(t),lt.y=this.getY(t),lt.z=this.getZ(t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.x=this.getX(t),lt.y=this.getY(t),lt.z=this.getZ(t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.x=this.getX(t),lt.y=this.getY(t),lt.z=this.getZ(t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}setX(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){return this.data.array[e*this.data.stride+this.offset]}getY(e){return this.data.array[e*this.data.stride+this.offset+1]}getZ(e){return this.data.array[e*this.data.stride+this.offset+2]}getW(e){return this.data.array[e*this.data.stride+this.offset+3]}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};Qi.prototype.isInterleavedBufferAttribute=!0;var ps=class extends ft{constructor(e){super(),this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this}};ps.prototype.isSpriteMaterial=!0;var Kn,Ii=new w,$n=new w,Qn=new w,ei=new $,Di=new $,zc=new Se,Nr=new w,Bi=new w,zr=new w,Wl=new $,po=new $,ql=new $,Do=class extends Je{constructor(e){if(super(),this.type="Sprite",Kn===void 0){Kn=new qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pn(t,5);Kn.setIndex([0,1,2,0,2,3]),Kn.setAttribute("position",new Qi(n,3,0,!1)),Kn.setAttribute("uv",new Qi(n,2,3,!1))}this.geometry=Kn,this.material=e!==void 0?e:new ps,this.center=new $(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$n.setFromMatrixScale(this.matrixWorld),zc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$n.multiplyScalar(-Qn.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;kr(Nr.set(-.5,-.5,0),Qn,o,$n,i,s),kr(Bi.set(.5,-.5,0),Qn,o,$n,i,s),kr(zr.set(.5,.5,0),Qn,o,$n,i,s),Wl.set(0,0),po.set(1,0),ql.set(1,1);let a=e.ray.intersectTriangle(Nr,Bi,zr,!1,Ii);if(a===null&&(kr(Bi.set(-.5,.5,0),Qn,o,$n,i,s),po.set(0,1),a=e.ray.intersectTriangle(Nr,zr,Bi,!1,Ii),a===null))return;let l=e.ray.origin.distanceTo(Ii);l<e.near||l>e.far||t.push({distance:l,point:Ii.clone(),uv:vt.getUV(Ii,Nr,Bi,zr,Wl,po,ql,new $),face:null,object:this})}copy(e){return super.copy(e),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Do.prototype.isSprite=!0;function kr(r,e,t,n,i,s){ei.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Di.x=s*ei.x-i*ei.y,Di.y=i*ei.x+s*ei.y):Di.copy(ei),r.copy(e),r.x+=Di.x,r.y+=Di.y,r.applyMatrix4(zc)}var Yl=new w,Xl=new We,Jl=new We,tg=new w,Zl=new Se,ms=class extends yt{constructor(e,t){super(e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Se,this.bindMatrixInverse=new Se}copy(e){return super.copy(e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.x=t.getX(n),e.y=t.getY(n),e.z=t.getZ(n),e.w=t.getW(n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(e,t){let n=this.skeleton,i=this.geometry;Xl.fromBufferAttribute(i.attributes.skinIndex,e),Jl.fromBufferAttribute(i.attributes.skinWeight,e),Yl.fromBufferAttribute(i.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Jl.getComponent(s);if(o!==0){let a=Xl.getComponent(s);Zl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(tg.copy(Yl).applyMatrix4(Zl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}};ms.prototype.isSkinnedMesh=!0;var Bo=class extends Je{constructor(){super(),this.type="Bone"}};Bo.prototype.isBone=!0;var jl=new Se,Kl=new Se,Gr=[],Oi=new yt,Oo=class extends yt{constructor(e,t,n){super(e,t),this.instanceMatrix=new ot(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(e){return super.copy(e),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0)for(let s=0;s<i;s++){this.getMatrixAt(s,jl),Kl.multiplyMatrices(n,jl),Oi.matrixWorld=Kl,Oi.raycast(e,Gr);for(let o=0,a=Gr.length;o<a;o++){let l=Gr[o];l.instanceId=s,l.object=this,t.push(l)}Gr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ot(new Float32Array(this.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};Oo.prototype.isInstancedMesh=!0;var In=class extends ft{constructor(e){super(),this.type="LineBasicMaterial",this.color=new be(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}};In.prototype.isLineBasicMaterial=!0;var $l=new w,Ql=new w,ec=new Se,mo=new ln,Hr=new Mn,er=class extends Je{constructor(e=new qe,t=new In){super(),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)$l.fromBufferAttribute(t,i-1),Ql.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$l.distanceTo(Ql);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=s,e.ray.intersectsSphere(Hr)===!1)return;ec.copy(i).invert(),mo.copy(e.ray).applyMatrix4(ec);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new w,h=new w,d=new w,u=new w,f=this.isLineSegments?2:1;if(n.isBufferGeometry){let m=n.index,x=n.attributes.position;if(m!==null){let g=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let A=g,T=p-1;A<T;A+=f){let E=m.getX(A),v=m.getX(A+1);if(c.fromBufferAttribute(x,E),h.fromBufferAttribute(x,v),mo.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let F=e.ray.origin.distanceTo(u);F<e.near||F>e.far||t.push({distance:F,point:d.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),p=Math.min(x.count,o.start+o.count);for(let A=g,T=p-1;A<T;A+=f){if(c.fromBufferAttribute(x,A),h.fromBufferAttribute(x,A+1),mo.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(u);v<e.near||v>e.far||t.push({distance:v,point:d.clone().applyMatrix4(this.matrixWorld),index:A,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};er.prototype.isLine=!0;var tc=new w,nc=new w,tr=class extends er{constructor(e,t){super(e,t),this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.isBufferGeometry)if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)tc.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tc.distanceTo(nc);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}};tr.prototype.isLineSegments=!0;var Fo=class extends er{constructor(e,t){super(e,t),this.type="LineLoop"}};Fo.prototype.isLineLoop=!0;var gs=class extends ft{constructor(e){super(),this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}};gs.prototype.isPointsMaterial=!0;var ic=new Se,No=new ln,Ur=new Mn,Vr=new w,zo=class extends Je{constructor(e=new qe,t=new gs){super(),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e){return super.copy(e),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Ur.radius+=s,e.ray.intersectsSphere(Ur)===!1)return;ic.copy(i).invert(),No.copy(e.ray).applyMatrix4(ic);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a;if(n.isBufferGeometry){let c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,y=f;m<y;m++){let x=c.getX(m);Vr.fromBufferAttribute(d,x),rc(Vr,x,l,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,y=f;m<y;m++)Vr.fromBufferAttribute(d,m),rc(Vr,m,l,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}else{let t=e.morphTargets;t!==void 0&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};zo.prototype.isPoints=!0;function rc(r,e,t,n,i,s,o){let a=No.distanceSqToPoint(r);if(a<t){let l=new w;No.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var ko=class extends _t{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.format=a!==void 0?a:Rn,this.minFilter=o!==void 0?o:It,this.magFilter=s!==void 0?s:It,this.generateMipmaps=!1;let h=this;function d(){h.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};ko.prototype.isVideoTexture=!0;var Go=class extends _t{constructor(e,t,n,i,s,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,s,d,u),this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};Go.prototype.isCompressedTexture=!0;var Ho=class extends _t{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.needsUpdate=!0}};Ho.prototype.isCanvasTexture=!0;var Uo=class extends _t{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:oi,h!==oi&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oi&&(n=$r),n===void 0&&h===Xi&&(n=Ui),super(null,i,s,o,a,l,h,n,c),this.image={width:e,height:t},this.magFilter=a!==void 0?a:St,this.minFilter=l!==void 0?l:St,this.flipY=!1,this.generateMipmaps=!1}};Uo.prototype.isDepthTexture=!0;var ys=class extends qe{constructor(e=1,t=1,n=1,i=8,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],m=0,y=[],x=n/2,g=0;p(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(f,2));function p(){let T=new w,E=new w,v=0,I=(t-e)/n;for(let F=0;F<=s;F++){let z=[],U=F/s,q=U*(t-e)+e;for(let G=0;G<=i;G++){let R=G/i,D=R*l+a,O=Math.sin(D),P=Math.cos(D);E.x=q*O,E.y=-U*n+x,E.z=q*P,d.push(E.x,E.y,E.z),T.set(O,I,P).normalize(),u.push(T.x,T.y,T.z),f.push(R,1-U),z.push(m++)}y.push(z)}for(let F=0;F<i;F++)for(let z=0;z<s;z++){let U=y[z][F],q=y[z+1][F],G=y[z+1][F+1],R=y[z][F+1];h.push(U,q,R),h.push(q,G,R),v+=6}c.addGroup(g,v,0),g+=v}function A(T){let E=m,v=new $,I=new w,F=0,z=T===!0?e:t,U=T===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,x*U,0),u.push(0,U,0),f.push(.5,.5),m++;let q=m;for(let G=0;G<=i;G++){let D=G/i*l+a,O=Math.cos(D),P=Math.sin(D);I.x=z*P,I.y=x*U,I.z=z*O,d.push(I.x,I.y,I.z),u.push(0,U,0),v.x=O*.5+.5,v.y=P*.5*U+.5,f.push(v.x,v.y),m++}for(let G=0;G<i;G++){let R=E+G,D=q+G;T===!0?h.push(D,D+1,R):h.push(D+1,D,R),F+=3}c.addGroup(g,F,T===!0?1:2),g+=F}}};var ey=new w,ty=new w,ny=new w,iy=new vt;var ng={triangulate:function(r,e,t){t=t||2;let n=e&&e.length,i=n?e[0]*t:r.length,s=kc(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,f;if(n&&(s=ag(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)d=r[m],u=r[m+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?1/f:0}return nr(s,o,t,a,l,f),o}};function kc(r,e,t,n,i){let s,o;if(i===xg(r,e,t,n)>0)for(s=e;s<t;s+=n)o=sc(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=sc(s,r[s],r[s+1],o);return o&&Fs(o,o.next)&&(rr(o),o=o.next),o}function Sn(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||st(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&dg(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?rg(r,n,i,s):ig(r)){e.push(l.i/t),e.push(r.i/t),e.push(c.i/t),rr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=sg(Sn(r),e,t),nr(r,e,t,n,i,s,2)):o===2&&og(r,e,t,n,i,s):nr(Sn(r),e,t,n,i,s,1);break}}}function ig(r){let e=r.prev,t=r,n=r.next;if(st(e,t,n)>=0)return!1;let i=r.next.next;for(;i!==r.prev;){if(si(e.x,e.y,t.x,t.y,n.x,n.y,i.x,i.y)&&st(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function rg(r,e,t,n){let i=r.prev,s=r,o=r.next;if(st(i,s,o)>=0)return!1;let a=i.x<s.x?i.x<o.x?i.x:o.x:s.x<o.x?s.x:o.x,l=i.y<s.y?i.y<o.y?i.y:o.y:s.y<o.y?s.y:o.y,c=i.x>s.x?i.x>o.x?i.x:o.x:s.x>o.x?s.x:o.x,h=i.y>s.y?i.y>o.y?i.y:o.y:s.y>o.y?s.y:o.y,d=Vo(a,l,e,t,n),u=Vo(c,h,e,t,n),f=r.prevZ,m=r.nextZ;for(;f&&f.z>=d&&m&&m.z<=u;){if(f!==r.prev&&f!==r.next&&si(i.x,i.y,s.x,s.y,o.x,o.y,f.x,f.y)&&st(f.prev,f,f.next)>=0||(f=f.prevZ,m!==r.prev&&m!==r.next&&si(i.x,i.y,s.x,s.y,o.x,o.y,m.x,m.y)&&st(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;f&&f.z>=d;){if(f!==r.prev&&f!==r.next&&si(i.x,i.y,s.x,s.y,o.x,o.y,f.x,f.y)&&st(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;m&&m.z<=u;){if(m!==r.prev&&m!==r.next&&si(i.x,i.y,s.x,s.y,o.x,o.y,m.x,m.y)&&st(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function sg(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Fs(i,s)&&Gc(i,n,n.next,s)&&ir(i,s)&&ir(s,i)&&(e.push(i.i/t),e.push(n.i/t),e.push(s.i/t),rr(n),rr(n.next),n=r=s),n=n.next}while(n!==r);return Sn(n)}function og(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mg(o,a)){let l=Hc(o,a);o=Sn(o,o.next),l=Sn(l,l.next),nr(o,e,t,n,i,s),nr(l,e,t,n,i,s);return}a=a.next}o=o.next}while(o!==r)}function ag(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=kc(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(pg(c));for(i.sort(lg),s=0;s<i.length;s++)cg(i[s],t),t=Sn(t,t.next);return t}function lg(r,e){return r.x-e.x}function cg(r,e){if(e=hg(r,e),e){let t=Hc(e,r);Sn(e,e.next),Sn(t,t.next)}}function hg(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;do{if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s){if(s=u,u===n){if(i===t.y)return t;if(i===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(n===s)return o;let a=o,l=o.x,c=o.y,h=1/0,d;t=o;do n>=t.x&&t.x>=l&&n!==t.x&&si(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)&&(d=Math.abs(i-t.y)/(n-t.x),ir(t,r)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&ug(o,t)))&&(o=t,h=d)),t=t.next;while(t!==a);return o}function ug(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function dg(r,e,t,n){let i=r;do i.z===null&&(i.z=Vo(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,fg(i)}function fg(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function Vo(r,e,t,n,i){return r=32767*(r-t)*i,e=32767*(e-n)*i,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function pg(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function si(r,e,t,n,i,s,o,a){return(i-o)*(e-a)-(r-o)*(s-a)>=0&&(r-o)*(n-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(i-o)*(n-a)>=0}function mg(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!gg(r,e)&&(ir(r,e)&&ir(e,r)&&yg(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||Fs(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fs(r,e){return r.x===e.x&&r.y===e.y}function Gc(r,e,t,n){let i=qr(st(r,e,t)),s=qr(st(r,e,n)),o=qr(st(t,n,r)),a=qr(st(t,n,e));return!!(i!==s&&o!==a||i===0&&Wr(r,t,e)||s===0&&Wr(r,n,e)||o===0&&Wr(t,r,n)||a===0&&Wr(t,e,n))}function Wr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function qr(r){return r>0?1:r<0?-1:0}function gg(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Gc(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ir(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function yg(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Hc(r,e){let t=new Wo(r.i,r.x,r.y),n=new Wo(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function sc(r,e,t,n){let i=new Wo(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function rr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Wo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xg(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var an=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];oc(e),ac(n,e);let o=e.length;t.forEach(oc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,ac(n,t[l]);let a=ng.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function oc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function ac(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var di=class extends qe{constructor(e,t){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qe(i,3)),this.setAttribute("uv",new Qe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:100,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:6,m=t.bevelSize!==void 0?t.bevelSize:f-2,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:vg;t.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),d=t.amount);let A,T=!1,E,v,I,F;g&&(A=g.getSpacedPoints(h),T=!0,u=!1,E=g.computeFrenetFrames(h,!1),v=new w,I=new w,F=new w),u||(x=0,f=0,m=0,y=0);let z=a.extractPoints(c),U=z.shape,q=z.holes;if(!an.isClockWise(U)){U=U.reverse();for(let V=0,ie=q.length;V<ie;V++){let re=q[V];an.isClockWise(re)&&(q[V]=re.reverse())}}let R=an.triangulateShape(U,q),D=U;for(let V=0,ie=q.length;V<ie;V++){let re=q[V];U=U.concat(re)}function O(V,ie,re){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().multiplyScalar(re).add(V)}let P=U.length,Q=R.length;function se(V,ie,re){let K,te,S,_=V.x-ie.x,H=V.y-ie.y,Y=re.x-V.x,ee=re.y-V.y,ge=_*_+H*H,ve=_*ee-H*Y;if(Math.abs(ve)>Number.EPSILON){let Ae=Math.sqrt(ge),L=Math.sqrt(Y*Y+ee*ee),M=ie.x-H/Ae,j=ie.y+_/Ae,ce=re.x-ee/L,W=re.y+Y/L,xe=((ce-M)*ee-(W-j)*Y)/(_*ee-H*Y);K=M+_*xe-V.x,te=j+H*xe-V.y;let De=K*K+te*te;if(De<=2)return new $(K,te);S=Math.sqrt(De/2)}else{let Ae=!1;_>Number.EPSILON?Y>Number.EPSILON&&(Ae=!0):_<-Number.EPSILON?Y<-Number.EPSILON&&(Ae=!0):Math.sign(H)===Math.sign(ee)&&(Ae=!0),Ae?(K=-H,te=_,S=Math.sqrt(ge)):(K=_,te=H,S=Math.sqrt(ge/2))}return new $(K/S,te/S)}let ne=[];for(let V=0,ie=D.length,re=ie-1,K=V+1;V<ie;V++,re++,K++)re===ie&&(re=0),K===ie&&(K=0),ne[V]=se(D[V],D[re],D[K]);let pe=[],fe,Me=ne.concat();for(let V=0,ie=q.length;V<ie;V++){let re=q[V];fe=[];for(let K=0,te=re.length,S=te-1,_=K+1;K<te;K++,S++,_++)S===te&&(S=0),_===te&&(_=0),fe[K]=se(re[K],re[S],re[_]);pe.push(fe),Me=Me.concat(fe)}for(let V=0;V<x;V++){let ie=V/x,re=f*Math.cos(ie*Math.PI/2),K=m*Math.sin(ie*Math.PI/2)+y;for(let te=0,S=D.length;te<S;te++){let _=O(D[te],ne[te],K);_e(_.x,_.y,-re)}for(let te=0,S=q.length;te<S;te++){let _=q[te];fe=pe[te];for(let H=0,Y=_.length;H<Y;H++){let ee=O(_[H],fe[H],K);_e(ee.x,ee.y,-re)}}}let Te=m+y;for(let V=0;V<P;V++){let ie=u?O(U[V],Me[V],Te):U[V];T?(I.copy(E.normals[0]).multiplyScalar(ie.x),v.copy(E.binormals[0]).multiplyScalar(ie.y),F.copy(A[0]).add(I).add(v),_e(F.x,F.y,F.z)):_e(ie.x,ie.y,0)}for(let V=1;V<=h;V++)for(let ie=0;ie<P;ie++){let re=u?O(U[ie],Me[ie],Te):U[ie];T?(I.copy(E.normals[V]).multiplyScalar(re.x),v.copy(E.binormals[V]).multiplyScalar(re.y),F.copy(A[V]).add(I).add(v),_e(F.x,F.y,F.z)):_e(re.x,re.y,d/h*V)}for(let V=x-1;V>=0;V--){let ie=V/x,re=f*Math.cos(ie*Math.PI/2),K=m*Math.sin(ie*Math.PI/2)+y;for(let te=0,S=D.length;te<S;te++){let _=O(D[te],ne[te],K);_e(_.x,_.y,d+re)}for(let te=0,S=q.length;te<S;te++){let _=q[te];fe=pe[te];for(let H=0,Y=_.length;H<Y;H++){let ee=O(_[H],fe[H],K);T?_e(ee.x,ee.y+A[h-1].y,A[h-1].x+re):_e(ee.x,ee.y,d+re)}}}J(),He();function J(){let V=i.length/3;if(u){let ie=0,re=P*ie;for(let K=0;K<Q;K++){let te=R[K];we(te[2]+re,te[1]+re,te[0]+re)}ie=h+x*2,re=P*ie;for(let K=0;K<Q;K++){let te=R[K];we(te[0]+re,te[1]+re,te[2]+re)}}else{for(let ie=0;ie<Q;ie++){let re=R[ie];we(re[2],re[1],re[0])}for(let ie=0;ie<Q;ie++){let re=R[ie];we(re[0]+P*h,re[1]+P*h,re[2]+P*h)}}n.addGroup(V,i.length/3-V,0)}function He(){let V=i.length/3,ie=0;Oe(D,ie),ie+=D.length;for(let re=0,K=q.length;re<K;re++){let te=q[re];Oe(te,ie),ie+=te.length}n.addGroup(V,i.length/3-V,1)}function Oe(V,ie){let re=V.length;for(;--re>=0;){let K=re,te=re-1;te<0&&(te=V.length-1);for(let S=0,_=h+x*2;S<_;S++){let H=P*S,Y=P*(S+1),ee=ie+K+H,ge=ie+te+H,ve=ie+te+Y,Ae=ie+K+Y;le(ee,ge,ve,Ae)}}}function _e(V,ie,re){l.push(V),l.push(ie),l.push(re)}function we(V,ie,re){ue(V),ue(ie),ue(re);let K=i.length/3,te=p.generateTopUV(n,i,K-3,K-2,K-1);Ce(te[0]),Ce(te[1]),Ce(te[2])}function le(V,ie,re,K){ue(V),ue(ie),ue(K),ue(ie),ue(re),ue(K);let te=i.length/3,S=p.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Ce(S[0]),Ce(S[1]),Ce(S[3]),Ce(S[1]),Ce(S[2]),Ce(S[3])}function ue(V){i.push(l[V*3+0]),i.push(l[V*3+1]),i.push(l[V*3+2])}function Ce(V){s.push(V.x),s.push(V.y)}}}toJSON(){let e=qe.prototype.toJSON.call(this),t=this.parameters.shapes,n=this.parameters.options;return _g(t,n,e)}},vg={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new $(s,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],y=e[s*3],x=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<.01?[new $(o,1-l),new $(c,1-d),new $(u,1-m),new $(y,1-g)]:[new $(a,1-l),new $(h,1-d),new $(f,1-m),new $(x,1-g)]}};function _g(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qo=class extends qe{constructor(e,t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qe(i,3)),this.setAttribute("normal",new Qe(s,3)),this.setAttribute("uv",new Qe(o,2));function c(h){let d=i.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;an.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,g=m.length;x<g;x++){let p=m[x];an.isClockWise(p)===!0&&(m[x]=p.reverse())}let y=an.triangulateShape(f,m);for(let x=0,g=m.length;x<g;x++){let p=m[x];f=f.concat(p)}for(let x=0,g=f.length;x<g;x++){let p=f[x];i.push(p.x,p.y,0),s.push(0,0,1),o.push(p.x,p.y)}for(let x=0,g=y.length;x<g;x++){let p=y[x],A=p[0]+d,T=p[1]+d,E=p[2]+d;n.push(A,T,E),l+=3}}}toJSON(){let e=qe.prototype.toJSON.call(this),t=this.parameters.shapes;return bg(t,e)}};function bg(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var xs=class extends qe{constructor(e=1,t=8,n=6,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new w,u=new w,f=[],m=[],y=[],x=[];for(let g=0;g<=n;g++){let p=[],A=g/n,T=0;g==0&&o==0?T=.5/t:g==n&&l==Math.PI&&(T=-.5/t);for(let E=0;E<=t;E++){let v=E/t;d.x=-e*Math.cos(i+v*s)*Math.sin(o+A*a),d.y=e*Math.cos(o+A*a),d.z=e*Math.sin(i+v*s)*Math.sin(o+A*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),x.push(v+T,1-A),p.push(c++)}h.push(p)}for(let g=0;g<n;g++)for(let p=0;p<t;p++){let A=h[g][p+1],T=h[g][p],E=h[g+1][p],v=h[g+1][p+1];(g!==0||o>0)&&f.push(A,T,v),(g!==n-1||l<Math.PI)&&f.push(T,E,v)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(y,3)),this.setAttribute("uv",new Qe(x,2))}};var Yo=class extends ft{constructor(e){super(),this.type="ShadowMaterial",this.color=new be(0),this.transparent=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this}};Yo.prototype.isShadowMaterial=!0;var Xo=class extends cn{constructor(e){super(e),this.type="RawShaderMaterial"}};Xo.prototype.isRawShaderMaterial=!0;var vs=class extends ft{constructor(e){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this}};vs.prototype.isMeshStandardMaterial=!0;var Jo=class extends vs{constructor(e){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(t){this.reflectivity=Mt(2.5*(t-1)/(t+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new be).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this}};Jo.prototype.isMeshPhysicalMaterial=!0;var Zo=class extends ft{constructor(e){super(),this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Os,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Zo.prototype.isMeshPhongMaterial=!0;var jo=class extends ft{constructor(e){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}};jo.prototype.isMeshToonMaterial=!0;var Ko=class extends ft{constructor(e){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};Ko.prototype.isMeshNormalMaterial=!0;var sr=class extends ft{constructor(e){super(),this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Os,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this}};sr.prototype.isMeshLambertMaterial=!0;var $o=class extends ft{constructor(e){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new be(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this}};$o.prototype.isMeshMatcapMaterial=!0;var Qo=class extends In{constructor(e){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Qo.prototype.isLineDashedMaterial=!0;var rt={arraySlice:function(r,e,t){return rt.isTypedArray(r)?new r.constructor(r.subarray(e,t!==void 0?t:r.length)):r.slice(e,t)},convertArray:function(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)},isTypedArray:function(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)},getKeyframeOrder:function(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n},sortedArray:function(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i},flattenJSON:function(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)},subclip:function(r,e,t,n,i=30){let s=r.clone();s.name=e;let o=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let m=c.times[f]*i;if(!(m<t||m>=n)){d.push(c.times[f]);for(let y=0;y<h;++y)u.push(c.values[f*h+y])}}d.length!==0&&(c.times=rt.convertArray(d,c.times.constructor),c.values=rt.convertArray(u,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s},makeClipAdditive:function(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let m=a.times.length-1,y;if(s<=a.times[0]){let g=h,p=d-h;y=rt.arraySlice(a.values,g,p)}else if(s>=a.times[m]){let g=m*d+h,p=g+d-h;y=rt.arraySlice(a.values,g,p)}else{let g=a.createInterpolant(),p=h,A=d-h;g.evaluate(s),y=rt.arraySlice(g.resultBuffer,p,A)}l==="quaternion"&&new ct().fromArray(y).normalize().conjugate().toArray(y);let x=c.times.length;for(let g=0;g<x;++g){let p=g*f+u;if(l==="quaternion")ct.multiplyQuaternionsFlat(c.values,p,y,0,c.values,p);else{let A=f-u*2;for(let T=0;T<A;++T)c.values[p+T]-=y[T]}}}return r.blendMode=bc,r}},Jt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,e,s)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(i===void 0)return n=t.length,this._cachedIndex=n,this.afterEnd_(n-1,s,e)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};Jt.prototype.beforeStart_=Jt.prototype.copySampleValue_;Jt.prototype.afterEnd_=Jt.prototype.copySampleValue_;var ea=class extends Jt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ii,endingEnd:ii}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ri:s=e,a=2*t-n;break;case ns:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ri:o=e,l=2*n-t;break;case ns:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),y=m*m,x=y*m,g=-u*x+2*u*y-u*m,p=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*m+1,A=(-1-f)*x+(1.5+f)*y+.5*m,T=f*x-f*y;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+p*o[c+E]+A*o[l+E]+T*o[d+E];return s}},_s=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},ta=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rt.convertArray(t,this.TimeBufferType),this.values=rt.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rt.convertArray(e.times,Array),values:rt.convertArray(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case ks:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return ks}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=rt.arraySlice(n,s,o),this.values=rt.arraySlice(this.values,s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&rt.isTypedArray(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=rt.arraySlice(this.times),t=rt.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===ks,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[u+m]||y!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=rt.arraySlice(e,0,o),this.values=rt.arraySlice(t,0,o*n)):(this.times=e,this.values=t),this}clone(){let e=rt.arraySlice(this.times,0),t=rt.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=ts;var Tn=class extends Dt{};Tn.prototype.ValueTypeName="bool";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=es;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Dt{};bs.prototype.ValueTypeName="color";var fi=class extends Dt{};fi.prototype.ValueTypeName="number";var na=class extends Jt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ct.slerpFlat(s,0,o,c-a,o,c,l);return s}},Dn=class extends Dt{InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.DefaultInterpolation=ts;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var En=class extends Dt{};En.prototype.ValueTypeName="string";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=es;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Dt{};pi.prototype.ValueTypeName="vector";var ws=class{constructor(e,t=-1,n,i=Va){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ut(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Mg(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Dt.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=rt.getKeyframeOrder(l);l=rt.sortedArray(l,1,h),c=rt.sortedArray(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,m,y){if(f.length!==0){let x=[],g=[];rt.flattenJSON(f,x,g,m),x.length!==0&&y.push(new d(u,x,g))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let y=0;y<u[m].morphTargets.length;y++)f[u[m].morphTargets[y]]=-1;for(let y in f){let x=[],g=[];for(let p=0;p!==u[m].morphTargets.length;++p){let A=u[m];x.push(A.time),g.push(A.morphTarget===y?1:0)}i.push(new fi(".morphTargetInfluence["+y+"]",x,g))}l=f.length*(o||1)}else{let f=".bones["+t[d].name+"]";n(pi,f+".position",u,"pos",i),n(Dn,f+".quaternion",u,"rot",i),n(pi,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return bs;case"quaternion":return Dn;case"bool":case"boolean":return Tn;case"string":return En}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Mg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wg(r.type);if(r.times===void 0){let t=[],n=[];rt.flattenJSON(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var mi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ia=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Sg=new ia,Zt=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},kt={},ra=class extends Zt{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=mi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;if(kt[e]!==void 0){kt[e].push({onLoad:t,onProgress:n,onError:i});return}let a=/^data:(.*?)(;base64)?,(.*)$/,l=e.match(a),c;if(l){let h=l[1],d=!!l[2],u=l[3];u=decodeURIComponent(u),d&&(u=atob(u));try{let f,m=(this.responseType||"").toLowerCase();switch(m){case"arraybuffer":case"blob":let y=new Uint8Array(u.length);for(let g=0;g<u.length;g++)y[g]=u.charCodeAt(g);m==="blob"?f=new Blob([y.buffer],{type:h}):f=y.buffer;break;case"document":f=new DOMParser().parseFromString(u,h);break;case"json":f=JSON.parse(u);break;default:f=u;break}setTimeout(function(){t&&t(f),s.manager.itemEnd(e)},0)}catch(f){setTimeout(function(){i&&i(f),s.manager.itemError(e),s.manager.itemEnd(e)},0)}}else{kt[e]=[],kt[e].push({onLoad:t,onProgress:n,onError:i}),c=new XMLHttpRequest,c.open("GET",e,!0),c.addEventListener("load",function(h){let d=this.response,u=kt[e];if(delete kt[e],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),mi.add(e,d);for(let f=0,m=u.length;f<m;f++){let y=u[f];y.onLoad&&y.onLoad(d)}s.manager.itemEnd(e)}else{for(let f=0,m=u.length;f<m;f++){let y=u[f];y.onError&&y.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)}},!1),c.addEventListener("progress",function(h){let d=kt[e];for(let u=0,f=d.length;u<f;u++){let m=d[u];m.onProgress&&m.onProgress(h)}},!1),c.addEventListener("error",function(h){let d=kt[e];delete kt[e];for(let u=0,f=d.length;u<f;u++){let m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),c.addEventListener("abort",function(h){let d=kt[e];delete kt[e];for(let u=0,f=d.length;u<f;u++){let m=d[u];m.onError&&m.onError(h)}s.manager.itemError(e),s.manager.itemEnd(e)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(let h in this.requestHeader)c.setRequestHeader(h,this.requestHeader[h]);c.send(null)}return s.manager.itemStart(e),c}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ms=class extends Zt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=mi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=document.createElementNS("http://www.w3.org/1999/xhtml","img");function l(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),mi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}},sa=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let s=new ci,o=new Ms(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}};var oa=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let s=new _t,o=new Ms(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a;let l=e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0;s.format=l?Rn:Ht,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},At=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new $:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,i=[],s=[],o=[],a=new w,l=new Se;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new w),i[f].normalize()}s[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Mt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Mt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gi=class extends At{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new $,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};gi.prototype.isEllipseCurve=!0;var Ss=class extends gi{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.type="ArcCurve"}};Ss.prototype.isArcCurve=!0;function qa(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Yr=new w,go=new qa,yo=new qa,xo=new qa,Ts=class extends At{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Yr.subVectors(i[0],i[1]).add(i[0]),c=Yr);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Yr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),x<1e-4&&(x=y),go.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,x),yo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,x),xo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,x)}else this.curveType==="catmullrom"&&(go.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(go.calc(l),yo.calc(l),xo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ts.prototype.isCatmullRomCurve3=!0;function lc(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function Tg(r,e){let t=1-r;return t*t*e}function Eg(r,e){return 2*(1-r)*r*e}function Ag(r,e){return r*r*e}function Wi(r,e,t,n){return Tg(r,e)+Eg(r,t)+Ag(r,n)}function Lg(r,e){let t=1-r;return t*t*t*e}function Cg(r,e){let t=1-r;return 3*t*t*r*e}function Rg(r,e){return 3*(1-r)*r*r*e}function Pg(r,e){return r*r*r*e}function qi(r,e,t,n,i){return Lg(r,e)+Cg(r,t)+Rg(r,n)+Pg(r,i)}var or=class extends At{constructor(e=new $,t=new $,n=new $,i=new $){super(),this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qi(e,i.x,s.x,o.x,a.x),qi(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};or.prototype.isCubicBezierCurve=!0;var Es=class extends At{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(qi(e,i.x,s.x,o.x,a.x),qi(e,i.y,s.y,o.y,a.y),qi(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};Es.prototype.isCubicBezierCurve3=!0;var yi=class extends At{constructor(e=new $,t=new $){super(),this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t){let n=t||new $;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};yi.prototype.isLineCurve=!0;var aa=class extends At{constructor(e=new w,t=new w){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends At{constructor(e=new $,t=new $,n=new $){super(),this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Wi(e,i.x,s.x,o.x),Wi(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};ar.prototype.isQuadraticBezierCurve=!0;var As=class extends At{constructor(e=new w,t=new w,n=new w){super(),this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Wi(e,i.x,s.x,o.x),Wi(e,i.y,s.y,o.y),Wi(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};As.prototype.isQuadraticBezierCurve3=!0;var lr=class extends At{constructor(e=[]){super(),this.type="SplineCurve",this.points=e}getPoint(e,t=new $){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(lc(a,l.x,c.x,h.x,d.x),lc(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new $().fromArray(i))}return this}};lr.prototype.isSplineCurve=!0;var Ig=Object.freeze({__proto__:null,ArcCurve:Ss,CatmullRomCurve3:Ts,CubicBezierCurve:or,CubicBezierCurve3:Es,EllipseCurve:gi,LineCurve:yi,LineCurve3:aa,QuadraticBezierCurve:ar,QuadraticBezierCurve3:As,SplineCurve:lr}),la=class extends At{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);e.equals(t)||this.curves.push(new yi(t,e))}getPoint(e){let t=e*this.getLength(),n=this.getCurveLengths(),i=0;for(;i<n.length;){if(n[i]>=t){let s=n[i]-t,o=this.curves[i],a=o.getLength(),l=a===0?0:1-s/a;return o.getPointAt(l)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o&&o.isEllipseCurve?e*2:o&&(o.isLineCurve||o.isLineCurve3)?1:o&&o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ig[i.type]().fromJSON(i))}return this}},xi=class extends la{constructor(e){super(),this.type="Path",this.currentPoint=new $,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yi(this.currentPoint.clone(),new $(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ar(this.currentPoint.clone(),new $(e,t),new $(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new or(this.currentPoint.clone(),new $(e,t),new $(n,i),new $(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new gi(e,t,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bn=class extends xi{constructor(e){super(e),this.uuid=Ut(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new xi().fromJSON(i))}return this}},Bt=class extends Je{constructor(e,t=1){super(),this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};Bt.prototype.isLight=!0;var cr=class extends Bt{constructor(e,t,n){super(e,n),this.type="HemisphereLight",this.position.copy(Je.DefaultUp),this.updateMatrix(),this.groundColor=new be(t)}copy(e){return Bt.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}};cr.prototype.isHemisphereLight=!0;var cc=new Se,hc=new w,uc=new w,hr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(hc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(t.projectionMatrix),n.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ls=class extends hr{constructor(){super(new gt(50,1,.5,500)),this.focus=1}updateMatrices(e){let t=this.camera,n=So*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}};Ls.prototype.isSpotLightShadow=!0;var ca=class extends Bt{constructor(e,t,n=0,i=Math.PI/3,s=0,o=1){super(e,t),this.type="SpotLight",this.position.copy(Je.DefaultUp),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.shadow=new Ls}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};ca.prototype.isSpotLight=!0;var dc=new Se,Fi=new w,vo=new w,Cs=class extends hr{constructor(){super(new gt(90,1,.5,500)),this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fi),vo.copy(n.position),vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vo),n.updateMatrixWorld(),i.makeTranslation(-Fi.x,-Fi.y,-Fi.z),dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc)}};Cs.prototype.isPointLightShadow=!0;var ha=class extends Bt{constructor(e,t,n=0,i=1){super(e,t),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};ha.prototype.isPointLight=!0;var Rs=class extends Ki{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};Rs.prototype.isOrthographicCamera=!0;var Ps=class extends hr{constructor(){super(new Rs(-5,5,5,-5,.5,500))}};Ps.prototype.isDirectionalLightShadow=!0;var ur=class extends Bt{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(Je.DefaultUp),this.updateMatrix(),this.target=new Je,this.shadow=new Ps}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};ur.prototype.isDirectionalLight=!0;var ua=class extends Bt{constructor(e,t){super(e,t),this.type="AmbientLight"}};ua.prototype.isAmbientLight=!0;var da=class extends Bt{constructor(e,t,n=10,i=10){super(e,t),this.type="RectAreaLight",this.width=n,this.height=i}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}};da.prototype.isRectAreaLight=!0;var Is=class{constructor(){this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new w)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}};Is.prototype.isSphericalHarmonics3=!0;var dr=class extends Bt{constructor(e=new Is,t=1){super(void 0,t),this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}};dr.prototype.isLightProbe=!0;var fa=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.substr(0,t+1)}},pa=class extends qe{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){let e=super.toJSON(this);return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};pa.prototype.isInstancedBufferGeometry=!0;var ma=class extends ot{constructor(e,t,n,i){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(e,t,n),this.meshPerAttribute=i||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};ma.prototype.isInstancedBufferAttribute=!0;var ga=class extends Zt{constructor(e){super(e),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=mi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){mi.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){i&&i(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}};ga.prototype.isImageBitmapLoader=!0;var ya=class{constructor(){this.type="ShapePath",this.color=new be,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new xi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e,t){function n(p){let A=[];for(let T=0,E=p.length;T<E;T++){let v=p[T],I=new bn;I.curves=v.curves,A.push(I)}return A}function i(p,A){let T=A.length,E=!1;for(let v=T-1,I=0;I<T;v=I++){let F=A[v],z=A[I],U=z.x-F.x,q=z.y-F.y;if(Math.abs(q)>Number.EPSILON){if(q<0&&(F=A[I],U=-U,z=A[v],q=-q),p.y<F.y||p.y>z.y)continue;if(p.y===F.y){if(p.x===F.x)return!0}else{let G=q*(p.x-F.x)-U*(p.y-F.y);if(G===0)return!0;if(G<0)continue;E=!E}}else{if(p.y!==F.y)continue;if(z.x<=p.x&&p.x<=F.x||F.x<=p.x&&p.x<=z.x)return!0}}return E}let s=an.isClockWise,o=this.subPaths;if(o.length===0)return[];if(t===!0)return n(o);let a,l,c,h=[];if(o.length===1)return l=o[0],c=new bn,c.curves=l.curves,h.push(c),h;let d=!s(o[0].getPoints());d=e?!d:d;let u=[],f=[],m=[],y=0,x;f[y]=void 0,m[y]=[];for(let p=0,A=o.length;p<A;p++)l=o[p],x=l.getPoints(),a=s(x),a=e?!a:a,a?(!d&&f[y]&&y++,f[y]={s:new bn,p:x},f[y].s.curves=l.curves,d&&y++,m[y]=[]):m[y].push({h:l,p:x[0]});if(!f[0])return n(o);if(f.length>1){let p=!1,A=[];for(let T=0,E=f.length;T<E;T++)u[T]=[];for(let T=0,E=f.length;T<E;T++){let v=m[T];for(let I=0;I<v.length;I++){let F=v[I],z=!0;for(let U=0;U<f.length;U++)i(F.p,f[U].p)&&(T!==U&&A.push({froms:T,tos:U,hole:I}),z?(z=!1,u[U].push(F)):p=!0);z&&u[T].push(F)}}A.length>0&&(p||(m=u))}let g;for(let p=0,A=f.length;p<A;p++){c=f[p].s,h.push(c),g=m[p];for(let T=0,E=g.length;T<E;T++)c.holes.push(g[T].h)}return h}},xa=class{constructor(e){this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],i=Dg(e,t,this.data);for(let s=0,o=i.length;s<o;s++)Array.prototype.push.apply(n,i[s].toShapes());return n}};function Dg(r,e,t){let n=Array.from(r),i=e/t.resolution,s=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*i,o=[],a=0,l=0;for(let c=0;c<n.length;c++){let h=n[c];if(h===`
`)a=0,l-=s;else{let d=Bg(h,i,a,l,t);a+=d.offsetX,o.push(d.path)}}return o}function Bg(r,e,t,n,i){let s=i.glyphs[r]||i.glyphs["?"];if(!s){console.error('THREE.Font: character "'+r+'" does not exists in font family '+i.familyName+".");return}let o=new ya,a,l,c,h,d,u,f,m;if(s.o){let y=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let x=0,g=y.length;x<g;)switch(y[x++]){case"m":a=y[x++]*e+t,l=y[x++]*e+n,o.moveTo(a,l);break;case"l":a=y[x++]*e+t,l=y[x++]*e+n,o.lineTo(a,l);break;case"q":c=y[x++]*e+t,h=y[x++]*e+n,d=y[x++]*e+t,u=y[x++]*e+n,o.quadraticCurveTo(d,u,c,h);break;case"b":c=y[x++]*e+t,h=y[x++]*e+n,d=y[x++]*e+t,u=y[x++]*e+n,f=y[x++]*e+t,m=y[x++]*e+n,o.bezierCurveTo(d,u,f,m,c,h);break}}return{offsetX:s.ha*e,path:o}}xa.prototype.isFont=!0;var Xr,Og={getContext:function(){return Xr===void 0&&(Xr=new(window.AudioContext||window.webkitAudioContext)),Xr},setContext:function(r){Xr=r}},va=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new ra(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{let l=a.slice(0);Og.getContext().decodeAudioData(l,function(h){t(h)})}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}},_a=class extends dr{constructor(e,t,n=1){super(void 0,n);let i=new be().set(e),s=new be().set(t),o=new w(i.r,i.g,i.b),a=new w(s.r,s.g,s.b),l=Math.sqrt(Math.PI),c=l*Math.sqrt(.75);this.sh.coefficients[0].copy(o).add(a).multiplyScalar(l),this.sh.coefficients[1].copy(o).sub(a).multiplyScalar(c)}};_a.prototype.isHemisphereLightProbe=!0;var ba=class extends dr{constructor(e,t=1){super(void 0,t);let n=new be().set(e);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}};ba.prototype.isAmbientLightProbe=!0;var wa=class extends Je{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){if(this.detune=e,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}};var Ma=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Sa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){ct.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;ct.multiplyQuaternionsFlat(e,o,e,t,e,n),ct.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ya="\\[\\]\\.:\\/",Fg=new RegExp("["+Ya+"]","g"),Xa="[^"+Ya+"]",Ng="[^"+Ya.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Xa),kg=/(WCOD+)?/.source.replace("WCOD",Ng),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xa),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xa),Ug=new RegExp("^"+zg+kg+Gg+Hg+"$"),Vg=["material","materials","bones"],Ta=class{constructor(e,t,n){let i=n||$e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$e=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(e){let t=Ug.exec(e);if(!t)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Vg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(!t||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.node[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(e.geometry.isBufferGeometry){if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Ta;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ea=class{constructor(){this.uuid=Ut(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,m=t[f];if(m===void 0){m=l++,t[f]=m,e.push(u);for(let y=0,x=o;y!==x;++y)s[y].push(new $e(u,n[y],i[y]))}else if(m<c){a=e[m];let y=--c,x=e[y];t[x.uuid]=m,e[m]=x,t[f]=y,e[y]=u;for(let g=0,p=o;g!==p;++g){let A=s[g],T=A[y],E=A[m];A[m]=T,E===void 0&&(E=new $e(u,n[g],i[g])),A[y]=E}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let d=s++,u=e[d];t[u.uuid]=h,e[h]=u,t[c]=d,e[d]=l;for(let f=0,m=i;f!==m;++f){let y=n[f],x=y[d],g=y[h];y[h]=x,y[d]=g}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<s){let u=--s,f=e[u],m=--o,y=e[m];t[f.uuid]=d,e[d]=f,t[y.uuid]=u,e[u]=y,e.pop();for(let x=0,g=i;x!==g;++x){let p=n[x],A=p[u],T=p[m];p[d]=A,p[u]=T,p.pop()}}else{let u=--o,f=e[u];u>0&&(t[f.uuid]=d),e[d]=f,e.pop();for(let m=0,y=i;m!==y;++m){let x=n[m];x[d]=x[u],x.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=s.length,n[e]=i,o.push(e),a.push(t),s.push(d);for(let u=h,f=l.length;u!==f;++u){let m=l[u];d[u]=new $e(m,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}};Ea.prototype.isAnimationObjectGroup=!0;var Aa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:ii,endingEnd:ii};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=bu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;if(l<0||n===0)return;this._startTime=null,t=n*l}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bc:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Va:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===wu;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===_u){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ri,i.endingEnd=ri):(e?i.endingStart=this.zeroSlopeAtStart?ri:ii:i.endingStart=ns,t?i.endingEnd=this.zeroSlopeAtEnd?ri:ii:i.endingEnd=ns)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},La=class extends Vt{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){let u=i[d],f=u.name,m=h[f];if(m!==void 0)o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let y=t&&t._propertyBindings[d].binding.parsedPath;m=new Sa($e.create(n,f,y),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new _s(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?ws.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Va),l!==void 0){let d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Aa(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?ws.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};La.prototype._controlInterpolantsResultBuffer=new Float32Array(1);var Ca=class r{constructor(e){typeof e=="string"&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),e=arguments[1]),this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},Ra=class extends Pn{constructor(e,t,n=1){super(e,t),this.meshPerAttribute=n||1}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};Ra.prototype.isInstancedInterleavedBuffer=!0;var Pa=class{constructor(e,t,n,i,s){this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}};Pa.prototype.isGLBufferAttribute=!0;var Ds=class{constructor(e,t,n=0,i=1/0){this.ray=new ln(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t&&t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t&&t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!1,n=[]){return Ia(e,this,n,t),n.sort(fc),n}intersectObjects(e,t=!1,n=[]){for(let i=0,s=e.length;i<s;i++)Ia(e[i],this,n,t);return n.sort(fc),n}};function fc(r,e){return r.distance-e.distance}function Ia(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,o=i.length;s<o;s++)Ia(i[s],e,t,!0)}}var fr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pc=new $,Bn=class{constructor(e=new $(1/0,1/0),t=new $(-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return e===void 0&&(console.warn("THREE.Box2: .getCenter() target is now required"),e=new $),this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return e===void 0&&(console.warn("THREE.Box2: .getSize() target is now required"),e=new $),this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t===void 0&&(console.warn("THREE.Box2: .getParameter() target is now required"),t=new $),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)}clampPoint(e,t){return t===void 0&&(console.warn("THREE.Box2: .clampPoint() target is now required"),t=new $),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return pc.copy(e).clamp(this.min,this.max).sub(e).length()}intersect(e){return this.min.max(e.min),this.max.min(e.max),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};Bn.prototype.isBox2=!0;var mc=new w,Jr=new w,Da=class{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e===void 0&&(console.warn("THREE.Line3: .getCenter() target is now required"),e=new w),e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e===void 0&&(console.warn("THREE.Line3: .delta() target is now required"),e=new w),e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return t===void 0&&(console.warn("THREE.Line3: .at() target is now required"),t=new w),this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){mc.subVectors(e,this.start),Jr.subVectors(this.end,this.start);let n=Jr.dot(Jr),s=Jr.dot(mc)/n;return t&&(s=Mt(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return n===void 0&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new w),this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ba=class extends Je{constructor(e){super(),this.material=e,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}};Ba.prototype.isImmediateRenderObject=!0;var xn=new w,Zr=new Se,_o=new Se,Oa=class extends tr{constructor(e){let t=Uc(e),n=new qe,i=[],s=[],o=new be(0,0,1),a=new be(0,1,0);for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(o.r,o.g,o.b),s.push(a.r,a.g,a.b))}n.setAttribute("position",new Qe(i,3)),n.setAttribute("color",new Qe(s,3));let l=new In({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");_o.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(Zr.multiplyMatrices(_o,a.matrixWorld),xn.setFromMatrixPosition(Zr),i.setXYZ(o,xn.x,xn.y,xn.z),Zr.multiplyMatrices(_o,a.parent.matrixWorld),xn.setFromMatrixPosition(Zr),i.setXYZ(o+1,xn.x,xn.y,xn.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}};function Uc(r){let e=[];r&&r.isBone&&e.push(r);for(let t=0;t<r.children.length;t++)e.push.apply(e,Uc(r.children[t]));return e}var Fa=class extends tr{constructor(e=10,t=10,n=4473924,i=8947848){n=new be(n),i=new be(i);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let y=u===s?n:i;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}let h=new qe;h.setAttribute("position",new Qe(l,3)),h.setAttribute("color",new Qe(c,3));let d=new In({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}};var Wg=new Float32Array(1),ry=new Int32Array(Wg.buffer);var Kr=4,Yi=8,sy=Math.pow(2,Yi),Vc=[.125,.215,.35,.446,.526,.582],qg=Yi-Kr+1+Vc.length;var oy={[_i]:0,[Wa]:1,[Mc]:2,[Sc]:3,[Tc]:4,[Ec]:5,[wc]:6},Yg=new Zi({side:dt,depthWrite:!1,depthTest:!1}),ay=new yt(new ji,Yg);var{_lodPlanes:ly,_sizeLods:cy,_sigmas:hy}=Xg();var Cn=(1+Math.sqrt(5))/2,ti=1/Cn,uy=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Cn,ti),new w(0,Cn,-ti),new w(ti,0,Cn),new w(-ti,0,Cn),new w(Cn,ti,0),new w(-Cn,ti,0)];function Xg(){let r=[],e=[],t=[],n=Yi;for(let i=0;i<qg;i++){let s=Math.pow(2,n);e.push(s);let o=1/s;i>Yi-Kr?o=Vc[i-Yi+Kr-1]:i==0&&(o=0),t.push(o);let a=1/(s-1),l=-a/2,c=1+a/2,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,m=2,y=1,x=new Float32Array(f*u*d),g=new Float32Array(m*u*d),p=new Float32Array(y*u*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,v=T>2?0:-1,I=[E,v,0,E+2/3,v,0,E+2/3,v+1,0,E,v,0,E+2/3,v+1,0,E,v+1,0];x.set(I,f*u*T),g.set(h,m*u*T);let F=[T,T,T,T,T,T];p.set(F,y*u*T)}let A=new qe;A.setAttribute("position",new ot(x,f)),A.setAttribute("uv",new ot(g,m)),A.setAttribute("faceIndex",new ot(p,y)),r.push(A),n>Kr&&n--}return{_lodPlanes:r,_sizeLods:e,_sigmas:t}}At.create=function(r,e){return console.log("THREE.Curve.create() has been deprecated"),r.prototype=Object.create(At.prototype),r.prototype.constructor=r,r.prototype.getPoint=e,r};xi.prototype.fromPoints=function(r){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(r)};Fa.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};Oa.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};Zt.prototype.extractUrlBase=function(r){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),fa.extractUrlBase(r)};Zt.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};Bn.prototype.center=function(r){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(r)};Bn.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Bn.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};Bn.prototype.size=function(r){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(r)};Et.prototype.center=function(r){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(r)};Et.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};Et.prototype.isIntersectionBox=function(r){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};Et.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};Et.prototype.size=function(r){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(r)};Mn.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};hi.prototype.setFromMatrix=function(r){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(r)};Da.prototype.center=function(r){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(r)};ht.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};ht.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};ht.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};ht.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),r.applyMatrix3(this)};ht.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};ht.prototype.getInverse=function(r){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};Se.prototype.extractPosition=function(r){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(r)};Se.prototype.flattenToArrayOffset=function(r,e){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(r,e)};Se.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new w().setFromMatrixColumn(this,3)};Se.prototype.setRotationFromQuaternion=function(r){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(r)};Se.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};Se.prototype.multiplyVector3=function(r){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Se.prototype.multiplyVector4=function(r){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Se.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};Se.prototype.rotateAxis=function(r){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),r.transformDirection(this)};Se.prototype.crossVector=function(r){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Se.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};Se.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};Se.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};Se.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};Se.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};Se.prototype.applyToBufferAttribute=function(r){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),r.applyMatrix4(this)};Se.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};Se.prototype.makeFrustum=function(r,e,t,n,i,s){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(r,e,n,t,i,s)};Se.prototype.getInverse=function(r){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(r).invert()};Pt.prototype.isIntersectionLine=function(r){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(r)};ct.prototype.multiplyVector3=function(r){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),r.applyQuaternion(this)};ct.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};ln.prototype.isIntersectionBox=function(r){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(r)};ln.prototype.isIntersectionPlane=function(r){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(r)};ln.prototype.isIntersectionSphere=function(r){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(r)};vt.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};vt.prototype.barycoordFromPoint=function(r,e){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(r,e)};vt.prototype.midpoint=function(r){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(r)};vt.prototypenormal=function(r){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(r)};vt.prototype.plane=function(r){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(r)};vt.barycoordFromPoint=function(r,e,t,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),vt.getBarycoord(r,e,t,n,i)};vt.normal=function(r,e,t,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),vt.getNormal(r,e,t,n)};bn.prototype.extractAllPoints=function(r){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(r)};bn.prototype.extrude=function(r){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new di(this,r)};bn.prototype.makeGeometry=function(r){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new qo(this,r)};$.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};$.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};$.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};w.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};w.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};w.prototype.getPositionFromMatrix=function(r){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(r)};w.prototype.getScaleFromMatrix=function(r){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(r)};w.prototype.getColumnFromMatrix=function(r,e){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(e,r)};w.prototype.applyProjection=function(r){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(r)};w.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};w.prototype.distanceToManhattan=function(r){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(r)};w.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};We.prototype.fromAttribute=function(r,e,t){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(r,e,t)};We.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};Je.prototype.getChildByName=function(r){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(r)};Je.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};Je.prototype.translate=function(r,e){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(e,r)};Je.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};Je.prototype.applyMatrix=function(r){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(Je.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(r){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=r}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});yt.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(yt.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),Mu},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});ms.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};gt.prototype.setLens=function(r,e){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),e!==void 0&&(this.filmGauge=e),this.setFocalLength(r)};Object.defineProperties(Bt.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(r){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=r}},shadowCameraLeft:{set:function(r){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=r}},shadowCameraRight:{set:function(r){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=r}},shadowCameraTop:{set:function(r){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=r}},shadowCameraBottom:{set:function(r){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=r}},shadowCameraNear:{set:function(r){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=r}},shadowCameraFar:{set:function(r){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=r}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(r){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=r}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(r){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=r}},shadowMapHeight:{set:function(r){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=r}}});Object.defineProperties(ot.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===is},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(is)}}});ot.prototype.setDynamic=function(r){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?is:Ji),this};ot.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},ot.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};qe.prototype.addIndex=function(r){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(r)};qe.prototype.addAttribute=function(r,e){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(e&&e.isBufferAttribute)&&!(e&&e.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(r,new ot(arguments[1],arguments[2]))):r==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(e),this):this.setAttribute(r,e)};qe.prototype.addDrawCall=function(r,e,t){t!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(r,e)};qe.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};qe.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};qe.prototype.removeAttribute=function(r){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(r)};qe.prototype.applyMatrix=function(r){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(r)};Object.defineProperties(qe.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});Pn.prototype.setDynamic=function(r){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(r===!0?is:Ji),this};Pn.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};di.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};di.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};di.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};ui.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};Ca.prototype.onUpdate=function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this};Object.defineProperties(ft.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new be}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(r){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=r===yc}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(r){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=r}}});Object.defineProperties(cn.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(r){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=r}}});Ze.prototype.clearTarget=function(r,e,t,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(r),this.clear(e,t,n)};Ze.prototype.animate=function(r){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(r)};Ze.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};Ze.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};Ze.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};Ze.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};Ze.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};Ze.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};Ze.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};Ze.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};Ze.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};Ze.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};Ze.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};Ze.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};Ze.prototype.enableScissorTest=function(r){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(r)};Ze.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};Ze.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};Ze.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};Ze.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};Ze.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};Ze.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};Ze.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};Ze.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};Ze.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};Ze.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(Ze.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=r}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(r){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=r}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(r){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=r===!0?Wa:_i}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(Nc.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(on.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=r}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(r){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=r}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=r}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(r){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=r}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(r){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=r}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(r){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=r}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(r){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=r}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(r){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=r}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(r){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=r}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(r){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=r}}});wa.prototype.load=function(r){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");let e=this;return new va().load(r,function(n){e.setBuffer(n)}),this};Ma.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()};$i.prototype.updateCubeMap=function(r,e){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(r,e)};$i.prototype.clear=function(r,e,t,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(r,e,t,n)};wn.crossOrigin=void 0;wn.loadTexture=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");let i=new oa;i.setCrossOrigin(this.crossOrigin);let s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};wn.loadTextureCube=function(r,e,t,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");let i=new sa;i.setCrossOrigin(this.crossOrigin);let s=i.load(r,t,void 0,n);return e&&(s.mapping=e),s};wn.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};wn.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"128"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="128");var Wc={type:"change"},Ja={type:"start"},Za={type:"end"},Ns=class extends Vt{constructor(e,t){super(),t===void 0&&console.warn('THREE.OrbitControls: The second parameter "domElement" is now mandatory.'),t===document&&console.error('THREE.OrbitControls: "document" should not be used as the target "domElement". Please use "renderer.domElement" instead.'),this.object=e,this.domElement=t,this.enabled=!0,this.target=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Fn.ROTATE,TWO:Fn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.listenToKeyEvents=function(M){M.addEventListener("keydown",ee),this._domElementKeyEvents=M},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Wc),n.update(),s=i.NONE},this.update=(function(){let M=new w,j=new ct().setFromUnitVectors(e.up,new w(0,1,0)),ce=j.clone().invert(),W=new w,xe=new ct,De=2*Math.PI;return function(){let pt=n.object.position;M.copy(pt).sub(n.target),M.applyQuaternion(j),a.setFromVector3(M),n.autoRotate&&s===i.NONE&&I(E()),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ke=n.minAzimuthAngle,it=n.maxAzimuthAngle;return isFinite(ke)&&isFinite(it)&&(ke<-Math.PI?ke+=De:ke>Math.PI&&(ke-=De),it<-Math.PI?it+=De:it>Math.PI&&(it-=De),ke<=it?a.theta=Math.max(ke,Math.min(it,a.theta)):a.theta=a.theta>(ke+it)/2?Math.max(ke,a.theta):Math.min(it,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),a.radius*=c,a.radius=Math.max(n.minDistance,Math.min(n.maxDistance,a.radius)),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),M.setFromSpherical(a),M.applyQuaternion(ce),pt.copy(n.target).add(M),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0)),c=1,d||W.distanceToSquared(n.object.position)>o||8*(1-xe.dot(n.object.quaternion))>o?(n.dispatchEvent(Wc),W.copy(n.object.position),xe.copy(n.object.quaternion),d=!1,!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",L),n.domElement.removeEventListener("pointerdown",re),n.domElement.removeEventListener("wheel",Y),n.domElement.removeEventListener("touchstart",ge),n.domElement.removeEventListener("touchend",Ae),n.domElement.removeEventListener("touchmove",ve),n.domElement.ownerDocument.removeEventListener("pointermove",K),n.domElement.ownerDocument.removeEventListener("pointerup",te),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener("keydown",ee)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=i.NONE,o=1e-6,a=new fr,l=new fr,c=1,h=new w,d=!1,u=new $,f=new $,m=new $,y=new $,x=new $,g=new $,p=new $,A=new $,T=new $;function E(){return 2*Math.PI/60/60*n.autoRotateSpeed}function v(){return Math.pow(.95,n.zoomSpeed)}function I(M){l.theta-=M}function F(M){l.phi-=M}let z=(function(){let M=new w;return function(ce,W){M.setFromMatrixColumn(W,0),M.multiplyScalar(-ce),h.add(M)}})(),U=(function(){let M=new w;return function(ce,W){n.screenSpacePanning===!0?M.setFromMatrixColumn(W,1):(M.setFromMatrixColumn(W,0),M.crossVectors(n.object.up,M)),M.multiplyScalar(ce),h.add(M)}})(),q=(function(){let M=new w;return function(ce,W){let xe=n.domElement;if(n.object.isPerspectiveCamera){let De=n.object.position;M.copy(De).sub(n.target);let je=M.length();je*=Math.tan(n.object.fov/2*Math.PI/180),z(2*ce*je/xe.clientHeight,n.object.matrix),U(2*W*je/xe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(z(ce*(n.object.right-n.object.left)/n.object.zoom/xe.clientWidth,n.object.matrix),U(W*(n.object.top-n.object.bottom)/n.object.zoom/xe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function G(M){n.object.isPerspectiveCamera?c/=M:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*M)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function R(M){n.object.isPerspectiveCamera?c*=M:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/M)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function D(M){u.set(M.clientX,M.clientY)}function O(M){p.set(M.clientX,M.clientY)}function P(M){y.set(M.clientX,M.clientY)}function Q(M){f.set(M.clientX,M.clientY),m.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;I(2*Math.PI*m.x/j.clientHeight),F(2*Math.PI*m.y/j.clientHeight),u.copy(f),n.update()}function se(M){A.set(M.clientX,M.clientY),T.subVectors(A,p),T.y>0?G(v()):T.y<0&&R(v()),p.copy(A),n.update()}function ne(M){x.set(M.clientX,M.clientY),g.subVectors(x,y).multiplyScalar(n.panSpeed),q(g.x,g.y),y.copy(x),n.update()}function pe(){}function fe(M){M.deltaY<0?R(v()):M.deltaY>0&&G(v()),n.update()}function Me(M){let j=!1;switch(M.code){case n.keys.UP:q(0,n.keyPanSpeed),j=!0;break;case n.keys.BOTTOM:q(0,-n.keyPanSpeed),j=!0;break;case n.keys.LEFT:q(n.keyPanSpeed,0),j=!0;break;case n.keys.RIGHT:q(-n.keyPanSpeed,0),j=!0;break}j&&(M.preventDefault(),n.update())}function Te(M){if(M.touches.length==1)u.set(M.touches[0].pageX,M.touches[0].pageY);else{let j=.5*(M.touches[0].pageX+M.touches[1].pageX),ce=.5*(M.touches[0].pageY+M.touches[1].pageY);u.set(j,ce)}}function J(M){if(M.touches.length==1)y.set(M.touches[0].pageX,M.touches[0].pageY);else{let j=.5*(M.touches[0].pageX+M.touches[1].pageX),ce=.5*(M.touches[0].pageY+M.touches[1].pageY);y.set(j,ce)}}function He(M){let j=M.touches[0].pageX-M.touches[1].pageX,ce=M.touches[0].pageY-M.touches[1].pageY,W=Math.sqrt(j*j+ce*ce);p.set(0,W)}function Oe(M){n.enableZoom&&He(M),n.enablePan&&J(M)}function _e(M){n.enableZoom&&He(M),n.enableRotate&&Te(M)}function we(M){if(M.touches.length==1)f.set(M.touches[0].pageX,M.touches[0].pageY);else{let ce=.5*(M.touches[0].pageX+M.touches[1].pageX),W=.5*(M.touches[0].pageY+M.touches[1].pageY);f.set(ce,W)}m.subVectors(f,u).multiplyScalar(n.rotateSpeed);let j=n.domElement;I(2*Math.PI*m.x/j.clientHeight),F(2*Math.PI*m.y/j.clientHeight),u.copy(f)}function le(M){if(M.touches.length==1)x.set(M.touches[0].pageX,M.touches[0].pageY);else{let j=.5*(M.touches[0].pageX+M.touches[1].pageX),ce=.5*(M.touches[0].pageY+M.touches[1].pageY);x.set(j,ce)}g.subVectors(x,y).multiplyScalar(n.panSpeed),q(g.x,g.y),y.copy(x)}function ue(M){let j=M.touches[0].pageX-M.touches[1].pageX,ce=M.touches[0].pageY-M.touches[1].pageY,W=Math.sqrt(j*j+ce*ce);A.set(0,W),T.set(0,Math.pow(A.y/p.y,n.zoomSpeed)),G(T.y),p.copy(A)}function Ce(M){n.enableZoom&&ue(M),n.enablePan&&le(M)}function V(M){n.enableZoom&&ue(M),n.enableRotate&&we(M)}function ie(){}function re(M){if(n.enabled!==!1)switch(M.pointerType){case"mouse":case"pen":S(M);break}}function K(M){if(n.enabled!==!1)switch(M.pointerType){case"mouse":case"pen":_(M);break}}function te(M){switch(M.pointerType){case"mouse":case"pen":H(M);break}}function S(M){M.preventDefault(),n.domElement.focus?n.domElement.focus():window.focus();let j;switch(M.button){case 0:j=n.mouseButtons.LEFT;break;case 1:j=n.mouseButtons.MIDDLE;break;case 2:j=n.mouseButtons.RIGHT;break;default:j=-1}switch(j){case On.DOLLY:if(n.enableZoom===!1)return;O(M),s=i.DOLLY;break;case On.ROTATE:if(M.ctrlKey||M.metaKey||M.shiftKey){if(n.enablePan===!1)return;P(M),s=i.PAN}else{if(n.enableRotate===!1)return;D(M),s=i.ROTATE}break;case On.PAN:if(M.ctrlKey||M.metaKey||M.shiftKey){if(n.enableRotate===!1)return;D(M),s=i.ROTATE}else{if(n.enablePan===!1)return;P(M),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&(n.domElement.ownerDocument.addEventListener("pointermove",K),n.domElement.ownerDocument.addEventListener("pointerup",te),n.dispatchEvent(Ja))}function _(M){if(n.enabled!==!1)switch(M.preventDefault(),s){case i.ROTATE:if(n.enableRotate===!1)return;Q(M);break;case i.DOLLY:if(n.enableZoom===!1)return;se(M);break;case i.PAN:if(n.enablePan===!1)return;ne(M);break}}function H(M){n.domElement.ownerDocument.removeEventListener("pointermove",K),n.domElement.ownerDocument.removeEventListener("pointerup",te),n.enabled!==!1&&(n.dispatchEvent(Za),s=i.NONE)}function Y(M){n.enabled===!1||n.enableZoom===!1||s!==i.NONE&&s!==i.ROTATE||(M.preventDefault(),n.dispatchEvent(Ja),fe(M),n.dispatchEvent(Za))}function ee(M){n.enabled===!1||n.enablePan===!1||Me(M)}function ge(M){if(n.enabled!==!1){switch(M.preventDefault(),M.touches.length){case 1:switch(n.touches.ONE){case Fn.ROTATE:if(n.enableRotate===!1)return;Te(M),s=i.TOUCH_ROTATE;break;case Fn.PAN:if(n.enablePan===!1)return;J(M),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case Fn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Oe(M),s=i.TOUCH_DOLLY_PAN;break;case Fn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_e(M),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(Ja)}}function ve(M){if(n.enabled!==!1)switch(M.preventDefault(),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;we(M),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;le(M),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ce(M),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;V(M),n.update();break;default:s=i.NONE}}function Ae(M){n.enabled!==!1&&(n.dispatchEvent(Za),s=i.NONE)}function L(M){n.enabled!==!1&&M.preventDefault()}n.domElement.addEventListener("contextmenu",L),n.domElement.addEventListener("pointerdown",re),n.domElement.addEventListener("wheel",Y,{passive:!1}),n.domElement.addEventListener("touchstart",ge,{passive:!1}),n.domElement.addEventListener("touchend",Ae),n.domElement.addEventListener("touchmove",ve,{passive:!1}),this.update()}};/*!
Point-location descriptions adapted from PUNCTUM, commit 890919097b8db3741b14fa4ae0a5167f8ea7469b:
https://github.com/chiuta/PUNCTUM/tree/890919097b8db3741b14fa4ae0a5167f8ea7469b/src/data
English translations from https://github.com/chiuta/PUNCTUM/tree/890919097b8db3741b14fa4ae0a5167f8ea7469b/src/i18n/en.json
Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)

MIT License

Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/var qc=Object.freeze({LU1:{description:"In the first intercostal space, 6 cun lateral to the anterior midline, about 1 cun below LU2.",status:"v"},LU2:{description:"In the infraclavicular fossa, in the depression on the medial side of the coracoid process, 6 cun lateral to the anterior midline; in the center of the deltopectoral triangle.",status:"v"},LU3:{description:"On the anterolateral surface of the arm, 3 cun below the anterior axillary fold, on the lateral border of the biceps.",status:"v"},LU4:{description:"On the anterolateral surface of the arm, 4 cun below the anterior axillary fold, on the lateral border of the biceps.",status:"v"},LU5:{description:"In the elbow crease, in the depression on the radial side of the biceps brachii tendon.",status:"v"},LU6:{description:"On the forearm, 7 cun above the palmar wrist crease, on the line between LU5 and LU9.",status:"v"},LU7:{description:"On the radial border of the forearm, 1.5 cun above the palmar wrist crease, between the tendons of the abductor pollicis longus and the extensor pollicis brevis, in the groove of the abductor longus tendon.",status:"v"},LU8:{description:"On the forearm, 1 cun above the wrist crease, between the styloid process of the radius and the radial artery.",status:"v"},LU9:{description:"At the wrist, on the radial side of the palmar crease, between the styloid process of the radius and the scaphoid, in the depression on the ulnar side of the tendon of the abductor pollicis longus, over the radial artery.",status:"v"},LU10:{description:"On the palm, at the middle of the first metacarpal, on the radial border, at the junction of the red and white skin of the thenar eminence.",status:"v"},LU11:{description:"On the radial side of the thumb, about 0.1 f-cun proximal and lateral to the radial corner of the nail.",status:"v"},LI1:{description:"On the radial side of the index finger, about 0.1 f-cun proximal and lateral to the radial corner of the nail.",status:"v"},LI2:{description:"On the index finger, in the depression distal to the second metacarpophalangeal joint, on the radial side, at the junction of the red and white skin.",status:"v"},LI3:{description:"On the back of the hand, radial and proximal to the second metacarpophalangeal joint.",status:"v"},LI4:{description:"On the back of the hand, between the first and second metacarpals, on the radial border of the middle of the second metacarpal.",status:"v"},LI5:{description:"At the wrist, on the radial side of the dorsal crease, distal to the styloid process of the radius, in the anatomical snuffbox.",status:"v"},LI6:{description:"On the posterolateral forearm, 3 cun above the dorsal wrist crease, on the line LI5\u2013LI11.",status:"v"},LI7:{description:"On the posterolateral forearm, 5 cun above the dorsal wrist crease, on the line LI5\u2013LI11.",status:"v"},LI8:{description:"On the posterolateral forearm, 4 cun below the elbow crease, on the line LI5\u2013LI11.",status:"v"},LI9:{description:"On the posterolateral forearm, 3 cun below the elbow crease, on the line LI5\u2013LI11.",status:"v"},LI10:{description:"On the posterolateral forearm, 2 cun below the elbow crease, on the line LI5\u2013LI11.",status:"v"},LI11:{description:"With the elbow flexed, at the midpoint of the line between LU5 and the lateral epicondyle of the humerus.",status:"v"},LI12:{description:"On the posterolateral elbow, above the lateral epicondyle, anterior to the lateral supracondylar ridge of the humerus.",status:"v"},LI13:{description:"On the lateral surface of the arm, 3 cun above the elbow crease, on the line LI11\u2013LI15.",status:"v"},LI14:{description:"On the lateral surface of the arm, 7 cun above LI11, immediately anterior to the border of the deltoid.",status:"v"},LI15:{description:"On the shoulder, in the depression between the anterior end of the acromion and the greater tuberosity of the humerus (with the arm abducted).",status:"v"},LI16:{description:"On the shoulder girdle, in the depression between the acromial end of the clavicle and the spine of the scapula.",status:"v"},LI17:{description:"On the anterior neck, at the level of the cricoid cartilage, on the posterior border of the sternocleidomastoid.",status:"v"},LI18:{description:"On the anterior neck, at the level of the Adam's apple, between the anterior and posterior borders of the sternocleidomastoid.",status:"v"},LI19:{description:"On the face, below the lateral border of the nostril, at the level of the middle of the subnasal groove (philtrum), 0.5 cun lateral to GV26. Controversial point: the alternative WHO variant places it at the junction of the upper third and the lower two thirds of the philtrum.",status:"v"},LI20:{description:"In the nasolabial groove, at the level of the midpoint of the lateral border of the ala nasi (alternative WHO version: at the level of the inferior border of the ala nasi).",status:"v"},ST1:{description:"On the face, between the eyeball and the lower border of the orbit, directly below the pupil.",status:"v"},ST2:{description:"On the face, in the infraorbital foramen, below the pupil.",status:"v"},ST3:{description:"On the face, directly below the pupil, at the level of the lower border of the nasal ala.",status:"v"},ST4:{description:"On the face, 0.4 f-cun lateral to the corner of the mouth, in the nasolabial groove or its extension.",status:"v"},ST5:{description:"On the face, anterior to the angle of the mandible, in the depression in front of the insertion of the masseter, over the facial artery.",status:"v"},ST6:{description:"On the face, one finger (middle) anterosuperior to the angle of the mandible, on the prominence of the masseter when the teeth are clenched.",status:"v"},ST7:{description:"On the face, in the depression between the middle of the lower border of the zygomatic arch and the mandibular notch (mouth closed).",status:"v"},ST8:{description:"On the head, 0.5 cun above the anterior hairline, at the corner of the forehead, 4.5 cun lateral to the anterior midline.",status:"v"},ST9:{description:"On the anterior neck, at the level of the upper border of the thyroid cartilage, in front of the sternocleidomastoid, over the carotid artery.",status:"v"},ST10:{description:"On the anterior neck, at the level of the cricoid cartilage, on the anterior border of the sternocleidomastoid.",status:"v"},ST11:{description:"On the anterior neck, in the lesser supraclavicular fossa, above the sternal end of the clavicle, between the two heads of the sternocleidomastoid.",status:"v"},ST12:{description:"In the greater supraclavicular fossa, above the clavicle, 4 cun lateral to the midline.",status:"v"},ST13:{description:"On the chest, below the lower border of the clavicle, 4 cun lateral to the midline.",status:"v"},ST14:{description:"On the chest, in the first intercostal space, 4 cun lateral to the midline.",status:"v"},ST15:{description:"On the chest, in the second intercostal space, 4 cun lateral to the midline.",status:"v"},ST16:{description:"On the chest, in the third intercostal space, 4 cun lateral to the midline.",status:"v"},ST17:{description:"On the chest, at the center of the nipple (a localization landmark; in men, in the fourth intercostal space).",status:"v"},ST18:{description:"On the chest, in the fifth intercostal space, 4 cun lateral to the midline, below the breast.",status:"v"},ST19:{description:"On the upper abdomen, 6 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST20:{description:"On the upper abdomen, 5 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST21:{description:"On the upper abdomen, 4 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST22:{description:"On the upper abdomen, 3 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST23:{description:"On the upper abdomen, 2 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST24:{description:"On the upper abdomen, 1 cun above the umbilicus and 2 cun lateral to the midline.",status:"v"},ST25:{description:"On the abdomen, 2 cun lateral to the center of the umbilicus.",status:"v"},ST26:{description:"On the lower abdomen, 1 cun below the umbilicus and 2 cun lateral to the midline.",status:"v"},ST27:{description:"On the lower abdomen, 2 cun below the umbilicus and 2 cun lateral to the midline.",status:"v"},ST28:{description:"On the lower abdomen, 3 cun below the umbilicus and 2 cun lateral to the midline.",status:"v"},ST29:{description:"On the lower abdomen, 4 cun below the umbilicus and 2 cun lateral to the midline.",status:"v"},ST30:{description:"In the groin area, at the level of the upper border of the pubic symphysis, 2 cun lateral to the midline, over the femoral artery.",status:"v"},ST31:{description:"On the anterior surface of the thigh, in the depression between the proximal portion of the rectus femoris, the sartorius and the tensor fasciae latae, at the level of the lower border of the pubic symphysis.",status:"v"},ST32:{description:"On the anterolateral thigh, 6 cun above the base of the patella, on the line between the lateral border of the base of the patella and the anterior superior iliac spine.",status:"v"},ST33:{description:"On the anterolateral thigh, lateral to the tendon of the rectus femoris, 3 cun above the base of the patella.",status:"v"},ST34:{description:"On the anterolateral thigh, between the vastus lateralis and the border of the rectus femoris tendon, 2 cun above the base of the patella.",status:"v"},ST35:{description:"At the knee, in the depression lateral to the patellar ligament.",status:"v"},ST36:{description:"On the anterior lower leg, 3 cun below ST35, on the line ST35\u2013ST41, one finger lateral to the tibial crest.",status:"v"},ST37:{description:"On the anterior lower leg, 6 cun below ST35, on the line ST35\u2013ST41.",status:"v"},ST38:{description:"On the anterior lower leg, 8 cun below ST35, on the line ST35\u2013ST41, at the level of ST40.",status:"v"},ST39:{description:"On the anterior lower leg, 9 cun below ST35, on the line ST35\u2013ST41.",status:"v"},ST40:{description:"On the anterolateral lower leg, at the lateral border of the tibialis anterior, 8 cun above the tip of the lateral malleolus; one finger (middle) lateral to ST38.",status:"v"},ST41:{description:"In front of the ankle, in the depression at the center of the joint, between the tendons of the extensor hallucis longus and the extensor digitorum longus.",status:"v"},ST42:{description:"On the top of the foot, at the junction of the base of the second metatarsal and the intermediate cuneiform, over the dorsalis pedis artery.",status:"v"},ST43:{description:"On the top of the foot, between the second and third metatarsals, in the depression proximal to the second metatarsophalangeal joint.",status:"v"},ST44:{description:"On the top of the foot, between the second and third toes, behind the margin of the interdigital web, at the junction of the red and white skin.",status:"v"},ST45:{description:"On the second toe, on the lateral side, about 0.1 f-cun proximal and lateral to the lateral corner of the nail.",status:"v"},SP1:{description:"On the big toe, on the medial side, about 0.1 f-cun proximal and medial to the medial corner of the nail.",status:"v"},SP2:{description:"On the big toe, distal to the first metatarsophalangeal joint, at the junction of the red and white skin.",status:"v"},SP3:{description:"On the medial border of the foot, proximal and inferior to the head of the first metatarsal, at the junction of the red and white skin.",status:"v"},SP4:{description:"On the medial border of the foot, anterior and inferior to the base of the first metatarsal, at the junction of the red and white skin.",status:"v"},SP5:{description:"Anterior and inferior to the medial malleolus, in the depression midway between the tuberosity of the navicular and the tip of the medial malleolus.",status:"v"},SP6:{description:"On the tibial surface of the lower leg, 3 cun above the tip of the medial malleolus, posterior to the medial border of the tibia.",status:"v"},SP7:{description:"On the tibial surface of the lower leg, 6 cun above the tip of the medial malleolus, posterior to the medial border of the tibia.",status:"v"},SP8:{description:"On the tibial surface of the lower leg, 3 cun below SP9, posterior to the medial border of the tibia.",status:"v"},SP9:{description:"On the tibial surface of the lower leg, in the depression between the lower border of the medial tibial condyle and the medial border of the tibia.",status:"v"},SP10:{description:"On the anteromedial thigh, 2 cun above the medial border of the base of the patella, on the bulge of the vastus medialis.",status:"v"},SP11:{description:"On the medial thigh, at the junction of the upper third and the lower two thirds of the line between the base of the patella and SP12, between the sartorius and the adductor longus, over the femoral artery.",status:"v"},SP12:{description:"In the groin area, at the level of the inguinal crease, lateral to the femoral artery.",status:"v"},SP13:{description:"On the lower abdomen, 4.3 cun below the umbilicus and 4 cun lateral to the midline.",status:"v"},SP14:{description:"On the lower abdomen, 1.3 cun below the umbilicus and 4 cun lateral to the midline.",status:"v"},SP15:{description:"On the abdomen, 4 cun lateral to the center of the umbilicus.",status:"v"},SP16:{description:"On the upper abdomen, 3 cun above the umbilicus and 4 cun lateral to the midline.",status:"v"},SP17:{description:"On the chest, in the fifth intercostal space, 6 cun lateral to the midline.",status:"v"},SP18:{description:"On the chest, in the fourth intercostal space, 6 cun lateral to the midline.",status:"v"},SP19:{description:"On the chest, in the third intercostal space, 6 cun lateral to the midline.",status:"v"},SP20:{description:"On the chest, in the second intercostal space, 6 cun lateral to the midline.",status:"v"},SP21:{description:"On the lateral side of the chest, in the sixth intercostal space, on the midaxillary line.",status:"v"},HT1:{description:"In the center of the axilla, above the axillary artery",status:"v"},HT2:{description:"On the medial surface of the arm, at the medial border of the biceps, 3 cun above the elbow crease",status:"v"},HT3:{description:"On the anteromedial surface of the elbow, immediately anterior to the medial epicondyle of the humerus, at the level of the elbow crease; with the elbow flexed, at the midpoint of the line between the medial end of the crease and the medial epicondyle",status:"v"},HT4:{description:"On the anterior surface of the forearm, radial to the tendon of the flexor carpi ulnaris, 1.5 cun proximal to the wrist crease",status:"v"},HT5:{description:"On the anterior surface of the forearm, radial to the tendon of the flexor carpi ulnaris, 1 cun proximal to the wrist crease",status:"v"},HT6:{description:"On the anterior surface of the forearm, radial to the tendon of the flexor carpi ulnaris, 0.5 cun proximal to the wrist crease",status:"v"},HT7:{description:"On the wrist crease, in the depression on the radial side of the tendon of the flexor carpi ulnaris (radial to the proximal border of the pisiform)",status:"v"},HT8:{description:"In the palm, between the 4th and 5th metacarpals, proximal to the metacarpophalangeal joint of finger V",status:"v"},HT9:{description:"On the fifth finger, about 0.1 cun from the radial corner of the nail",status:"v"},SI1:{description:"On the fifth finger, about 0.1 cun from the ulnar corner of the nail",status:"v"},SI2:{description:"On the fifth finger, in the depression distal to the metacarpophalangeal joint, on the ulnar side, at the border of the red and white skin",status:"v"},SI3:{description:"On the back of the hand, in the depression proximal to the ulnar side of the fifth metacarpophalangeal joint, at the border of the red and white skin (with the hand slightly flexed, at the ulnar end of the distal transverse palmar crease)",status:"v"},SI4:{description:"On the ulnar border of the hand, in the depression between the base of the fifth metacarpal and the triquetrum, at the border of the red and white skin",status:"v"},SI5:{description:"On the posteroulnar side of the wrist, in the depression between the triquetrum and the ulnar styloid process",status:"v"},SI6:{description:"On the posteroulnar side of the forearm, in the depression radial to the head of the ulna, 1 cun proximal to the dorsal wrist crease",status:"v"},SI7:{description:"On the posteroulnar side of the forearm, between the medial border of the ulna and the flexor carpi ulnaris, 5 cun proximal to the dorsal wrist crease",status:"v"},SI8:{description:"At the elbow, in the depression between the olecranon and the medial epicondyle of the humerus",status:"v"},SI9:{description:"Posteroinferior to the shoulder joint, 1 cun superior to the posterior axillary fold",status:"v"},SI10:{description:"Above the posterior axillary fold, in the depression below the spine of the scapula",status:"v"},SI11:{description:"In the infraspinous fossa, at one third of the line between the midpoint of the scapular spine and the inferior angle of the scapula",status:"v"},SI12:{description:"In the supraspinous fossa, above the midpoint of the scapular spine",status:"v"},SI13:{description:"In the depression above the medial end of the scapular spine, midway between SI10 and the T2 spinous process",status:"v"},SI14:{description:"At the level of the lower border of the T1 spinous process, 3 cun lateral to the posterior midline",status:"v"},SI15:{description:"At the level of the lower border of the C7 spinous process, 2 cun lateral to the posterior midline",status:"v"},SI16:{description:"On the lateral neck, posterior to the border of the sternocleidomastoid, at the level of the upper border of the thyroid cartilage",status:"v"},SI17:{description:"On the neck, posterior to the angle of the mandible, in the depression in front of the sternocleidomastoid",status:"v"},SI18:{description:"On the face, below the zygomatic bone, in the depression directly below the outer angle of the eye",status:"v"},SI19:{description:"In the depression between the anterior border of the tragus and the condyle of the mandible, which appears when the mouth is slightly open",status:"v"},BL1:{description:"0.1 cun superior and medial to the inner corner of the eye, with the eyes closed, in the depression next to the medial orbital wall",status:"v"},BL2:{description:"In the depression at the medial end of the eyebrow (frontal notch), directly above BL1",status:"v"},BL3:{description:"0.5 cun above the anterior hairline, midway between GV24 and BL4",status:"v"},BL4:{description:"0.5 cun above the anterior hairline, 1.5 cun lateral to the anterior midline",status:"v"},BL5:{description:"1 cun above the anterior hairline, 1.5 cun lateral to the anterior midline",status:"v"},BL6:{description:"2.5 cun above the anterior hairline, 1.5 cun lateral to the anterior midline",status:"v"},BL7:{description:"4 cun above the anterior hairline, 1.5 cun lateral to the anterior midline",status:"v"},BL8:{description:"5.5 cun above the anterior hairline, 1.5 cun lateral to the anterior midline",status:"v"},BL9:{description:"At the level of the upper border of the external occipital protuberance, 1.3 cun lateral to the posterior midline",status:"v"},BL10:{description:"At the level of the upper border of the C2 spinous process, in the depression lateral to the trapezius (about 1.3 cun lateral to the midline)",status:"v"},BL11:{description:"At the level of the lower border of the T1 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL12:{description:"At the level of the lower border of the T2 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL13:{description:"At the level of the lower border of the T3 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL14:{description:"At the level of the lower border of the T4 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL15:{description:"At the level of the lower border of the T5 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL16:{description:"At the level of the lower border of the T6 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL17:{description:"At the level of the lower border of the T7 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL18:{description:"At the level of the lower border of the T9 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL19:{description:"At the level of the lower border of the T10 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL20:{description:"At the level of the lower border of the T11 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL21:{description:"At the level of the lower border of the T12 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL22:{description:"At the level of the lower border of the L1 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL23:{description:"At the level of the lower border of the L2 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL24:{description:"At the level of the lower border of the L3 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL25:{description:"At the level of the lower border of the L4 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL26:{description:"At the level of the lower border of the L5 spinous process, 1.5 cun lateral to the posterior midline",status:"v"},BL27:{description:"At the level of the first posterior sacral foramen, 1.5 cun lateral to the median sacral crest",status:"v"},BL28:{description:"At the level of the second posterior sacral foramen, 1.5 cun lateral to the median sacral crest",status:"v"},BL29:{description:"At the level of the third posterior sacral foramen, 1.5 cun lateral to the median sacral crest",status:"v"},BL30:{description:"At the level of the fourth posterior sacral foramen, 1.5 cun lateral to the median sacral crest",status:"v"},BL31:{description:"In the first posterior sacral foramen",status:"v"},BL32:{description:"In the second posterior sacral foramen, midway between the posterior superior iliac spine and the S2 spinous process",status:"v"},BL33:{description:"In the third posterior sacral foramen",status:"v"},BL34:{description:"In the fourth posterior sacral foramen, at the level of the sacral hiatus",status:"v"},BL35:{description:"On the buttocks, 0.5 cun lateral to the tip of the coccyx",status:"v"},BL36:{description:"On the posterior surface of the thigh, at the middle of the gluteal fold",status:"v"},BL37:{description:"On the posterior surface of the thigh, between the biceps femoris and the semitendinosus, 6 cun below the gluteal fold",status:"v"},BL38:{description:"On the posterior surface of the knee, medial to the tendon of the biceps femoris, 1 cun above the popliteal crease",status:"v"},BL39:{description:"At the popliteal crease, medial to the tendon of the biceps femoris",status:"v"},BL40:{description:"At the middle of the popliteal crease",status:"v"},BL41:{description:"At the level of the lower border of the T2 spinous process, 3 cun lateral to the posterior midline",status:"v"},BL42:{description:"At the level of the lower border of the T3 spinous process, 3 cun lateral to the posterior midline",status:"v"},BL43:{description:"At the level of the lower border of the T4 spinous process, 3 cun lateral to the posterior midline",status:"v"},BL44:{description:"At the level of the lower border of the T5 spinous process, 3 cun lateral to the posterior midline",status:"v"},BL45:{description:"At the level of the lower border of the T6 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL46:{description:"At the level of the lower border of the T7 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL47:{description:"At the level of the lower border of the T9 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL48:{description:"At the level of the lower border of the T10 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL49:{description:"At the level of the lower border of the T11 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL50:{description:"At the level of the lower border of the T12 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL51:{description:"At the level of the lower border of the L1 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL52:{description:"At the level of the lower border of the L2 spinous process, 3 cun lateral to the posterior midline",status:"s"},BL53:{description:"At the level of the second posterior sacral foramen, 3 cun lateral to the median sacral crest",status:"s"},BL54:{description:"On the buttocks, at the level of the sacral hiatus (level of the fourth posterior sacral foramen), 3 cun lateral to the median sacral crest",status:"s"},BL55:{description:"On the posterior surface of the lower leg, between the two heads of the gastrocnemius, 2 cun below BL40",status:"s"},BL56:{description:"On the posterior surface of the lower leg, in the center of the gastrocnemius muscle belly, 5 cun below BL40",status:"s"},BL57:{description:'On the posterior surface of the lower leg, at the apex of the "V" formed by the two heads of the gastrocnemius, about 8 cun below BL40',status:"s"},BL58:{description:"On the posterolateral surface of the lower leg, 7 cun above BL60, lateral and about 1 cun below BL57",status:"s"},BL59:{description:"On the posterolateral surface of the lower leg, 3 cun directly above BL60, lateral to the Achilles tendon",status:"s"},BL60:{description:"Between the lateral malleolus and the Achilles tendon, at the level of the tip of the malleolus",status:"s"},BL61:{description:"On the lateral side of the heel, on the calcaneus, directly below BL60 (in the classical convention, about 1.5 cun below BL60), at the border of the red and white skin",status:""},BL62:{description:"In the depression below the lateral malleolus, between its inferior border and the calcaneus (in the older convention, about 0.5 cun below the malleolus)",status:"s"},BL63:{description:"On the lateral border of the foot, in the depression lateral to the cuboid, posterior to the tuberosity of the fifth metatarsal",status:"s"},BL64:{description:"On the lateral border of the foot, distal to the tuberosity of the fifth metatarsal, at the border of the red and white skin",status:"s"},BL65:{description:"On the lateral border of the foot, in the depression proximal to the fifth metatarsophalangeal joint, at the border of the red and white skin",status:"s"},BL66:{description:"On the lateral border of the foot, in the depression distal to the fifth metatarsophalangeal joint, at the border of the red and white skin",status:"s"},BL67:{description:"About 0.1 cun from the lateral corner of the nail of the fifth toe",status:"s"},KI1:{description:"On the sole, between the second and third metatarsals, in the depression that appears when the toes are flexed, at the junction of the anterior third and the posterior two thirds (not counting the toes)",status:"s"},KI2:{description:"On the medial border of the foot, below the tuberosity of the navicular bone, at the border of the red and white skin",status:"s"},KI3:{description:"In the depression between the medial malleolus and the Achilles tendon, at the level of the tip of the malleolus",status:"v"},KI4:{description:"Posteroinferior to the medial malleolus, in the depression in front of the insertion of the Achilles tendon on the calcaneus",status:"s"},KI5:{description:"1 cun below KI3, in the anterior-superior depression of the medial tuberosity of the calcaneus",status:"s"},KI6:{description:"In the depression 1 cun below the tip of the medial malleolus",status:"s"},KI7:{description:"2 cun above KI3, on the anterior border of the Achilles tendon",status:"s"},KI8:{description:"2 cun above KI3, 0.5 cun anterior to KI7, posterior to the medial border of the tibia",status:"s"},KI9:{description:"On the medial surface of the lower leg, 5 cun above KI3, on the line between KI3 and KI10",status:"s"},KI10:{description:"On the medial side of the popliteal fossa, between the tendons of the semitendinosus and semimembranosus, with the knee flexed",status:"s"},KI11:{description:"On the lower abdomen, at the level of the upper border of the pubic symphysis (5 cun below the umbilicus), 0.5 cun lateral to the anterior midline",status:"s"},KI12:{description:"On the lower abdomen, 4 cun below the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI13:{description:"On the lower abdomen, 3 cun below the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI14:{description:"On the lower abdomen, 2 cun below the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI15:{description:"On the abdomen, 1 cun below the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI16:{description:"On the abdomen, at the level of the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI17:{description:"On the abdomen, 2 cun above the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI18:{description:"On the abdomen, 3 cun above the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI19:{description:"On the abdomen, 4 cun above the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI20:{description:"On the upper abdomen, 5 cun above the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI21:{description:"On the upper abdomen, 6 cun above the umbilicus, 0.5 cun lateral to the anterior midline",status:"s"},KI22:{description:"In the fifth intercostal space, 2 cun lateral to the anterior midline",status:"s"},KI23:{description:"In the fourth intercostal space, 2 cun lateral to the anterior midline",status:"s"},KI24:{description:"In the third intercostal space, 2 cun lateral to the anterior midline",status:"s"},KI25:{description:"In the second intercostal space, 2 cun lateral to the anterior midline",status:"s"},KI26:{description:"In the first intercostal space, 2 cun lateral to the anterior midline",status:"s"},KI27:{description:"On the lower border of the clavicle, 2 cun lateral to the anterior midline",status:"s"},PC1:{description:"In the 4th intercostal space, 1 cun lateral to the nipple (about 5 cun lateral to the anterior midline)",status:"s"},PC2:{description:"On the medial surface of the arm, 2 cun distal to the anterior axillary fold, between the long and short heads of the biceps brachii",status:"s"},PC3:{description:"In the elbow crease, on the ulnar side of the biceps brachii tendon",status:"s"},PC4:{description:"On the palmar surface of the forearm, between the tendons of the palmaris longus and the flexor carpi radialis, 5 cun proximal to the wrist crease",status:"s"},PC5:{description:"On the palmar surface of the forearm, between the tendons of the palmaris longus and the flexor carpi radialis, 3 cun proximal to the wrist crease",status:"s"},PC6:{description:"On the palmar surface of the forearm, 2 cun proximal to the wrist crease, between the tendons of the palmaris longus and the flexor carpi radialis",status:"s"},PC7:{description:"In the middle of the wrist crease, between the tendons of the palmaris longus and the flexor carpi radialis",status:"s"},PC8:{description:"In the palm, between the 2nd and 3rd metacarpals, proximal to the metacarpophalangeal joint, where the tip of the middle finger reaches when making a fist",status:"s"},PC9:{description:"In the center of the tip of the middle finger",status:"s"},SJ1:{description:"On the ulnar side of the ring finger, 0.1 cun proximal to the ulnar corner of the nail",status:"s"},SJ2:{description:"On the back of the hand, proximal to the margin of the interdigital web between the fourth and fifth fingers, at the junction of the dorsal and palmar skin",status:""},SJ3:{description:"On the back of the hand, in the depression proximal to the metacarpophalangeal joint, between the fourth and fifth metacarpals",status:""},SJ4:{description:"On the dorsal wrist crease, in the depression on the ulnar side of the tendon of the extensor digitorum",status:"s"},SJ5:{description:"On the dorsal surface of the forearm, 2 cun proximal to the dorsal wrist crease, between the radius and the ulna (opposite PC6)",status:"s"},SJ6:{description:"On the dorsal surface of the forearm, 3 cun proximal to the dorsal wrist crease, between the radius and the ulna",status:"s"},SJ7:{description:"On the dorsal surface of the forearm, 3 cun proximal to the dorsal wrist crease, on the ulnar side of TE6, on the radial border of the ulna",status:"s"},SJ8:{description:"On the dorsal surface of the forearm, 4 cun proximal to the dorsal wrist crease, between the radius and the ulna",status:"s"},SJ9:{description:"On the dorsal surface of the forearm, on the line between TE4 and the tip of the olecranon, between the radius and the ulna, 5 cun distal to the tip of the olecranon",status:"s"},SJ10:{description:"On the posterior surface of the arm, in the depression 1 cun proximal to the tip of the olecranon, with the elbow flexed",status:"s"},SJ11:{description:"On the posterior surface of the arm, on the line between the tip of the olecranon and TE14, 1 cun proximal to TE10 (2 cun proximal to the tip of the olecranon)",status:"s"},SJ12:{description:"On the posterior surface of the arm, on the line between the tip of the olecranon and TE14, 5 cun proximal to the tip of the olecranon, halfway between TE11 and TE13",status:"s"},SJ13:{description:"On the posterior surface of the arm, on the line between the tip of the olecranon and TE14, 3 cun inferior to TE14, on the posterior border of the deltoid",status:"s"},SJ14:{description:"On the shoulder, in the posteroinferior depression of the acromion, with the arm abducted",status:"s"},SJ15:{description:"On the shoulder, halfway along the line between GB21 and SI13, level with the superior angle of the scapula",status:"s"},SJ16:{description:"On the lateral side of the neck, posteroinferior to the mastoid process, on the posterior border of the sternocleidomastoid",status:""},SJ17:{description:"In the depression behind the earlobe, between the mandible and the mastoid process",status:""},SJ18:{description:"In the center of the mastoid process, at the junction of the middle and lower thirds of the curve between TE17 and TE20, following the helix",status:"s"},SJ19:{description:"On the head, behind the ear, at the junction of the upper third and the middle third of the curve between TE17 and TE20",status:"s"},SJ20:{description:"On the head, in the temporal hairline, directly above the apex of the auricle (with the ear folded forward)",status:"s"},SJ21:{description:"In the depression in front of the supratragic notch, with the mouth open",status:"s"},SJ22:{description:"On the temple, in the hairline, at the level of the upper border of the root of the auricle, posterior to the superficial temporal artery",status:"s"},SJ23:{description:"In the depression at the lateral end of the eyebrow",status:"s"},GB1:{description:"0.5 cun lateral to the outer corner of the eye, in the depression of the lateral border of the orbit",status:"s"},GB2:{description:"In front of the intertragic notch, in the depression between the notch and the condyle of the mandible, visible with the mouth open",status:"s"},GB3:{description:"In front of the ear, in the depression on the upper border of the zygomatic arch, above ST7",status:"s"},GB4:{description:"On the temple, in the hairline, at the junction of the upper quarter and the lower three quarters of the curve between ST8 and GB7",status:"s"},GB5:{description:"On the temple, at the midpoint of the curve between ST8 and GB7",status:"s"},GB6:{description:"On the temple, at the junction of the lower quarter and the upper three quarters of the curve between ST8 and GB7",status:"s"},GB7:{description:"On the temple, at the intersection of the posterior border of the temporal hairline with the horizontal line through the apex of the ear (approx. one finger-width anterior to TE20)",status:"s"},GB8:{description:"On the head, directly above the apex of the auricle, 1.5 cun inside the temporal hairline",status:"s"},GB9:{description:"On the head, above the ear, 0.5 cun posterior to GB8",status:"s"},GB10:{description:"On the head, behind the ear, at the junction of the upper third and the lower two thirds of the curve between GB9 and GB12",status:""},GB11:{description:"On the head, behind the ear, at the junction of the upper two thirds and the lower third of the curve between GB9 and GB12",status:""},GB12:{description:"In the posteroinferior depression of the mastoid process",status:"s"},GB13:{description:"On the forehead, 0.5 cun inside the anterior hairline, 3 cun lateral to GV24",status:"s"},GB14:{description:"1 cun above the eyebrow, in line with the pupil",status:"s"},GB15:{description:"0.5 cun inside the hairline, in line with the pupil, midway between GV24 and ST8",status:"s"},GB16:{description:"On the head, 1.5 cun posterior to GB15, on the line through the pupil",status:"s"},GB17:{description:"On the head, 1.5 cun posterior to GB16, on the line through the pupil",status:"s"},GB18:{description:"On the head, 1.5 cun posterior to GB17, on the line through the pupil",status:"s"},GB19:{description:"On the head, directly superior to GB20, at the level of the upper border of the external occipital protuberance",status:"s"},GB20:{description:"Below the occipital bone, in the depression between the origins of the sternocleidomastoid and trapezius",status:"s"},GB21:{description:"At the midpoint of the line between GV14 and the acromion, on the upper border of the trapezius",status:"s"},GB22:{description:"On the lateral side of the chest, in the fourth intercostal space, on the midaxillary line",status:""},GB23:{description:"On the lateral side of the chest, in the fourth intercostal space, 1 cun anterior to GB22",status:"s"},GB24:{description:"In the 7th intercostal space, directly below the nipple, 4 cun lateral to the anterior midline",status:"s"},GB25:{description:"On the lateral abdomen, below the free end of the twelfth rib",status:"s"},GB26:{description:"On the lateral abdomen, inferior to the free end of the eleventh rib, at the level of the umbilicus",status:"s"},GB27:{description:"On the lateral abdomen, anterior to the anterior superior iliac spine (ASIS), at the level of CV4",status:"s"},GB28:{description:"On the lateral abdomen, anteroinferior to the ASIS, about 0.5 cun anteroinferior to GB27",status:"s"},GB29:{description:"On the hip, at the midpoint of the line between the ASIS and the highest point of the greater trochanter",status:"s"},GB30:{description:"At the junction of the lateral third with the medial two thirds of the line between the greater trochanter and the sacral hiatus",status:"s"},GB31:{description:"On the midline of the lateral surface of the thigh, 7 cun above the popliteal crease, between the vastus lateralis and the biceps femoris; where the tip of the middle finger reaches with the arm hanging at the side",status:"s"},GB32:{description:"On the lateral surface of the thigh, 5 cun above the popliteal crease (2 cun distal to GB31), between the vastus lateralis and the biceps femoris",status:"s"},GB33:{description:"On the lateral surface of the knee, 3 cun proximal to GB34, in the depression above the lateral epicondyle of the femur",status:"s"},GB34:{description:"In the anteroinferior depression of the head of the fibula",status:"s"},GB35:{description:"On the lateral surface of the lower leg, 7 cun above the tip of the lateral malleolus, on the posterior border of the fibula",status:"s"},GB36:{description:"On the lateral surface of the lower leg, 7 cun above the tip of the lateral malleolus, on the anterior border of the fibula",status:"s"},GB37:{description:"On the lateral surface of the lower leg, 5 cun above the tip of the lateral malleolus, on the anterior border of the fibula",status:"s"},GB38:{description:"On the lateral surface of the lower leg, 4 cun above the tip of the lateral malleolus, on the anterior border of the fibula",status:"s"},GB39:{description:"On the lateral surface of the lower leg, 3 cun above the tip of the lateral malleolus, on the anterior border of the fibula",status:"s"},GB40:{description:"Antero-inferior to the lateral malleolus, in the depression lateral to the tendon of extensor digitorum longus",status:"s"},GB41:{description:"Distal to the junction of metatarsals IV and V, lateral to the tendon of extensor digiti minimi of the foot",status:"s"},GB42:{description:"On the top of the foot, between the fourth and fifth metatarsals, medial to the tendon of the extensor of the fifth toe",status:"s"},GB43:{description:"Between the 4th and 5th toes, proximal to the margin of the web, at the junction of the dorsal and plantar skin",status:"s"},GB44:{description:"On the lateral side of the fourth toe, 0.1 cun proximal to the lateral corner of the nail",status:"s"},LR1:{description:"On the lateral side of the big toe, 0.1 cun proximal to the lateral corner of the nail",status:"s"},LR2:{description:"On the top of the foot, between the first and second toes, proximal to the margin of the interdigital web, at the junction of the dorsal and plantar skin",status:"s"},LR3:{description:"On the top of the foot, in the depression distal to the junction of the first and second metatarsals",status:"s"},LR4:{description:"Anterior to the medial malleolus, between SP5 and ST41, in the depression medial to the tibialis anterior tendon",status:"s"},LR5:{description:"On the medial surface of the lower leg, 5 cun above the tip of the medial malleolus, on the midline of the medial surface of the tibia",status:"s"},LR6:{description:"On the medial surface of the lower leg, 7 cun above the tip of the medial malleolus, on the midline of the medial surface of the tibia",status:"s"},LR7:{description:"Posteroinferior to the medial condyle of the tibia, at the upper part of the medial head of the gastrocnemius, 1 cun posterior to SP9",status:"s"},LR8:{description:"With the knee flexed, at the medial end of the popliteal crease, posterior to the medial epicondyle of the femur, anterior to the tendons of semitendinosus and semimembranosus",status:"s"},LR9:{description:"On the medial surface of the thigh, 4 cun proximal to the medial epicondyle of the femur, between the vastus medialis and the sartorius",status:"s"},LR10:{description:"On the medial surface of the thigh, 3 cun distal to ST30, on the lateral border of the adductor longus",status:"s"},LR11:{description:"On the medial surface of the thigh, 2 cun distal to ST30, on the lateral border of the adductor longus",status:"s"},LR12:{description:"In the inguinal region, lateral to the pubic tubercle, in the inguinal groove, about 2.5 cun lateral to the anterior midline",status:"s"},LR13:{description:"Anterior and inferior to the free end of the 11th rib",status:"s"},LR14:{description:"In the 6th intercostal space, on the nipple line (about 4 cun lateral to the anterior midline)",status:"s"},GV1:{description:"On the midline, halfway between the tip of the coccyx and the anus.",status:"s"},GV2:{description:"On the midline, in the sacral hiatus.",status:"s"},GV3:{description:"On the midline, in the depression below the spinous process of L4.",status:"s"},GV4:{description:"On the midline, in the depression below the spinous process of L2.",status:"s"},GV5:{description:"On the midline, in the depression below the spinous process of L1.",status:"s"},GV6:{description:"On the midline, in the depression below the spinous process of T11.",status:"s"},GV7:{description:"On the midline, in the depression below the spinous process of T10.",status:"s"},GV8:{description:"On the midline, in the depression below the spinous process of T9.",status:"s"},GV9:{description:"On the midline, in the depression below the spinous process of T7.",status:"s"},GV10:{description:"On the midline, in the depression below the spinous process of T6.",status:"s"},GV11:{description:"On the midline, in the depression below the spinous process of T5.",status:"s"},GV12:{description:"On the midline, in the depression below the spinous process of T3.",status:"s"},GV13:{description:"On the midline, in the depression below the spinous process of T1.",status:"s"},GV14:{description:"On the midline, in the depression below the spinous process of C7.",status:"s"},GV15:{description:"On the midline of the nape, 0.5 cun above the posterior hairline, below C1 (between C1 and C2).",status:"s"},GV16:{description:"On the midline, 1 cun above the posterior hairline, directly below the external occipital protuberance, between the trapezius muscles.",status:"s"},GV17:{description:"On the midline, 1.5 cun above GV16, in the depression above the external occipital protuberance.",status:""},GV18:{description:"On the midline, 1.5 cun above GV17.",status:""},GV19:{description:"On the midline, 1.5 cun above GV18 and 1.5 cun behind GV20.",status:""},GV20:{description:"On the midline, 5 cun above the anterior hairline, at the midpoint of the line between the apexes of the two auricles.",status:"s"},GV21:{description:"On the midline, 3.5 cun above the anterior hairline (1.5 cun in front of GV20).",status:"s"},GV22:{description:"On the midline, 2 cun above the anterior hairline (3 cun in front of GV20).",status:""},GV23:{description:"On the midline, 1 cun above the anterior hairline.",status:""},GV24:{description:"On the midline, 0.5 cun above the anterior hairline.",status:""},GV25:{description:"On the tip of the nose.",status:"s"},GV26:{description:"On the midline, at the junction of the upper third and the middle third of the subnasal groove (philtrum).",status:""},GV27:{description:"On the tubercle of the upper lip, at the junction of the philtrum and the lip margin.",status:""},GV28:{description:"Inside the upper lip, at the junction of the frenulum of the lip and the gum.",status:"s"},CV1:{description:"At the middle of the perineum: between the root of the scrotum and the anus in men, and between the posterior commissure of the labia and the anus in women.",status:"s"},CV2:{description:"On the anterior midline, at the middle of the upper border of the pubic symphysis.",status:"s"},CV3:{description:"On the midline, 4 cun below the umbilicus (1 cun above the pubic symphysis).",status:"s"},CV4:{description:"On the midline, 3 cun below the umbilicus.",status:"s"},CV5:{description:"On the midline, 2 cun below the umbilicus.",status:"s"},CV6:{description:"On the midline, 1.5 cun below the umbilicus.",status:"s"},CV7:{description:"On the midline, 1 cun below the umbilicus.",status:"s"},CV8:{description:"In the center of the navel.",status:"s"},CV9:{description:"On the midline, 1 cun above the umbilicus.",status:"s"},CV10:{description:"On the midline, 2 cun above the umbilicus.",status:"s"},CV11:{description:"On the midline, 3 cun above the umbilicus.",status:"s"},CV12:{description:"On the midline, 4 cun above the umbilicus, halfway between the umbilicus and the xiphisternal joint.",status:"s"},CV13:{description:"On the midline, 5 cun above the umbilicus.",status:"s"},CV14:{description:"On the midline, 6 cun above the umbilicus (2 cun below the xiphisternal joint, 1 cun below CV15).",status:"s"},CV15:{description:"On the midline, 1 cun below the xiphisternal joint (7 cun above the umbilicus); the xiphoid process lies immediately above.",status:"s"},CV16:{description:"On the midline, at the level of the xiphisternal joint (approx. the fifth intercostal space).",status:"s"},CV17:{description:"On the midline, at the level of the fourth intercostal space, halfway between the nipples.",status:"s"},CV18:{description:"On the midline, at the level of the third intercostal space.",status:"s"},CV19:{description:"On the midline, at the level of the second intercostal space.",status:"s"},CV20:{description:"On the midline, at the level of the first intercostal space.",status:"s"},CV21:{description:"On the midline, on the manubrium of the sternum, halfway between CV22 and CV20 (about 1 cun below CV22).",status:"s"},CV22:{description:"In the center of the suprasternal fossa, above the manubrium.",status:"s"},CV23:{description:"On the midline, above the laryngeal prominence, in the depression at the upper border of the hyoid bone.",status:"s"},CV24:{description:"In the depression at the midpoint of the mentolabial sulcus.",status:"s"},Yintang:{description:"Midway between the medial ends of the eyebrows.",status:"s"},Taiyang:{description:"In the depression at the temple, about 1 cun posterior to the midpoint of the line between the lateral end of the eyebrow and the outer canthus of the eye.",status:"s"},Anmian:{description:"On the midpoint of the line between TE17 and GB20 (behind the ear)",status:""},Dingchuan:{description:"0.5 cun lateral to the posterior midline, at the level of the lower border of the C7 spinous process (next to GV14).",status:"s"}});/*!
Three.js - The MIT License

Copyright © 2010-2021 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/var Yc=new WeakMap,ja=new WeakSet,Zg=`<style>
/* Layout: narrow notebook column on the left, full-height 3D stage on the right; stacked on phones */
:host{
  --bg:#eef1f0; --panel:#fbfcfc; --ink:#17211f; --muted:#5d6b68; --line:#d3dbd9; --accent:#0f6e66; --stage:#e2e8e6;
  --ui:system-ui,-apple-system,"Segoe UI",sans-serif; --mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
}
@media (prefers-color-scheme:dark){:host(:not([data-theme="light"])){--bg:#101615;--panel:#161e1d;--ink:#e4ecea;--muted:#8fa09c;--line:#2a3634;--accent:#52c2b4;--stage:#0c1211;color-scheme:dark}}
:host([data-theme="dark"]), :host-context([data-theme="dark"]):host(:not([data-theme="light"])){--bg:#101615;--panel:#161e1d;--ink:#e4ecea;--muted:#8fa09c;--line:#2a3634;--accent:#52c2b4;--stage:#0c1211;color-scheme:dark}
*{box-sizing:border-box}
:host{display:block;min-width:0;container-type:inline-size;background:var(--bg);color:var(--ink);font:14px/1.45 var(--ui)}
#app{display:grid;grid-template-columns:minmax(260px,320px) minmax(0,1fr);height:var(--tsubo-height,680px)}
aside{display:flex;flex-direction:column;gap:10px;padding-block:16px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:16px;background:var(--panel);border-right:1px solid var(--line);min-height:0;min-width:0}
h1{font-size:17px;margin:0}
p{margin:0;color:var(--muted);font-size:12.5px}
textarea{width:100%;height:130px;flex:none;resize:vertical;padding:10px;font:15px/1.6 var(--mono);color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:6px}
button{font:12.5px var(--ui);color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:5px;padding:5px 9px;cursor:pointer}
button:hover{border-color:var(--accent)}
button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--panel)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#list{flex:1;min-height:60px;overflow:auto;border-top:1px solid var(--line)}
.item{display:grid;grid-template-columns:10px minmax(0,1fr);column-gap:8px;row-gap:2px;align-items:baseline;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);border-radius:0;background:none;padding:7px 2px}
.item i{width:9px;height:9px;border-radius:50%}
.item b{font:600 13px var(--mono)}
.item span{color:var(--muted);font-size:12px}
.item .names,.item .location{grid-column:1/-1}
#unknown{color:var(--ink);font-size:12.5px}
#stage{position:relative;overflow:hidden;background:var(--stage);min-height:0;touch-action:none}
#stage canvas{display:block}
#overlay{position:absolute;inset:0;pointer-events:none}
#overlay text{font:12px var(--ui);fill:var(--ink)}
#overlay text.code{font:600 12px var(--mono)}
#overlay rect{fill:var(--panel)}
#tools{position:absolute;top:10px;right:10px;left:10px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}
#detail{margin-right:auto}
#hint{position:absolute;left:12px;bottom:8px;right:12px;pointer-events:none}
@container (max-width:720px){
  #app{grid-template-columns:minmax(0,1fr);grid-template-rows:auto 68vh;height:auto}
  aside{border-right:0;padding-right:max(16px,env(safe-area-inset-right,0px))}
  textarea{height:90px} #list{max-height:150px}
}
</style>
<div id="app">
  <aside>
    <h1>Acupoint Atlas</h1>
    <textarea id="input" spellcheck="false" aria-label="Acupuncture points">HT7 BL22
LI4 ST36 GV20</textarea>
    <p>Codes like <b>HT7</b>, ranges like <b>BL13-23</b>, a whole channel like <b>LU</b>, or Yintang, Taiyang, Anmian, Dingchuan.</p>
    <div class="row" id="sides" role="group" aria-label="Body side">
      <button data-side="both" aria-pressed="true">Both sides</button>
      <button data-side="left" aria-pressed="false">Left</button>
      <button data-side="right" aria-pressed="false">Right</button>
    </div>
    <div id="unknown" role="status"></div>
    <div id="list"></div>
    <p>Positions are approximate, placed by proportional measurement on a generic body. Use a standard reference before needling.</p>
  </aside>
  <main id="stage">
    <svg id="overlay"></svg>
    <div id="tools">
      <div class="row" id="detail" role="group" aria-label="Labels on the model">
      <span>Labels</span>
      <button data-full="0" aria-pressed="true">Simple</button>
      <button data-full="1" aria-pressed="false">Full</button>
    </div>
      <button data-view="0">Front</button><button data-view="180">Back</button>
      <button data-view="90">Left side</button><button data-view="-90">Right side</button>
      <button id="reset">Reset</button>
    </div>
    <p id="hint">Drag to rotate \xB7 right-drag or two fingers to pan \xB7 scroll or pinch to zoom \xB7 click a point in the list to focus it</p>
  </main>
</div>`;function jg(r,e){let t,n,i,s,o,a;function l(){a!==void 0&&cancelAnimationFrame(a),o&&o.disconnect(),s&&s.dispose(),n&&n.traverse(c=>{c.geometry&&c.geometry.dispose()}),i&&i.dispose(),t&&(t.dispose(),t.forceContextLoss())}try{let m=function(C,B){let X=C.length;if(B<=C[0][0])return C[0];if(B>=C[X-1][0])return C[X-1];let ae=0;for(;C[ae+1][0]<B;)ae++;let me=C[Math.max(ae-1,0)],Ee=C[ae],he=C[ae+1],Be=C[Math.min(ae+2,X-1)],Xe=he[0]-Ee[0],tt=(B-Ee[0])/Xe,Ke=tt*tt,ye=Ke*tt;return Ee.map((Ne,Ve)=>{if(!Ve)return B;let wt=(he[Ve]-me[Ve])/(he[0]-me[0]||1)*Xe,qt=(Be[Ve]-Ee[Ve])/(Be[0]-Ee[0]||1)*Xe;return(2*ye-3*Ke+1)*Ee[Ve]+(ye-2*Ke+tt)*wt+(-2*ye+3*Ke)*he[Ve]+(ye-Ke)*qt})},x=function(C,B){let[,X,ae,me]=m(y,C),Ee=Math.sin(B),he=Math.cos(B);return c(X*u(Ee,2/2.4),C,(he>0?ae:me)*u(he,2/2.4))},F=function(C,B){let[,X,ae]=m(g,C),me=C>56?.85:1;return I(C).addScaledVector(E,X*u(Math.sin(B),me)).addScaledVector(v,ae*u(Math.cos(B),me))},q=function(C,B){let[,X,ae,me,Ee]=m(z,C);return c(X+me*Math.sin(B),C,ae+Ee*Math.cos(B))},R=function(C,B){let[,X,ae]=m(G,C);return c(10+X*u(Math.sin(B),.8),ae/2+ae/2*u(Math.cos(B),.8),C)},pe=function(C,B){let X=ne(C);return c(O*X*Math.sin(B),C,Q*X*Math.cos(B))},fe=function(C,B){let X=C>152?5.3:5.7;return c(X*Math.sin(B),C,5*Math.cos(B)-.8)},Oe=function(C,B,X,ae){let[me,Ee,he]=C,Be=me.clone().lerp(Ee,B),Xe=Ee.clone().sub(me).normalize(),tt=ae.clone().addScaledVector(Xe,-ae.dot(Xe)).normalize(),Ke=new w().crossVectors(tt,Xe).normalize();Ke.dot(ae===E?v:c(0,1,0))<0&&Ke.negate();let ye=he*(1-.2*B);return{p:Be.addScaledVector(tt,ye*Math.sin(X)).addScaledVector(Ke,ye*Math.cos(X)),c:me.clone().lerp(Ee,B)}},jt=function(C,B,X,ae,me,Ee){let he=[],Be=[];for(let Ke=0;Ke<=ae;Ke++){let ye=f(B,X,Ke/ae);for(let Ne=0;Ne<=me;Ne++){let Ve=C(ye,Ne/me*Math.PI*2);he.push(Ve.x*(Ee?-1:1),Ve.y,Ve.z)}}for(let Ke=0;Ke<ae;Ke++)for(let ye=0;ye<me;ye++){let Ne=Ke*(me+1)+ye,Ve=Ne+me+1;Be.push(Ne,Ve,Ne+1,Ve,Ve+1,Ne+1)}let Xe=new qe;Xe.setAttribute("position",new Qe(he,3)),Xe.setIndex(Be),Xe.computeVertexNormals();let tt=new yt(Xe,i);return n.add(tt),tt},hn=function(C,B,X,ae,me,Ee){let he=new yt(new xs(1,18,14),i);he.position.set(C,B,X),he.scale.set(ae,me,Ee),n.add(he)},Wt=function(C,B,X,ae){let me=tt=>ae?c(-tt.x,tt.y,tt.z):tt.clone(),Ee=me(C),he=me(B),Be=he.clone().sub(Ee),Xe=new yt(new ys(X*.8,X,Be.length(),12,1,!0),i);Xe.position.copy(Ee).addScaledVector(Be,.5),Xe.quaternion.setFromUnitVectors(c(0,1,0),Be.normalize()),n.add(Xe),hn(Ee.x,Ee.y,Ee.z,X,X,X),hn(he.x,he.y,he.z,X*.8,X*.8,X*.8)},Nn=function(C){s.target.set(0,88,0);let B=mr();et.position.set(Math.sin(C*h)*B,88,Math.cos(C*h)*B),s.update(),k=!0},Mi=function(C){let B=C.p.clone().sub(C.c).normalize();Kt.set(C.p.clone().addScaledVector(B,3.5),B.clone().negate()),Kt.far=4.2;let X=Kt.intersectObjects(n.children)[0];return{p:X?X.point.clone():C.p.clone(),n:B}},gr=function(C){let B=new Map,X=[],ae=(he,Be,Xe,tt,Ke)=>{B.has(he)||B.set(he,{id:he,name:Be,col:Xe,def:tt,mid:Ke})},me=(he,Be)=>{let Xe=L[he][Be-1],tt=he==="GV"||he==="CV";ae(he+Be,ge[he][0],ge[he][1],Xe,tt)},Ee=C.replace(/\b(yin\s?tang|tai\s?yang|an\s?mian|ding\s?chuan)\b/gi,he=>{let Be=ce[he.replace(/\s/g,"").toUpperCase()];return ae(Be[0],"Extra point",ge.EX[1],Be[1],Be[2])," "});Ee=Ee.replace(/\b([A-Za-z]{1,3})[ \t]*-?[ \t]*(\d{1,3})(?:[ \t]*(?:-|–|to)[ \t]*(?:\1[ \t]*)?(\d{1,3}))?\b/gi,(he,Be,Xe,tt)=>{let Ke=W[Be.toUpperCase()];if(!Ke)return X.push(he.trim())," ";let ye=+Xe,Ne=tt?+tt:+Xe;if(ye>Ne&&([ye,Ne]=[Ne,ye]),ye<1||Ne>L[Ke].length)return X.push(`${he.trim()} (${Ke} runs 1\u2013${L[Ke].length})`)," ";for(let Ve=ye;Ve<=Ne;Ve++)me(Ke,Ve);return" "});for(let he of Ee.split(/[\s,;.()]+/))he.length>1&&he===he.toUpperCase()&&W[he]&&L[W[he]].forEach((Be,Xe)=>me(W[he],Xe+1));return{points:[...B.values()],bad:X}},Pe=function(){let{points:C,bad:B}=gr(Fe.value);b=[];for(let X of C){let ae=Mi(X.def),me=X.mid?[0]:Ei==="both"?[1,-1]:[Ei==="left"?1:-1];for(let Ee of me)b.push({...X,pos:Ee<0?Si(ae.p):ae.p,n:Ee<0?Si(ae.n):ae.n})}Le.textContent="";for(let X of C){let ae=document.createElement("button");ae.className="item";let me=je(X.id),Ee=qc[X.id];ae.innerHTML=`<i style="background:${X.col}"></i><div><b>${X.id}</b> \xB7 ${me.en}</div><div class="names"><span lang="zh-Hans">${me.zh} ${me.py}</span> \xB7 <span lang="ja">${me.ja} ${me.ro}</span></div>`;let he=document.createElement("span");he.className="location",he.textContent=Ee.description+(Ee.status?"":" (source unverified)"),ae.append(he),ae.onclick=()=>Ye(X.id),Le.append(ae)}r.getElementById("unknown").textContent=B.length?`Not recognised: ${B.join(", ")}`:"",C.length||(Le.innerHTML='<p style="padding-top:8px">Type a point such as HT7 to place it on the model.</p>'),k=!0},Ye=function(C){let B=b.find(ae=>ae.id===C);if(!B)return;N=C;let X=B.n.clone();X.y*=.5,X.normalize(),s.target.copy(B.pos),et.position.copy(B.pos).addScaledVector(X,90),s.update(),k=!0},Ie=function(C){let B=et.position.clone().sub(C.pos),X=B.length();return B.divideScalar(X),C.n.dot(B)<-.15?!1:(Kt.set(et.position,B.clone().negate()),Kt.far=X-1.2,Kt.intersectObjects(n.children).length===0)},Ge=function(){let C=pt.clientWidth,B=pt.clientHeight;ke.setAttribute("width",C),ke.setAttribute("height",B),ke.textContent="";let X=oe("g",{}),ae=oe("g",{}),me=oe("g",{});ke.append(X,ae,me);let Ee=c(0,s.target.y,0).project(et).x*.5*C+C/2,he=[];for(let ye of b){let Ne=ye.pos.clone().project(et);if(Ne.z>1)continue;let Ve=(Ne.x+1)*C/2,wt=(1-Ne.y)*B/2;if(Ve<0||Ve>C||wt<0||wt>B)continue;let qt=Ie(ye);ae.append(oe("circle",qt?{cx:Ve,cy:wt,r:ye.id===N?6:4,fill:ye.col,stroke:"#fff","stroke-width":1.5}:{cx:Ve,cy:wt,r:3,fill:"none",stroke:ye.col,"stroke-width":1.5,opacity:.45})),qt&&he.push({m:ye,x:Ve,y:wt})}let Be=he.map(ye=>({x:ye.x-5,y:ye.y-5,w:10,h:10})),Xe=ye=>ye.x>=2&&ye.x+ye.w<=C-2&&ye.y>=2&&ye.y+ye.h<=B-2&&!Be.some(Ne=>ye.x<Ne.x+Ne.w&&ye.x+ye.w>Ne.x&&ye.y<Ne.y+Ne.h&&ye.y+ye.h>Ne.y),tt=r.getElementById("tools");for(let ye of tt.children)Be.push({x:tt.offsetLeft+ye.offsetLeft,y:tt.offsetTop+ye.offsetTop,w:ye.offsetWidth,h:ye.offsetHeight});he.sort((ye,Ne)=>(Ne.m.id===N)-(ye.m.id===N)||ye.y-Ne.y);let Ke=(ye,Ne,Ve,wt,qt)=>{for(let Ot of[14,40,80,130])for(let at=0;at<11;at++){let $t=(at%2?1:-1)*Math.ceil(at/2)*(wt/2+4);for(let yr of[qt,-qt]){let xr={x:yr>0?ye+Ot:ye-Ot-Ve,y:Ne-wt/2+$t,w:Ve,h:wt};if(Xe(xr))return xr}}};for(let{m:ye,x:Ne,y:Ve}of he){let wt=[ye.id,null],qt=Ne>=Ee?1:-1,Ot=[wt];if(Ti){let $t=je(ye.id);Ot=[wt,[$t.en,"en"],[$t.zh+" "+$t.py,"zh-Hans"],[$t.ja+" "+$t.ro,"ja"]]}let at=Ke(Ne,Ve,Ue(Ot),Ot.length*15+5,qt);!at&&Ti&&(Ot=[wt],at=Ke(Ne,Ve,Ue(Ot),20,qt)),at&&(Be.push(at),X.append(oe("line",{x1:Ne,y1:Ve,x2:at.x>Ne?at.x:at.x+at.w,y2:at.y+at.h/2,stroke:ye.col,"stroke-width":1})),me.append(oe("rect",{x:at.x,y:at.y,width:at.w,height:at.h,rx:3,stroke:ye.col,"stroke-width":ye.id===N?2.5:1})),Ot.forEach(([$t,yr],xr)=>{let vr=oe("text",{x:at.x+(Ot.length>1?7:at.w/2),y:at.y+14+xr*15,"text-anchor":Ot.length>1?"start":"middle"});vr.textContent=$t,yr?vr.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:lang",yr):vr.setAttribute("class","code"),me.append(vr)}))}},Ue=function(C){return 12+Math.max(...C.map(([B,X])=>(Re.font=X?'12px system-ui,-apple-system,"Segoe UI",sans-serif':"600 12px ui-monospace,Menlo,Consolas,monospace",Math.ceil(Re.measureText(B).width))))},Lt=function(){let C=pt.clientWidth,B=pt.clientHeight;!C||!B||(t.setSize(C,B),et.aspect=C/B,et.updateProjectionMatrix(),k=!0)},c=(C,B,X)=>new w(C,B,X),h=Math.PI/180,d=C=>C<0?-1:1,u=(C,B)=>d(C)*Math.pow(Math.abs(C),B),f=(C,B,X)=>C+(B-C)*X,y=[[83,8,5,6],[86,14,8,10],[90,16.8,9.3,11.5],[95,16.4,10,11.2],[100,15,10,9.3],[108,13.6,9.6,8.6],[115,14,10,9],[122,15,10.6,10],[129,16,11.8,10.6],[135,17,11.4,11],[140,17.8,9.6,10],[144,16,7.6,9],[147,11,6,7.8],[150,5.5,4.5,6]],g=[[-3.5,.5,.5],[-2,3.6,4],[0,4.9,5.5],[5,4.7,5],[14,4,4.4],[24,3.4,3.7],[30,3.5,3.4],[35,3.9,3.5],[44,3.2,2.7],[53,2.6,1.9],[56,2.8,1.8],[60,4.3,1.7],[64,4.5,1.35],[66.5,3.9,.8],[67,.3,.2]],p=15*h,A=c(18.3,139,0),T=c(Math.sin(p),-Math.cos(p),0),E=c(Math.cos(p),Math.sin(p),0),v=c(0,0,1),I=C=>A.clone().addScaledVector(T,C),z=[[3,10,0,2.9,3.6],[8,10,0,3,3.4],[15,10,-.3,2.9,3.2],[26,10,-.8,4,4.4],[36,10,-1,5.1,5.7],[44,9.9,-.3,4.6,5],[49,9.8,0,4.7,5.2],[54,9.7,0,4.9,5.3],[62,9.5,0,5.9,6.3],[75,9.2,0,7.3,8],[84,8.8,0,8,8.8],[91,8.4,0,7.8,8.6],[94,8,0,5,6]],U=C=>{let B=m(z,C);return c(B[1],C,B[2])},G=[[-6,.4,2],[-5,2.6,5],[-3,3.5,8],[0,3.8,9.4],[4,4,7.8],[8,4.6,5.6],[12,5,3.9],[14,4.7,2.8],[15,2.5,1.5]],D=163.5,O=7.7,P=11.5,Q=9.7,se=2.5,ne=C=>Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(C-D)/P),se)),1/se),Me=[[58,3.3,69.5,7.2,1.25],[65,2.9,73,3.4,.95],[65.5,1,74.5,1.1,1],[65.5,-.9,73.8,-1.1,.95],[65,-2.8,71.5,-3.4,.85]],Te=C=>{let B=Me[C];return[I(B[0]).addScaledVector(E,B[1]),I(B[2]).addScaledVector(E,B[3]),B[4]]},J=[[-3,1.4,6],[-.6,.9,5.8],[1.1,.85,5],[2.6,.8,4.3],[4,.75,3.5]],He=C=>{let[B,X,ae]=J[C];return[c(10+B,X+.3,13),c(10+B*1.08,X+.2,13+ae),X]},_e=(C,B)=>({p:C,c:B}),we=(C,B,X)=>{let[,ae,me,Ee]=m(y,C),he=Math.min(Math.abs(B)/ae,.985),Be=(X?me:-Ee)*Math.pow(1-Math.pow(he,2.4),1/2.4);return _e(c(Math.min(B,ae*.985),C,Be),c(B*.6,C,0))},le=(C,B)=>we(C,B,!0),ue=(C,B)=>we(C,B,!1),Ce=(C,B)=>_e(x(C,B*h),c(0,C,0)),V=(C,B)=>_e(F(C,B*h),I(C)),ie=(C,B,X)=>{let[,ae,me]=m(g,C),Ee=Math.min(Math.abs(B)/ae,.96),he=I(C).addScaledVector(E,B).addScaledVector(v,X*me*Math.pow(1-Math.pow(Ee,2.3),1/2.3));return _e(he,I(C).addScaledVector(E,B))},re=(C,B,X)=>Oe(Te(C),B,X*h,E),K=(C,B)=>_e(q(C,B*h),U(C)),te=(C,B)=>_e(R(C,B*h),c(10,m(G,C)[2]/2,C)),S=(C,B,X)=>Oe(He(C),B,X*h,c(1,0,0)),_=(C,B)=>{let X=ne(B),ae=Math.min(Math.abs(C)/(O*X),.98);return _e(c(C,B,Q*X*Math.sqrt(1-ae*ae)),c(0,B,0))},H=(C,B)=>_e(pe(C,B*h),c(0,Math.min(C,170),0)),Y=(C,B)=>_e(fe(C,B*h),c(0,C,-.8)),ee=(C,B)=>{let X=(35+15*B)*h,ae=u(Math.cos(X),2/se),me=u(Math.sin(X),2/se),Ee=Math.min(C,O*Math.abs(ae)*.95),he=Math.sqrt(Math.max(0,ae*ae-(Ee/O)**2));return _e(c(Ee,D+P*me,Q*he*d(ae)),c(0,D,0))},ge={LU:["Lung","#3d7fd9"],LI:["Large Intestine","#d98a1f"],ST:["Stomach","#b8860b"],SP:["Spleen","#a8662b"],HT:["Heart","#d6455d"],SI:["Small Intestine","#e06a3b"],BL:["Bladder","#2f6fb0"],KI:["Kidney","#4756b8"],PC:["Pericardium","#b0437f"],SJ:["San Jiao","#8a5cc7"],GB:["Gallbladder","#3f8f4a"],LR:["Liver","#5f8a2a"],GV:["Governing Vessel","#c23b3b"],CV:["Conception Vessel","#0f8a8a"],EX:["Extra","#7a7a7a"]},ve=C=>56-2.17*C,Ae=C=>C.map(B=>()=>B),L={};L.LU=[le(138,14),le(141,14),V(15,55),V(17.5,55),V(30,35),V(ve(7),50),V(ve(1.5),85),V(ve(1),62),V(ve(0),55),ie(60.5,3.9,1),re(0,.9,90)],L.LI=[re(1,.9,100),re(1,.1,100),ie(62.8,3.5,-1),ie(60.5,3.4,-1),V(56,112),V(ve(3),115),V(ve(5),115),V(38.7,115),V(36.5,112),V(34.3,110),V(30,100),V(27.5,110),V(22.7,108),V(13,100),V(1.5,65),ue(144.8,13.5),Y(148,70),Y(150.5,62),_(.9,156.4),_(1.8,158)],L.ST=[_(3,161.9),_(3,160.7),_(3,157.7),_(2.9,155),_(4.3,154),H(156,60),H(160,74),H(170.5,52),Y(149,35),Y(146,30),le(142.5,4),le(143,10),le(140.5,10),le(137.5,10),le(134.5,10),le(132,10),le(129,10),le(125.5,10),le(120.6,5),le(118,5),le(115.4,5),le(112.8,5),le(110.2,5),le(107.6,5),le(105,5),le(101.8,5),le(98.6,5),le(95.4,5),le(92.2,5),le(89,5),K(84,18),K(66,35),K(59.5,35),K(57.3,38),K(49,30),K(41.2,30),K(33.4,30),K(28.2,30),K(25.6,32),K(28.2,48),K(8,5),te(5,8),te(10.5,12),S(1,.1,35),S(1,.85,70)],L.SP=[S(0,.85,-60),S(0,.15,-90),te(11,-75),te(7,-75),te(2.5,-60),K(15.8,-75),K(23.6,-75),K(35.5,-75),K(43.5,-72),K(57.3,-42),K(70,-52),le(89,9),le(91,10),le(101,10),le(105,10),le(112.8,10),le(125.5,15),le(129,14.8),le(132.5,14.8),le(136,14.8),Ce(122,90)],L.HT=[V(8,-90),V(22.7,-65),V(30,-65),V(ve(1.5),-48),V(ve(1),-48),V(ve(.5),-48),V(ve(0),-48),ie(62,-1.8,1),re(4,.9,80)],L.SI=[re(4,.9,-100),re(4,.1,-90),ie(63.5,-4.2,-1),ie(58,-3,-1),V(56,-115),V(ve(1),-140),V(ve(5),-110),V(30,-125),ue(133,16),ue(142,16),ue(137,11),ue(142.3,11),ue(142.7,7.5),ue(145,7.6),ue(147,5),Y(150,100),Y(152.3,78),_(4.7,158.5),H(161,82)];let M=[145,142.7,140.3,137.8,135.3,132.8,130.2,125,122.2,119.4,116.4,113.3,110,106.7,103.3,100,97.5,95,92.5,90],j=[142.7,140.3,137.8,135.3,132.8,130.2,125,122.2,119.4,116.4,113.3,110,95,90];L.BL=[_(1.3,163),_(1.5,165.4),ee(1.1,.5),ee(1.9,.5),ee(1.9,1),ee(1.9,2.5),ee(1.9,4),ee(1.9,5.5),ee(1.6,9.5),H(156,158),...M.map(C=>ue(C,3.8)),ue(97,2.2),ue(94.5,2),ue(92,1.9),ue(89.5,1.8),ue(86,1.4),K(81,180),K(67,180),K(51,145),K(49,145),K(49,180),...j.map(C=>ue(C,7.6)),K(44,180),K(36,180),K(28.2,180),K(25,152),K(14.8,145),K(7.5,135),te(-3.5,105),te(0,92),te(2.5,100),te(7,105),te(11.5,105),S(4,.1,90),S(4,.85,85)],L.KI=[te(9,180),te(5,-95),K(8,-135),K(6.5,-130),te(-3,-80),te(0,-75),K(13.2,-125),K(13.2,-100),K(21,-115),K(49,-130),...[89,92.2,95.4,98.6,101.8,105,110.2,112.8,115.4,118,120.6].map(C=>le(C,1.3)),...[125.5,129,132,134.5,137.5,140.5].map(C=>le(C,5))],L.PC=[le(129,12.3),V(13,5),V(30,-18),V(ve(5),0),V(ve(3),0),V(ve(2),0),V(ve(0),0),ie(61.5,0,1),re(2,.98,0)],L.SJ=[re(3,.9,-100),ie(65.3,-1.9,-1),ie(62.5,-1.9,-1),V(56,-170),V(ve(2),180),V(ve(3),180),V(ve(3),-155),V(ve(4),180),V(ve(7),180),V(27.6,180),V(25,180),V(19,170),V(12,150),V(2,128),ue(145,10),Y(152,125),H(158,108),H(161,113),H(164.3,112),H(167,96),H(163,80),H(165,72),_(4.8,165.3)],L.GB=[_(4.8,163.2),H(159.3,80),H(165,68),H(170,62),H(168.5,66),H(167.2,70),H(165.5,76),H(167.5,92),H(168,106),H(166,126),H(162,128),H(157.5,120),ee(3.8,.5),_(3,167.8),ee(2.9,.5),ee(2.9,2),ee(2.9,3),ee(2.9,4.5),ee(2.9,9.5),H(156.5,142),ue(147,9.5),Ce(128,80),Ce(127,62),le(122,10),Ce(114,115),Ce(105,92),le(97,12.5),le(95,13.8),Ce(93,70),Ce(88,125),K(64,90),K(59.8,90),K(52,95),K(43,68),K(25.2,115),K(25.2,80),K(20,80),K(17.4,80),K(14.8,90),te(2,60),te(8.5,45),te(10.5,45),S(3,.1,45),S(3,.85,80)],L.LR=[S(0,.85,60),S(0,.12,75),te(10,-20),te(1.5,-38),K(21,-62),K(26,-62),K(43,-98),K(49,-95),K(57,-75),K(76,-45),K(80,-38),le(89,6.3),Ce(113,68),le(125.5,10)],L.GV=[ue(85,0),ue(89,0),ue(103.3,0),ue(110,0),ue(113.3,0),ue(119.4,0),ue(122.2,0),ue(125,0),ue(130.2,0),ue(132.8,0),ue(135.3,0),ue(140.3,0),ue(145,0),ue(147,0),H(156,180),H(158.5,180),ee(0,9.5),ee(0,8),ee(0,6.5),ee(0,5),ee(0,3.5),ee(0,2),ee(0,1),ee(0,.5),_(0,159),_(0,156.4),_(0,155.7),_(0,155.2)],L.CV=[ue(84,0),...[89,92.2,95.4,98.6,101.1,102.4,105,107.6,110.2,112.8,115.4,118,120.6,123.2,126,129,132,134.5,137.5,140,142.5].map(C=>le(C,0)),Y(150,0),_(0,153.8)];let ce={YINTANG:["Yintang",_(0,165.3),!0],TAIYANG:["Taiyang",H(164,60)],ANMIAN:["Anmian",H(157,118)],DINGCHUAN:["Dingchuan",ue(147,1.4)]},W={LU:"LU",LI:"LI",ST:"ST",SP:"SP",HT:"HT",HE:"HT",H:"HT",SI:"SI",BL:"BL",UB:"BL",KI:"KI",KD:"KI",K:"KI",PC:"PC",P:"PC",PE:"PC",SJ:"SJ",TE:"SJ",TH:"SJ",TB:"SJ",GB:"GB",LR:"LR",LV:"LR",LIV:"LR",GV:"GV",DU:"GV",CV:"CV",REN:"CV",RN:"CV"},xe={};`#LU
\u4E2D\u5E9C|Zh\u014Dngf\u01D4|\u4E2D\u5E9C|Ch\u016Bfu|Central Treasury
\u4E91\u95E8|Y\xFAnm\xE9n|\u96F2\u9580|Unmon|Cloud Gate
\u5929\u5E9C|Ti\u0101nf\u01D4|\u5929\u5E9C|Tenpu|Celestial Storehouse
\u4FA0\u767D|Xi\xE1b\xE1i|\u4FE0\u767D|Ky\u014Dhaku|Guarding White
\u5C3A\u6CFD|Ch\u01D0z\xE9|\u5C3A\u6CA2|Shakutaku|Cubit Marsh
\u5B54\u6700|K\u01D2ngzu\xEC|\u5B54\u6700|K\u014Dsai|Collection Hole
\u5217\u7F3A|Li\xE8qu\u0113|\u5217\u6B20|Rekketsu|Broken Sequence
\u7ECF\u6E20|J\u012Bngq\xFA|\u7D4C\u6E20|Keikyo|Channel Ditch
\u592A\u6E0A|T\xE0iyu\u0101n|\u592A\u6DF5|Taien|Great Abyss
\u9C7C\u9645|Y\xFAj\xEC|\u9B5A\u969B|Gyosai|Fish Border
\u5C11\u5546|Sh\xE0osh\u0101ng|\u5C11\u5546|Sh\u014Dsh\u014D|Lesser Shang
#LI
\u5546\u9633|Sh\u0101ngy\xE1ng|\u5546\u967D|Sh\u014Dy\u014D|Shang Yang
\u4E8C\u95F4|\xC8rji\u0101n|\u4E8C\u9593|Jikan|Second Space
\u4E09\u95F4|S\u0101nji\u0101n|\u4E09\u9593|Sankan|Third Space
\u5408\u8C37|H\xE9g\u01D4|\u5408\u8C37|G\u014Dkoku|Joining Valley
\u9633\u6EAA|Y\xE1ngx\u012B|\u967D\u6E13|Y\u014Dkei|Yang Stream
\u504F\u5386|Pi\u0101nl\xEC|\u504F\u6B74|Henreki|Veering Passage
\u6E29\u6E9C|W\u0113nli\u016B|\u6E29\u6E9C|Onru|Warm Flow
\u4E0B\u5EC9|Xi\xE0li\xE1n|\u4E0B\u5EC9|Geren|Lower Ridge
\u4E0A\u5EC9|Sh\xE0ngli\xE1n|\u4E0A\u5EC9|J\u014Dren|Upper Ridge
\u624B\u4E09\u91CC|Sh\u01D2us\u0101nl\u01D0|\u624B\u4E09\u91CC|Te-sanri|Arm Three Li
\u66F2\u6C60|Q\u016Bch\xED|\u66F2\u6C60|Kyokuchi|Pool at the Bend
\u8098\u9ACE|Zh\u01D2uli\xE1o|\u8098\u9ACE|Ch\u016Bry\u014D|Elbow Bone Hole
\u624B\u4E94\u91CC|Sh\u01D2uw\u01D4l\u01D0|\u624B\u4E94\u91CC|Te-gori|Arm Five Li
\u81C2\u81D1|B\xECn\xE0o|\u81C2\u81D1|Hiju|Upper Arm
\u80A9\u9AC3|Ji\u0101ny\xFA|\u80A9\u9AC3|Keng\u016B|Shoulder Bone
\u5DE8\u9AA8|J\xF9g\u01D4|\u5DE8\u9AA8|Kokotsu|Great Bone
\u5929\u9F0E|Ti\u0101nd\u01D0ng|\u5929\u9F0E|Tentei|Celestial Tripod
\u6276\u7A81|F\xFAt\u016B|\u6276\u7A81|Futotsu|Protuberance Assistant
\u53E3\u79BE\u9ACE|K\u01D2uh\xE9li\xE1o|\u79BE\u9ACE|Kary\u014D|Grain Bone Hole
\u8FCE\u9999|Y\xEDngxi\u0101ng|\u8FCE\u9999|Geik\u014D|Welcome Fragrance
#ST
\u627F\u6CE3|Ch\xE9ngq\xEC|\u627F\u6CE3|Sh\u014Dky\u016B|Tear Container
\u56DB\u767D|S\xECb\xE1i|\u56DB\u767D|Shihaku|Four Whites
\u5DE8\u9ACE|J\xF9li\xE1o|\u5DE8\u9ACE|Kory\u014D|Great Bone Hole
\u5730\u4ED3|D\xECc\u0101ng|\u5730\u5009|Chis\u014D|Earth Granary
\u5927\u8FCE|D\xE0y\xEDng|\u5927\u8FCE|Daigei|Great Reception
\u988A\u8F66|Ji\xE1ch\u0113|\u982C\u8ECA|Ky\u014Dsha|Jaw Bone
\u4E0B\u5173|Xi\xE0gu\u0101n|\u4E0B\u95A2|Gekan|Below the Joint
\u5934\u7EF4|T\xF3uw\xE9i|\u982D\u7DAD|Zui|Head Corner
\u4EBA\u8FCE|R\xE9ny\xEDng|\u4EBA\u8FCE|Jingei|Man's Prognosis
\u6C34\u7A81|Shu\u01D0t\u016B|\u6C34\u7A81|Suitotsu|Water Prominence
\u6C14\u820D|Q\xECsh\xE8|\u6C17\u820E|Kisha|Qi Abode
\u7F3A\u76C6|Qu\u0113p\xE9n|\u6B20\u76C6|Ketsubon|Empty Basin
\u6C14\u6237|Q\xECh\xF9|\u6C17\u6238|Kiko|Qi Door
\u5E93\u623F|K\xF9f\xE1ng|\u5EAB\u623F|Kob\u014D|Storeroom
\u5C4B\u7FF3|W\u016By\xEC|\u5C4B\u7FF3|Okuei|Roof Screen
\u81BA\u7A97|Y\u012Bngchu\u0101ng|\u81BA\u7A93|Y\u014Ds\u014D|Breast Window
\u4E73\u4E2D|R\u01D4zh\u014Dng|\u4E73\u4E2D|Ny\u016Bch\u016B|Breast Center
\u4E73\u6839|R\u01D4g\u0113n|\u4E73\u6839|Ny\u016Bkon|Breast Root
\u4E0D\u5BB9|B\xF9r\xF3ng|\u4E0D\u5BB9|Fuy\u014D|Not Contained
\u627F\u6EE1|Ch\xE9ngm\u01CEn|\u627F\u6E80|Sh\u014Dman|Assuming Fullness
\u6881\u95E8|Li\xE1ngm\xE9n|\u6881\u9580|Ry\u014Dmon|Beam Gate
\u5173\u95E8|Gu\u0101nm\xE9n|\u95A2\u9580|Kanmon|Pass Gate
\u592A\u4E59|T\xE0iy\u01D0|\u592A\u4E59|Taiitsu|Supreme Unity
\u6ED1\u8089\u95E8|Hu\xE1r\xF2um\xE9n|\u6ED1\u8089\u9580|Katsunikumon|Slippery Flesh Gate
\u5929\u67A2|Ti\u0101nsh\u016B|\u5929\u67A2|Tens\u016B|Celestial Pivot
\u5916\u9675|W\xE0il\xEDng|\u5916\u9675|Gairy\u014D|Outer Mound
\u5927\u5DE8|D\xE0j\xF9|\u5927\u5DE8|Daiko|Great Gigantic
\u6C34\u9053|Shu\u01D0d\xE0o|\u6C34\u9053|Suid\u014D|Waterway
\u5F52\u6765|Gu\u012Bl\xE1i|\u5E30\u6765|Kirai|Return
\u6C14\u51B2|Q\xECch\u014Dng|\u6C17\u885D|Kish\u014D|Surging Qi
\u9AC0\u5173|B\xECgu\u0101n|\u9AC0\u95A2|Hikan|Thigh Joint
\u4F0F\u5154|F\xFAt\xF9|\u4F0F\u514E|Fukuto|Crouching Rabbit
\u9634\u5E02|Y\u012Bnsh\xEC|\u9670\u5E02|Inshi|Yin Market
\u6881\u4E18|Li\xE1ngqi\u016B|\u6881\u4E18|Ry\u014Dky\u016B|Beam Hill
\u728A\u9F3B|D\xFAb\xED|\u72A2\u9F3B|Tokubi|Calf's Nose
\u8DB3\u4E09\u91CC|Z\xFAs\u0101nl\u01D0|\u8DB3\u4E09\u91CC|Ashi-sanri|Leg Three Li
\u4E0A\u5DE8\u865A|Sh\xE0ngj\xF9x\u016B|\u4E0A\u5DE8\u865A|J\u014Dkokyo|Upper Great Hollow
\u6761\u53E3|Ti\xE1ok\u01D2u|\u6761\u53E3|J\u014Dk\u014D|Line Opening
\u4E0B\u5DE8\u865A|Xi\xE0j\xF9x\u016B|\u4E0B\u5DE8\u865A|Gekokyo|Lower Great Hollow
\u4E30\u9686|F\u0113ngl\xF3ng|\u8C4A\u9686|H\u014Dry\u016B|Abundant Bulge
\u89E3\u6EAA|Ji\u011Bx\u012B|\u89E3\u6E13|Kaikei|Ravine Divide
\u51B2\u9633|Ch\u014Dngy\xE1ng|\u885D\u967D|Sh\u014Dy\u014D|Surging Yang
\u9677\u8C37|Xi\xE0ng\u01D4|\u9665\u8C37|Kankoku|Sunken Valley
\u5185\u5EAD|N\xE8it\xEDng|\u5185\u5EAD|Naitei|Inner Court
\u5389\u5151|L\xECdu\xEC|\u53B2\u514C|Reida|Strict Exchange
#SP
\u9690\u767D|Y\u01D0nb\xE1i|\u96A0\u767D|Inpaku|Hidden White
\u5927\u90FD|D\xE0d\u016B|\u5927\u90FD|Daito|Great Metropolis
\u592A\u767D|T\xE0ib\xE1i|\u592A\u767D|Taihaku|Supreme White
\u516C\u5B59|G\u014Dngs\u016Bn|\u516C\u5B6B|K\u014Dson|Grandfather Grandson
\u5546\u4E18|Sh\u0101ngqi\u016B|\u5546\u4E18|Sh\u014Dky\u016B|Shang Hill
\u4E09\u9634\u4EA4|S\u0101ny\u012Bnji\u0101o|\u4E09\u9670\u4EA4|San'ink\u014D|Three Yin Intersection
\u6F0F\u8C37|L\xF2ug\u01D4|\u6F0F\u8C37|R\u014Dkoku|Leaking Valley
\u5730\u673A|D\xECj\u012B|\u5730\u6A5F|Chiki|Earth Pivot
\u9634\u9675\u6CC9|Y\u012Bnl\xEDngqu\xE1n|\u9670\u9675\u6CC9|Inry\u014Dsen|Yin Mound Spring
\u8840\u6D77|Xu\xE8h\u01CEi|\u8840\u6D77|Kekkai|Sea of Blood
\u7B95\u95E8|J\u012Bm\xE9n|\u7B95\u9580|Kimon|Winnower Gate
\u51B2\u95E8|Ch\u014Dngm\xE9n|\u885D\u9580|Sh\u014Dmon|Surging Gate
\u5E9C\u820D|F\u01D4sh\xE8|\u5E9C\u820E|Fusha|Bowel Abode
\u8179\u7ED3|F\xF9ji\xE9|\u8179\u7D50|Fukketsu|Abdominal Bind
\u5927\u6A2A|D\xE0h\xE9ng|\u5927\u6A2A|Dai\u014D|Great Horizontal
\u8179\u54C0|F\xF9'\u0101i|\u8179\u54C0|Fukuai|Abdominal Lament
\u98DF\u7AA6|Sh\xEDd\xF2u|\u98DF\u7AC7|Shokutoku|Food Hole
\u5929\u6EAA|Ti\u0101nx\u012B|\u5929\u6E13|Tenkei|Celestial Ravine
\u80F8\u4E61|Xi\u014Dngxi\u0101ng|\u80F8\u90F7|Ky\u014Dky\u014D|Chest Village
\u5468\u8363|Zh\u014Dur\xF3ng|\u5468\u6804|Sh\u016Bei|All-round Flourishing
\u5927\u5305|D\xE0b\u0101o|\u5927\u5305|Daih\u014D|Great Embracement
#HT
\u6781\u6CC9|J\xEDqu\xE1n|\u6975\u6CC9|Kyokusen|Highest Spring
\u9752\u7075|Q\u012Bngl\xEDng|\u9752\u970A|Seirei|Green Spirit
\u5C11\u6D77|Sh\xE0oh\u01CEi|\u5C11\u6D77|Sh\u014Dkai|Lesser Sea
\u7075\u9053|L\xEDngd\xE0o|\u970A\u9053|Reid\u014D|Spirit Path
\u901A\u91CC|T\u014Dngl\u01D0|\u901A\u91CC|Ts\u016Bri|Connecting Li
\u9634\u90C4|Y\u012Bnx\xEC|\u9670\u90C4|Ingeki|Yin Cleft
\u795E\u95E8|Sh\xE9nm\xE9n|\u795E\u9580|Shinmon|Spirit Gate
\u5C11\u5E9C|Sh\xE0of\u01D4|\u5C11\u5E9C|Sh\u014Dfu|Lesser Storehouse
\u5C11\u51B2|Sh\xE0och\u014Dng|\u5C11\u885D|Sh\u014Dsh\u014D|Lesser Surge
#SI
\u5C11\u6CFD|Sh\xE0oz\xE9|\u5C11\u6CA2|Sh\u014Dtaku|Lesser Marsh
\u524D\u8C37|Qi\xE1ng\u01D4|\u524D\u8C37|Zenkoku|Front Valley
\u540E\u6EAA|H\xF2ux\u012B|\u5F8C\u6E13|Gokei|Back Stream
\u8155\u9AA8|W\xE0ng\u01D4|\u8155\u9AA8|Wankotsu|Wrist Bone
\u9633\u8C37|Y\xE1ngg\u01D4|\u967D\u8C37|Y\u014Dkoku|Yang Valley
\u517B\u8001|Y\u01CEngl\u01CEo|\u990A\u8001|Y\u014Dr\u014D|Nursing the Aged
\u652F\u6B63|Zh\u012Bzh\xE8ng|\u652F\u6B63|Shisei|Branch to the Correct
\u5C0F\u6D77|Xi\u01CEoh\u01CEi|\u5C0F\u6D77|Sh\u014Dkai|Small Sea
\u80A9\u8D1E|Ji\u0101nzh\u0113n|\u80A9\u8C9E|Kentei|True Shoulder
\u81D1\u4FDE|N\xE0osh\u016B|\u81D1\u516A|Juyu|Upper Arm Point
\u5929\u5B97|Ti\u0101nz\u014Dng|\u5929\u5B97|Tens\u014D|Celestial Gathering
\u79C9\u98CE|B\u01D0ngf\u0113ng|\u79C9\u98A8|Heif\u016B|Grasping the Wind
\u66F2\u57A3|Q\u016Byu\xE1n|\u66F2\u57A3|Kyokuen|Crooked Wall
\u80A9\u5916\u4FDE|Ji\u0101nw\xE0ish\u016B|\u80A9\u5916\u516A|Kengaiyu|Outer Shoulder Point
\u80A9\u4E2D\u4FDE|Ji\u0101nzh\u014Dngsh\u016B|\u80A9\u4E2D\u516A|Kench\u016Byu|Central Shoulder Point
\u5929\u7A97|Ti\u0101nchu\u0101ng|\u5929\u7A93|Tens\u014D|Celestial Window
\u5929\u5BB9|Ti\u0101nr\xF3ng|\u5929\u5BB9|Ten'y\u014D|Celestial Countenance
\u98A7\u9ACE|Qu\xE1nli\xE1o|\u9874\u9ACE|Kenry\u014D|Cheek Bone Hole
\u542C\u5BAB|T\u012Bngg\u014Dng|\u8074\u5BAE|Ch\u014Dky\u016B|Auditory Palace
#BL
\u775B\u660E|J\u012Bngm\xEDng|\u775B\u660E|Seimei|Bright Eyes
\u6512\u7AF9|Cu\xE1nzh\xFA|\u6522\u7AF9|Sanchiku|Gathered Bamboo
\u7709\u51B2|M\xE9ich\u014Dng|\u7709\u885D|Bish\u014D|Eyebrow Surge
\u66F2\u5DEE|Q\u016Bch\u0101|\u66F2\u5DEE|Kyokusa|Deviating Turn
\u4E94\u5904|W\u01D4ch\xF9|\u4E94\u51E6|Gosho|Fifth Place
\u627F\u5149|Ch\xE9nggu\u0101ng|\u627F\u5149|Sh\u014Dk\u014D|Light Guard
\u901A\u5929|T\u014Dngti\u0101n|\u901A\u5929|Ts\u016Bten|Celestial Connection
\u7EDC\u5374|Lu\xF2qu\xE8|\u7D61\u5374|Rakkyaku|Declining Connection
\u7389\u6795|Y\xF9zh\u011Bn|\u7389\u6795|Gyokuchin|Jade Pillow
\u5929\u67F1|Ti\u0101nzh\xF9|\u5929\u67F1|Tench\u016B|Celestial Pillar
\u5927\u677C|D\xE0zh\xF9|\u5927\u677C|Daijo|Great Shuttle
\u98CE\u95E8|F\u0113ngm\xE9n|\u98A8\u9580|F\u016Bmon|Wind Gate
\u80BA\u4FDE|F\xE8ish\u016B|\u80BA\u516A|Haiyu|Lung Point
\u53A5\u9634\u4FDE|Ju\xE9y\u012Bnsh\u016B|\u53A5\u9670\u516A|Ketsuin'yu|Jueyin Point
\u5FC3\u4FDE|X\u012Bnsh\u016B|\u5FC3\u516A|Shin'yu|Heart Point
\u7763\u4FDE|D\u016Bsh\u016B|\u7763\u516A|Tokuyu|Governing Point
\u8188\u4FDE|G\xE9sh\u016B|\u8188\u516A|Kakuyu|Diaphragm Point
\u809D\u4FDE|G\u0101nsh\u016B|\u809D\u516A|Kan'yu|Liver Point
\u80C6\u4FDE|D\u01CEnsh\u016B|\u80C6\u516A|Tan'yu|Gallbladder Point
\u813E\u4FDE|P\xEDsh\u016B|\u813E\u516A|Hiyu|Spleen Point
\u80C3\u4FDE|W\xE8ish\u016B|\u80C3\u516A|Iyu|Stomach Point
\u4E09\u7126\u4FDE|S\u0101nji\u0101osh\u016B|\u4E09\u7126\u516A|Sansh\u014Dyu|San Jiao Point
\u80BE\u4FDE|Sh\xE8nsh\u016B|\u814E\u516A|Jin'yu|Kidney Point
\u6C14\u6D77\u4FDE|Q\xECh\u01CEish\u016B|\u6C17\u6D77\u516A|Kikaiyu|Sea of Qi Point
\u5927\u80A0\u4FDE|D\xE0ch\xE1ngsh\u016B|\u5927\u8178\u516A|Daich\u014Dyu|Large Intestine Point
\u5173\u5143\u4FDE|Gu\u0101nyu\xE1nsh\u016B|\u95A2\u5143\u516A|Kangen'yu|Origin Pass Point
\u5C0F\u80A0\u4FDE|Xi\u01CEoch\xE1ngsh\u016B|\u5C0F\u8178\u516A|Sh\u014Dch\u014Dyu|Small Intestine Point
\u8180\u80F1\u4FDE|P\xE1nggu\u0101ngsh\u016B|\u8180\u80F1\u516A|B\u014Dk\u014Dyu|Bladder Point
\u4E2D\u8182\u4FDE|Zh\u014Dngl\u01DAsh\u016B|\u4E2D\u8182\u516A|Ch\u016Bryoyu|Central Backbone Point
\u767D\u73AF\u4FDE|B\xE1ihu\xE1nsh\u016B|\u767D\u74B0\u516A|Hakkan'yu|White Ring Point
\u4E0A\u9ACE|Sh\xE0ngli\xE1o|\u4E0A\u9ACE|J\u014Dry\u014D|Upper Bone Hole
\u6B21\u9ACE|C\xECli\xE1o|\u6B21\u9ACE|Jiry\u014D|Second Bone Hole
\u4E2D\u9ACE|Zh\u014Dngli\xE1o|\u4E2D\u9ACE|Ch\u016Bry\u014D|Middle Bone Hole
\u4E0B\u9ACE|Xi\xE0li\xE1o|\u4E0B\u9ACE|Gery\u014D|Lower Bone Hole
\u4F1A\u9633|Hu\xECy\xE1ng|\u4F1A\u967D|Ey\u014D|Meeting of Yang
\u627F\u6276|Ch\xE9ngf\xFA|\u627F\u6276|Sh\u014Dfu|Hold and Support
\u6BB7\u95E8|Y\u012Bnm\xE9n|\u6BB7\u9580|Inmon|Gate of Abundance
\u6D6E\u90C4|F\xFAx\xEC|\u6D6E\u90C4|Fugeki|Superficial Cleft
\u59D4\u9633|W\u011Biy\xE1ng|\u59D4\u967D|Iy\u014D|Bend Yang
\u59D4\u4E2D|W\u011Bizh\u014Dng|\u59D4\u4E2D|Ich\u016B|Bend Middle
\u9644\u5206|F\xF9f\u0113n|\u9644\u5206|Fubun|Attached Branch
\u9B44\u6237|P\xF2h\xF9|\u9B44\u6238|Hakko|Po Door
\u818F\u8093|G\u0101ohu\u0101ng|\u818F\u8093|K\u014Dk\u014D|Vital Region Point
\u795E\u5802|Sh\xE9nt\xE1ng|\u795E\u5802|Shind\u014D|Spirit Hall
\u8B69\u8B46|Y\xECx\u01D0|\u8B69\u8B46|Iki|Yixi (sigh sound)
\u8188\u5173|G\xE9gu\u0101n|\u8188\u95A2|Kakukan|Diaphragm Pass
\u9B42\u95E8|H\xFAnm\xE9n|\u9B42\u9580|Konmon|Hun Gate
\u9633\u7EB2|Y\xE1ngg\u0101ng|\u967D\u7DB1|Y\u014Dk\u014D|Yang Headrope
\u610F\u820D|Y\xECsh\xE8|\u610F\u820E|Isha|Reflection Abode
\u80C3\u4ED3|W\xE8ic\u0101ng|\u80C3\u5009|Is\u014D|Stomach Granary
\u8093\u95E8|Hu\u0101ngm\xE9n|\u8093\u9580|K\u014Dmon|Huang Gate
\u5FD7\u5BA4|Zh\xECsh\xEC|\u5FD7\u5BA4|Shishitsu|Will Chamber
\u80DE\u8093|B\u0101ohu\u0101ng|\u80DE\u8093|H\u014Dk\u014D|Bladder Huang
\u79E9\u8FB9|Zh\xECbi\u0101n|\u79E9\u8FBA|Chippen|Sequential Limit
\u5408\u9633|H\xE9y\xE1ng|\u5408\u967D|G\u014Dy\u014D|Yang Union
\u627F\u7B4B|Ch\xE9ngj\u012Bn|\u627F\u7B4B|Sh\u014Dkin|Sinew Support
\u627F\u5C71|Ch\xE9ngsh\u0101n|\u627F\u5C71|Sh\u014Dzan|Mountain Support
\u98DE\u626C|F\u0113iy\xE1ng|\u98DB\u63DA|Hiy\u014D|Taking Flight
\u8DD7\u9633|F\u016By\xE1ng|\u8DD7\u967D|Fuy\u014D|Instep Yang
\u6606\u4ED1|K\u016Bnl\xFAn|\u5D11\u5D19|Konron|Kunlun Mountains
\u4EC6\u53C2|P\xFAc\u0101n|\u50D5\u53C2|Bokushin|Subservient Visitor
\u7533\u8109|Sh\u0113nm\xE0i|\u7533\u8108|Shinmyaku|Extending Vessel
\u91D1\u95E8|J\u012Bnm\xE9n|\u91D1\u9580|Kinmon|Metal Gate
\u4EAC\u9AA8|J\u012Bngg\u01D4|\u4EAC\u9AA8|Keikotsu|Capital Bone
\u675F\u9AA8|Sh\xF9g\u01D4|\u675F\u9AA8|Sokkotsu|Bundle Bone
\u8DB3\u901A\u8C37|Z\xFAt\u014Dngg\u01D4|\u8DB3\u901A\u8C37|Ashi-ts\u016Bkoku|Foot Valley Passage
\u81F3\u9634|Zh\xECy\u012Bn|\u81F3\u9670|Shiin|Reaching Yin
#KI
\u6D8C\u6CC9|Y\u01D2ngqu\xE1n|\u6E67\u6CC9|Y\u016Bsen|Gushing Spring
\u7136\u8C37|R\xE1ng\u01D4|\u7136\u8C37|Nenkoku|Blazing Valley
\u592A\u6EAA|T\xE0ix\u012B|\u592A\u6E13|Taikei|Great Ravine
\u5927\u949F|D\xE0zh\u014Dng|\u5927\u937E|Daish\u014D|Large Goblet
\u6C34\u6CC9|Shu\u01D0qu\xE1n|\u6C34\u6CC9|Suisen|Water Spring
\u7167\u6D77|Zh\xE0oh\u01CEi|\u7167\u6D77|Sh\u014Dkai|Shining Sea
\u590D\u6E9C|F\xF9li\u016B|\u5FA9\u6E9C|Fukury\u016B|Returning Current
\u4EA4\u4FE1|Ji\u0101ox\xECn|\u4EA4\u4FE1|K\u014Dshin|Intersection Reach
\u7B51\u5BBE|Zh\xF9b\u012Bn|\u7BC9\u8CD3|Chikuhin|Guest House
\u9634\u8C37|Y\u012Bng\u01D4|\u9670\u8C37|Inkoku|Yin Valley
\u6A2A\u9AA8|H\xE9ngg\u01D4|\u6A2A\u9AA8|\u014Ckotsu|Pubic Bone
\u5927\u8D6B|D\xE0h\xE8|\u5927\u8D6B|Daikaku|Great Manifestation
\u6C14\u7A74|Q\xECxu\xE9|\u6C17\u7A74|Kiketsu|Qi Point
\u56DB\u6EE1|S\xECm\u01CEn|\u56DB\u6E80|Shiman|Fourfold Fullness
\u4E2D\u6CE8|Zh\u014Dngzh\xF9|\u4E2D\u6CE8|Ch\u016Bch\u016B|Central Flow
\u8093\u4FDE|Hu\u0101ngsh\u016B|\u8093\u516A|K\u014Dyu|Huang Point
\u5546\u66F2|Sh\u0101ngq\u016B|\u5546\u66F2|Sh\u014Dkyoku|Shang Bend
\u77F3\u5173|Sh\xEDgu\u0101n|\u77F3\u95A2|Sekikan|Stone Pass
\u9634\u90FD|Y\u012Bnd\u016B|\u9670\u90FD|Into|Yin Metropolis
\u8179\u901A\u8C37|F\xF9t\u014Dngg\u01D4|\u8179\u901A\u8C37|Hara-ts\u016Bkoku|Abdomen Valley Passage
\u5E7D\u95E8|Y\u014Dum\xE9n|\u5E7D\u9580|Y\u016Bmon|Dark Gate
\u6B65\u5ECA|B\xF9l\xE1ng|\u6B69\u5ECA|Hor\u014D|Corridor Walk
\u795E\u5C01|Sh\xE9nf\u0113ng|\u795E\u5C01|Shinp\u014D|Spirit Seal
\u7075\u589F|L\xEDngx\u016B|\u970A\u589F|Reikyo|Spirit Ruins
\u795E\u85CF|Sh\xE9nc\xE1ng|\u795E\u8535|Shinz\u014D|Spirit Storehouse
\u5F67\u4E2D|Y\xF9zh\u014Dng|\u5F67\u4E2D|Wakuch\u016B|Lively Center
\u4FDE\u5E9C|Sh\u016Bf\u01D4|\u516A\u5E9C|Yufu|Point Mansion
#PC
\u5929\u6C60|Ti\u0101nch\xED|\u5929\u6C60|Tenchi|Celestial Pool
\u5929\u6CC9|Ti\u0101nqu\xE1n|\u5929\u6CC9|Tensen|Celestial Spring
\u66F2\u6CFD|Q\u016Bz\xE9|\u66F2\u6CA2|Kyokutaku|Marsh at the Bend
\u90C4\u95E8|X\xECm\xE9n|\u90C4\u9580|Gekimon|Cleft Gate
\u95F4\u4F7F|Ji\u0101nsh\u01D0|\u9593\u4F7F|Kanshi|Intermediary Courier
\u5185\u5173|N\xE8igu\u0101n|\u5185\u95A2|Naikan|Inner Pass
\u5927\u9675|D\xE0l\xEDng|\u5927\u9675|Dairy\u014D|Great Mound
\u52B3\u5BAB|L\xE1og\u014Dng|\u52B4\u5BAE|R\u014Dky\u016B|Palace of Toil
\u4E2D\u51B2|Zh\u014Dngch\u014Dng|\u4E2D\u885D|Ch\u016Bsh\u014D|Central Surge
#SJ
\u5173\u51B2|Gu\u0101nch\u014Dng|\u95A2\u885D|Kansh\u014D|Passage Surge
\u6DB2\u95E8|Y\xE8m\xE9n|\u6DB2\u9580|Ekimon|Humor Gate
\u4E2D\u6E1A|Zh\u014Dngzh\u01D4|\u4E2D\u6E1A|Ch\u016Bsho|Central Islet
\u9633\u6C60|Y\xE1ngch\xED|\u967D\u6C60|Y\u014Dchi|Yang Pool
\u5916\u5173|W\xE0igu\u0101n|\u5916\u95A2|Gaikan|Outer Pass
\u652F\u6C9F|Zh\u012Bg\u014Du|\u652F\u6E9D|Shik\u014D|Branch Ditch
\u4F1A\u5B97|Hu\xECz\u014Dng|\u4F1A\u5B97|Es\u014D|Convergence and Gathering
\u4E09\u9633\u7EDC|S\u0101ny\xE1nglu\xF2|\u4E09\u967D\u7D61|San'y\u014Draku|Three Yang Connection
\u56DB\u6E0E|S\xECd\xFA|\u56DB\u7006|Shitoku|Four Rivers
\u5929\u4E95|Ti\u0101nj\u01D0ng|\u5929\u4E95|Tensei|Celestial Well
\u6E05\u51B7\u6E0A|Q\u012Bngl\u011Bngyu\u0101n|\u6E05\u51B7\u6DF5|Seireien|Clear Cold Abyss
\u6D88\u6CFA|Xi\u0101olu\xF2|\u6D88\u6FFC|Sh\u014Dreki|Dispersing Riverbed
\u81D1\u4F1A|N\xE0ohu\xEC|\u81D1\u4F1A|Jue|Upper Arm Convergence
\u80A9\u9ACE|Ji\u0101nli\xE1o|\u80A9\u9ACE|Kenry\u014D|Shoulder Bone Hole
\u5929\u9ACE|Ti\u0101nli\xE1o|\u5929\u9ACE|Tenry\u014D|Celestial Bone Hole
\u5929\u7256|Ti\u0101ny\u01D2u|\u5929\u7256|Ten'y\u016B|Window of Heaven
\u7FF3\u98CE|Y\xECf\u0113ng|\u7FF3\u98A8|Eif\u016B|Wind Screen
\u761B\u8109|Ch\xECm\xE0i|\u7608\u8108|Keimyaku|Spasm Vessel
\u9885\u606F|L\xFAx\u012B|\u9871\u606F|Rosoku|Skull Rest
\u89D2\u5B59|Ji\u01CEos\u016Bn|\u89D2\u5B6B|Kakuson|Angle Vertex
\u8033\u95E8|\u011Arm\xE9n|\u8033\u9580|Jimon|Ear Gate
\u8033\u548C\u9ACE|\u011Arh\xE9li\xE1o|\u548C\u9ACE|Wary\u014D|Ear Harmony Bone Hole
\u4E1D\u7AF9\u7A7A|S\u012Bzh\xFAk\u014Dng|\u7CF8\u7AF9\u7A7A|Shichikuk\u016B|Silk Bamboo Hole
#GB
\u77B3\u5B50\u9ACE|T\xF3ngz\u01D0li\xE1o|\u77B3\u5B50\u9ACE|D\u014Dshiry\u014D|Pupil Bone Hole
\u542C\u4F1A|T\u012Bnghu\xEC|\u8074\u4F1A|Ch\u014De|Auditory Convergence
\u4E0A\u5173|Sh\xE0nggu\u0101n|\u4E0A\u95A2|J\u014Dkan|Above the Joint
\u9894\u538C|H\xE0ny\xE0n|\u9837\u53AD|Gan'en|Forehead Fullness
\u60AC\u9885|Xu\xE1nl\xFA|\u61F8\u9871|Kenro|Suspended Skull
\u60AC\u5398|Xu\xE1nl\xED|\u61F8\u91D0|Kenri|Suspended Tuft
\u66F2\u9B13|Q\u016Bb\xECn|\u66F2\u9B22|Kyokubin|Temporal Hairline Curve
\u7387\u8C37|Shu\xE0ig\u01D4|\u7387\u8C37|Sokkoku|Valley Lead
\u5929\u51B2|Ti\u0101nch\u014Dng|\u5929\u885D|Tensh\u014D|Celestial Surge
\u6D6E\u767D|F\xFAb\xE1i|\u6D6E\u767D|Fuhaku|Floating White
\u5934\u7A8D\u9634|T\xF3uqi\xE0oy\u012Bn|\u982D\u7AC5\u9670|Atama-ky\u014Din|Head Portal Yin
\u5B8C\u9AA8|W\xE1ng\u01D4|\u5B8C\u9AA8|Kankotsu|Mastoid Process
\u672C\u795E|B\u011Bnsh\xE9n|\u672C\u795E|Honjin|Root Spirit
\u9633\u767D|Y\xE1ngb\xE1i|\u967D\u767D|Y\u014Dhaku|Yang White
\u5934\u4E34\u6CE3|T\xF3ul\xEDnq\xEC|\u982D\u81E8\u6CE3|Atama-rinky\u016B|Head Overlooking Tears
\u76EE\u7A97|M\xF9chu\u0101ng|\u76EE\u7A93|Mokus\u014D|Window of the Eye
\u6B63\u8425|Zh\xE8ngy\xEDng|\u6B63\u55B6|Sh\u014Dei|Upright Construction
\u627F\u7075|Ch\xE9ngl\xEDng|\u627F\u970A|Sh\u014Drei|Spirit Support
\u8111\u7A7A|N\u01CEok\u014Dng|\u8133\u7A7A|N\u014Dk\u016B|Brain Hollow
\u98CE\u6C60|F\u0113ngch\xED|\u98A8\u6C60|F\u016Bchi|Wind Pool
\u80A9\u4E95|Ji\u0101nj\u01D0ng|\u80A9\u4E95|Kensei|Shoulder Well
\u6E0A\u814B|Yu\u0101ny\xE8|\u6DF5\u814B|En'eki|Armpit Abyss
\u8F84\u7B4B|Zh\xE9j\u012Bn|\u8F12\u7B4B|Ch\u014Dkin|Sinew Seat
\u65E5\u6708|R\xECyu\xE8|\u65E5\u6708|Jitsugetsu|Sun and Moon
\u4EAC\u95E8|J\u012Bngm\xE9n|\u4EAC\u9580|Keimon|Capital Gate
\u5E26\u8109|D\xE0im\xE0i|\u5E2F\u8108|Taimyaku|Girdling Vessel
\u4E94\u67A2|W\u01D4sh\u016B|\u4E94\u67A2|Gos\u016B|Fifth Pivot
\u7EF4\u9053|W\xE9id\xE0o|\u7DAD\u9053|Id\u014D|Linking Path
\u5C45\u9ACE|J\u016Bli\xE1o|\u5C45\u9ACE|Kyory\u014D|Squatting Bone Hole
\u73AF\u8DF3|Hu\xE1nti\xE0o|\u74B0\u8DF3|Kanch\u014D|Jumping Circle
\u98CE\u5E02|F\u0113ngsh\xEC|\u98A8\u5E02|F\u016Bshi|Wind Market
\u4E2D\u6E0E|Zh\u014Dngd\xFA|\u4E2D\u7006|Ch\u016Btoku|Central River
\u819D\u9633\u5173|X\u012By\xE1nggu\u0101n|\u819D\u967D\u95A2|Hiza-y\u014Dkan|Knee Yang Joint
\u9633\u9675\u6CC9|Y\xE1ngl\xEDngqu\xE1n|\u967D\u9675\u6CC9|Y\u014Dry\u014Dsen|Yang Mound Spring
\u9633\u4EA4|Y\xE1ngji\u0101o|\u967D\u4EA4|Y\u014Dk\u014D|Yang Intersection
\u5916\u4E18|W\xE0iqi\u016B|\u5916\u4E18|Gaiky\u016B|Outer Hill
\u5149\u660E|Gu\u0101ngm\xEDng|\u5149\u660E|K\u014Dmei|Bright Light
\u9633\u8F85|Y\xE1ngf\u01D4|\u967D\u8F14|Y\u014Dho|Yang Assistance
\u60AC\u949F|Xu\xE1nzh\u014Dng|\u61F8\u937E|Kensh\u014D|Suspended Bell
\u4E18\u589F|Qi\u016Bx\u016B|\u4E18\u589F|Ky\u016Bkyo|Hill Ruins
\u8DB3\u4E34\u6CE3|Z\xFAl\xEDnq\xEC|\u8DB3\u81E8\u6CE3|Ashi-rinky\u016B|Foot Overlooking Tears
\u5730\u4E94\u4F1A|D\xECw\u01D4hu\xEC|\u5730\u4E94\u4F1A|Chigoe|Earth Five Meetings
\u4FA0\u6EAA|Xi\xE1x\u012B|\u4FE0\u6E13|Ky\u014Dkei|Pinched Ravine
\u8DB3\u7A8D\u9634|Z\xFAqi\xE0oy\u012Bn|\u8DB3\u7AC5\u9670|Ashi-ky\u014Din|Foot Portal Yin
#LR
\u5927\u6566|D\xE0d\u016Bn|\u5927\u6566|Daiton|Large Mound
\u884C\u95F4|X\xEDngji\u0101n|\u884C\u9593|K\u014Dkan|Moving Between
\u592A\u51B2|T\xE0ich\u014Dng|\u592A\u885D|Taish\u014D|Great Surge
\u4E2D\u5C01|Zh\u014Dngf\u0113ng|\u4E2D\u5C01|Ch\u016Bh\u014D|Mound Center
\u8821\u6C9F|L\xEDg\u014Du|\u8821\u6E9D|Reik\u014D|Woodworm Canal
\u4E2D\u90FD|Zh\u014Dngd\u016B|\u4E2D\u90FD|Ch\u016Bto|Central Metropolis
\u819D\u5173|X\u012Bgu\u0101n|\u819D\u95A2|Shitsukan|Knee Joint
\u66F2\u6CC9|Q\u016Bqu\xE1n|\u66F2\u6CC9|Kyokusen|Spring at the Bend
\u9634\u5305|Y\u012Bnb\u0101o|\u9670\u5305|Inp\u014D|Yin Bladder
\u8DB3\u4E94\u91CC|Z\xFAw\u01D4l\u01D0|\u8DB3\u4E94\u91CC|Ashi-gori|Leg Five Li
\u9634\u5EC9|Y\u012Bnli\xE1n|\u9670\u5EC9|Inren|Yin Corner
\u6025\u8109|J\xEDm\xE0i|\u6025\u8108|Ky\u016Bmyaku|Urgent Pulse
\u7AE0\u95E8|Zh\u0101ngm\xE9n|\u7AE0\u9580|Sh\u014Dmon|Camphorwood Gate
\u671F\u95E8|Q\u012Bm\xE9n|\u671F\u9580|Kimon|Cycle Gate
#GV
\u957F\u5F3A|Ch\xE1ngqi\xE1ng|\u9577\u5F37|Ch\u014Dky\u014D|Long Strong
\u8170\u4FDE|Y\u0101osh\u016B|\u8170\u516A|Y\u014Dyu|Lumbar Point
\u8170\u9633\u5173|Y\u0101oy\xE1nggu\u0101n|\u8170\u967D\u95A2|Koshi-y\u014Dkan|Lumbar Yang Pass
\u547D\u95E8|M\xECngm\xE9n|\u547D\u9580|Meimon|Life Gate
\u60AC\u67A2|Xu\xE1nsh\u016B|\u61F8\u67A2|Kens\u016B|Suspended Pivot
\u810A\u4E2D|J\u01D0zh\u014Dng|\u810A\u4E2D|Sekich\u016B|Spinal Center
\u4E2D\u67A2|Zh\u014Dngsh\u016B|\u4E2D\u67A2|Ch\u016Bs\u016B|Central Pivot
\u7B4B\u7F29|J\u012Bnsu\u014D|\u7B4B\u7E2E|Kinshuku|Sinew Contraction
\u81F3\u9633|Zh\xECy\xE1ng|\u81F3\u967D|Shiy\u014D|Reaching Yang
\u7075\u53F0|L\xEDngt\xE1i|\u970A\u53F0|Reidai|Spirit Tower
\u795E\u9053|Sh\xE9nd\xE0o|\u795E\u9053|Shind\u014D|Spirit Path
\u8EAB\u67F1|Sh\u0113nzh\xF9|\u8EAB\u67F1|Shinch\u016B|Body Pillar
\u9676\u9053|T\xE1od\xE0o|\u9676\u9053|T\u014Dd\u014D|Kiln Path
\u5927\u690E|D\xE0zhu\u012B|\u5927\u690E|Daitsui|Great Hammer
\u54D1\u95E8|Y\u01CEm\xE9n|\u7602\u9580|Amon|Mute's Gate
\u98CE\u5E9C|F\u0113ngf\u01D4|\u98A8\u5E9C|F\u016Bfu|Wind Mansion
\u8111\u6237|N\u01CEoh\xF9|\u8133\u6238|N\u014Dko|Brain Door
\u5F3A\u95F4|Qi\xE1ngji\u0101n|\u5F37\u9593|Ky\u014Dkan|Unyielding Space
\u540E\u9876|H\xF2ud\u01D0ng|\u5F8C\u9802|Goch\u014D|Behind the Vertex
\u767E\u4F1A|B\u01CEihu\xEC|\u767E\u4F1A|Hyakue|Hundred Meetings
\u524D\u9876|Qi\xE1nd\u01D0ng|\u524D\u9802|Zench\u014D|Before the Vertex
\u56DF\u4F1A|X\xECnhu\xEC|\u9856\u4F1A|Shin'e|Fontanelle Meeting
\u4E0A\u661F|Sh\xE0ngx\u012Bng|\u4E0A\u661F|J\u014Dsei|Upper Star
\u795E\u5EAD|Sh\xE9nt\xEDng|\u795E\u5EAD|Shintei|Spirit Court
\u7D20\u9ACE|S\xF9li\xE1o|\u7D20\u9ACE|Sory\u014D|White Bone Hole
\u6C34\u6C9F|Shu\u01D0g\u014Du|\u6C34\u6E9D|Suik\u014D|Water Trough
\u5151\u7AEF|Du\xECdu\u0101n|\u514C\u7AEF|Datan|Extremity of the Mouth
\u9F88\u4EA4|Y\xEDnji\u0101o|\u9F66\u4EA4|Gink\u014D|Gum Intersection
#CV
\u4F1A\u9634|Hu\xECy\u012Bn|\u4F1A\u9670|Ein|Meeting of Yin
\u66F2\u9AA8|Q\u016Bg\u01D4|\u66F2\u9AA8|Kyokkotsu|Curved Bone
\u4E2D\u6781|Zh\u014Dngj\xED|\u4E2D\u6975|Ch\u016Bkyoku|Central Pole
\u5173\u5143|Gu\u0101nyu\xE1n|\u95A2\u5143|Kangen|Origin Pass
\u77F3\u95E8|Sh\xEDm\xE9n|\u77F3\u9580|Sekimon|Stone Gate
\u6C14\u6D77|Q\xECh\u01CEi|\u6C17\u6D77|Kikai|Sea of Qi
\u9634\u4EA4|Y\u012Bnji\u0101o|\u9670\u4EA4|Ink\u014D|Yin Intersection
\u795E\u9619|Sh\xE9nqu\xE8|\u795E\u95D5|Shinketsu|Spirit Gate Tower
\u6C34\u5206|Shu\u01D0f\u0113n|\u6C34\u5206|Suibun|Water Divide
\u4E0B\u8118|Xi\xE0w\u01CEn|\u4E0B\u8118|Gekan|Lower Stomach Duct
\u5EFA\u91CC|Ji\xE0nl\u01D0|\u5EFA\u91CC|Kenri|Interior Strengthening
\u4E2D\u8118|Zh\u014Dngw\u01CEn|\u4E2D\u8118|Ch\u016Bkan|Central Stomach Duct
\u4E0A\u8118|Sh\xE0ngw\u01CEn|\u4E0A\u8118|J\u014Dkan|Upper Stomach Duct
\u5DE8\u9619|J\xF9qu\xE8|\u5DE8\u95D5|Koketsu|Great Tower Gate
\u9E20\u5C3E|Ji\u016Bw\u011Bi|\u9CE9\u5C3E|Ky\u016Bbi|Turtledove Tail
\u4E2D\u5EAD|Zh\u014Dngt\xEDng|\u4E2D\u5EAD|Ch\u016Btei|Central Courtyard
\u81BB\u4E2D|D\xE0nzh\u014Dng|\u81BB\u4E2D|Danch\u016B|Chest Center
\u7389\u5802|Y\xF9t\xE1ng|\u7389\u5802|Gyokud\u014D|Jade Hall
\u7D2B\u5BAB|Z\u01D0g\u014Dng|\u7D2B\u5BAE|Shiky\u016B|Purple Palace
\u534E\u76D6|Hu\xE1g\xE0i|\u83EF\u84CB|Kagai|Florid Canopy
\u7487\u7391|Xu\xE1nj\u012B|\u7487\u74A3|Senki|Jade Pivot
\u5929\u7A81|Ti\u0101nt\u016B|\u5929\u7A81|Tentotsu|Celestial Chimney
\u5EC9\u6CC9|Li\xE1nqu\xE1n|\u5EC9\u6CC9|Rensen|Ridge Spring
\u627F\u6D46|Ch\xE9ngji\u0101ng|\u627F\u6F3F|Sh\u014Dsh\u014D|Sauce Receptacle
#EX
\u5370\u5802|Y\xECnt\xE1ng|\u5370\u5802|Ind\u014D|Hall of Impression
\u592A\u9633|T\xE0iy\xE1ng|\u592A\u967D|Taiy\u014D|Supreme Yang
\u5B89\u7720|\u0100nmi\xE1n|\u5B89\u7720|Anmin|Peaceful Sleep
\u5B9A\u5598|D\xECngchu\u01CEn|\u5B9A\u5598|Teizen|Calm Dyspnea`.split(`
`).reduce((C,B)=>{if(B[0]==="#")return xe[C=B.slice(1)]=[],C;let[X,ae,me,Ee,he]=B.split("|");return xe[C].push({zh:X,py:ae,ja:me,ro:Ee,en:he}),C},null);let De={Yintang:0,Taiyang:1,Anmian:2,Dingchuan:3},je=C=>{if(C in De)return xe.EX[De[C]];let B=C.match(/^([A-Z]+)(\d+)$/);return xe[B[1]][B[2]-1]},pt=r.getElementById("stage"),ke=r.getElementById("overlay");t=new Ze({antialias:!0,alpha:!0}),t.setPixelRatio(Math.min(devicePixelRatio,2)),pt.prepend(t.domElement);let it=new ui,et=new gt(30,1,1,3e3);it.add(new cr(16777215,6713454,.85));let pr=new ur(16777215,.35);pr.position.set(.5,.6,1),et.add(pr),it.add(et),i=new sr({color:13615796,side:vi}),n=new sn,it.add(n),jt(x,83,150,70,64),jt(fe,143,160,8,32),jt(pe,D-P,D+P,48,48),hn(0,159.3,8.6,1.15,2.5,1.5);for(let C of[1,-1]){let B=C<0;hn(C*7.7,161.3,-.8,.9,2.8,1.8),hn(C*3,163.4,8.2,1.2,.6,.45),jt(F,-3.5,67,80,32,B),jt(q,3,94,80,36,B),jt(R,-6,15,30,28,B),Me.forEach((X,ae)=>Wt(...Te(ae),B)),J.forEach((X,ae)=>Wt(...He(ae),B))}n.updateMatrixWorld(!0),s=new Ns(et,t.domElement),s.screenSpacePanning=!0,s.minDistance=25,s.maxDistance=800;let mr=()=>{let C=et.aspect,B=Math.tan(et.fov*h/2);return Math.max(100/B,52/(B*C))},Kt=new Ds,Si=C=>c(-C.x,C.y,C.z),Ti=!1,Ei="both",b=[],k=!0,N=null,Z="http://www.w3.org/2000/svg",oe=(C,B)=>{let X=document.createElementNS(Z,C);for(let ae in B)X.setAttribute(ae,B[ae]);return X},Fe=r.getElementById("input"),Le=r.getElementById("list");e!==void 0&&(Fe.value=e);let Re=document.createElement("canvas").getContext("2d");return o=new ResizeObserver(Lt),o.observe(pt),s.addEventListener("change",()=>k=!0),Fe.addEventListener("input",()=>{N=null,Pe()}),r.getElementById("sides").onclick=C=>{let B=C.target.closest("button");if(B){Ei=B.dataset.side;for(let X of B.parentNode.children)X.setAttribute("aria-pressed",X===B);Pe()}},r.getElementById("detail").onclick=C=>{let B=C.target.closest("button");if(B){Ti=B.dataset.full==="1";for(let X of B.parentNode.querySelectorAll("button"))X.setAttribute("aria-pressed",X===B);k=!0}},r.querySelectorAll("[data-view]").forEach(C=>C.onclick=()=>Nn(+C.dataset.view)),r.getElementById("reset").onclick=()=>{N=null,Nn(0)},Lt(),Nn(0),Pe(),(function C(){a=requestAnimationFrame(C),s.update(),k&&(k=!1,et.updateMatrixWorld(),t.render(it,et),Ge())})(),l}catch(c){throw l(),c}}function Kg(r,e={}){if(!(r instanceof HTMLElement))throw new TypeError("Expected an HTML element as the widget container.");if(e.points!==void 0&&typeof e.points!="string")throw new TypeError("points must be a string.");if(ja.has(r))throw new Error("A widget is already mounted in this container.");let t=Yc.get(r);if(!t){if(r.shadowRoot)throw new Error("The widget container already has a shadow root.");t=r.attachShadow({mode:"open"}),Yc.set(r,t)}t.innerHTML=Zg;let n;try{n=jg(t,e.points)}catch(s){t.replaceChildren();let o=document.createElement("p");throw o.setAttribute("role","alert"),o.textContent="Unable to start Acupoint Atlas: "+(s instanceof Error?s.message:String(s)),t.append(o),s}ja.add(r);let i=!1;return{destroy(){i||(i=!0,n(),t.replaceChildren(),ja.delete(r))}}}return $c($g);})();
