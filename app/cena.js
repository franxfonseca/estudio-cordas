var Cena=(()=>{var Wl=Object.defineProperty;var Sd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var Td=Object.prototype.hasOwnProperty;var Ad=(n,t)=>{for(var e in t)Wl(n,e,{get:t[e],enumerable:!0})},Ed=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of bd(t))!Td.call(n,s)&&s!==e&&Wl(n,s,{get:()=>t[s],enumerable:!(i=Sd(t,s))||i.enumerable});return n};var wd=n=>Ed(Wl({},"__esModule",{value:!0}),n);var fv={};Ad(fv,{botoesQuadro:()=>sv,cantosQuadro:()=>rv,celulas:()=>tv,comeca:()=>uv,escreveCase:()=>jx,escreveQuadro:()=>iv,gira:()=>Qx,liga:()=>av,lugares:()=>Gx,olha:()=>Kx,olhaDe:()=>ev,patch:()=>Mh,patches:()=>Ul,pega:()=>ov,quadros:()=>nv,vai:()=>$x});var Tu=0,Rc=1,Au=2;var fs=1,Eu=2,er=3,Xi=0,mn=1,In=2,ds=0,nr=1,Cc=2,Ic=3,Pc=4,wu=5;var ps=100,Ru=101,Cu=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Uu=203,Lc=204,Dc=205,Fu=206,Ou=207,Bu=208,zu=209,Vu=210,Gu=211,Hu=212,Wu=213,ku=214,Ka=0,Qa=1,ja=2,Gs=3,to=4,eo=5,no=6,io=7,No=0,Xu=1,qu=2,li=0,Nc=1,Uc=2,Fc=3,Oc=4,Bc=5,zc=6,Vc=7;var Gc=300,Ai=301,qi=302,sa=303,ra=304,Hs=1e3,ii=1001,so=1002,Pe=1003,Uo=1004;var Hc=1005;var je=1006,Yu=1007;var ms=1008;var Mn=1009,Wc=1010,kc=1011,ir=1012,Fo=1013,$n=1014,zn=1015,Pn=1016,Oo=1017,Bo=1018,gs=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,Kn=1023,ri=1026,ci=1027,Jc=1028,zo=1029,Yi=1030,Vo=1031;var Go=1033,aa=33776,oa=33777,la=33778,ca=33779,Ho=35840,Wo=35841,ko=35842,Xo=35843,qo=36196,Yo=37492,Zo=37496,Jo=37488,$o=37489,ha=37490,Ko=37491,Qo=37808,jo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,ua=36285,_l=36286;var Pr=2300,ro=2301,Ja=2302,_c=2303,xc=2400,vc=2401,yc=2402;var Zu=3200;var xl=0,Ju=1,Ei="",An="srgb",as="srgb-linear",Lr="linear",be="srgb";var $a=7680;var $u=519,Ku=512,Qu=513,ju=514,$c=515,tf=516,ef=517,Kc=518,Qc=519,nf=35044;var jc="300 es",Un=2e3,Ws=2001;function Rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cd.Float16Array=Float16Array);function Id(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sf(){let n=Dr("canvas");return n.style.display="block",n}var kh={},ks=null;function th(...n){let t="THREE."+n.shift();ks?ks("log",t,...n):console.log(t,...n)}function rf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=rf(n);let t="THREE."+n.shift();if(ks)ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=rf(n);let t="THREE."+n.shift();if(ks)ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function si(...n){let t=n.join(" ");t in kh||(kh[t]=!0,Xt(...n))}function af(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var of={[Ka]:Ka,[ja]:no,[to]:to,[Gs]:eo,[Qa]:Qa,[no]:ja,[io]:io,[eo]:Gs},ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,ao=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Pd(n,t){return(n%t+t)%t}function Xl(n,t,e){return(1-e)*n+e*t}function vl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==p||c!==m||h!==g){let u=l*p+c*m+h*g+f*v;u<0&&(p=-p,m=-m,g=-g,v=-v,u=-u);let d=1-o;if(u<.9995){let x=Math.acos(u),y=Math.sin(x);d=Math.sin(d*x)/y,o=Math.sin(o*x)/y,l=l*d+p*o,c=c*d+m*o,h=h*d+g*o,f=f*d+v*o}else{l=l*d+p*o,c=c*d+m*o,h=h*d+g*o,f=f*d+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*m-c*p,t[e+1]=l*g+h*p+c*f-o*m,t[e+2]=c*g+h*m+o*p-l*f,t[e+3]=h*g-o*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*m*g,this._y=c*m*f-p*h*g,this._z=c*h*g+p*m*f,this._w=c*h*f-p*m*g;break;case"YXZ":this._x=p*h*f+c*m*g,this._y=c*m*f-p*h*g,this._z=c*h*g-p*m*f,this._w=c*h*f+p*m*g;break;case"ZXY":this._x=p*h*f-c*m*g,this._y=c*m*f+p*h*g,this._z=c*h*g+p*m*f,this._w=c*h*f-p*m*g;break;case"ZYX":this._x=p*h*f-c*m*g,this._y=c*m*f+p*h*g,this._z=c*h*g-p*m*f,this._w=c*h*f+p*m*g;break;case"YZX":this._x=p*h*f+c*m*g,this._y=c*m*f+p*h*g,this._z=c*h*g-p*m*f,this._w=c*h*f-p*m*g;break;case"XZY":this._x=p*h*f-c*m*g,this._y=c*m*f-p*h*g,this._z=c*h*g+p*m*f,this._w=c*h*f+p*m*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new O,Xh=new oi,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],m=i[5],g=i[8],v=s[0],u=s[3],d=s[6],x=s[1],y=s[4],M=s[7],E=s[2],b=s[5],_=s[8];return r[0]=a*v+o*x+l*E,r[3]=a*u+o*y+l*b,r[6]=a*d+o*M+l*_,r[1]=c*v+h*x+f*E,r[4]=c*u+h*y+f*b,r[7]=c*d+h*M+f*_,r[2]=p*v+m*x+g*E,r[5]=p*u+m*y+g*b,r[8]=p*d+m*M+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=e*f+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Jt,qh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:t,whitePoint:i,transfer:Lr,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:be,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var oe=Nd();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=Dr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ud=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var Fd=0,Jl=new O,dn=class n extends ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=je,a=ms,o=Kn,l=Mn,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=sr(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Gc;dn.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],g=l[9],v=l[2],u=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+u)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,E=(d+1)/2,b=(h+p)/4,_=(f+v)/4,A=(g+u)/4;return y>M&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=_/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=A/r),this.set(i,s,r,e),this}let x=Math.sqrt((u-g)*(u-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(f-v)/x,this.z=(p-h)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends ai{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Nr=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,p,m,g,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,p,m,g,v,u)}set(t,e,i,s,r,a,o,l,c,h,f,p,m,g,v,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=m,d[7]=g,d[11]=v,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,m=l*f,g=c*h,v=c*f;e[0]=p+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,m=l*f,g=c*h,v=c*f;e[0]=p-v*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,m=a*f,g=o*h,v=o*f;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*f,e[8]=g*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+v,e[5]=a*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Di.crossVectors(i,bn),Di.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Di.crossVectors(i,bn)),Di.normalize(),Sa.crossVectors(bn,Di),s[0]=Di.x,s[4]=Sa.x,s[8]=bn.x,s[1]=Di.y,s[5]=Sa.y,s[9]=bn.y,s[2]=Di.z,s[6]=Sa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],m=i[13],g=i[2],v=i[6],u=i[10],d=i[14],x=i[3],y=i[7],M=i[11],E=i[15],b=s[0],_=s[4],A=s[8],w=s[12],R=s[1],I=s[5],N=s[9],L=s[13],B=s[2],z=s[6],Z=s[10],V=s[14],J=s[3],X=s[7],nt=s[11],ft=s[15];return r[0]=a*b+o*R+l*B+c*J,r[4]=a*_+o*I+l*z+c*X,r[8]=a*A+o*N+l*Z+c*nt,r[12]=a*w+o*L+l*V+c*ft,r[1]=h*b+f*R+p*B+m*J,r[5]=h*_+f*I+p*z+m*X,r[9]=h*A+f*N+p*Z+m*nt,r[13]=h*w+f*L+p*V+m*ft,r[2]=g*b+v*R+u*B+d*J,r[6]=g*_+v*I+u*z+d*X,r[10]=g*A+v*N+u*Z+d*nt,r[14]=g*w+v*L+u*V+d*ft,r[3]=x*b+y*R+M*B+E*J,r[7]=x*_+y*I+M*z+E*X,r[11]=x*A+y*N+M*Z+E*nt,r[15]=x*w+y*L+M*V+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],m=t[14],g=t[3],v=t[7],u=t[11],d=t[15],x=l*m-c*p,y=o*m-c*f,M=o*p-l*f,E=a*m-c*h,b=a*p-l*h,_=a*f-o*h;return e*(v*x-u*y+d*M)-i*(g*x-u*E+d*b)+s*(g*y-v*E+d*_)-r*(g*M-v*b+u*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],m=t[11],g=t[12],v=t[13],u=t[14],d=t[15],x=e*o-i*a,y=e*l-s*a,M=e*c-r*a,E=i*l-s*o,b=i*c-r*o,_=s*c-r*l,A=h*v-f*g,w=h*u-p*g,R=h*d-m*g,I=f*u-p*v,N=f*d-m*v,L=p*d-m*u,B=x*L-y*N+M*I+E*R-b*w+_*A;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return t[0]=(o*L-l*N+c*I)*z,t[1]=(s*N-i*L-r*I)*z,t[2]=(v*_-u*b+d*E)*z,t[3]=(p*b-f*_-m*E)*z,t[4]=(l*R-a*L-c*w)*z,t[5]=(e*L-s*R+r*w)*z,t[6]=(u*M-g*_-d*y)*z,t[7]=(h*_-p*M+m*y)*z,t[8]=(a*N-o*R+c*A)*z,t[9]=(i*R-e*N-r*A)*z,t[10]=(g*b-v*M+d*x)*z,t[11]=(f*M-h*b-m*x)*z,t[12]=(o*w-a*I-l*A)*z,t[13]=(e*I-i*w+s*A)*z,t[14]=(v*y-g*E-u*x)*z,t[15]=(h*E-f*y+p*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,m=r*h,g=r*f,v=a*h,u=a*f,d=o*f,x=l*c,y=l*h,M=l*f,E=i.x,b=i.y,_=i.z;return s[0]=(1-(v+d))*E,s[1]=(m+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(p+d))*b,s[6]=(u+x)*b,s[7]=0,s[8]=(g+y)*_,s[9]=(u-x)*_,s[10]=(1-(p+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Un)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ws)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Un)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ws)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new O,kn=new Ie,Od=new O(0,0,0),Bd=new O(1,1,1),Di=new O,Sa=new O,bn=new O,Zh=new Ie,Jh=new oi,Si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zd=0,$h=new O,Cs=new oi,gi=new Ie,ba=new O,Tr=new O,Vd=new O,Gd=new oi,Kh=new O(1,0,0),Qh=new O(0,1,0),jh=new O(0,0,1),tu={type:"added"},Hd={type:"removed"},Is={type:"childadded",child:null},$l={type:"childremoved",child:null},Kl=!0,Ql=!0,wn=class n extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Si,i=new oi,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Jt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return $h.copy(t).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Tr,ba,this.up):gi.lookAt(ba,Tr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(gi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Is.child=t,this.dispatchEvent(Is),Is.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};wn.DEFAULT_UP=new O(0,1,0);var vn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,i),d=this._getHandJoint(c,v);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function jl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Pd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return oe.workingToColorSpace(on.copy(this),t),Math.round(ie(on.r*255,0,255))*65536+Math.round(ie(on.g*255,0,255))*256+Math.round(ie(on.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=An){oe.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(ts),Xn.s===0&&(Xn.h=ts.h),ts.s===0&&(ts.h=Xn.h);let i=Xl(Xn.h,ts.h,e),s=Xl(Xn.s,ts.s,e),r=Xl(Xn.l,ts.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new le;le.NAMES=lf;var os=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new O,_i=new O,tc=new O,xi=new O,Ps=new O,Ls=new O,eu=new O,ec=new O,nc=new O,ic=new O,sc=new Le,rc=new Le,ac=new Le,Ur=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),_i.subVectors(i,e),tc.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(_i),l=qn.dot(tc),c=_i.dot(_i),h=_i.dot(tc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,i),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),_i.subVectors(t,e),qn.cross(_i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,i),Ls.subVectors(r,i),ec.subVectors(t,i);let l=Ps.dot(ec),c=Ls.dot(ec);if(l<=0&&c<=0)return e.copy(i);nc.subVectors(t,s);let h=Ps.dot(nc),f=Ls.dot(nc);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ps,a);ic.subVectors(t,r);let m=Ps.dot(ic),g=Ls.dot(ic);if(g>=0&&m<=g)return e.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ls,o);let u=h*g-m*f;if(u<=0&&f-h>=0&&m-g>=0)return eu.subVectors(r,s),o=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(eu,o);let d=1/(u+v+p);return a=v*d,o=p*d,e.copy(i).addScaledVector(Ps,a).addScaledVector(Ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Aa.subVectors(this.max,Ar),Ds.subVectors(t.a,Ar),Ns.subVectors(t.b,Ar),Us.subVectors(t.c,Ar),!oc(kd,Ds,Ns,Us,Aa)))return!1;Ni.subVectors(Ns,Ds),Ui.subVectors(Us,Ns),es.subVectors(Ds,Us);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return oc(e,Ds,Ns,Us,Aa)?(Ea.crossVectors(Ni,Ui),e=[Ea.x,Ea.y,Ea.z],oc(e,Ds,Ns,Us,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,Ta=new Oi,Ds=new O,Ns=new O,Us=new O,Ni=new O,Ui=new O,es=new O,Ar=new O,Aa=new O,Ea=new O,ns=new O,kd=[1,0,0,0,1,0,0,0,1];function oc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ns.fromArray(n,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new O,wa=new ct,Xd=0,En=class extends ai{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dd(t,this.array)}};var Fr=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Or=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}},qd=new Oi,Er=new O,lc=new O,Zs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(lc)),this.expandByPoint(Er.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yd=0,Nn=new Ie,cc=new wn,Fs=new O,Tn=new Oi,wr=new Oi,ei=new O,Ra=new O,Ca=new O,tn=class n extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,Tn.min),Ca.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ra.addVectors(Tn.min,wr.min),Ca.addVectors(Tn.max,wr.max),Tn.expandByPoint(Ra),Tn.expandByPoint(Ca)):(Tn.expandByPoint(wr.min),Tn.expandByPoint(wr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),ei.add(Fs)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new O,l[w]=new O;let h=new O,f=new O,p=new O,m=new ct,g=new ct,v=new ct,u=new O,d=new O;function x(w,R,I){c[w]=c[R]=c[I]=1,h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,I),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(h),p.sub(h),g.sub(m),v.sub(m);let N=1/(g.x*v.y-v.x*g.y);isFinite(N)&&(u.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(N),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(N),o[w].add(u),o[R].add(u),o[I].add(u),l[w].add(d),l[R].add(d),l[I].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,R=y.length;w<R;++w){let I=y[w],N=I.start,L=I.count;for(let B=N,z=Math.min(t.count,N+L);B<z;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new O,E=new O,b=new O,_=new O;function A(w){b.fromBufferAttribute(s,w),_.copy(b);let R=o[w];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,R);let N=E.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,N)}for(let w=0,R=i.count;w<R;++w)c[w]&&A(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),v=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),m=0,g=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let d=0;d<h;d++)p[g++]=c[m++]}return new En(p,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],m=t(p,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new O,Zd=new O,Jd=new Jt,Zn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hc.subVectors(i,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jd.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$d=0,Bi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=nr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new O,uc=new O,Ia=new O,Pa=new O,Br=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=Pa.dot(this.direction),l=-Pa.dot(Ia),c=Pa.lengthSq(),h=Math.abs(1-a*a),f,p,m,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(Ia,p),m}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,m=t.z-a.z,g=e.x-a.x,v=e.y-a.y,u=e.z-a.z,d=i.x-a.x,x=i.y-a.y,y=i.z-a.z,M=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,A,w,R,I,N,L,B,z,Z,V,J;if(M>=E&&M>=b?(w=l,N=f,z=g,J=d,l>=0?(_=c,A=h,R=p,I=m,L=v,B=u,Z=x,V=y):(_=h,A=c,R=m,I=p,L=u,B=v,Z=y,V=x)):E>=b?(w=c,N=p,z=v,J=x,c>=0?(_=h,A=l,R=m,I=f,L=u,B=g,Z=y,V=d):(_=l,A=h,R=f,I=m,L=g,B=u,Z=d,V=y)):(w=h,N=m,z=u,J=y,h>=0?(_=l,A=c,R=f,I=p,L=g,B=v,Z=d,V=x):(_=c,A=l,R=p,I=f,L=v,B=g,Z=x,V=d)),w===0)return null;let X=_/w,nt=A/w,ft=1/w,Rt=R-X*N,$t=I-nt*N,K=L-X*z,St=B-nt*z,It=Z-X*J,zt=V-nt*J,bt=It*St-zt*K,Vt=Rt*zt-$t*It,Ne=K*$t-St*Rt;if(s){if(bt<0||Vt<0||Ne<0)return null}else if((bt<0||Vt<0||Ne<0)&&(bt>0||Vt>0||Ne>0))return null;let Gt=bt+Vt+Ne;if(Gt===0)return null;let ne=ft*(bt*N+Vt*z+Ne*J);return(Gt>0?ne<0:ne>0)?null:this.at(ne/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Js=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new Ie,is=new Br,La=new Zs,iu=new O,Da=new O,Na=new O,Ua=new O,su=new O,ru=new O,au=new O,Fa=new ct,Oa=new ct,Ba=new ct,fc=new Le,za=new Le,ou=new O,Va=new O,yn=class extends wn{constructor(t=new tn,e=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){za.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(fc.fromBufferAttribute(a[c],e),o?za.addScaledVector(fc,f):za.addScaledVector(fc.sub(i),f))}i.add(za)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(La.containsPoint(is.origin)===!1&&(is.intersectSphere(La,iu)===null||is.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),is.copy(t.ray).applyMatrix4(nu),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let u=p[g],d=a[u.materialIndex],x=Math.max(u.start,m.start),y=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let M=x,E=y;M<E;M+=3){let b=o.getX(M),_=o.getX(M+1),A=o.getX(M+2);s=Ga(this,d,t,i,c,h,f,b,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let u=g,d=v;u<d;u+=3){let x=o.getX(u),y=o.getX(u+1),M=o.getX(u+2);s=Ga(this,a,t,i,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let u=p[g],d=a[u.materialIndex],x=Math.max(u.start,m.start),y=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let M=x,E=y;M<E;M+=3){let b=M,_=M+1,A=M+2;s=Ga(this,d,t,i,c,h,f,b,_,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let u=g,d=v;u<d;u+=3){let x=u,y=u+1,M=u+2;s=Ga(this,a,t,i,c,h,f,x,y,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Kd(n,t,e,i,s,r,a,o){let l;if(t.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;Va.copy(o),Va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:n}}function Ga(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Da),n.getVertexAttribute("position",l,Na),n.getVertexAttribute("position",c,Ua);let h=Kd(n,t,e,i,Da,Na,Ua,ou);if(h){let f=new O;Ur.getBarycoord(ou,Da,Na,Ua,f),s&&(n.getVertexAttribute("uv",o,Fa),n.getVertexAttribute("uv",l,Oa),n.getVertexAttribute("uv",c,Ba),h.uv=new ct().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),r&&(n.getVertexAttribute("uv1",o,Fa),n.getVertexAttribute("uv1",l,Oa),n.getVertexAttribute("uv1",c,Ba),h.uv1=new ct().addScaledVector(Fa,f.x).addScaledVector(Oa,f.y).addScaledVector(Ba,f.z)),a&&(n.getVertexAttribute("normal",o,su),n.getVertexAttribute("normal",l,ru),n.getVertexAttribute("normal",c,au),h.normal=new O().addScaledVector(su,f.x).addScaledVector(ru,f.y).addScaledVector(au,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new O,materialIndex:0};Ur.getNormal(Da,Na,Ua,p.normal),h.face=p,h.barycoord=f}return h}var ho=class extends dn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,h=Pe,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=new Zs,Qd=new ct(.5,.5),Ha=new O,zi=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],m=r[7],g=r[8],v=r[9],u=r[10],d=r[11],x=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,d-g,E-x).normalize(),s[1].setComponents(c+a,m+h,d+g,E+x).normalize(),s[2].setComponents(c+o,m+f,d+v,E+y).normalize(),s[3].setComponents(c-o,m-f,d-v,E-y).normalize(),i)s[4].setComponents(l,p,u,M).normalize(),s[5].setComponents(c-l,m-p,d-u,E-M).normalize();else if(s[4].setComponents(c-l,m-p,d-u,E-M).normalize(),e===Un)s[5].setComponents(c+l,m+p,d+u,E+M).normalize();else if(e===Ws)s[5].setComponents(l,p,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Qd.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lu=new Ie,uo=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zi),i[s].setFromProjectionMatrix(lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var zr=class extends dn{constructor(t=[],e=Ai,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends dn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends dn{constructor(t,e,i=$n,s,r,a,o=Pe,l=Pe,c,h=ri,f=1){if(h!==ri&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Ti{constructor(t,e=$n,i=Ai,s,r,a=Pe,o=Pe,l,c=ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function g(v,u,d,x,y,M,E,b,_,A,w){let R=M/_,I=E/A,N=M/2,L=E/2,B=b/2,z=_+1,Z=A+1,V=0,J=0,X=new O;for(let nt=0;nt<Z;nt++){let ft=nt*I-L;for(let Rt=0;Rt<z;Rt++){let $t=Rt*R-N;X[v]=$t*x,X[u]=ft*y,X[d]=B,c.push(X.x,X.y,X.z),X[v]=0,X[u]=0,X[d]=b>0?1:-1,h.push(X.x,X.y,X.z),f.push(Rt/_),f.push(1-nt/A),V+=1}}for(let nt=0;nt<A;nt++)for(let ft=0;ft<_;ft++){let Rt=p+ft+z*nt,$t=p+ft+z*(nt+1),K=p+(ft+1)+z*(nt+1),St=p+(ft+1)+z*nt;l.push(Rt,$t,St),l.push($t,K,St),J+=6}o.addGroup(m,J,w),m+=J,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class n extends tn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let m=i+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],m=[],g=0,v=[],u=i/2,d=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(m,2));function x(){let M=new O,E=new O,b=0,_=(e-t)/i;for(let A=0;A<=r;A++){let w=[],R=A/r,I=R*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,B=L*l+o,z=Math.sin(B),Z=Math.cos(B);E.x=I*z,E.y=-R*i+u,E.z=I*Z,f.push(E.x,E.y,E.z),M.set(z,_,Z).normalize(),p.push(M.x,M.y,M.z),m.push(L,1-R),w.push(g++)}v.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let R=v[w][A],I=v[w+1][A],N=v[w+1][A+1],L=v[w][A+1];(t>0||w!==0)&&(h.push(R,I,L),b+=3),(e>0||w!==r-1)&&(h.push(I,N,L),b+=3)}c.addGroup(d,b,0),d+=b}function y(M){let E=g,b=new ct,_=new O,A=0,w=M===!0?t:e,R=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,u*R,0),p.push(0,R,0),m.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let B=N/s*l+o,z=Math.cos(B),Z=Math.sin(B);_.x=w*Z,_.y=u*R,_.z=w*z,f.push(_.x,_.y,_.z),p.push(0,R,0),b.x=z*.5+.5,b.y=Z*.5*R+.5,m.push(b.x,b.y),g++}for(let N=0;N<s;N++){let L=E+N,B=I+N;M===!0?h.push(B,B+1,L):h.push(B+1,B,L),A+=3}c.addGroup(d,A,M===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new Ie;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ks=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*f+this.aX,c=p*f+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fo=class extends Ks{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,m*=h,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var cu=new O,hu=new O,dc=new nh,pc=new nh,mc=new nh,ls=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hu.subVectors(s[0],s[1]).add(s[0]),c=hu);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),u<1e-4&&(u=v),dc.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,v,u),pc.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,v,u),mc.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,v,u)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),pc.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),mc.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(dc.calc(l),pc.calc(l),mc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function jd(n,t){let e=1-n;return e*e*t}function tp(n,t){return 2*(1-n)*n*t}function ep(n,t){return n*n*t}function Cr(n,t,e,i){return jd(n,t)+tp(n,e)+ep(n,i)}function np(n,t){let e=1-n;return e*e*e*t}function ip(n,t){let e=1-n;return 3*e*e*n*t}function sp(n,t){return 3*(1-n)*n*n*t}function rp(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return np(n,t)+ip(n,e)+sp(n,i)+rp(n,s)}var Wr=class extends Rn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends Rn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends Rn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Rn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Rn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Rn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Cr(t,s.x,r.x,a.x),Cr(t,s.y,r.y,a.y),Cr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(uu(o,l.x,c.x,h.x,f.x),uu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},go=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:ls,CubicBezierCurve:Wr,CubicBezierCurve3:po,EllipseCurve:Ks,LineCurve:kr,LineCurve3:mo,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),_o=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cs=class extends _o{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new kr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xr(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Wr(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ks(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Jn=class extends cs{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new cs().fromJSON(s))}return this}};function ap(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=up(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let p=e;p<s;p+=e){let m=n[p],g=n[p+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Zr(r,a,e,o,l,c,0),a}function cf(n,t,e,i,s){let r;if(s===Sp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=fu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=fu(a/i|0,n[a],n[a+1],r);return r&&Qs(r,r.next)&&($r(r),r=r.next),r}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||Be(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&gp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?lp(n,i,s,r):op(n)){t.push(l.i,n.i,c.i),$r(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=cp(hs(n),t),Zr(n,t,e,i,s,r,2)):a===2&&hp(n,t,e,i,s,r):Zr(hs(n),t,e,i,s,r,1);break}}}function op(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=m&&Rr(s,o,r,l,a,c,g.x,g.y)&&Be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,m=Math.min(o,l,c),g=Math.min(h,f,p),v=Math.max(o,l,c),u=Math.max(h,f,p),d=Mc(m,g,t,e,i),x=Mc(v,u,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=d&&M&&M.z<=x;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=u&&y!==s&&y!==a&&Rr(o,h,l,f,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=v&&M.y>=g&&M.y<=u&&M!==s&&M!==a&&Rr(o,h,l,f,c,p,M.x,M.y)&&Be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=d;){if(y.x>=m&&y.x<=v&&y.y>=g&&y.y<=u&&y!==s&&y!==a&&Rr(o,h,l,f,c,p,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=v&&M.y>=g&&M.y<=u&&M!==s&&M!==a&&Rr(o,h,l,f,c,p,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Qs(i,s)&&uf(i,e,e.next,s)&&Jr(i,s)&&Jr(s,i)&&(t.push(i.i,e.i,s.i),$r(e),$r(e.next),e=n=s),e=e.next}while(e!==n);return hs(e)}function hp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vp(a,o)){let l=ff(a,o);a=hs(a,a.next),l=hs(l,l.next),Zr(a,t,e,i,s,r,0),Zr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function up(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=cf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(xp(c))}s.sort(fp);for(let r=0;r<s.length;r++)e=dp(s[r],e);return e}function fp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function dp(n,t){let e=pp(n,t);if(!e)return t;let i=ff(e,n);return hs(i,i.next),hs(e,e.next)}function pp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Jr(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&mp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function mp(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function gp(n,t,e,i){let s=n;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_p(s)}function _p(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Mc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Rr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&hf(n,t,e,i,s,r,a,o)}function vp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!yp(n,t)&&(Jr(n,t)&&Jr(t,n)&&Mp(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||Qs(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function uf(n,t,e,i){let s=ka(Be(n,t,e)),r=ka(Be(n,t,i)),a=ka(Be(e,i,n)),o=ka(Be(e,i,t));return!!(s!==r&&a!==o||s===0&&Wa(n,e,t)||r===0&&Wa(n,i,t)||a===0&&Wa(e,n,i)||o===0&&Wa(e,t,i))}function Wa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ka(n){return n>0?1:n<0?-1:0}function yp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Jr(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function Mp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ff(n,t){let e=Sc(n.i,n.x,n.y),i=Sc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fu(n,t,e,i){let s=Sc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var bc=class{static triangulate(t,e,i=2){return ap(t,e,i)}},rs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];du(t),pu(i,t);let a=t.length;e.forEach(du);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,pu(i,e[l]);let o=bc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function du(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fn=class n extends tn{constructor(t=new Jn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:bp,y,M=!1,E,b,_,A;if(d){y=d.getSpacedPoints(h),M=!0,p=!1;let it=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(h,it),b=new O,_=new O,A=new O}p||(u=0,m=0,g=0,v=0);let w=o.extractPoints(c),R=w.shape,I=w.holes;!rs.isClockWise(R)&&(R=R.reverse());for(let it=0,mt=I.length;it<mt;it++){let ut=I[it];rs.isClockWise(ut)&&(I[it]=ut.reverse())}function L(it){let ut=10000000000000001e-36,Ct=it[0];for(let yt=1;yt<=it.length;yt++){let Kt=yt%it.length,Ot=it[Kt],se=Ot.x-Ct.x,ce=Ot.y-Ct.y,_e=se*se+ce*ce,F=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Ct.x),Math.abs(Ct.y)),Xe=ut*F*F;if(_e<=Xe){it.splice(Kt,1),yt--;continue}Ct=Ot}}L(R),I.forEach(L);let B=I.length,z=R;for(let it=0;it<B;it++){let mt=I[it];R=R.concat(mt)}function Z(it,mt,ut){return mt||Wt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(mt,ut)}let V=R.length;function J(it,mt,ut){let Ct,yt,Kt,Ot=it.x-mt.x,se=it.y-mt.y,ce=ut.x-it.x,_e=ut.y-it.y,F=Ot*Ot+se*se,Xe=Ot*_e-se*ce;if(Math.abs(Xe)>Number.EPSILON){let re=Math.sqrt(F),we=Math.sqrt(ce*ce+_e*_e),dt=mt.x-se/re,ze=mt.y+Ot/re,Ht=ut.x-_e/we,Zt=ut.y+ce/we,C=((Ht-dt)*_e-(Zt-ze)*ce)/(Ot*_e-se*ce);Ct=dt+Ot*C-it.x,yt=ze+se*C-it.y;let S=Ct*Ct+yt*yt;if(S<=2)return new ct(Ct,yt);Kt=Math.sqrt(S/2)}else{let re=!1;Ot>Number.EPSILON?ce>Number.EPSILON&&(re=!0):Ot<-Number.EPSILON?ce<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(_e)&&(re=!0),re?(Ct=-se,yt=Ot,Kt=Math.sqrt(F)):(Ct=Ot,yt=se,Kt=Math.sqrt(F/2))}return new ct(Ct/Kt,yt/Kt)}let X=[];for(let it=0,mt=z.length,ut=mt-1,Ct=it+1;it<mt;it++,ut++,Ct++)ut===mt&&(ut=0),Ct===mt&&(Ct=0),X[it]=J(z[it],z[ut],z[Ct]);let nt=[],ft,Rt=X.concat();for(let it=0,mt=B;it<mt;it++){let ut=I[it];ft=[];for(let Ct=0,yt=ut.length,Kt=yt-1,Ot=Ct+1;Ct<yt;Ct++,Kt++,Ot++)Kt===yt&&(Kt=0),Ot===yt&&(Ot=0),ft[Ct]=J(ut[Ct],ut[Kt],ut[Ot]);nt.push(ft),Rt=Rt.concat(ft)}let $t;if(u===0)$t=rs.triangulateShape(z,I);else{let it=[],mt=[];for(let ut=0;ut<u;ut++){let Ct=ut/u,yt=m*Math.cos(Ct*Math.PI/2),Kt=g*Math.sin(Ct*Math.PI/2)+v;for(let Ot=0,se=z.length;Ot<se;Ot++){let ce=Z(z[Ot],X[Ot],Kt);Vt(ce.x,ce.y,-yt),Ct===0&&it.push(ce)}for(let Ot=0,se=B;Ot<se;Ot++){let ce=I[Ot];ft=nt[Ot];let _e=[];for(let F=0,Xe=ce.length;F<Xe;F++){let re=Z(ce[F],ft[F],Kt);Vt(re.x,re.y,-yt),Ct===0&&_e.push(re)}Ct===0&&mt.push(_e)}}$t=rs.triangulateShape(it,mt)}let K=$t.length,St=g+v;for(let it=0;it<V;it++){let mt=p?Z(R[it],Rt[it],St):R[it];M?(_.copy(E.normals[0]).multiplyScalar(mt.x),b.copy(E.binormals[0]).multiplyScalar(mt.y),A.copy(y[0]).add(_).add(b),Vt(A.x,A.y,A.z)):Vt(mt.x,mt.y,0)}for(let it=1;it<=h;it++)for(let mt=0;mt<V;mt++){let ut=p?Z(R[mt],Rt[mt],St):R[mt];M?(_.copy(E.normals[it]).multiplyScalar(ut.x),b.copy(E.binormals[it]).multiplyScalar(ut.y),A.copy(y[it]).add(_).add(b),Vt(A.x,A.y,A.z)):Vt(ut.x,ut.y,f/h*it)}for(let it=u-1;it>=0;it--){let mt=it/u,ut=m*Math.cos(mt*Math.PI/2),Ct=g*Math.sin(mt*Math.PI/2)+v;for(let yt=0,Kt=z.length;yt<Kt;yt++){let Ot=Z(z[yt],X[yt],Ct);Vt(Ot.x,Ot.y,f+ut)}for(let yt=0,Kt=I.length;yt<Kt;yt++){let Ot=I[yt];ft=nt[yt];for(let se=0,ce=Ot.length;se<ce;se++){let _e=Z(Ot[se],ft[se],Ct);M?Vt(_e.x,_e.y+y[h-1].y,y[h-1].x+ut):Vt(_e.x,_e.y,f+ut)}}}It(),zt();function It(){let it=s.length/3;if(p){let mt=0,ut=V*mt;for(let Ct=0;Ct<K;Ct++){let yt=$t[Ct];Ne(yt[2]+ut,yt[1]+ut,yt[0]+ut)}mt=h+u*2,ut=V*mt;for(let Ct=0;Ct<K;Ct++){let yt=$t[Ct];Ne(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let mt=0;mt<K;mt++){let ut=$t[mt];Ne(ut[2],ut[1],ut[0])}for(let mt=0;mt<K;mt++){let ut=$t[mt];Ne(ut[0]+V*h,ut[1]+V*h,ut[2]+V*h)}}i.addGroup(it,s.length/3-it,0)}function zt(){let it=s.length/3,mt=0;bt(z,mt),mt+=z.length;for(let ut=0,Ct=I.length;ut<Ct;ut++){let yt=I[ut];bt(yt,mt),mt+=yt.length}i.addGroup(it,s.length/3-it,1)}function bt(it,mt){let ut=it.length;for(;--ut>=0;){let Ct=ut,yt=ut-1;yt<0&&(yt=it.length-1);for(let Kt=0,Ot=h+u*2;Kt<Ot;Kt++){let se=V*Kt,ce=V*(Kt+1),_e=mt+Ct+se,F=mt+yt+se,Xe=mt+yt+ce,re=mt+Ct+ce;Gt(_e,F,Xe,re)}}}function Vt(it,mt,ut){l.push(it),l.push(mt),l.push(ut)}function Ne(it,mt,ut){ne(it),ne(mt),ne(ut);let Ct=s.length/3,yt=x.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);fe(yt[0]),fe(yt[1]),fe(yt[2])}function Gt(it,mt,ut,Ct){ne(it),ne(mt),ne(Ct),ne(mt),ne(ut),ne(Ct);let yt=s.length/3,Kt=x.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);fe(Kt[0]),fe(Kt[1]),fe(Kt[3]),fe(Kt[1]),fe(Kt[2]),fe(Kt[3])}function ne(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function fe(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Tp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new go[s.type]().fromJSON(s)),new n(i,t.options)}},bp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],v=t[r*3],u=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-f),new ct(p,1-g),new ct(v,1-d)]:[new ct(o,1-l),new ct(h,1-f),new ct(m,1-g),new ct(u,1-d)]}};function Tp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kr=class n extends tn{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new O,p=new ct,m=new O,g=new O,v=new O,u=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-u,m.z=d*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:u=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,m.x=d*1,m.y=-u,m.z=d*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let x=0;x<=e;x++){let y=i+x*h*s,M=Math.sin(y),E=Math.cos(y);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*E,a.push(f.x,f.y,f.z),p.x=x/e,p.y=b/(t.length-1),o.push(p.x,p.y);let _=l[3*b+0]*M,A=l[3*b+1],w=l[3*b+0]*E;c.push(_,A,w)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let M=y+x*t.length,E=M,b=M+t.length,_=M+t.length+1,A=M+1;r.push(E,b,A),r.push(_,A,b)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,m=[],g=[],v=[],u=[];for(let d=0;d<h;d++){let x=d*p-a;for(let y=0;y<c;y++){let M=y*f-r;g.push(M,-x,0),v.push(0,0,1),u.push(y/o),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){let y=x+c*d,M=x+c*(d+1),E=x+1+c*(d+1),b=x+1+c*d;m.push(y,M,b),m.push(M,E,b)}this.setIndex(m),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qr=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,p=new O,m=[],g=[],v=[],u=[];for(let d=0;d<=i;d++){let x=[],y=d/i,M=a+y*o,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),_=0;d===0&&a===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let w=A/e,R=s+w*r;f.x=-b*Math.cos(R),f.y=E,f.z=b*Math.sin(R),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),u.push(w+_,1-y),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){let y=h[d][x+1],M=h[d][x],E=h[d+1][x],b=h[d+1][x+1];(d!==0||a>0)&&m.push(y,M,b),(d!==i-1||l<Math.PI)&&m.push(M,E,b)}this.setIndex(m),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gi=class n extends tn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new O,m=new O,g=new O;for(let v=0;v<=i;v++){let u=a+v/i*o;for(let d=0;d<=s;d++){let x=d/s*r;m.x=(t+e*Math.cos(u))*Math.cos(x),m.y=(t+e*Math.cos(u))*Math.sin(x),m.z=e*Math.sin(u),c.push(m.x,m.y,m.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(m,p).normalize(),h.push(g.x,g.y,g.z),f.push(d/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let u=1;u<=s;u++){let d=(s+1)*v+u-1,x=(s+1)*(v-1)+u-1,y=(s+1)*(v-1)+u,M=(s+1)*v+u;l.push(d,x,M),l.push(x,y,M)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var js=class n extends tn{constructor(t=new qr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ct,h=new O,f=[],p=[],m=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(m,2));function v(){for(let y=0;y<e;y++)u(y);u(r===!1?e:0),x(),d()}function u(y){h=t.getPointAt(y/e,h);let M=a.normals[y],E=a.binormals[y];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,A=Math.sin(_),w=-Math.cos(_);l.x=w*M.x+A*E.x,l.y=w*M.y+A*E.y,l.z=w*M.z+A*E.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let E=(s+1)*(y-1)+(M-1),b=(s+1)*y+(M-1),_=(s+1)*y+M,A=(s+1)*(y-1)+M;g.push(E,b,A),g.push(b,_,A)}}function x(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(mu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ih(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var df={clone:_s,merge:ln},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xo=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jr=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Hi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:r=t,o=2*e-i;break;case yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:a=t,l=2*i-e;break;case yc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),v=g*g,u=v*g,d=-p*u+2*p*v-p*g,x=(1+p)*u+(-1.5-2*p)*v+(-.5+p)*g+1,y=(-1-m)*u+(1.5+m)*v+.5*g,M=m*u-m*v;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+x*a[c+E]+y*a[l+E]+M*a[f+E];return r}},So=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},bo=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends Hi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),v=1-g;for(let u=0;u!==o;++u)r[u]=a[c+u]*v+a[l+u]*g;return r}let p=o*2,m=t-1;for(let g=0;g!==o;++g){let v=a[c+g],u=a[l+g],d=m*p+g*2,x=f[d],y=f[d+1],M=t*p+g*2,E=h[M],b=h[M+1],_=Cp(i,e,x,E,s);r[g]=pf(_,v,y,b,u)}return r}};function pf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Rp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Cp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Rp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xa(t.settings)&&(i.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case ro:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Xa(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Xa(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Id(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,p=f-i,m=f+i;for(let g=0;g!==i;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,p=a*i;for(let m=0;m!==i;++m)e[p+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _u(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ro;var Wi=class extends Cn{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Pr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Ao.prototype.ValueTypeName="color";var Eo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="number";var wo=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Cn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Pr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Co,Io=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var gc=new Ie,xu=new O,vu=new O,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qa=new O,Ya=new oi,ni=new O,ea=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qa,Ya,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(qa,Ya,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new O,yu=new ct,Mu=new ct,fn=class extends ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,Mu),e.subVectors(Mu,yu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var us=class extends ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends Lo{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,zs=1,tr=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Bs,zs,t,e);r.layers=this.layers,this.add(r);let a=new fn(Bs,zs,t,e);a.layers=this.layers,this.add(a);let o=new fn(Bs,zs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Do=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",Ip=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Pp="[^"+sh.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Dp=/(WCOD+)?/.source.replace("WCOD",Pp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Fp=new RegExp("^"+Lp+Dp+Np+Up+"$"),Op=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(t){let e=Fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Op.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(i)||Za.includes(e.objectIndex)||Za.includes(s)||Za.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ac;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Su=new Ie,ia=class{constructor(t,e,i=0,s=1/0){this.ray=new Br(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,i=[]){return Ec(t,this,i,e),i.sort(bu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,i,e);return i.sort(bu),i}};function bu(n,t){return n.distance-t.distance}function Ec(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],t,e,!0)}}var wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ah(n,t,e,i){let s=Bp(i);switch(e){case Yc:return n*t;case Jc:return n*t/s.components*s.byteLength;case zo:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case Vo:return n*t*2/s.components*s.byteLength;case Zc:return n*t*3/s.components*s.byteLength;case Kn:return n*t*4/s.components*s.byteLength;case Go:return n*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wo:case Xo:return Math.max(n,16)*Math.max(t,8)/4;case Ho:case ko:return Math.max(n,8)*Math.max(t,8)/2;case qo:case Yo:case Jo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case ha:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ua:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(n){switch(n){case Mn:case Wc:return{byteLength:1,components:1};case ir:case kc:case Pn:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case $n:case Fo:case zn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vp(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let m=0;for(let g=1;g<p.length;g++){let v=p[m],u=p[g];u.start<=v.start+v.count+1?v.count=Math.max(v.count,u.start+u.count-v.start):(++m,p[m]=u)}p.length=m+1;for(let g=0,v=p.length;g<v;g++){let u=p[g];n.bufferSubData(h,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Gp,alphahash_pars_fragment:Hp,alphamap_fragment:Wp,alphamap_pars_fragment:kp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:Jp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:Qp,bsdfs:jp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:_m,envmap_fragment:xm,envmap_common_pars_fragment:vm,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Em,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Im,lights_pars_begin:Pm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Gm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:$m,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Qm,morphinstance_vertex:jm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:x0,dithering_pars_fragment:v0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:b0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:w0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:I0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:U0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:V0,background_frag:G0,backgroundCube_vert:H0,backgroundCube_frag:W0,cube_vert:k0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distance_vert:Z0,distance_frag:J0,equirect_vert:$0,equirect_frag:K0,linedashed_vert:Q0,linedashed_frag:j0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:ag,meshnormal_frag:og,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:_g,sprite_vert:xg,sprite_frag:vg},pa=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ds});r.uniforms.tEquirect.value=e;let a=new yn(s,r),o=e.minFilter;return e.minFilter===ms&&(e.minFilter=je),new tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tr(1,10,null),this._boxMesh=new yn(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ai||t.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(n,t,e){return new pa(n,{minFilter:ms,generateMipmaps:t,type:Pn,colorSpace:as,depthBuffer:e})}function ar(n,t,e){return new Bn({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:mn,blending:ds,depthTest:!1,depthWrite:!1})}function gf(n){return ar(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(n){return ar(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yg=256,xf=256,Mg=512,ch=class{constructor(t){this._cubeMapGenerator=new Sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vl(6/r),16),yg),o=Math.min(2*a,xf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=bl(a,!1,!1),i.texture.minFilter=je);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sg());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vl(s),xf),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sg(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ui={basic:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ln([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ln([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ln([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new le(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ln([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ln([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ln([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ln([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ln([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ln([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ln([Et.lights,Et.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ui.physical={uniforms:ln([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var yl={r:0,b:0,g:0},bg=new Ie,Bf=new Jt;Bf.set(-1,0,0,0,1,0,0,0,1);function Tg(n,t,e,i,s,r){let a=new le(0),o=s===!0?0:1,l,c,h=null,f=0,p=null,m=new WeakMap,g=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ai||_===qi||_===sa||_===ra)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=u(E):b=t.get(b)}return b}function u(E){let b=E.background,_=m.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(E,_));let A=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==A){let w=b.image;if(!(w&&(b.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;g===null&&(g=new ch(n)),_.renderTarget=g.fromTexture(b,A,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function d(E){let b=!1,_=v(E);_===null?y(a,o):_&&_.isColor&&(y(_,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(E,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new yn(new Vi(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:_s(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==be,(h!==_||f!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new yn(new On(2,2),new Bn({name:"BackgroundMaterial",uniforms:_s(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,b){E.getRGB(yl,ih(n)),e.buffers.color.setClear(yl.r,yl.g,yl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,y(a,o)},render:d,addToRenderList:x,dispose:M}}function Ag(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(I,N,L,B,z){let Z=!1,V=f(I,B,L,N);r!==V&&(r=V,c(r.object)),Z=m(I,B,L,z),Z&&g(I,B,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(I,N,L,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,N,L,B){let z=B.wireframe===!0,Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);let V=I.isInstancedMesh===!0?I.id:0,J=Z[V];J===void 0&&(J={},Z[V]=J);let X=J[L.id];X===void 0&&(X={},J[L.id]=X);let nt=X[z];return nt===void 0&&(nt=p(l()),X[z]=nt),nt}function p(I){let N=[],L=[],B=[];for(let z=0;z<e;z++)N[z]=0,L[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:B,object:I,attributes:{},index:null}}function m(I,N,L,B){let z=r.attributes,Z=N.attributes,V=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let ft=z[X],Rt=Z[X];if(Rt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(Rt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(Rt=I.instanceColor)),ft===void 0||ft.attribute!==Rt||Rt&&ft.data!==Rt.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function g(I,N,L,B){let z={},Z=N.attributes,V=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let ft=Z[X];ft===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor));let Rt={};Rt.attribute=ft,ft&&ft.data&&(Rt.data=ft.data),z[X]=Rt,V++}r.attributes=z,r.attributesNum=V,r.index=B}function v(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function u(I){d(I,0)}function d(I,N){let L=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;L[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),z[I]!==N&&(n.vertexAttribDivisor(I,N),z[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,B=N.length;L<B;L++)N[L]!==I[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function y(I,N,L,B,z,Z,V){V===!0?n.vertexAttribIPointer(I,N,L,z,Z):n.vertexAttribPointer(I,N,L,B,z,Z)}function M(I,N,L,B){v();let z=B.attributes,Z=L.getAttributes(),V=N.defaultAttributeValues;for(let J in Z){let X=Z[J];if(X.location>=0){let nt=z[J];if(nt===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){let ft=nt.normalized,Rt=nt.itemSize,$t=t.get(nt);if($t===void 0)continue;let K=$t.buffer,St=$t.type,It=$t.bytesPerElement,zt=St===n.INT||St===n.UNSIGNED_INT||nt.gpuType===Fo;if(nt.isInterleavedBufferAttribute){let bt=nt.data,Vt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ne=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)d(X.location+Gt,bt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)u(X.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Gt=0;Gt<X.locationSize;Gt++)y(X.location+Gt,Rt/X.locationSize,St,ft,Vt*It,(Ne+Rt/X.locationSize*Gt)*It,zt)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<X.locationSize;bt++)d(X.location+bt,nt.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<X.locationSize;bt++)u(X.location+bt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let bt=0;bt<X.locationSize;bt++)y(X.location+bt,Rt/X.locationSize,St,ft,Rt*It,Rt/X.locationSize*bt*It,zt)}}else if(V!==void 0){let ft=V[J];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(X.location,ft);break;case 3:n.vertexAttrib3fv(X.location,ft);break;case 4:n.vertexAttrib4fv(X.location,ft);break;default:n.vertexAttrib1fv(X.location,ft)}}}}x()}function E(){w();for(let I in i){let N=i[I];for(let L in N){let B=N[L];for(let z in B){let Z=B[z];for(let V in Z)h(Z[V].object),delete Z[V];delete B[z]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let L in N){let B=N[L];for(let z in B){let Z=B[z];for(let V in Z)h(Z[V].object),delete Z[V];delete B[z]}}delete i[I.id]}function _(I){for(let N in i){let L=i[N];for(let B in L){let z=L[B];if(z[I.id]===void 0)continue;let Z=z[I.id];for(let V in Z)h(Z[V].object),delete Z[V];delete z[I.id]}}}function A(I){for(let N in i){let L=i[N],B=I.isInstancedMesh===!0?I.id:0,z=L[B];if(z!==void 0){for(let Z in z){let V=z[Z];for(let J in V)h(V[J].object),delete V[J];delete z[Z]}delete L[B],Object.keys(L).length===0&&delete i[N]}}}function w(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:u,disableUnusedAttributes:x}}function Eg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Kn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let A=_===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==zn&&!A&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:b}}function Rg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,v=f.clipIntersection,u=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let x=r?0:i,y=x*4,M=d.clippingState||null;l.value=M,M=h(g,p,y,m);for(let E=0;E!==y;++E)M[E]=e[E];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,m,g){let v=f!==null?f.length:0,u=null;if(v!==0){if(u=l.value,g!==!0||u===null){let d=m+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(u===null||u.length<d)&&(u=new Float32Array(d));for(let y=0,M=m;y!==v;++y,M+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(u,M),u[M+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var vf=256,Cg=3,Ig=20,zf=256,Vf=16,Pg=3,Lg=new O,Dg=new le,Tl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Lg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Dg));let u=new tr(i,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vf,vl(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===qi?this._setSize(t.image.length===0?vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bl(t,!1,!1),i=Math.log2(t)-Cg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Ug());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Pg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ng(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Ug(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function Fg(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function Og(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===sa||m===ra)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new pa(g.height);return v.fromEquirectangularTexture(n,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===sa||m===ra,v=m===Ai||m===qi;if(g||v){let u=e.get(p),d=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Tl(n)),u=g?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),u.texture;if(u!==void 0)return u.texture;{let x=p.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Tl(n)),u=g?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,m){return m===sa?p.mapping=Ai:m===ra&&(p.mapping=qi),p}function l(p){let m=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(p){let m=p.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Bg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&si("WebGLRenderer: "+i+" extension not supported."),s}}}function zg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let u in v)t.update(v[u],n.ARRAY_BUFFER)}function f(g){let v=g.index,u=g.attributes.position,d=0;if(u===void 0)return;let x=v!==null?v.count:u.count-1,y=u.count>=65535?Or:Fr,M=new y(Math.ceil(x/3)*6,1),E=M.array;if(v!==null){let _=v.array;d=v.version;for(let A=0,w=0;A<x;A+=3){let R=_[A+0],I=_[A+1],N=_[A+2];E[w++]=R,E[w++]=I,E[w++]=I,E[w++]=N,E[w++]=N,E[w++]=R}}else{d=u.version;for(let _=0,A=0;_<x;_+=3){let w=_+0,R=_+1,I=_+2;E[A++]=w,E[A++]=R,E[A++]=R,E[A++]=I,E[A++]=I,E[A++]=w}}M.version=d;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function p(g){let v=r.get(g);if(v){let u=g.index;u!==null&&v.version<u.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:m}}function Vg(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),e.update(p,i,m))}function h(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let v=0;for(let u=0;u<m;u++)v+=p[u];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Hg(n,t,e){let i=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let w=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*f),_=new Nr(b,M,E,f);_.type=zn,_.needsUpdate=!0;let A=y*4;for(let R=0;R<f;R++){let I=u[R],N=d[R],L=x[R],B=M*E*4*R;for(let z=0;z<I.count;z++){let Z=z*A;m===!0&&(s.fromBufferAttribute(I,z),b[B+Z+0]=s.x,b[B+Z+1]=s.y,b[B+Z+2]=s.z,b[B+Z+3]=0),g===!0&&(s.fromBufferAttribute(N,z),b[B+Z+4]=s.x,b[B+Z+5]=s.y,b[B+Z+6]=s.z,b[B+Z+7]=0),v===!0&&(s.fromBufferAttribute(L,z),b[B+Z+8]=s.x,b[B+Z+9]=s.y,b[B+Z+10]=s.z,b[B+Z+11]=L.itemSize===4?s.w:1)}}p={count:f,texture:_,size:new ct(M,E)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Wg(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var kg={[Nc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[zc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function Xg(n,t,e,i,s,r){let a=new pn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let f=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new yn(h,f),m=new us(-1,1,1,-1,0,1),g=null,v=null,u=!1,d,x=null,y=[],M=!1,E=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let A=0;A<y.length;A++){let w=y[A];w.setSize&&w.setSize(b,_)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let _=a.width,A=a.height;y.length>0&&o===null&&(o=new pn(_,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(_,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ti(_,A),r===!0&&(c.format=ci,c.type=gs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<y.length;R++){let I=y[R];I.setSize&&I.setSize(_,A),w&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(u||b.toneMapping===li&&y.length===0)return!1;if(x=_,_!==null){let A=_.width,w=_.height;(a.width!==A||a.height!==w)&&this.setSize(A,w)}return M===!1&&b.setRenderTarget(a),d=b.toneMapping,b.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=d,u=!0;let _=performance.now(),A=(_-E)/1e3;E=_;let w=a,R=o;for(let I=0;I<y.length;I++){let N=y[I];N.enabled!==!1&&(N.render(b,R,w,A),N.needsSwap!==!1&&(w=R,R=R===o?l:o))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,f.defines={},oe.getTransfer(g)===be&&(f.defines.SRGB_TRANSFER="");let I=kg[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,b.setRenderTarget(x),b.render(p,m),x=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Gf=new dn,Hf=new Ti(1,1),Wf=new Vr(1),kf=new Nr,Xf=new co,qf=new zr,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Tf=new Float32Array(4);function or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function $g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),$e(e,i)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),$e(e,i)}}function Qg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),$e(e,i)}}function jg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function wl(n){return n.version===0&&(n.compareFunction=Qc,n.needsUpdate=!0),n}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wl(Hf):r=Gf,e.setTexture2D(t||r,s)}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xf,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wl(Wf):r=qf,e.setTextureCube(t||r,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kf,s)}function u_(n){switch(n){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(n,t){n.uniform1fv(this.addr,t)}function d_(n,t){let e=or(t,this.size,2);n.uniform2fv(this.addr,e)}function p_(n,t){let e=or(t,this.size,3);n.uniform3fv(this.addr,e)}function m_(n,t){let e=or(t,this.size,4);n.uniform4fv(this.addr,e)}function g_(n,t){let e=or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function __(n,t){let e=or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function x_(n,t){let e=or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function v_(n,t){n.uniform1iv(this.addr,t)}function y_(n,t){n.uniform2iv(this.addr,t)}function M_(n,t){n.uniform3iv(this.addr,t)}function S_(n,t){n.uniform4iv(this.addr,t)}function b_(n,t){n.uniform1uiv(this.addr,t)}function T_(n,t){n.uniform2uiv(this.addr,t)}function A_(n,t){n.uniform3uiv(this.addr,t)}function E_(n,t){n.uniform4uiv(this.addr,t)}function w_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wl(Hf):a=Gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function R_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function C_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wl(Wf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function I_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kf,r[a])}function P_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return T_;case 36295:return A_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P_(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Af(n,t){n.seq.push(t),n.map[t.id]=t}function L_(n,t,e){let i=n.name,s=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(e,c===void 0?new hh(o,n,t):new uh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new fh(o),Af(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);L_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var D_=37297,N_=0;function U_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wf=new Jt;function F_(n){oe._getMatrix(wf,oe.workingColorSpace,n);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Lr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+U_(n.getShaderSource(t),o)}else return r}function O_(n,t){let e=F_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var B_={[Nc]:"Linear",[Uc]:"Reinhard",[Fc]:"Cineon",[Oc]:"ACESFilmic",[zc]:"AgX",[Vc]:"Neutral",[Bc]:"Custom"};function z_(n,t){let e=B_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new O;function V_(){oe.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function H_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function da(n){return n!==""}function Cf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(k_,X_)}function X_(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(q_,Y_)}function Y_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Z_={[fs]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function J_(n){return Z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[qi]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[No]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function j_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[n.combine]||"ENVMAP_BLENDING_NONE"}function tx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=J_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K_(e),f=j_(e),p=G_(e),m=H_(r),g=s.createProgram(),v,u,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),u.length>0&&(u+=`
`)):(v=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),u=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ee.tonemapping_pars_fragment:"",e.toneMapping!==li?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=dh(a),a=Cf(a,e),a=If(a,e),o=dh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=d+v+a,y=d+u+o,M=Ef(s,s.VERTEX_SHADER,x),E=Ef(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(E)||"",B=I.trim(),z=N.trim(),Z=L.trim(),V=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,E);else{let X=Rf(s,M,"vertex"),nt=Rf(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+nt)}else B!==""?Xt("WebGLProgram: Program Info Log:",B):(z===""||Z==="")&&(J=!1);J&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:z,prefix:v},fragmentShader:{log:Z,prefix:u}})}s.deleteShader(M),s.deleteShader(E),_=new rr(s,g),A=W_(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,D_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var ex=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(n){return n===Yi||n===ha||n===ua}function ix(n,t,e,i,s,r){let a=new qs,o=new ph,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,A,w,R,I,N){let L=R.fog,B=I.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||z,Z),J=p[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=nt!==void 0?nt.length:0,Rt=0;B.morphAttributes.position!==void 0&&(Rt=1),B.morphAttributes.normal!==void 0&&(Rt=2),B.morphAttributes.color!==void 0&&(Rt=3);let $t,K,St,It;if(J){let At=ui[J];$t=At.vertexShader,K=At.fragmentShader}else{$t=_.vertexShader,K=_.fragmentShader;let At=o.getVertexShaderStage(_),te=o.getFragmentShaderStage(_);o.update(_,At,te),St=At.id,It=te.id}let zt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Vt=I.isInstancedMesh===!0,Ne=I.isBatchedMesh===!0,Gt=!!_.map,ne=!!_.matcap,fe=!!V,it=fe&&V.isPMREMTexture===!0,mt=!!_.aoMap,ut=!!_.lightMap,Ct=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Kt=!!_.displacementMap,Ot=!!_.emissiveMap,se=!!_.metalnessMap,ce=!!_.roughnessMap,_e=_.anisotropy>0,F=_.clearcoat>0,Xe=_.diffuseRoughness>0,re=_.dispersion>0,we=_.retroreflectivity>0,dt=_.iridescence>0,ze=_.sheen>0,Ht=_.transmission>0,Zt=_e&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,S=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,rt=Xe&&!!_.diffuseRoughnessMap,tt=dt&&!!_.iridescenceMap,pt=dt&&!!_.iridescenceThicknessMap,_t=ze&&!!_.sheenColorMap,Q=ze&&!!_.sheenRoughnessMap,j=!!_.specularMap,gt=!!_.specularColorMap,Pt=!!_.specularIntensityMap,D=Ht&&!!_.transmissionMap,$=Ht&&!!_.thicknessMap,at=!!_.gradientMap,ht=!!_.alphaMap,Mt=_.alphaTest>0,Tt=!!_.alphaHash,kt=!!_.extensions,ot=li;_.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Qt=it?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:$t,fragmentShader:K,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ne,batchingColor:Ne&&I._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&I.instanceColor!==null,instancingMorph:Vt&&I.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:ne,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:it,envMapMaxLod:it?Qt.length-1:null,envMapSize:it?Qt[0].width:null,aoMap:mt,lightMap:ut,bumpMap:Ct,normalMap:yt,displacementMap:Kt,emissiveMap:Ot,normalMapObjectSpace:yt&&_.normalMapType===Ju,normalMapTangentSpace:yt&&_.normalMapType===xl,packedNormalMap:yt&&_.normalMapType===xl&&nx(_.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:_e,anisotropyMap:Zt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Xe,diffuseRoughnessMap:rt,dispersion:re,retroreflection:we,iridescence:dt,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:ze,sheenColorMap:_t,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:Pt,transmission:Ht,transmissionMap:D,thicknessMap:$,gradientMap:at,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:_.combine,mapUv:Gt&&m(_.map.channel),aoMapUv:mt&&m(_.aoMap.channel),lightMapUv:ut&&m(_.lightMap.channel),bumpMapUv:Ct&&m(_.bumpMap.channel),normalMapUv:yt&&m(_.normalMap.channel),displacementMapUv:Kt&&m(_.displacementMap.channel),emissiveMapUv:Ot&&m(_.emissiveMap.channel),metalnessMapUv:se&&m(_.metalnessMap.channel),roughnessMapUv:ce&&m(_.roughnessMap.channel),anisotropyMapUv:Zt&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(_.sheenRoughnessMap.channel),specularMapUv:j&&m(_.specularMap.channel),specularColorMapUv:gt&&m(_.specularColorMap.channel),specularIntensityMapUv:Pt&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:$&&m(_.thicknessMap.channel),alphaMapUv:ht&&m(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(yt||_e),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Gt||ht),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Rt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===be,decodeVideoTextureEmissive:Ot&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)A.push(w),A.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(u(A,_),d(A,_)),A.push(_.customProgramCacheKey),A.join()}function u(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function d(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let A=p[_.type],w;if(A){let R=ui[A];w=df.clone(R.uniforms)}else w=_.uniforms;return w}function y(_,A){let w=h.get(A);return w!==void 0?++w.usedTimes:(w=new tx(n,A,_,s),c.push(w),h.set(A,w)),w}function M(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:b}}function sx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Df(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,g,v,u,d){let x=n[t];return x===void 0?(x={id:p.id,object:p,geometry:m,material:g,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:u,group:d},n[t]=x):(x.id=p.id,x.object=p,x.geometry=m,x.material=g,x.materialVariant=a(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=u,x.group=d),t++,x}function l(p,m,g,v,u,d,x){x.reversedDepth===!0&&(u=-u);let y=o(p,m,g,v,u,d);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(p,m,g,v,u,d){let x=o(p,m,g,v,u,d);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,m){e.length>1&&e.sort(p||rx),i.length>1&&i.sort(m||Df),s.length>1&&s.sort(m||Df)}function f(){for(let p=t,m=n.length;p<m;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ax(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Nf,n.set(i,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new le};break;case"SpotLight":e={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function lx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cx=0;function hx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ux(n){let t=new ox,e=lx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ie,a=new Ie;function o(c){let h=0,f=0,p=0,m=0,g=0,v=0,u=0,d=0,x=0,y=0,M=0,E=0,b=0,_=0,A=0,w=0;c.sort(hx);for(let I=0,N=c.length;I<N;I++){let L=c[I],B=L.color,z=L.intensity,Z=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*z,f+=B.g*z,p+=B.b*z;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=V;let ft=X.getViewportCount();for(let Rt=0;Rt<ft;Rt++)i.sunShadowMatrix[v+Rt]=X.getMatrix(Rt),i.sunShadowCascade[v+Rt]=X._cascadeData[Rt];v+=ft,g++}i.sun[m]=J,m++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.directionalShadow[u]=nt,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=L.shadow.matrix,E++}i.directional[u]=J,u++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(B).multiplyScalar(z),J.distance=Z,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[x]=J;let X=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,X.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[x]=X.matrix,L.castShadow){let nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,i.spotShadow[x]=nt,i.spotShadowMap[x]=V,_++}x++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(B).multiplyScalar(z),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=J,y++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let X=L.shadow,nt=e.get(L);nt.shadowIntensity=X.intensity,nt.shadowBias=X.bias,nt.shadowNormalBias=X.normalBias,nt.shadowRadius=X.radius,nt.shadowMapSize=X.mapSize,nt.shadowCameraNear=X.camera.near,nt.shadowCameraFar=X.camera.far,i.pointShadow[d]=nt,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=L.shadow.matrix,b++}i.point[d]=J,d++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(z),J.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[M]=J,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.sunLength!==m||R.directionalLength!==u||R.pointLength!==d||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==A)&&(i.sun.length=m,i.directional.length=u,i.spot.length=x,i.rectArea.length=y,i.point.length=d,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,R.sunLength=m,R.directionalLength=u,R.pointLength=d,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=A,i.version=cx++)}function l(c,h){let f=0,p=0,m=0,g=0,v=0,u=0,d=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let M=c[x];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),p++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){let E=i.hemi[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(d),u++}}}return{setup:o,setupView:l,state:i}}function Uf(n){let t=new ux(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(n),t.set(s,[o])):r>=a.length?(o=new Uf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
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
}`,mx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],gx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ff=new Ie,fa=new O,lh=new O;function _x(n,t,e){let i=new zi,s=new ct,r=new ct,a=new Le,o=new vo,l=new yo,c={},h=e.maxTextureSize,f={[Xi]:mn,[mn]:Xi,[In]:In},p=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:dx,fragmentShader:px}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new yn(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let d=this.type;this.render=function(b,_,A){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===Eu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=d!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(z=>z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,z=b.length;B<z;B++){let Z=b[B],V=Z.shadow;if(V===void 0){Xt("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===er){if(Z.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new pn(s.x,s.y,{format:Yi,type:Pn,minFilter:je,magFilter:je,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new Ti(s.x,s.y,zn),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=ri,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe}else Z.isPointLight?(V.map=new pa(s.x),V.map.depthTexture=new Vr(s.x,$n)):(V.map=new pn(s.x,s.y),V.map.depthTexture=new Ti(s.x,s.y,$n)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=ri,this.type===fs?(V.map.depthTexture.compareFunction=X?Kc:$c,V.map.depthTexture.minFilter=je,V.map.depthTexture.magFilter=je):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let nt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,A);let ft=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:A.layers;for(let Rt=0;Rt<nt;Rt++){let $t=V.getCamera(Rt);if(Z.isPointLight){let K=V.camera,St=V.matrix,It=Z.distance||K.far;It!==K.far&&(K.far=It,K.updateProjectionMatrix()),fa.setFromMatrixPosition(Z.matrixWorld),K.position.copy(fa),lh.copy(K.position),lh.add(mx[Rt]),K.up.copy(gx[Rt]),K.lookAt(lh),K.updateMatrixWorld(),St.makeTranslation(-fa.x,-fa.y,-fa.z),Ff.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ff,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(Rt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}i=V.getFrustum(Rt),M(_,A,$t,Z,ft,this.type)}V.isPointLightShadow!==!0&&this.type===er&&x(V,A),V.needsUpdate=!1}d=this.type,u.needsUpdate=!1,n.setRenderTarget(w,R,I)};function x(b,_){let A=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:Yi,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,A,p,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,A,m,v,null)}function y(b,_,A,w){let R=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=A.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=R.uuid,L=_.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let z=B[L];z===void 0&&(z=R.clone(),B[L]=z,_.addEventListener("dispose",E)),R=z}if(R.visible=_.visible,R.wireframe=_.wireframe,w===er?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,A.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=A}return R}function M(b,_,A,w,R,I){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===er)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let B=t.update(b),z=b.material;if(Array.isArray(z)){let Z=B.groups;for(let V=0,J=Z.length;V<J;V++){let X=Z[V],nt=z[X.materialIndex];if(nt&&nt.visible){let ft=y(b,nt,w,I);b.onBeforeShadow(n,b,_,A,B,ft,X),n.renderBufferDirect(A,null,B,ft,b,X),b.onAfterShadow(n,b,_,A,B,ft,X)}}}else if(z.visible){let Z=y(b,z,w,I);b.onBeforeShadow(n,b,_,A,B,Z,null),n.renderBufferDirect(A,null,B,Z,b,null),b.onAfterShadow(n,b,_,A,B,Z,null)}}let L=b.children;for(let B=0,z=L.length;B<z;B++)M(L[B],_,A,w,R,I)}function E(b){b.target.removeEventListener("dispose",E);for(let A in c){let w=c[A],R=b.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function xx(n,t){function e(){let D=!1,$=new Le,at=null,ht=new Le(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!D&&(n.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){D=Mt},setClear:function(Mt,Tt,kt,ot,Qt){Qt===!0&&(Mt*=ot,Tt*=ot,kt*=ot),$.set(Mt,Tt,kt,ot),ht.equals($)===!1&&(n.clearColor(Mt,Tt,kt,ot),ht.copy($))},reset:function(){D=!1,at=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,at=null,ht=null,Mt=null;return{setReversed:function(Tt){if($!==Tt){let kt=t.get("EXT_clip_control");Tt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),$=Tt;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(Tt){Tt?bt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Tt){at!==Tt&&!D&&(n.depthMask(Tt),at=Tt)},setFunc:function(Tt){if($&&(Tt=of[Tt]),ht!==Tt){switch(Tt){case Ka:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case to:n.depthFunc(n.EQUAL);break;case eo:n.depthFunc(n.GEQUAL);break;case no:n.depthFunc(n.GREATER);break;case io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Tt}},setLocked:function(Tt){D=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,$&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){D=!1,at=null,ht=null,Mt=null,$=!1}}}function s(){let D=!1,$=null,at=null,ht=null,Mt=null,Tt=null,kt=null,ot=null,Qt=null;return{setTest:function(Ft){D||(Ft?bt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!D&&(n.stencilMask(Ft),$=Ft)},setFunc:function(Ft,At,te){(at!==Ft||ht!==At||Mt!==te)&&(n.stencilFunc(Ft,At,te),at=Ft,ht=At,Mt=te)},setOp:function(Ft,At,te){(Tt!==Ft||kt!==At||ot!==te)&&(n.stencilOp(Ft,At,te),Tt=Ft,kt=At,ot=te)},setLocked:function(Ft){D=Ft},setClear:function(Ft){Qt!==Ft&&(n.clearStencil(Ft),Qt=Ft)},reset:function(){D=!1,$=null,at=null,ht=null,Mt=null,Tt=null,kt=null,ot=null,Qt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},p={},m=new WeakMap,g=[],v=null,u=!1,d=null,x=null,y=null,M=null,E=null,b=null,_=null,A=new le(0,0,0),w=0,R=!1,I=null,N=null,L=null,B=null,z=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=J>=2);let nt=null,ft={},Rt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),K=new Le().fromArray(Rt),St=new Le().fromArray($t);function It(D,$,at,ht){let Mt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(D,Tt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<at;kt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D($+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return Tt}let zt={};zt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Gs),yt(!1),Kt(Rc),bt(n.CULL_FACE),ut(ds);function bt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Vt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ne(D,$){return D===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===$&&p[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),p[n.DRAW_FRAMEBUFFER]=$,p[n.READ_FRAMEBUFFER]=$,!0):p[D]===$?!1:(n.bindFramebuffer(D,$),p[D]=$,!0)}function Gt(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),p[D]||null}function ne(D,$){let at=g,ht=!1;if(D){at=m.get($),at===void 0&&(at=[],m.set($,at));let Mt=D.textures;if(at.length!==Mt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,kt=Mt.length;Tt<kt;Tt++)at[Tt]=n.COLOR_ATTACHMENT0+Tt;at.length=Mt.length,ht=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ht=!0);ht&&n.drawBuffers(at)}function fe(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let it={[ps]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Cu]:n.FUNC_REVERSE_SUBTRACT};it[Iu]=n.MIN,it[Pu]=n.MAX;let mt={[Lu]:n.ZERO,[Du]:n.ONE,[Nu]:n.SRC_COLOR,[Lc]:n.SRC_ALPHA,[Vu]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Dc]:n.ONE_MINUS_SRC_ALPHA,[zu]:n.ONE_MINUS_DST_COLOR,[Ou]:n.ONE_MINUS_DST_ALPHA,[Gu]:n.CONSTANT_COLOR,[Hu]:n.ONE_MINUS_CONSTANT_COLOR,[Wu]:n.CONSTANT_ALPHA,[ku]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(D,$,at,ht,Mt,Tt,kt,ot,Qt,Ft){if(D===ds){u===!0&&(Vt(n.BLEND),u=!1);return}if(u===!1&&(bt(n.BLEND),u=!0),D!==wu){if(D!==d||Ft!==R){if((x!==ps||E!==ps)&&(n.blendEquation(n.FUNC_ADD),x=ps,E=ps),Ft)switch(D){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFunc(n.ONE,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ic:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}y=null,M=null,b=null,_=null,A.set(0,0,0),w=0,d=D,R=Ft}return}Mt=Mt||$,Tt=Tt||at,kt=kt||ht,($!==x||Mt!==E)&&(n.blendEquationSeparate(it[$],it[Mt]),x=$,E=Mt),(at!==y||ht!==M||Tt!==b||kt!==_)&&(n.blendFuncSeparate(mt[at],mt[ht],mt[Tt],mt[kt]),y=at,M=ht,b=Tt,_=kt),(ot.equals(A)===!1||Qt!==w)&&(n.blendColor(ot.r,ot.g,ot.b,Qt),A.copy(ot),w=Qt),d=D,R=!1}function Ct(D,$){D.side===In?Vt(n.CULL_FACE):bt(n.CULL_FACE);let at=D.side===mn;$&&(at=!at),yt(at),D.blending===nr&&D.transparent===!1?ut(ds):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Kt(D){D!==Tu?(bt(n.CULL_FACE),D!==N&&(D===Rc?n.cullFace(n.BACK):D===Au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),N=D}function Ot(D){D!==L&&(V&&n.lineWidth(D),L=D)}function se(D,$,at){D?(bt(n.POLYGON_OFFSET_FILL),(B!==$||z!==at)&&(B=$,z=at,a.getReversed()&&($=-$,at=-at),n.polygonOffset($,at))):Vt(n.POLYGON_OFFSET_FILL)}function ce(D){D?bt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function _e(D){D===void 0&&(D=n.TEXTURE0+Z-1),nt!==D&&(n.activeTexture(D),nt=D)}function F(D,$,at){at===void 0&&(nt===null?at=n.TEXTURE0+Z-1:at=nt);let ht=ft[at];ht===void 0&&(ht={type:void 0,texture:void 0},ft[at]=ht),(ht.type!==D||ht.texture!==$)&&(nt!==at&&(n.activeTexture(at),nt=at),n.bindTexture(D,$||zt[D]),ht.type=D,ht.texture=$)}function Xe(){let D=ft[nt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function we(){try{n.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function dt(){try{n.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ze(){try{n.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function C(){try{n.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function S(){try{n.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function G(){try{n.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function rt(){try{n.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function tt(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function pt(D,$){f[D]!==$&&(n.pixelStorei(D,$),f[D]=$)}function _t(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function Q(D){St.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function j(D,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let ht=at.get(D);ht===void 0&&(ht=n.getUniformBlockIndex($,D.name),n.uniformBlockBinding($,ht,ht),at.set(D,ht))}function gt(D,$,at){let Mt=c.get($).get(D);l[Mt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},nt=null,ft={},p={},l={},m=new WeakMap,g=[],v=null,u=!1,d=null,x=null,y=null,M=null,E=null,b=null,_=null,A=new le(0,0,0),w=0,R=!1,I=null,N=null,L=null,B=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Vt,bindFramebuffer:Ne,getBoundFramebuffer:Gt,drawBuffers:ne,useProgram:fe,setBlending:ut,setMaterial:Ct,setFlipSided:yt,setCullFace:Kt,setLineWidth:Ot,setPolygonOffset:se,setScissorTest:ce,activeTexture:_e,bindTexture:F,unbindTexture:Xe,compressedTexImage2D:re,compressedTexImage3D:we,texImage2D:G,texImage3D:rt,pixelStorei:pt,getParameter:tt,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:C,texStorage3D:S,texSubImage2D:dt,texSubImage3D:ze,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Zt,scissor:_t,viewport:Q,reset:Pt}}function vx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,S){return u?new OffscreenCanvas(C,S):Dr("canvas")}function x(C,S,G){let rt=1,tt=Zt(C);if((tt.width>G||tt.height>G)&&(rt=G/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(rt*tt.width),_t=Math.floor(rt*tt.height);p===void 0&&(p=d(pt,_t));let Q=S?d(pt,_t):p;return Q.width=pt,Q.height=_t,Q.getContext("2d").drawImage(C,0,0,pt,_t),Xt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+_t+")."),Q}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function y(C){return C.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,G,rt,tt,pt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _t;rt&&(_t=t.get("EXT_texture_norm16"),_t||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&_t&&(Q=_t.R16_EXT),G===n.SHORT&&_t&&(Q=_t.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&_t&&(Q=_t.RG16_EXT),G===n.SHORT&&_t&&(Q=_t.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&_t&&(Q=_t.RGB16_EXT),G===n.SHORT&&_t&&(Q=_t.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let j=pt?Lr:oe.getTransfer(tt);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=j===be?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_t&&(Q=_t.RGBA16_EXT),G===n.SHORT&&_t&&(Q=_t.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,S){let G;return C?S===null||S===$n||S===gs?G=n.DEPTH24_STENCIL8:S===zn?G=n.DEPTH32F_STENCIL8:S===ir&&(G=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$n||S===gs?G=n.DEPTH_COMPONENT24:S===zn?G=n.DEPTH_COMPONENT32F:S===ir&&(G=n.DEPTH_COMPONENT16),G}function A(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==je?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){let S=new WeakRef(C);i.get(C).__ref=S,g.add(S),v.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function I(C){L(C.target)}function N(C){B(C.target)}function L(C){C.removeEventListener("dispose",I),R(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",N),R(C),J(C)}function z(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?B(S):L(S))}g.clear(),f.clear()}function Z(C){let S=i.get(C);if(S.__webglInit===void 0)return;let G=C.source,rt=m.get(G);if(rt){let tt=rt[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&V(C),Object.keys(rt).length===0&&m.delete(G)}i.remove(C)}function V(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let G=C.source,rt=m.get(G);delete rt[S.__cacheKey],a.memory.textures--}function J(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let pt=0;pt<S.__webglFramebuffer[tt].length;pt++)n.deleteFramebuffer(S.__webglFramebuffer[tt][pt]);else n.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)n.deleteFramebuffer(S.__webglFramebuffer[tt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=C.textures;for(let tt=0,pt=rt.length;tt<pt;tt++){let _t=i.get(rt[tt]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(rt[tt])}i.remove(C)}let X=0;function nt(){X=0}function ft(){return X}function Rt(C){X=C}function $t(){let C=X;return C>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function K(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function St(C,S){let G=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let rt=C.image;if(rt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(G,C,S);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function It(C,S){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ut(G,C,S);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function zt(C,S){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){ut(G,C,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function bt(C,S){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Ct(G,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let Vt={[Hs]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[so]:n.MIRRORED_REPEAT},Ne={[Pe]:n.NEAREST,[Uo]:n.NEAREST_MIPMAP_NEAREST,[Hc]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[Yu]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Gt={[Ku]:n.NEVER,[Qc]:n.ALWAYS,[Qu]:n.LESS,[$c]:n.LEQUAL,[ju]:n.EQUAL,[Kc]:n.GEQUAL,[tf]:n.GREATER,[ef]:n.NOTEQUAL};function ne(C,S){let G=S.magFilter,rt=S.minFilter;if(S.type===zn&&S.format!==ri&&S.format!==ci&&t.has("OES_texture_float_linear")===!1&&((G!==Pe||rt!==Pe&&rt!==Uo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Pe,rt=rt!==Pe&&rt!==je&&S.mipmaps.length>0?Uo:Pe),n.texParameteri(C,n.TEXTURE_WRAP_S,Vt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Vt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Vt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ne[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ne[rt]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Pe||S.minFilter!==Hc&&S.minFilter!==ms||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),w(S));let rt=S.source,tt=m.get(rt);tt===void 0&&(tt={},m.set(rt,tt));let pt=K(S);if(pt!==C.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[pt].usedTimes++;let _t=tt[C.__cacheKey];_t!==void 0&&(tt[C.__cacheKey].usedTimes--,_t.usedTimes===0&&V(S)),C.__cacheKey=pt,C.__webglTexture=tt[pt].texture}return G}function it(C,S,G){return Math.floor(Math.floor(C/G)/S)}function mt(C,S,G,rt){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,rt,S.data);else{pt.sort((Pt,D)=>Pt.start-D.start);let _t=0;for(let Pt=1;Pt<pt.length;Pt++){let D=pt[_t],$=pt[Pt],at=D.start+D.count,ht=it($.start,S.width,4),Mt=it(D.start,S.width,4);$.start<=at+1&&ht===Mt&&it($.start+$.count-1,S.width,4)===ht?D.count=Math.max(D.count,$.start+$.count-D.start):(++_t,pt[_t]=$)}pt.length=_t+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Pt=0,D=pt.length;Pt<D;Pt++){let $=pt[Pt],at=Math.floor($.start/4),ht=Math.ceil($.count/4),Mt=at%S.width,Tt=Math.floor(at/S.width),kt=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Tt,kt,ot,G,rt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function ut(C,S,G){let rt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=n.TEXTURE_3D);let tt=fe(C,S),pt=S.source;e.bindTexture(rt,C.__webglTexture,n.TEXTURE0+G);let _t=i.get(pt);if(pt.version!==_t.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ot=oe.getPrimaries(oe.workingColorSpace),Qt=S.colorSpace===Ei?null:oe.getPrimaries(S.colorSpace),Ft=S.colorSpace===Ei||ot===Qt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let j=x(S.image,!1,s.maxTextureSize);j=Ht(S,j);let gt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),D=b(S.internalFormat,gt,Pt,S.normalized,S.colorSpace,S.isVideoTexture);ne(rt,S);let $,at=S.mipmaps,ht=S.isVideoTexture!==!0,Mt=_t.__version===void 0||tt===!0,Tt=pt.dataReady,kt=A(S,j);if(S.isDepthTexture)D=_(S.format===ci,S.type),Mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,gt,Pt,null));else if(S.isDataTexture)if(at.length>0){ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,kt,D,at[0].width,at[0].height);for(let ot=0,Qt=at.length;ot<Qt;ot++)$=at[ot],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,gt,Pt,$.data):e.texImage2D(n.TEXTURE_2D,ot,D,$.width,$.height,0,gt,Pt,$.data);S.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(n.TEXTURE_2D,kt,D,j.width,j.height),Tt&&mt(S,j,gt,Pt)):e.texImage2D(n.TEXTURE_2D,0,D,j.width,j.height,0,gt,Pt,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,D,at[0].width,at[0].height,j.depth);for(let ot=0,Qt=at.length;ot<Qt;ot++)if($=at[ot],S.format!==Kn)if(gt!==null)if(ht){if(Tt)if(S.layerUpdates.size>0){let Ft=ah($.width,$.height,S.format,S.type);for(let At of S.layerUpdates){let te=$.data.subarray(At*Ft/$.data.BYTES_PER_ELEMENT,(At+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,At,$.width,$.height,1,gt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,gt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,D,$.width,$.height,j.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,j.depth,gt,Pt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,D,$.width,$.height,j.depth,0,gt,Pt,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,kt,D,at[0].width,at[0].height);for(let ot=0,Qt=at.length;ot<Qt;ot++)$=at[ot],S.format!==Kn?gt!==null?ht?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,gt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,D,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,gt,Pt,$.data):e.texImage2D(n.TEXTURE_2D,ot,D,$.width,$.height,0,gt,Pt,$.data)}else if(S.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,D,j.width,j.height,j.depth),Tt)if(S.layerUpdates.size>0){let ot=ah(j.width,j.height,S.format,S.type);for(let Qt of S.layerUpdates){let Ft=j.data.subarray(Qt*ot/j.data.BYTES_PER_ELEMENT,(Qt+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qt,j.width,j.height,1,gt,Pt,Ft)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,Pt,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,gt,Pt,j.data);else if(S.isData3DTexture)ht?(Mt&&e.texStorage3D(n.TEXTURE_3D,kt,D,j.width,j.height,j.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,Pt,j.data)):e.texImage3D(n.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,gt,Pt,j.data);else if(S.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(n.TEXTURE_2D,kt,D,j.width,j.height);else{let ot=j.width,Qt=j.height;for(let Ft=0;Ft<kt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,D,ot,Qt,0,gt,Pt,null),ot>>=1,Qt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),f.add(S),ot.onpaint=te=>{let qe=te.changedElements;for(let Hn of f)qe.includes(Hn.image)&&(Hn.needsUpdate=!0)},ot.requestPaint();return}let Qt;try{Qt=ot.getElementImageDefaultSize(j)}catch(te){if(te.name!=="InvalidStateError")throw te;ot.requestPaint();return}let Ft=Math.ceil(Qt.width),At=Math.ceil(Qt.height);if(Ft===0||At===0)return;(Mt||C.__width!==Ft||C.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,At,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ft,C.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ft,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&Mt){let ot=Zt(at[0]);e.texStorage2D(n.TEXTURE_2D,kt,D,ot.width,ot.height)}for(let ot=0,Qt=at.length;ot<Qt;ot++)$=at[ot],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,gt,Pt,$):e.texImage2D(n.TEXTURE_2D,ot,D,gt,Pt,$);S.generateMipmaps=!1}else if(ht){if(Mt){let ot=Zt(j);e.texStorage2D(n.TEXTURE_2D,kt,D,ot.width,ot.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,j)}else e.texImage2D(n.TEXTURE_2D,0,D,gt,Pt,j);y(S)&&S.mipmapsAutoUpdate===!0&&M(rt),_t.__version=pt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,G){if(S.image.length!==6)return;let rt=fe(C,S),tt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let pt=i.get(tt);if(tt.version!==pt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);let _t=oe.getPrimaries(oe.workingColorSpace),Q=S.colorSpace===Ei?null:oe.getPrimaries(S.colorSpace),j=S.colorSpace===Ei||_t===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Pt=S.image[0]&&S.image[0].isDataTexture,D=[];for(let At=0;At<6;At++)!gt&&!Pt?D[At]=x(S.image[At],!0,s.maxCubemapSize):D[At]=Pt?S.image[At].image:S.image[At],D[At]=Ht(S,D[At]);let $=D[0],at=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Mt=b(S.internalFormat,at,ht,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,kt=pt.__version===void 0||rt===!0,ot=tt.dataReady,Qt=A(S,$);ne(n.TEXTURE_CUBE_MAP,S);let Ft;if(S.isDepthTexture){if(Mt=_(S.format===ci,S.type),kt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,$.width,$.height,0,at,ht,null)}else if(gt){Tt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,Mt,$.width,$.height);for(let At=0;At<6;At++){Ft=D[At].mipmaps;for(let te=0;te<Ft.length;te++){let qe=Ft[te];S.format!==Kn?at!==null?Tt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,qe.width,qe.height,at,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Mt,qe.width,qe.height,0,qe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,qe.width,qe.height,at,ht,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Mt,qe.width,qe.height,0,at,ht,qe.data)}}}else{if(Ft=S.mipmaps,Tt&&kt){Ft.length>0&&Qt++;let At=Zt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,Mt,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,D[At].width,D[At].height,at,ht,D[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,D[At].width,D[At].height,0,at,ht,D[At].data);for(let te=0;te<Ft.length;te++){let Hn=Ft[te].image[At].image;Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,Hn.width,Hn.height,at,ht,Hn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Mt,Hn.width,Hn.height,0,at,ht,Hn.data)}}else{Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,at,ht,D[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,at,ht,D[At]);for(let te=0;te<Ft.length;te++){let qe=Ft[te];Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,at,ht,qe.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Mt,at,ht,qe.image[At])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),pt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function yt(C,S,G,rt,tt,pt){let _t=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),j=b(G.internalFormat,_t,Q,G.normalized,G.colorSpace),gt=i.get(S),Pt=i.get(G);if(Pt.__renderTarget=S,!gt.__hasExternalTextures){let D=Math.max(1,S.width>>pt),$=Math.max(1,S.height>>pt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,j,D,$,S.depth,0,_t,Q,null):e.texImage2D(tt,pt,j,D,$,0,_t,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),dt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,tt,Pt.__webglTexture,0,we(S)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,tt,Pt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Kt(C,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let rt=S.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,pt=_(S.stencilBuffer,tt),_t=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(S),pt,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,C)}else{let rt=S.textures;for(let tt=0;tt<rt.length;tt++){let pt=rt[tt],_t=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),j=b(pt.internalFormat,_t,Q,pt.normalized,pt.colorSpace);dt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we(S),j,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,we(S),j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(C,S,G){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(S.depthTexture);tt.__renderTarget=S;let pt=rt?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||pt.width!==S.width||pt.height!==S.height)&&(pt.width=S.width,pt.height=S.height,S.depthTexture.needsUpdate=!0),rt?bt(S.depthTexture,0):St(S.depthTexture,0);let _t=tt.__webglTexture,Q=we(S),j=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,gt=S.depthTexture.format===ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ri)dt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,j,_t,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,gt,j,_t,0);else if(S.depthTexture.format===ci)dt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,j,_t,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,gt,j,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let S=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=rt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)Ot(S.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?Ot(S.__webglFramebuffer[0],C,0):Ot(S.__webglFramebuffer,C,0);else if(G){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=n.createRenderbuffer(),Kt(S.__webglDepthbuffer[rt],C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Kt(S.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,S,G){let rt=i.get(C);S!==void 0&&yt(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&se(C)}function _e(C){let S=C.texture,G=i.get(C),rt=i.get(S);C.addEventListener("dispose",N),w(C);let tt=C.textures,pt=C.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=S.version,a.memory.textures++),pt){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let j=0;j<S.mipmaps.length;j++)G.__webglFramebuffer[Q][j]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_t)for(let Q=0,j=tt.length;Q<j;Q++){let gt=i.get(tt[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<tt.length;Q++){let j=tt[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let gt=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),D=b(j.internalFormat,gt,Pt,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),$=we(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,D,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)yt(G.__webglFramebuffer[Q][j],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else yt(G.__webglFramebuffer[Q],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let Q=0,j=tt.length;Q<j;Q++){let gt=tt[Q],Pt=i.get(gt),D=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Pt.__webglTexture),ne(D,gt),yt(G.__webglFramebuffer,C,gt,n.COLOR_ATTACHMENT0+Q,D,0),y(gt)&&M(D)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),ne(Q,S),S.mipmaps.length>0)for(let j=0;j<S.mipmaps.length;j++)yt(G.__webglFramebuffer[j],C,S,n.COLOR_ATTACHMENT0,Q,j);else yt(G.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,Q,0);y(S)?M(Q):S.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function F(C){let S=C.textures;for(let G=0,rt=S.length;G<rt;G++){let tt=S[G];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let pt=E(C),_t=i.get(tt).__webglTexture;e.bindTexture(pt,_t),M(pt),e.unbindTexture()}}}let Xe=[];function re(C){if(C.samples>0){if(dt(C)===!1){let S=C.textures,G=C.width,rt=C.height,tt=n.COLOR_BUFFER_BIT,pt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(C),Q=S.length>1;if(Q)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Pt=i.get(S[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,G,rt,0,0,G,rt,tt,n.NEAREST),l===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xe.push(pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);let Pt=i.get(S[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ze(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ht(C,S){let G=C.colorSpace,rt=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==as&&G!==Ei&&(oe.getTransfer(G)===be?(rt!==Kn||tt!==Mn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",G)),S}function Zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$t,this.resetTextureUnits=nt,this.getTextureUnits=ft,this.setTextureUnits=Rt,this.setTexture2D=St,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=bt,this.rebindTextures=ce,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=dt,this.dispose=z}function yx(n,t){function e(i,s=Ei){let r,a=oe.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wc)return n.BYTE;if(i===kc)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===Fo)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Yc)return n.ALPHA;if(i===Zc)return n.RGB;if(i===Kn)return n.RGBA;if(i===ri)return n.DEPTH_COMPONENT;if(i===ci)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===zo)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===Vo)return n.RG_INTEGER;if(i===Go)return n.RGBA_INTEGER;if(i===aa||i===oa||i===la||i===ca)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Wo||i===ko||i===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qo||i===Yo||i===Zo||i===Jo||i===$o||i===ha||i===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qo||i===Yo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jo)return r.COMPRESSED_R11_EAC;if(i===$o)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ha)return r.COMPRESSED_RG11_EAC;if(i===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qo||i===jo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===ua||i===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sx=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:Mx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ai{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,g=null,v=typeof XRWebGLBinding<"u",u=new gh,d={},x=e.getContextAttributes(),y=null,M=null,E=[],b=[],_=new ct,A=null,w=null,R=new fn;R.viewport=new Le;let I=new fn;I.viewport=new Le;let N=[R,I],L=new Do,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let St=E[K];return St===void 0&&(St=new Ys,E[K]=St),St.getTargetRaySpace()},this.getControllerGrip=function(K){let St=E[K];return St===void 0&&(St=new Ys,E[K]=St),St.getGripSpace()},this.getHand=function(K){let St=E[K];return St===void 0&&(St=new Ys,E[K]=St),St.getHandSpace()};function Z(K){let St=b.indexOf(K.inputSource);if(St===-1)return;let It=E[St];It!==void 0&&(It.update(K.inputSource,K.frame,c||a),It.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let K=0;K<E.length;K++){let St=b[K];St!==null&&(b[K]=null,E[K].disconnect(St))}B=null,z=null,u.reset();for(let K in d)delete d[K];if(t.setRenderTarget(y),m=null,p=null,f=null,s=null,M=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=x.stencil?ci:ri,zt=x.stencil?gs:$n);let Vt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new pn(p.textureWidth,p.textureHeight,{format:Kn,type:Mn,depthTexture:new Ti(p.textureWidth,p.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let It={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new pn(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function J(K){for(let St=0;St<K.removed.length;St++){let It=K.removed[St],zt=b.indexOf(It);zt>=0&&(b[zt]=null,E[zt].disconnect(It))}for(let St=0;St<K.added.length;St++){let It=K.added[St],zt=b.indexOf(It);if(zt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=b.length){b.push(It),zt=Vt;break}else if(b[Vt]===null){b[Vt]=It,zt=Vt;break}if(zt===-1)break}let bt=E[zt];bt&&bt.connect(It)}}function X(K,St){St===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(St.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let St=K.near,It=K.far;u.texture!==null&&(u.depthNear>0&&(St=u.depthNear),u.depthFar>0&&(It=u.depthFar)),L.near=I.near=R.near=St,L.far=I.far=R.far=It,(B!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,z=L.far),L.layers.mask=K.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let zt=K.parent,bt=L.cameras;X(L,zt);for(let Vt=0;Vt<bt.length;Vt++)X(bt[Vt],zt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,L,zt)};function nt(K,St,It){It===null?K.matrix.copy(St.matrixWorld):(K.matrix.copy(It.matrixWorld),K.matrix.invert(),K.matrix.multiply(St.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(St.projectionMatrix),K.projectionMatrixInverse.copy(St.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(L)},this.getCameraTexture=function(K){return d[K]};let ft=null;function Rt(K,St){if(h=St.getViewerPose(c||a),g=St,h!==null){let It=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let zt=!1;It.length!==L.cameras.length&&(L.cameras.length=0,zt=!0);for(let Gt=0;Gt<It.length;Gt++){let ne=It[Gt],fe=null;if(m!==null)fe=m.getViewport(ne);else{let mt=f.getViewSubImage(p,ne);fe=mt.viewport,Gt===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let it=N[Gt];it===void 0&&(it=new fn,it.layers.enable(Gt),it.viewport=new Le,N[Gt]=it),it.matrix.fromArray(ne.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ne.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(L.matrix.copy(it.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),zt===!0&&L.cameras.push(it)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Gt=f.getDepthInformation(It[0]);Gt&&Gt.isValid&&Gt.texture&&u.init(Gt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Gt=0;Gt<It.length;Gt++){let ne=It[Gt].camera;if(ne){let fe=d[ne];fe||(fe=new Gr,d[ne]=fe);let it=f.getCameraImage(ne);fe.sourceTexture=it}}}}for(let It=0;It<E.length;It++){let zt=b[It],bt=E[It];zt!==null&&bt!==void 0&&bt.update(zt,St,c||a)}ft&&ft(K,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}let $t=new Of;$t.setAnimationLoop(Rt),this.setAnimationLoop=function(K){ft=K},this.dispose=function(){}}},bx=new Ie,Yf=new Jt;Yf.set(-1,0,0,0,1,0,0,0,1);function Tx(n,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,ih(n)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,x,y,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(u,d):d.isMeshLambertMaterial?(r(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(u,d),f(u,d)):d.isMeshPhongMaterial?(r(u,d),h(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(u,d),p(u,d),d.isMeshPhysicalMaterial&&m(u,d,M)):d.isMeshMatcapMaterial?(r(u,d),g(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),v(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(a(u,d),d.isLineDashedMaterial&&o(u,d)):d.isPointsMaterial?l(u,d,x,y):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===mn&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===mn&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let x=t.get(d),y=x.envMap,M=x.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Yf),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function a(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function o(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,x,y){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*x,u.scale.value=y*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function h(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function f(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function p(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function m(u,d,x){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===mn&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,d){d.matcap&&(u.matcap.value=d.matcap)}function v(u,d){let x=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ax(n,t,e,i){let s={},r={};function a(x,y){let M=y.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",u));let E=y.program;i.updateUBOMapping(x,E);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let y=n.createBuffer(),M=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],M=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,_=M.length;b<_;b++){let A=M[b];if(Array.isArray(A))for(let w=0,R=A.length;w<R;w++)h(A[w],b,w,E);else h(A,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,y,M,E){if(p(x,y,M,E)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let A=0;for(let w=0;w<_.length;w++){let R=_[w],I=v(R,!0);f(R,x.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function p(x,y,M,E){let b=x.value,_=y+"_"+M;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let A=E[_],w=!1;for(let R=0;R<b.length;R++)m(b[R],A,R)===!0&&(w=!0);return w}return m(b,E,_)}function m(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{let E=y[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let y=x.uniforms,M=0,E=16;for(let _=0,A=y.length;_<A;_++){let w=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,I=w.length;R<I;R++){let N=w[R],L=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(y[_])||Array.isArray(N.value),z=M;for(let V=0,J=L.length;V<J;V++){let X=L[V],nt=v(X,B),ft=M%E,Rt=ft%nt.boundary,$t=ft+Rt;M+=Rt,$t!==0&&E-$t<nt.storage&&(M+=E-$t),V===0&&(z=M),M+=nt.storage}let Z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Z((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let b=M%E;return b>0&&(M+=E-b),x.__size=M,x.__cache={},this}function v(x,y){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(x){let y=x.target;y.removeEventListener("dispose",u),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:d}}var Ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function wx(){return hi===null&&(hi=new ho(Ex,16,16,Yi,Pn),hi.name="DFG_LUT",hi.minFilter=je,hi.magFilter=je,hi.wrapS=ii,hi.wrapT=ii,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Al=class{constructor(t={}){let{canvas:e=sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Mn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=m,u=new Set([Go,Vo,zo]),d=new Set([Mn,$n,ir,gs,Oo,Bo]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],A=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,L=null,B=null,z=null;this._outputColorSpace=An;let Z=0,V=0,J=null,X=-1,nt=null,ft=new Le,Rt=new Le,$t=null,K=new le(0),St=0,It=e.width,zt=e.height,bt=1,Vt=null,Ne=null,Gt=new Le(0,0,It,zt),ne=new Le(0,0,It,zt),fe=!1,it=new zi,mt=new uo,ut=!1,Ct=!1,yt=new Ie,Kt=new O,Ot=new Le,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function _e(){return J===null?bt:1}let F=i;function Xe(T,U){return e.getContext(T,U)}let re,we,dt,ze,Ht,Zt,C,S,G,rt,tt,pt,_t,Q,j,gt,Pt,D,$,at,ht,Mt,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let U="webgl2";if(F=Xe(U,T),F===null)throw Xe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Wt("WebGLRenderer: "+T.message),T}function kt(){re=new Bg(F),re.init(),ht=new yx(F,re),we=new wg(F,re,t,ht),dt=new xx(F,re),we.reversedDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),B=F.createFramebuffer(),z=F.createFramebuffer(),ze=new Gg(F),Ht=new sx,Zt=new vx(F,re,dt,Ht,we,ht,ze),C=new Og(R),S=new Vp(F),Mt=new Ag(F,S),G=new zg(F,S,ze,Mt),rt=new Wg(F,G,S,Mt,ze),D=new Hg(F,we,Zt),j=new Rg(Ht),tt=new ix(R,C,re,we,Mt,j),pt=new Tx(R,Ht),_t=new ax,Q=new fx(re),Pt=new Tg(R,C,dt,rt,g,l),gt=new _x(R,rt,we),Tt=new Ax(F,ze,we,dt),$=new Eg(F,re,ze),at=new Vg(F,re,ze),ze.programs=tt.programs,R.capabilities=we,R.extensions=re,R.properties=Ht,R.renderLists=_t,R.shadowMap=gt,R.state=dt,R.info=ze}v!==Mn&&(w=new Xg(v,e.width,e.height,o,s,r));let ot=new _h(R,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T===void 0||T===bt||(bt=T,this.setSize(It,zt,!1))},this.getSize=function(T){return T.set(It,zt)},this.setSize=function(T,U,Y=!0){if(ot.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,zt=U,e.width=Math.floor(T*bt),e.height=Math.floor(U*bt),Y===!0&&(e.style.width=T+"px",e.style.height=U+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(It*bt,zt*bt).floor()},this.setDrawingBufferSize=function(T,U,Y){It=T,zt=U,bt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(U*Y),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Mn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,U,Y,H){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,U,Y,H),dt.viewport(ft.copy(Gt).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,U,Y,H){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,U,Y,H),dt.scissor(Rt.copy(ne).multiplyScalar(_e()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){dt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Ne=T},this.getClearColor=function(T){return T.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,Y=!0){let H=0;if(T){let W=!1;if(J!==null){let xt=J.texture.format;W=u.has(xt)}if(W){let xt=J.texture.type,Lt=d.has(xt),vt=Pt.getClearColor(),wt=Pt.getClearAlpha(),Bt=vt.r,Yt=vt.g,he=vt.b;Lt?(x[0]=Bt,x[1]=Yt,x[2]=he,x[3]=wt,F.clearBufferuiv(F.COLOR,0,x)):(y[0]=Bt,y[1]=Yt,y[2]=he,y[3]=wt,F.clearBufferiv(F.COLOR,0,y))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),w!==null&&w.dispose(),Pt.dispose(),_t.dispose(),Q.dispose(),Zt.dispose(),Ht.dispose(),C.dispose(),rt.dispose(),G.dispose(),Mt.dispose(),Tt.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Nh),ot.removeEventListener("sessionend",Uh),Ki.stop()};function Qt(T){T.preventDefault(),th("WebGLRenderer: Context Lost."),I=!0}function Ft(){th("WebGLRenderer: Context Restored."),I=!1;let T=ze.autoReset,U=gt.enabled,Y=gt.autoUpdate,H=gt.needsUpdate,W=gt.type;kt(),ze.autoReset=T,gt.enabled=U,gt.autoUpdate=Y,gt.needsUpdate=H,gt.type=W}function At(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){let U=T.target;U.removeEventListener("dispose",te),qe(U)}function qe(T){Hn(T),Ht.remove(T)}function Hn(T){let U=Ht.get(T).programs;U!==void 0&&(U.forEach(function(Y){tt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,Y,H,W,xt){U===null&&(U=se);let Lt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=vd(T,U,Y,H,W);dt.setMaterial(H,Lt);let wt=Y.index,Bt=1;if(H.wireframe===!0){if(wt=G.getWireframeAttribute(Y),wt===void 0)return;Bt=2}let Yt=Y.drawRange,he=Y.attributes.position,Ut=Yt.start*Bt,ae=(Yt.start+Yt.count)*Bt;xt!==null&&(Ut=Math.max(Ut,xt.start*Bt),ae=Math.min(ae,(xt.start+xt.count)*Bt)),wt!==null?(Ut=Math.max(Ut,0),ae=Math.min(ae,wt.count)):he!=null&&(Ut=Math.max(Ut,0),ae=Math.min(ae,he.count));let Ve=ae-Ut;if(Ve<0||Ve===1/0)return;Mt.setup(W,H,vt,Y,wt);let Ce,Re=$;if(wt!==null&&(Ce=S.get(wt),Re=at,Re.setIndex(Ce)),W.isMesh)H.wireframe===!0?(dt.setLineWidth(H.wireframeLinewidth*_e()),Re.setMode(F.LINES)):Re.setMode(F.TRIANGLES);else if(W.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),dt.setLineWidth(sn*_e()),W.isLineSegments?Re.setMode(F.LINES):W.isLineLoop?Re.setMode(F.LINE_LOOP):Re.setMode(F.LINE_STRIP)}else W.isPoints?Re.setMode(F.POINTS):W.isSprite&&Re.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Re.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let sn=W._multiDrawStarts,Dt=W._multiDrawCounts,un=W._multiDrawCount,ye=wt?S.get(wt).bytesPerElement:1,Qi=Ht.get(H).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)Qi.setValue(F,"_gl_DrawID",rn),Re.render(sn[rn]/ye,Dt[rn])}else if(W.isInstancedMesh)Re.renderInstances(Ut,Ve,W.count);else if(Y.isInstancedBufferGeometry){let sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,sn);Re.renderInstances(Ut,Ve,Dt)}else Re.render(Ut,Ve)};function Dh(T,U,Y,H){N!==null&&T.isNodeMaterial&&N.setObject(H,T),ut===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,br(T,U,H),T.side=Xi,T.needsUpdate=!0,br(T,U,H),T.side=In):br(T,U,H)}this.compile=function(T,U,Y=null){Y===null&&(Y=T),N!==null&&N.renderStart(T,U,Y),b=Q.get(Y),b.init(U),A.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Ct=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Ct),ut===!0&&j.setGlobalState(this.clippingPlanes,U),N!==null&&gt.render(b.state.shadowsArray,Y,U);let H=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xt=W.material;if(xt)if(Array.isArray(xt))for(let Lt=0;Lt<xt.length;Lt++){let vt=xt[Lt];Dh(vt,Y,U,W),H.add(vt)}else Dh(xt,Y,U,W),H.add(xt)}),b=A.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(T,U,Y=null){let H=this.compile(T,U,Y);return new Promise(W=>{function xt(){if(H.forEach(function(Lt){let wt=Ht.get(Lt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Lt)}),H.size===0){W(T);return}setTimeout(xt,10)}re.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Gl=null;function _d(T){Gl&&Gl(T)}function Nh(){Ki.stop()}function Uh(){Ki.start()}let Ki=new Of;Ki.setAnimationLoop(_d),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){Gl=T,ot.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},ot.addEventListener("sessionstart",Nh),ot.addEventListener("sessionend",Uh),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,U);let Y=ot.enabled===!0&&ot.isPresenting===!0,H=w!==null&&(J===null||Y)&&w.begin(R,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,J),b=Q.get(T,A.length),b.init(U),b.state.textureUnits=Zt.getTextureUnits(),A.push(b),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?mt.setFromArrayCamera(U):it.setFromProjectionMatrix(yt,Un,U.reversedDepth),Ct=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Ct),E=_t.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&Hl(Lt,U,-1/0,R.sortObjects)}Hl(T,U,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Vt,Ne),ce=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ce&&Pt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();let W=b.state.shadowsArray;if(gt.render(W,T,U),ut===!0&&j.endShadows(),(H&&w.hasRenderPass())===!1){let Lt=E.opaque,vt=E.transmissive;if(b.setupLights(),U.isArrayCamera){let wt=U.cameras;if(vt.length>0)for(let Bt=0,Yt=wt.length;Bt<Yt;Bt++){let he=wt[Bt];Oh(Lt,vt,T,he)}ce&&Pt.render(T);for(let Bt=0,Yt=wt.length;Bt<Yt;Bt++){let he=wt[Bt];Fh(E,T,he,he.viewport)}}else vt.length>0&&Oh(Lt,vt,T,U),ce&&Pt.render(T),Fh(E,T,U)}J!==null&&V===0&&(Zt.updateMultisampleRenderTarget(J),Zt.updateRenderTargetMipmap(J)),H&&w.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),Mt.resetDefaultState(),X=-1,nt=null,A.pop(),A.length>0?(b=A[A.length-1],Zt.setTextureUnits(b.state.textureUnits),ut===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Hl(T,U,Y,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Lt=U.isArrayCamera?mt:it;if(!T.frustumCulled||T.intersectsFrustum(Lt)){H&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let vt=rt.update(T),wt=T.material;wt.visible&&E.push(T,vt,wt,Y,Ot.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Lt=U.isArrayCamera?mt:it;if(!T.frustumCulled||T.intersectsFrustum(Lt)){let vt=rt.update(T),wt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(wt)){let Bt=vt.groups;for(let Yt=0,he=Bt.length;Yt<he;Yt++){let Ut=Bt[Yt],ae=wt[Ut.materialIndex];ae&&ae.visible&&E.push(T,vt,ae,Y,Ot.z,Ut,U)}}else wt.visible&&E.push(T,vt,wt,Y,Ot.z,null,U)}}}let xt=T.children;for(let Lt=0,vt=xt.length;Lt<vt;Lt++)Hl(xt[Lt],U,Y,H)}function Fh(T,U,Y,H){let{opaque:W,transmissive:xt,transparent:Lt}=T;b.setupLightsView(Y),ut===!0&&j.setGlobalState(R.clippingPlanes,Y),H&&dt.viewport(ft.copy(H)),W.length>0&&ya(W,U,Y),xt.length>0&&ya(xt,U,Y),Lt.length>0&&ya(Lt,U,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Oh(T,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ut=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new pn(1,1,{generateMipmaps:!0,type:Ut?Pn:Mn,minFilter:ms,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let xt=b.state.transmissionRenderTarget[H.id],Lt=H.viewport||ft;xt.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(K),St=R.getClearAlpha(),St<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Pt.render(Y);let Yt=R.toneMapping;R.toneMapping=li;let he=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ut===!0&&j.setGlobalState(R.clippingPlanes,H),ya(T,Y,H),Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ae=0,Ve=U.length;ae<Ve;ae++){let Ce=U[ae],{object:Re,geometry:sn,material:Dt,group:un}=Ce;if(Dt.side===In&&Re.layers.test(H.layers)){let ye=Dt.side;Dt.side=mn,Dt.needsUpdate=!0,Bh(Re,Y,H,sn,Dt,un),Dt.side=ye,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Zt.updateMultisampleRenderTarget(xt),Zt.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,wt,Bt),R.setClearColor(K,St),he!==void 0&&(H.viewport=he),R.toneMapping=Yt}function ya(T,U,Y){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,xt=T.length;W<xt;W++){let Lt=T[W],{object:vt,geometry:wt,group:Bt}=Lt,Yt=Lt.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),vt.layers.test(Y.layers)&&Bh(vt,U,Y,wt,Yt,Bt)}}function Bh(T,U,Y,H,W,xt){N!==null&&W.isNodeMaterial&&N.setObject(T,W),T.onBeforeRender(R,U,Y,H,W,xt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,U,Y,H,T,xt),W.transparent===!0&&W.side===In&&W.forceSinglePass===!1?(W.side=mn,W.needsUpdate=!0,R.renderBufferDirect(Y,U,H,W,T,xt),W.side=Xi,W.needsUpdate=!0,R.renderBufferDirect(Y,U,H,W,T,xt),W.side=In):R.renderBufferDirect(Y,U,H,W,T,xt),T.onAfterRender(R,U,Y,H,W,xt)}function zh(T){let U=0;for(let Y of T)Y.texture!==null&&U++;return U}function br(T,U,Y){U.isScene!==!0&&(U=se);let H=Ht.get(T),W=b.state.lights,xt=b.state.shadowsArray,Lt=W.state.version,vt=tt.getParameters(T,W.state,xt,U,Y,b.state.lightProbeGridArray),wt=tt.getProgramCacheKey(vt),Bt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",te),Bt=new Map,H.programs=Bt,H.programVariants=new Map);let he=Bt.get(wt);if(he!==void 0){if(H.currentProgram===he&&H.lightsStateVersion===Lt)return Gh(T,vt),he}else vt.uniforms=tt.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Y,vt),T.onBeforeCompile(vt,R),he=tt.acquireProgram(vt,wt),Bt.set(wt,he),H.uniforms=vt.uniforms;let Ut=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=j.uniform),Gh(T,vt),H.needsLights=Md(T),H.lightsStateVersion=Lt,H.needsLights&&(Ut.ambientLightColor.value=W.state.ambient,Ut.sunLights.value=W.state.sun,Ut.sunLightShadows.value=W.state.sunShadow,Ut.directionalLights.value=W.state.directional,Ut.directionalLightShadows.value=W.state.directionalShadow,Ut.spotLights.value=W.state.spot,Ut.spotLightShadows.value=W.state.spotShadow,Ut.rectAreaLights.value=W.state.rectArea,Ut.ltc_1.value=W.state.rectAreaLTC1,Ut.ltc_2.value=W.state.rectAreaLTC2,Ut.pointLights.value=W.state.point,Ut.pointLightShadows.value=W.state.pointShadow,Ut.hemisphereLights.value=W.state.hemi,Ut.sunShadowMatrix.value=W.state.sunShadowMatrix,Ut.sunShadowCascade.value=W.state.sunShadowCascade,Ut.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ut.spotLightMatrix.value=W.state.spotLightMatrix,Ut.spotLightMap.value=W.state.spotLightMap,Ut.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=zh(b.state.lightProbeGridArray),H.currentProgram=he,H.uniformsList=null,he}function xd(T,U,Y,H,W){let xt=Ht.get(T),Lt=xt.currentProgram.id+","+H+","+W,vt=xt.programVariants.get(Lt);return vt===void 0?(vt=br(T,U,Y),xt.programVariants.set(Lt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=W),vt}function Vh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Gh(T,U){let Y=Ht.get(T);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function vd(T,U,Y,H,W){U.isScene!==!0&&(U=se),Zt.resetTextureUnits();let xt=U.fog,Lt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,vt=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:oe.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=C.get(H.envMap||Lt,wt),Yt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!Y.morphAttributes.position,ae=!!Y.morphAttributes.normal,Ve=!!Y.morphAttributes.color,Ce=li;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Re=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,sn=Re!==void 0?Re.length:0,Dt=Ht.get(H),un=b.state.lights;if(ut===!0&&(Ct===!0||T!==nt)){let Ue=T===nt&&H.id===X;j.setState(H,T,Ue)}let ye=!1,Qi=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==un.state.version||W.isBatchedMesh&&Dt.batching===!1||!W.isBatchedMesh&&Dt.batching===!0||W.isBatchedMesh&&Dt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Dt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Dt.instancing===!1||!W.isInstancedMesh&&Dt.instancing===!0||W.isSkinnedMesh&&Dt.skinning===!1||!W.isSkinnedMesh&&Dt.skinning===!0||W.isInstancedMesh&&Dt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Dt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Dt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Dt.instancingMorph===!1&&W.morphTexture!==null||Dt.envMap!==Bt||H.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Yt||Dt.vertexTangents!==he||Dt.morphTargets!==Ut||Dt.morphNormals!==ae||Dt.morphColors!==Ve||Dt.morphTargetsCount!==sn||Dt.numLightProbeGrids!==zh(b.state.lightProbeGridArray)?ye=!0:(Dt.outputColorSpace!==vt||Dt.toneMapping!==Ce)&&(Qi=!0):(ye=!0,Dt.__version=H.version);let rn=Dt.currentProgram;(ye===!0||Qi===!0)&&(rn=Qi===!0?xd(H,U,W,vt,Ce):br(H,U,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,rn,Dt));let Ma=!1,Li=!1,ji=!1,pe=rn.getUniforms(),Qe=Dt.uniforms;if(dt.useProgram(rn.program)&&(Ma=!0,Li=!0,ji=!0),H.id!==X&&(X=H.id,Li=!0),Ma||nt!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",T.projectionMatrix),pe.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ze=pe.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,Kt.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Li=!0,ji=!0)}if(Dt.needsLights&&(un.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",un.state.sunShadowMap,Zt),un.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",un.state.directionalShadowMap,Zt),un.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",un.state.spotShadowMap,Zt),un.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",un.state.pointShadowMap,Zt)),W.isSkinnedMesh){pe.setOptional(F,W,"bindMatrix"),pe.setOptional(F,W,"bindMatrixInverse");let Ue=W.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),pe.setValue(F,"boneTexture",Ue.boneTexture,Zt))}W.isBatchedMesh&&(pe.setOptional(F,W,"batchingTexture"),pe.setValue(F,"batchingTexture",W._matricesTexture,Zt),pe.setOptional(F,W,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",W._indirectTexture,Zt),pe.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",W._colorsTexture,Zt));let Wn=Y.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&D.update(W,Y,rn),(Li||Dt.receiveShadow!==W.receiveShadow)&&(Dt.receiveShadow=W.receiveShadow,pe.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=wx()),Li){if(pe.setValue(F,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&yd(Qe,ji),xt&&H.fog===!0&&pt.refreshFogUniforms(Qe,xt),pt.refreshMaterialUniforms(Qe,H,bt,zt,b.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ue=M,Ze=0;for(let ti of b.state.lightProbeGridArray)ti.texture!==null&&(Ue.textures[Ze]=ti.texture,Ue.min[Ze]=ti.boundingBox.min,Ue.max[Ze]=ti.boundingBox.max,Ue.resolution[Ze]=ti.resolution,Ue.intensity[Ze]=ti.intensity,Ze++);for(let ti in Ue)Ue[ti].length=Ze;Qe.probesSH.value=Ue.textures,Qe.probesMin.value=Ue.min,Qe.probesMax.value=Ue.max,Qe.probesResolution.value=Ue.resolution,Qe.probesIntensity.value=Ue.intensity}rr.upload(F,Vh(Dt),Qe,Zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rr.upload(F,Vh(Dt),Qe,Zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pe.setValue(F,"center",W.center),pe.setValue(F,"modelViewMatrix",W.modelViewMatrix),pe.setValue(F,"normalMatrix",W.normalMatrix),pe.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Ue=H.uniformsGroups;for(let Ze=0,ti=Ue.length;Ze<ti;Ze++){let Wh=Ue[Ze];Tt.update(Wh,rn),Tt.bind(Wh,rn)}}return rn}function yd(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Md(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,U,Y){let H=Ht.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=U,Ht.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let Y=Ht.get(T);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,Y=0){J=T,Z=U,V=Y;let H=null,W=!1,xt=!1;if(T){let vt=Ht.get(T);if(vt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(F.FRAMEBUFFER,vt.__webglFramebuffer),ft.copy(T.viewport),Rt.copy(T.scissor),$t=T.scissorTest,dt.viewport(ft),dt.scissor(Rt),dt.setScissorTest($t),X=-1;return}else if(vt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(vt.__hasExternalTextures)Zt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(vt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Bt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?H=Bt[U][Y]:H=Bt[U],W=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?H=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[Y]:H=Bt,ft.copy(T.viewport),Rt.copy(T.scissor),$t=T.scissorTest}else ft.copy(Gt).multiplyScalar(bt).round(),Rt.copy(ne).multiplyScalar(bt).round(),$t=fe;if(Y!==0&&(H=L),dt.bindFramebuffer(F.FRAMEBUFFER,H)&&dt.drawBuffers(T,H),dt.viewport(ft),dt.scissor(Rt),dt.setScissorTest($t),W){let vt=Ht.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,Y)}else if(xt){let vt=U;for(let wt=0;wt<T.textures.length;wt++){let Bt=Ht.get(T.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,Y,vt)}}else if(T!==null&&Y!==0){let vt=Ht.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,Y)}X=-1};function Hh(T){let U=Ht.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=we.textureFormatReadable(T.format),U.__typeReadable=we.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,Y,H,W,xt,Lt,vt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Bt=dt.getBoundFramebuffer(F.READ_FRAMEBUFFER);dt.bindFramebuffer(F.READ_FRAMEBUFFER,wt);try{let Yt=T.textures[vt],he=Yt.format,Ut=Yt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let ae=Hh(Yt);if(ae.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-H&&Y>=0&&Y<=T.height-W&&F.readPixels(U,Y,H,W,ht.convert(he),ht.convert(Ut),xt)}finally{dt.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,U,Y,H,W,xt,Lt,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Lt!==void 0&&(wt=wt[Lt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(U>=0&&U<=T.width-H&&Y>=0&&Y<=T.height-W){let Bt=dt.getBoundFramebuffer(F.READ_FRAMEBUFFER);dt.bindFramebuffer(F.READ_FRAMEBUFFER,wt);let Yt=T.textures[vt],he=Yt.format,Ut=Yt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);let ae=Hh(Yt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(U,Y,H,W,ht.convert(he),ht.convert(Ut),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await af(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ve),F.deleteSync(Ce),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(T.image.width*H),xt=Math.floor(T.image.height*H),Lt=U!==null?U.x:0,vt=U!==null?U.y:0;Zt.setTexture2D(T,0),dt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Lt,vt,W,xt),dt.unbindTexture()},this.copyTextureToTexture=function(T,U,Y=null,H=null,W=0,xt=0){let Lt,vt,wt,Bt,Yt,he,Ut,ae,Ve,Ce=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(Y!==null)Lt=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Yt=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let pe=Math.pow(2,-W);Lt=Math.floor(T.width*pe),vt=Math.floor(T.height*pe),T.isDataArrayTexture?wt=Ce.depth:T.isData3DTexture?wt=Math.floor(Ce.depth*pe):wt=1,Bt=0,Yt=0,he=0}H!==null?(Ut=H.x,ae=H.y,Ve=H.z):(Ut=0,ae=0,Ve=0);let Re=ht.convert(U.format),sn=ht.convert(U.type),Dt;U.isData3DTexture?(Zt.setTexture3D(U,0),Dt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Zt.setTexture2DArray(U,0),Dt=F.TEXTURE_2D_ARRAY):(Zt.setTexture2D(U,0),Dt=F.TEXTURE_2D),dt.activeTexture(F.TEXTURE0),dt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let un=dt.getParameter(F.UNPACK_ROW_LENGTH),ye=dt.getParameter(F.UNPACK_IMAGE_HEIGHT),Qi=dt.getParameter(F.UNPACK_SKIP_PIXELS),rn=dt.getParameter(F.UNPACK_SKIP_ROWS),Ma=dt.getParameter(F.UNPACK_SKIP_IMAGES);dt.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),dt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let Li=T.isDataArrayTexture||T.isData3DTexture,ji=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let pe=Ht.get(T),Qe=Ht.get(U),Wn=Ht.get(pe.__renderTarget),Ue=Ht.get(Qe.__renderTarget);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Wn.__webglFramebuffer),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ze=0;Ze<wt;Ze++)Li&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,W,he+Ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,xt,Ve+Ze)),F.blitFramebuffer(Bt,Yt,Bt+Lt,Yt+vt,Ut,ae,Ut+Lt,ae+vt,F.DEPTH_BUFFER_BIT,F.NEAREST);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ht.has(T)){let pe=Ht.get(T),Qe=Ht.get(U);dt.bindFramebuffer(F.READ_FRAMEBUFFER,B),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Wn=0;Wn<wt;Wn++)Li?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,W,he+Wn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,W),ji?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,xt,Ve+Wn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,xt),W!==0?F.blitFramebuffer(Bt,Yt,Bt+Lt,Yt+vt,Ut,ae,Ut+Lt,ae+vt,F.COLOR_BUFFER_BIT,F.NEAREST):ji?F.copyTexSubImage3D(Dt,xt,Ut,ae,Ve+Wn,Bt,Yt,Lt,vt):F.copyTexSubImage2D(Dt,xt,Ut,ae,Bt,Yt,Lt,vt);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Dt,xt,Ut,ae,Ve,Lt,vt,wt,Re,sn,Ce.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,xt,Ut,ae,Ve,Ce.width,Ce.height,wt,Re,Ce.data):F.texSubImage3D(Dt,xt,Ut,ae,Ve,Lt,vt,wt,Re,sn,Ce):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Ut,ae,Lt,vt,Re,sn,Ce.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Ut,ae,Ce.width,Ce.height,Re,Ce.data):F.texSubImage2D(F.TEXTURE_2D,xt,Ut,ae,Lt,vt,Re,sn,Ce);dt.pixelStorei(F.UNPACK_ROW_LENGTH,un),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Qi),dt.pixelStorei(F.UNPACK_SKIP_ROWS,rn),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ma),xt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),dt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){Z=0,V=0,J=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var st="#1b1022",Rl=7,Me=n=>{Rl=n},q=(n=0,t=1)=>(Rl=Rl*16807%2147483647,n+(t-n)*Rl/2147483647),Cx=(n,t)=>Array.from({length:t},(e,i)=>n(i)),Nt=(n,t,e,i)=>[[n,t],[n+e,t],[n+e,t+i],[n,t+i]],et=(n,t,e,i=e,s=0,r=Math.PI*2,a=28)=>Cx(o=>{let l=s+(r-s)*o/(r-s>6.2?a:a-1);return[n+Math.cos(l)*e,t+Math.sin(l)*i]},a);function lt(n,t=!0,e=7){let i=n.length,s=a=>t?n[(a+i)%i]:n[Math.max(0,Math.min(i-1,a))],r=[];for(let a=0;a<(t?i:i-1);a++)for(let o=0;o<e;o++){let l=o/e,[c,h,f,p]=[s(a-1),s(a),s(a+1),s(a+2)];r.push([0,1].map(m=>.5*(2*h[m]+(f[m]-c[m])*l+(2*c[m]-5*h[m]+4*f[m]-p[m])*l*l+(3*h[m]-c[m]-3*f[m]+p[m])*l**3)))}return t||r.push(n[i-1]),r}var Zf=(n,t,e)=>{n.beginPath(),t.forEach(([i,s],r)=>r?n.lineTo(i,s):n.moveTo(i,s)),e&&n.closePath()};function k(n,t,e=5,i=st,s=!0){let r=s?[...t,t[0]]:t,a=[];for(let c=0;c<r.length-1;c++){let[h,f]=[r[c],r[c+1]],p=Math.max(1,Math.round(Math.hypot(f[0]-h[0],f[1]-h[1])/(e*3)));for(let m=0;m<p;m++)a.push([h[0]+(f[0]-h[0])*m/p+q(-1,1)*e*.09,h[1]+(f[1]-h[1])*m/p+q(-1,1)*e*.09])}a.push(r[r.length-1]);let o=q(0,6),l=q(.09,.2);n.strokeStyle=i,n.lineCap=n.lineJoin="round";for(let c=0;c<a.length-1;c++){let h=c/a.length,f=s?1:Math.min(1,.3+Math.min(h,1-h)*7);n.lineWidth=e*f*(.8+.38*Math.sin(o+c*l)+q(-.08,.08)),n.beginPath(),n.moveTo(...a[c]),n.lineTo(...a[c+1]),n.stroke()}}function P(n,t,e,i=5){e&&(n.fillStyle=e,Zf(n,t,!0),n.fill()),i&&k(n,t,i)}function De(n,t,e){n.save(),Zf(n,t,!0),n.clip(),e(),n.restore()}function en(n,t,e,i,s,r=9,a=2.4,o=st,l=1){for(let c=-s;c<i;c+=r*q(.8,1.2)){let h=q(0,.16),f=q(.8,1);k(n,[[t+c+s*h*(l>0?1:0)+(l>0?0:s*(1-h)),e+s*h],[t+c+(l>0?s*f:s*(1-f)),e+s*f]],a,o,!1)}}function gn(n,t,e,i,s,r,a){for(let o=0;o<i;o++){n.globalAlpha=q(.25,.8);let l=q(-r/2,t),c=q(0,e);k(n,lt([[l,c],[l+r*.5,c+q(-9,9)],[l+r*q(.8,1.2),c+q(-9,9)]],!1,4),q(.5,1.3)*a,s[Math.floor(q(0,s.length))],!1)}n.globalAlpha=1}function Ge(n,t,e,i,s,r,a=st,o="Pincel",l=0,c=st){let h=s;n.textAlign="center";do n.font=h+"px "+o,h-=2;while(n.measureText(t).width>r&&h>8);return l&&(n.lineJoin="round",n.lineWidth=l,n.strokeStyle=c,n.strokeText(t,e,i)),n.fillStyle=a,n.fillText(t,e,i),h}var Ix={A:[[[0,0],[2.6,10],[6,10],[8.6,0],[5.4,0],[5,2],[3.5,2],[3.1,0]],[[4.3,7.6],[5,4.2],[3.5,4.2]]],B:[[[0,0],[0,10],[6,10],[7.4,8.6],[7.4,6.4],[6.4,5.2],[7.8,4],[7.8,1.6],[6,0]],[[3,7.8],[4.6,7.8],[4.6,6],[3,6]],[[3,4.2],[4.8,4.2],[4.8,2.2],[3,2.2]]],C:[[[7.4,10],[1.6,10],[0,8.4],[0,1.6],[1.6,0],[6.4,0],[7.6,2.6],[3,2.6],[3,7.4],[6.6,7.4]]],D:[[[0,0],[0,10],[5.6,10],[8,7.6],[8,2.4],[5.6,0]],[[3,7.4],[4.4,7.4],[5,6.8],[5,3.2],[4.4,2.6],[3,2.6]]],E:[[[0,10],[7,10],[6.2,7.6],[3,7.6],[3,6.2],[5.8,6.2],[5.2,4],[3,4],[3,2.5],[6.4,2.5],[7.2,0],[0,0]]],F:[[[0,10],[7,10],[6.2,7.6],[3,7.6],[3,6],[5.8,6],[5.2,3.8],[3,3.8],[3,1],[1.4,-1.6],[0,1]]],G:[[[7.4,10],[1.6,10],[0,8.4],[0,1.6],[1.6,0],[7.6,0],[7.6,5.4],[4,5.4],[4.4,3.4],[4.8,3.4],[4.8,2.4],[3,2.4],[3,7.4],[6.6,7.4]]],H:[[[0,10],[3,10],[3,6.3],[5,6.3],[5,10],[8,10],[8,1],[6.5,-1.7],[5,1],[5,3.7],[3,3.7],[3,0],[0,0]]],I:[[[0,10],[3.2,10],[3.2,1],[1.6,-1.8],[0,1]]],J:[[[3,10],[6,10],[6,1.6],[4.4,0],[1.2,0],[0,2.6],[3,2.6]]],K:[[[0,0],[0,10],[3,10],[3,6.6],[5,10],[8.2,10],[5.4,5.4],[8.6,-1.4],[5.2,.6],[3,3.6],[3,0]]],L:[[[0,10],[3,10],[3,2.6],[6,2.6],[7,0],[0,0]]],M:[[[0,0],[0,10],[3,10],[5,6],[7,10],[10,10],[10,0],[7.2,0],[7.2,4.6],[5,1.2],[2.8,4.6],[2.8,0]]],N:[[[0,0],[0,10],[2.8,10],[5.2,5],[5.2,10],[8,10],[8,0],[5.4,0],[2.8,5],[2.8,0]]],O:[[[1.4,10],[6.8,10],[8.2,8.4],[8.2,1.8],[4.1,-1.6],[0,1.8],[0,8.4]],[[3,7.4],[5.2,7.4],[5.2,3],[4.1,2.1],[3,3]]],P:[[[0,1],[0,10],[6,10],[7.6,8.4],[7.6,5],[6,3.6],[3,3.6],[3,1],[1.5,-1.6]],[[3,7.8],[4.8,7.8],[4.8,5.8],[3,5.8]]],Q:[[[1.4,10],[6.8,10],[8.2,8.4],[8.2,1.8],[9.4,-1.8],[5.6,0],[1.6,0],[0,1.8],[0,8.4]],[[3,7.4],[5.2,7.4],[5.2,2.8],[3,2.8]]],R:[[[0,0],[0,10],[5.8,10],[7.4,8.4],[7.4,5.6],[6.2,4.6],[8.4,-2.2],[5.2,.8],[3.8,4],[3,4],[3,0]],[[3,7.9],[4.7,7.9],[4.7,6.1],[3,6.1]]],S:[[[6.8,10],[1.2,10],[0,8.6],[0,5.3],[1,4.1],[4,4.1],[4,2.6],[-.6,2.6],[.4,0],[5.7,0],[7,1.4],[7,4.9],[6,6.1],[3,6.1],[3,7.5],[6,7.5]]],T:[[[0,10],[8,10],[7.4,7.4],[5.5,7.4],[5.5,1],[4,-2],[2.5,1],[2.5,7.4],[.6,7.4]]],U:[[[0,10],[3,10],[3,2.6],[5,2.6],[5,10],[8,10],[8,1.4],[6.6,0],[1.4,0],[0,1.4]]],V:[[[0,10],[3.2,10],[4.3,4],[5.4,10],[8.6,10],[5.4,-1],[3.2,-1]]],W:[[[0,10],[2.8,10],[3.4,4.4],[4.8,8],[5.8,8],[7.2,4.4],[7.8,10],[10.6,10],[9,0],[6.8,0],[5.3,4],[3.8,0],[1.6,0]]],X:[[[0,10],[3.2,10],[4.3,7],[5.4,10],[8.6,10],[6,5],[8.6,0],[5.4,0],[4.3,3],[3.2,0],[0,0],[2.6,5]]],Y:[[[0,10],[3.2,10],[4.3,6.6],[5.4,10],[8.6,10],[5.8,4.4],[5.8,1],[4.3,-1.6],[2.8,1],[2.8,4.4]]],Z:[[[0,10],[7.6,10],[7.6,7.8],[3.6,2.6],[7,2.6],[7.8,0],[0,0],[0,2.2],[4,7.4],[.8,7.4]]]};function Cl(n,t=1){let e=[],i=0;for(let r of n){let a=Ix[r];if(!a){i+=4;continue}e.push(a.map(o=>o.map(([l,c])=>[l+i,c]))),i+=Math.max(...a[0].map(o=>o[0]))+.75}let s=i-.75;return{L:s,letras:e.map(r=>r.map(a=>a.map(([o,l])=>{let c=o/s*2-1,h=1+.22*c*c;return[o-s/2+(l-5)*.14,t>0?l*h:10-(10-l)*h]})))}}var qt=26,Ln=112,Ee=428,xs=408,wi=Ln+xs,lr=(n,t,e,i,s,r,a=0)=>{for(let o=0;o<i;o++){let l=o/i*Math.PI*2,c=Math.PI/i;n.fillStyle=o%2?s:r,n.beginPath(),n.moveTo(t+Math.cos(l-c)*a,e+Math.sin(l-c)*a),n.lineTo(t+Math.cos(l-c)*620,e+Math.sin(l-c)*620),n.lineTo(t+Math.cos(l+c)*620,e+Math.sin(l+c)*620),n.fill()}};function Il(n,t,e,i,s,r=1,a=!0){let o=l=>l.map(([c,h])=>[t+c*i*r,e+h*i]);P(n,o([[-15,150],[-12,30],[16,30],[22,150]]),s,5*i+1),a&&(P(n,o(lt([[-20,4],[-24,-46],[-14,-54],[-6,-44],[-5,4]])),s,5*i+1),P(n,o(lt([[16,4],[20,-36],[29,-40],[33,-30],[29,8]])),s,5*i+1)),P(n,o(lt([[-23,6],[-12,-8],[22,-8],[32,6],[29,32],[14,46],[-12,44],[-24,28]])),s,5*i+1);for(let l of[-4,9])k(n,o([[l,-5],[l+1,15]]),3.5*i,st,!1);k(n,o(lt([[-20,24],[-2,17],[17,23],[8,31],[-6,31]],!1)),4*i,st,!1)}var Pl=(n,t,e)=>{P(n,lt([[qt-30,wi+30],[qt-20,t+20],...Array.from({length:13},(i,s)=>[qt+s*37,t+(s%2?20:-4)+q(-6,6)]),[qt+Ee+30,t+20],[qt+Ee+30,wi+30]],!0,5),e,6)},Px=[n=>{n.fillStyle="#2fa7a0",n.fillRect(qt,Ln,Ee,xs),lr(n,240,330,13,"#2fa7a0","#48c0b2"),P(n,[[qt-20,240],[240,138],[qt+Ee+20,240],[qt+Ee+20,wi+20],[qt-20,wi+20]],"#e9703a",7),De(n,[[qt,240],[240,138],[qt+Ee,240],[qt+Ee,wi],[qt,wi]],()=>{for(let t=200;t<wi;t+=26)k(n,[[qt,t],[qt+Ee,t+q(-3,3)]],2.5,"#a8431d",!1)}),k(n,[[qt-6,246],[240,140],[qt+Ee+6,246]],20,st,!1),k(n,[[qt-6,243],[240,137],[qt+Ee+6,243]],9,"#ffd23f",!1),P(n,Nt(104,262,272,262),"#3a1b52",7),P(n,Nt(104,262,272,74),"#f6ead0",6);for(let t of[286,310])k(n,[[108,t],[372,t]],4,st,!1);n.fillStyle="#ffd23f",n.beginPath(),n.moveTo(170,340),n.lineTo(310,340),n.lineTo(372,516),n.lineTo(108,516),n.fill(),P(n,Nt(172,372,136,138),"#d92f3c",6),P(n,Nt(184,410,112,88),"#f6ead0",5);for(let t of[212,268])P(n,et(t,454,23,25),"#7a4a86",5),P(n,et(t,454,8),st,0);for(let t=0;t<5;t++)P(n,et(192+t*24,391,6),"#ffd23f",3);k(n,lt([[300,480],[340,470],[352,502],[410,494],[456,516]],!1),7,st,!1)},n=>{n.fillStyle="#e0383e",n.fillRect(qt,Ln,Ee,xs),lr(n,225,320,17,"#e0383e","#f4603f"),P(n,Nt(qt-10,468,Ee+20,70),"#7b3b26",6);for(let e of[484,502])k(n,[[qt,e],[qt+Ee,e+3]],2.5,"#4d2018",!1);k(n,lt([[306,262],[384,256],[396,330],[374,402],[304,404]],!1),46,st,!1),k(n,lt([[306,262],[384,256],[396,330],[374,402],[304,404]],!1),28,"#f6ead0",!1);let t=[[128,214],[318,214],[308,482],[140,482]];P(n,t,"#ffb52b",9),De(n,t,()=>{n.fillStyle="#f08a1c",n.fillRect(262,200,70,300),n.fillStyle="#ffdf7a",n.fillRect(146,250,20,200),en(n,262,250,60,230,13,3);for(let e=0;e<15;e++)P(n,et(q(180,290),q(280,465),q(4,9)),"#ffe9a8",2.5)}),P(n,lt([[106,220],[98,178],[134,152],[170,166],[204,128],[248,148],[290,134],[336,164],[340,206],[318,232],[296,224],[286,268],[264,262],[254,226],[190,236],[160,228],[150,290],[128,282]]),"#fff6df",8);for(let[e,i]of[[160,192],[214,166],[280,180]])k(n,lt([[e-18,i],[e,i+11],[e+20,i-3]],!1),4,st,!1)},n=>{lr(n,240,300,15,"#5a2f9e","#7444bd"),P(n,Nt(qt-10,452,Ee+20,90),"#e9a24a",6);for(let t of[474,498])k(n,[[qt,t],[qt+Ee,t+3]],2.5,"#9a5426",!1);for(let[t,e]of[[132,46],[176,58]]){let i=s=>[qt+Ee*s,t+Math.sin(s*Math.PI)*e];k(n,Array.from({length:15},(s,r)=>i(r/14)),5,st,!1);for(let s=0;s<8;s++){let[r,a]=i((s+.5)/8);P(n,et(r,a+15,11,14),["#ffd23f","#ff6a5a","#5fd0c0","#ff9ac4"][(s+(e>50))%4],4)}}P(n,Nt(158,262,164,226),"#2c2a55",8),P(n,et(240,322,38),"#c98f4e",6),P(n,et(240,322,13),st,0),P(n,et(240,420,56),"#c98f4e",7),De(n,et(240,420,56),()=>en(n,236,370,60,110,11,3)),P(n,et(240,420,20),"#ffd23f",5);for(let[t,e,i,s]of[[92,414,1.1,-.1],[388,408,1.15,.12],[356,452,.85,-.05]]){let r=Math.cos(s)*i,a=Math.sin(s)*i,o=l=>l.map(([c,h])=>[t+c*r-h*a,e+c*a+h*r]);P(n,o([[-34,-46],[34,-46],[24,54],[-24,54]]),"#e0383e",7);for(let l of[-8,14])k(n,o([[-29,l],[29,l]]),3.5,"#8f1a2c",!1);P(n,o(et(0,-46,36,10)),"#fff6df",6)}for(let t=0;t<26;t++){let e=q(qt+8,qt+Ee-8),i=q(230,440);if(e>145&&e<335)continue;let s=q(0,3);P(n,[[e-7*Math.cos(s),i-7*Math.sin(s)],[e+7*Math.cos(s),i+7*Math.sin(s)],[e+7*Math.cos(s)-5*Math.sin(s),i+7*Math.sin(s)+5*Math.cos(s)],[e-7*Math.cos(s)-5*Math.sin(s),i-7*Math.sin(s)+5*Math.cos(s)]],["#ffd23f","#ff6a5a","#5fd0c0"][t%3],2)}},n=>{lr(n,240,262,19,"#ffcf2e","#ff8f2a"),P(n,et(240,262,148),"#e63f6a",7),De(n,et(240,262,148),()=>en(n,260,240,140,180,12,3)),k(n,[[240,370],[240,wi+20]],30),k(n,[[240,370],[240,wi+20]],14,"#9fc7d8",!1);let t=e=>{let i=Math.cos(-.35),s=Math.sin(-.35);return e.map(([r,a])=>[240+r*i-a*s,300+r*s+a*i])};P(n,t([[-34,0],[34,0],[22,146],[-22,146]]),"#2c2a55",8),k(n,t([[-16,18],[-9,124]]),7,"#7f86d6",!1),P(n,t(lt([[-58,-20],[-62,-86],[-32,-132],[32,-132],[62,-86],[58,-20],[0,-4]])),"#c9dbe2",9),De(n,t(lt([[-58,-20],[-62,-86],[-32,-132],[32,-132],[62,-86],[58,-20],[0,-4]])),()=>{for(let e=-5;e<7;e++)k(n,t([[e*17-40,-140],[e*17+40,0]]),3.4,st,!1),k(n,t([[e*17+40,-140],[e*17-40,0]]),3.4,st,!1)}),P(n,t(Nt(-62,-32,124,24)),"#ffcf2e",7),Pl(n,476,"#2c1b45")},n=>{n.fillStyle="#1f2f6b",n.fillRect(qt,Ln,Ee,xs),n.fillStyle="#ffe27a",n.beginPath(),n.moveTo(214,Ln),n.lineTo(266,Ln),n.lineTo(356,470),n.lineTo(124,470),n.fill(),P(n,Nt(qt-10,462,Ee+20,80),"#b5652e",6),P(n,et(240,484,110,18),"#fff0a8",0),k(n,[[250,206],[238,372]],24),k(n,[[250,206],[238,372]],12,"#e8b26a",!1),P(n,[[238,164],[268,160],[262,214],[240,212]],"#e8b26a",6),P(n,lt([[222,350],[196,330],[184,362],[200,392],[176,436],[204,480],[262,482],[296,446],[278,400],[288,370],[276,342],[254,356]]),"#2bb5a0",8),P(n,lt([[226,372],[212,420],[232,456],[266,436],[256,372]]),"#fff6df",5);for(let t of[390,414])k(n,[[228,t],[254,t+3]],8,st,!1);for(let t of[0,1]){let e=s=>s.map(([r,a])=>[t?480-r:r,a]),i=e(lt([[10,100],[176,100],[160,210],[104,320],[70,350],[92,420],[96,540],[10,540]],!0,5));P(n,i,"#3f7fe0",8),De(n,i,()=>{for(let s=0;s<6;s++){let r=e(lt([[34+s*26,100],[30+s*21,220],[30+s*12,345],[30+s*14,530]],!1));k(n,r,s%2?5:13,s%2?st:"#2a52b0",!1)}}),k(n,e([[22,340],[92,356]]),22,st,!1),k(n,e([[22,340],[92,356]]),12,"#ffcf2e",!1)}P(n,lt([[qt-20,Ln-20],[qt-20,168],[80,192],[134,166],[188,192],[240,166],[292,192],[346,166],[400,192],[qt+Ee+20,166],[qt+Ee+20,Ln-20]],!0,5),"#2a52b0",7)},n=>{n.fillStyle="#ff8a24",n.fillRect(qt,Ln,Ee,xs);for(let[t,e,i]of[[90,200,"#ffd23f"],[190,60,"#ffb03a"],[300,420,"#ffd23f"],[390,260,"#ffb03a"]])n.fillStyle=i,n.beginPath(),n.moveTo(t-10,Ln),n.lineTo(t+10,Ln),n.lineTo(e+75,430),n.lineTo(e-75,430),n.fill();k(n,[[qt,134],[qt+Ee,134]],9,st,!1),k(n,[[qt,160],[qt+Ee,160]],9,st,!1);for(let t=qt;t<qt+Ee;t+=38)k(n,[[t,134],[t+19,160],[t+38,134]],4,st,!1);for(let t of[90,190,300,390])P(n,et(t,170,19,15),"#fff0a8",6);P(n,Nt(118,300,244,130),"#8a2f7a",6);for(let t of[138,296]){P(n,Nt(t,312,46,104),"#ff5d4d",5);for(let e of[340,388])P(n,et(t+23,e,15),st,0)}P(n,et(240,372,38,36),"#fff6df",6),P(n,et(240,372,13),"#ff5d4d",4),Pl(n,432,"#b0384a"),Il(n,120,400,.95,"#f4b183",-1),Il(n,356,384,1.05,"#8a5236"),Il(n,240,442,.85,"#e79a68",1,!1),Pl(n,492,"#3a1b52")},n=>{lr(n,240,372,21,"#7a45c8","#9d63e0"),P(n,et(240,372,108),"#ffcf2e",8),De(n,et(240,372,108),()=>{n.fillStyle="#ff8f2a";for(let t of[330,360,392])n.fillRect(120,t,240,12)}),P(n,lt([[qt-30,440],[90,372],[190,410],[300,398],[396,356],[qt+Ee+30,420],[qt+Ee+30,560],[qt-30,560]],!0,6),"#2fa36b",7);for(let[t,e,i,s]of[[112,376,1,"#e63f5a"],[350,366,1.08,"#2f8fe0"]]){let r=o=>o.map(([l,c])=>[t+l*i,e+c*i]),a=r([[0,-66],[64,4],[54,76],[-54,76],[-64,4]]);P(n,a,"#fff6df",7),De(n,a,()=>{for(let o of[-1.5,.1,1.5])P(n,r([[0,-66],[o*34-14,80],[o*34+14,80]]),s,0)}),k(n,a,7),P(n,r([[-10,76],[0,16],[16,76]]),st,0),k(n,r([[0,-66],[0,-98]]),5,st,!1),P(n,r([[0,-98],[30,-88],[0,-76]]),"#ffcf2e",5)}Pl(n,470,"#46256e"),Il(n,236,450,.8,"#f4b183")},n=>{lr(n,240,360,17,"#ff8fb8","#ffb3cf");let t=142,e=240,i=372;P(n,et(e,i,t),"#3f82dd",9),De(n,et(e,i,t),()=>{for(let l of[[[120,300],[160,258],[214,262],[226,300],[196,322],[186,352],[150,344]],[[186,372],[226,384],[232,424],[206,478],[188,440]],[[268,262],[330,256],[384,300],[376,344],[338,330],[306,346],[280,312]],[[282,358],[326,362],[338,404],[308,456],[284,410]]])P(n,lt(l),"#3aa657",6);for(let l of[.38,.78])k(n,et(e,i,t*l,t),2.6,"#1f4f9a");k(n,[[90,i],[390,i]],2.6,"#1f4f9a",!1),en(n,290,320,110,200,13,3)}),k(n,et(e,i,t),9);let s=lt([[52,470],[96,500],[230,470],[360,372],[404,262]],!1);for(let l=0;l<s.length-1;l+=3)k(n,[s[l],s[Math.min(l+1,s.length-1)]],24,"#fff6df",!1);let r=Math.cos(-.62),a=Math.sin(-.62),o=l=>l.map(([c,h])=>[330+(c*r-h*a)*1.12,214+(c*a+h*r)*1.12]);P(n,o([[-14,-8],[-62,-92],[-34,-92],[36,-10]]),"#c9dbe2",7),P(n,o([[-86,-4],[-114,-50],[-92,-50],[-60,-8]]),"#e0383e",6),P(n,o(lt([[-104,4],[-60,-18],[40,-22],[92,-10],[104,6],[84,18],[20,24],[-60,18]])),"#fff6df",8),P(n,o([[-18,8],[-70,86],[-40,88],[38,12]]),"#e2f0f4",7);for(let l=0;l<5;l++)P(n,o(et(-44+l*22,-4,5)),"#3f82dd",3);P(n,o([[74,-12],[94,-6],[88,2],[70,0]]),"#26316f",4);for(let[l,c]of[[76,170],[150,150]])P(n,lt([[l-40,c+12],[l-24,c-10],[l,c-18],[l+24,c-8],[l+42,c+12],[l,c+18]]),"#fff6df",6)}];function Jf(n,t,e,i,s){let r=n.getContext("2d"),a=n.width/480;r.setTransform(a,0,0,a,0,0),Me(99+t*31),r.fillStyle="#f7e9c8",r.fillRect(0,0,480,700),gn(r,480,700,40,["#f1dfb6","#fbf1d8"],160,16),De(r,Nt(qt,Ln,Ee,xs),()=>{r.lineWidth=1,e.aberto&&Px[t](r),gn(r,480,700,0,[],1,1)}),k(r,Nt(qt,Ln,Ee,xs),8),Ge(r,i,240,60,46,420),e.aberto&&Ge(r,t+1+"\xAA parada da turn\xEA",240,95,28,400,"#c22f36","Marcador"),e.aberto&&(Ge(r,e.nome,240,604,92,416,s,"Pincel",13),Ge(r,e.linha,240,668,32,400,st,"Marcador")),e.aberto||(r.fillStyle="rgba(30,17,44,.95)",r.fillRect(0,0,480,700),en(r,0,0,480,700,22,5,"rgba(12,6,18,.8)"),r.save(),r.translate(240,330),r.rotate(-.17),P(r,Nt(-270,-44,540,88),"#ffcf2e",7),Ge(r,"Trancado",0,24,68,400),r.restore()),k(r,Nt(4,4,472,692),7)}var ue=(n,t,e=1,i=0)=>{let s=Math.cos(i)*e,r=Math.sin(i)*e;return a=>a.map(([o,l])=>[n+o*s-l*r,t+o*r+l*s])},xh=n=>[...n,...n.filter(([t])=>t).reverse().map(([t,e])=>[-t,e])],Qn=(n,t,e=14)=>n.flatMap((i,s)=>{let r=n[(s+1)%n.length],a=Math.max(1,Math.round(Math.hypot(r[0]-i[0],r[1]-i[1])/e));return Array.from({length:a},(o,l)=>[i[0]+(r[0]-i[0])*l/a+q(-t,t),i[1]+(r[1]-i[1])*l/a+q(-t,t)])});function _n(n,t,e,i,s,r,a=8,o=st){let l=0;for(let c=0;c<t.length-1;c++){let[h,f]=[t[c],t[c+1]],p=Math.hypot(f[0]-h[0],f[1]-h[1]);for(l-=p;l<0;l+=a*q(.75,1.25)){let m=Math.min(1,Math.max(0,1+l/p)),g=h[0]+(f[0]-h[0])*m,v=h[1]+(f[1]-h[1])*m,u=Math.hypot(e-g,i-v)||1,d=s*q(.45,1);n.strokeStyle=n.fillStyle=o,n.beginPath();let x=-(i-v)/u*r/2,y=(e-g)/u*r/2;n.moveTo(g+x,v+y),n.lineTo(g+(e-g)/u*d,v+(i-v)/u*d),n.lineTo(g-x,v-y),n.fill()}}}function Vn(n,t,e,i,s,r,a=4){n.fillStyle=r;for(let o=0;o<s;o++){let l=q(0,6.283),c=i*Math.sqrt(q())*q(.6,1.25),h=a*q()**3+.7;n.beginPath(),n.arc(t+Math.cos(l)*c,e+Math.sin(l)*c,h,0,7),n.fill()}}function Ll(n,t,e,i,s,r){k(n,[[t,e],[t+q(-1,1),e+i]],s,r,!1),n.fillStyle=r,n.beginPath(),n.ellipse(t,e+i,s*.72,s*1.15,0,0,7),n.fill(),n.fillRect(t-s*.42,e,s*.84,i)}function cn(n,t,e,i,s={}){let{osso:r="#f1e6c8",sombra:a="#c9b38c",olho:o=st,brilho:l,giro:c=0,moicano:h,bandana:f,traz:p=5}=s,m=ue(t,e,i,c),g=p*i,v=m([[0,10]])[0],u=m(lt(xh([[0,-122],[48,-115],[86,-84],[99,-38],[93,2],[80,22],[87,42],[74,62],[54,68],[49,92],[26,99],[0,101]]),!0,6)),d=m(lt(xh([[0,84],[52,74],[70,66],[73,90],[60,124],[32,143],[0,147]]),!0,6));if(h){let x=[];for(let M=0;M<=6;M++){let E=-1.571+(M-3)*.19,b=226-Math.abs(M-3)*13+q(-10,10);x.push([Math.cos(E-.095)*124,Math.sin(E-.095)*116],[Math.cos(E-.02)*b,Math.sin(E-.02)*b])}x.push([52,-96],[0,-80],[-52,-96]);let y=m(x);P(n,y,h,g),De(n,y,()=>{for(let M=0;M<=13;M++){let E=-1.571+(M-6.5)*.092,b=q(135,172);k(n,m([[Math.cos(E)*104,Math.sin(E)*104],[Math.cos(E)*b,Math.sin(E)*b]]),g*.4,st,!1)}})}P(n,d,a,g),De(n,d,()=>{en(n,...m([[-80,70]])[0],170*i,90*i,9*i,g*.42)}),P(n,m(lt(xh([[0,90],[46,88],[50,106],[34,122],[0,126]]),!0,4)),st,0);for(let x=-3;x<=3;x++)P(n,m(lt([[x*12.4-5.6,107],[x*12.4+5.6,107],[x*12.4+5,124-Math.abs(x)*1.5],[x*12.4-5,124-Math.abs(x)*1.5]],!0,3)),r,g*.5);P(n,u,r,0),De(n,u,()=>{let x=m(lt([[30,-130],[66,-84],[74,-44],[66,-34],[80,10],[58,34],[52,60],[34,110],[120,120],[120,-130]],!0,5));P(n,x,a,0),_n(n,u.slice(8,40),...v,46*i,g*.8,5.4*i),_n(n,u.slice(-26),...v,20*i,g*.7,8*i);for(let y of[-1,1])k(n,m(lt([[y*86,40],[y*66,40],[y*50,50],[y*44,66]],!1)),g*.8,st,!1),en(n,...m([[y*60-18,44]])[0],34*i,24*i,6*i,g*.45,st,-y),k(n,m(lt([[y*12,-14],[y*30,-38],[y*60,-46],[y*82,-34]],!1)),g*.75,st,!1)}),k(n,u,g*1.25);for(let x of[-1,1]){let y=m(lt([[x*15,8],[x*22,-12],[x*48,-32],[x*76,-27],[x*79,2],[x*60,27],[x*30,28]],!0,5));P(n,y,o,g),_n(n,[...y,y[0]],...m([[x*48,0]])[0],-15*i,g*.7,6*i),l&&P(n,m(et(x*47,2,9)),l,0)}P(n,m(lt([[0,20],[9,36],[15,52],[6,57],[0,49],[-6,57],[-15,52],[-9,36]],!0,4)),st,g*.5);for(let x=-3;x<=3;x++)P(n,m(lt([[x*13.2-6.2,72],[x*13.2+6.2,72],[x*13.2+5.6,98-Math.abs(x)*1.6],[x*13.2,100-Math.abs(x)*1.6],[x*13.2-5.6,98-Math.abs(x)*1.6]],!0,3)),r,g*.6);if(k(n,m([[-24,-118],[-16,-98],[-30,-84],[-20,-66],[-29,-54]]),g*.8,st,!1),k(n,m([[-30,-84],[-42,-78],[-46,-68]]),g*.6,st,!1),f){let x=m(lt([[-97,-60],[-60,-84],[0,-92],[60,-84],[97,-60],[99,-30],[60,-52],[0,-60],[-60,-52],[-99,-30]],!0,4));P(n,x,f,g);for(let[y,M]of[[-60,-66],[-22,-76],[20,-77],[58,-67]])P(n,m(et(y,M,5)),r,g*.4);for(let y of[[[92,-44],[138,-20],[150,14],[120,0]],[[94,-46],[150,-56],[172,-30],[134,-30]]])P(n,m(lt(y)),f,g)}}function cr(n,t,e,i,s,r,a=5){let o=ue(t,e,i,s);a*=i,P(n,o([[-8,-196],[8,-196],[9,0],[-9,0]]),"#7a3b2a",a);for(let c=0;c<11;c++)k(n,o([[-7,-186+c*15],[7,-186+c*15]]),a*.55,"#f1e6c8",!1);P(n,o([[-9,-194],[-17,-210],[0,-252],[17,-210],[9,-194]]),r,a);for(let c of[-1,1])for(let h=0;h<3;h++)P(n,o(et(c*(20-h*4),-210-h*11,4)),"#f1e6c8",a*.5);let l=o([[-13,-34],[13,-34],[62,116],[34,124],[0,48],[-34,124],[-62,116]]);P(n,l,r,a),De(n,l,()=>{en(n,...o([[-70,-30]])[0],160*i,170*i,12*i,a*.4)}),k(n,l,a);for(let c of[-14,8])P(n,o(Nt(-15,c,30,10)),st,0);P(n,o(Nt(-13,30,26,8)),"#f1e6c8",a*.6);for(let c of[-3,0,3])k(n,o([[c,-194],[c,30]]),a*.3,"#f1e6c8",!1)}function Ri(n,t,e,i,s,r,a=5){P(n,ue(t,e,i,s)([[14,-60],[-30,8],[-4,8],[-16,60],[32,-14],[6,-14],[34,-60]]),r,a)}function Zi(n,t,e,i,s,r,{giro:a=0,fonte:o="Marcador",gordo:l=.1,pingos:c=4}={}){n.save(),n.translate(e,i),n.rotate(a),n.font=s+"px "+o,n.textAlign="center",n.lineJoin="round",n.lineWidth=s*l,n.strokeStyle=n.fillStyle=r,n.strokeText(t,0,0),n.fillText(t,0,0);let h=n.measureText(t).width;for(let f=0;f<h/26;f++)Vn(n,q(-h/2,h/2),-s*q(0,.8),s*.3,9,r,s*.028);for(let f=0;f<c;f++)Ll(n,q(-.46,.46)*h,-s*.12,s*q(.25,.9),s*.055,r);n.restore()}function hr(n,t,e,i,s=5){P(n,ue(4,6)(t),"rgba(27,16,34,.45)",0),k(n,t,s*4.4,st),k(n,t,s*2.8,"#f6eedb"),P(n,t,e,s*.8),De(n,t,i)}function Ci(n,t,{fundo:e="#cf9a5c",base:i="#f0dcae",veio:s="#8a5428",L:r=5,amp:a=9,passo:o=22}={}){let l=Qn(t,a,o);k(n,l,r*2.6,i),P(n,l,e,0),De(n,l,()=>{let c=l.map(v=>v[0]),h=l.map(v=>v[1]),f=Math.min(...c),p=Math.max(...c),m=Math.min(...h),g=Math.max(...h);for(let v=f-10;v<p;v+=q(9,20))k(n,lt([[v,m],[v+q(-8,8),m+(g-m)*.35],[v+q(-8,8),m+(g-m)*.7],[v,g]],!1,5),r*q(.25,.6),s,!1)}),k(n,l,r*.75)}function He(n,t,e,i,s,r=2,a=90){for(let o=0;o<i;o++){let l=q(0,t),c=q(0,e),h=q(-.9,.9)+(q()>.5?0:1.57),f=a*q(.2,1);k(n,[[l,c],[l+Math.cos(h)*f*.5+q(-3,3),c+Math.sin(h)*f*.5],[l+Math.cos(h)*f,c+Math.sin(h)*f]],r*q(.5,1.2),s,!1)}}function $f(n,t,e,i,{rasgado:s,fita:r,amassado:a}={}){let o=l=>et(t,e,i*l,i*l,0,6.2832,48);P(n,o(1),"#7c7488",7);for(let l=0;l<8;l++){let c=l/8*6.283+.2;P(n,et(t+Math.cos(c)*i*.92,e+Math.sin(c)*i*.92,i*.04),"#f1e6c8",3)}P(n,o(.84),"#2a2136",6),k(n,et(t,e,i*.78,i*.78,3.3,5),5,"#6d6280",!1),P(n,o(.7),"#6e5560",6),De(n,o(.7),()=>{P(n,lt([[t+i*.05,e-i*.8],[t+i*.3,e-i*.2],[t+i*.1,e+i*.3],[t-i*.5,e+i*.6],[t,e+i],[t+i,e+i],[t+i,e-i]]),"#513d4c",0)}),_n(n,[...o(.7),o(.7)[0]],t,e,i*.3,5,i*.07);for(let l of[.58,.47])k(n,et(t,e,i*l,i*l,.4,2.9),3,st,!1);if(P(n,o(.27),"#8d7078",6),k(n,et(t-i*.03,e-i*.03,i*.17,i*.17,3.3,4.7),6,"#e9d6c0",!1),_n(n,et(t,e,i*.27,i*.27,-.6,2.2),t,e,i*.15,4,i*.04),a&&P(n,lt([[t-i*.1,e-i*.1],[t+i*.06,e-i*.13],[t+i*.1,e+i*.04],[t-i*.04,e+i*.1]]),"#3b2c3c",5),s){let l=[[-.66,-.42],[-.34,-.3],[-.2,-.64],[-.04,-.3],[.3,-.62],[.26,-.2],[.68,-.1],[.36,.08],[.6,.44],[.2,.3],[.06,.68],[-.1,.34],[-.46,.56],[-.32,.14],[-.7,.1],[-.36,-.08]].map(([c,h])=>[t+c*i,e+h*i]);P(n,Qn(l,i*.025,i*.1),"#0e0714",8);for(let[c,h,f,p]of[[-.33,-.28,-.05,-.31],[.26,-.2,.35,.07],[.2,.3,-.1,.35],[-.32,.14,-.35,-.08]]){let m=[t+c*i,e+h*i],g=[t+f*i,e+p*i],v=(c+f)/2,u=(h+p)/2,d=y=>[t+(v*y+q(-.05,.05))*i,e+(u*y+.1+q(-.03,.03))*i],x=[...lt([m,d(.75),d(.2)],!1,5),...lt([d(.32),d(.8),g],!1,5)];P(n,x,"#b8917a",6),_n(n,[m,g],...d(.2),i*.16,5,i*.04)}for(let c=0;c<16;c+=2){let[h,f]=l[c];k(n,[[h,f],[h+(h-t)*.1+q(-6,6),f+(f-e)*.1+q(-6,6)]],6,st,!1)}}if(r)for(let l of[.7,-.75]){let c=ue(t,e,i,l)([[-.74,-.1],[.74,-.1],[.76,.1],[-.75,.1]]);P(n,Qn(c,3,16),"#c9cdd6",6);for(let h=0;h<9;h++)k(n,ue(t,e,i,l)([[-.66+h*.16,-.07],[-.62+h*.16,.06]]),2.5,"#7c8494",!1)}}var jn=2048,fi=1090,vh={guitar:[1330,62,300,118],bass:[1690,62,220,118]},ur="#f4efe0",Lx="#a9aca6",vs;function Dx(){if(vs)return vs;vs=document.createElement("canvas"),vs.width=vs.height=256;let n=vs.getContext("2d"),t=n.createImageData(256,256);for(let e=3;e<t.data.length;e+=4){let i=q();t.data[e]=i<.2?215:i<.38?105:0}return n.putImageData(t,0,0),vs}function Kf(n,t,e){let i=n.getContext("2d"),s=document.createElement("canvas");s.width=jn,s.height=fi;let r=s.getContext("2d"),a=(g,v=7,u=ur,d=!1)=>{for(let x=0;x<3;x++)r.globalAlpha=.82,k(r,g.map(([y,M])=>[y+q(-.22,.22)*v,M+q(-.22,.22)*v]),v*.72,u,d);r.globalAlpha=1},o=(g,v,u,d,x=ur,y="left",M=2e3,E="Marcador")=>{r.textAlign=y;do r.font=d--+"px "+E;while(r.measureText(g).width>M&&d>20);return r.fillStyle=x,r.globalAlpha=.75,r.fillText(g,v+1.6,u+1.2),r.globalAlpha=1,r.fillText(g,v,u),r.measureText(g).width},l=(g,v,u=6)=>{r.save(),r.beginPath(),g.forEach(([_,A],w)=>w?r.lineTo(_,A):r.moveTo(_,A)),r.clip();let d=g.map(_=>_[0]),x=g.map(_=>_[1]),y=Math.min(...d),M=Math.max(...d),E=Math.min(...x),b=Math.max(...x);for(let _=y-(b-E)*.5;_<M;_+=u*1.25)k(r,[[_,b],[_+(b-E)*.5+q(-6,6),E]],u,v,!1);r.restore(),a(g,u,v,!0)},c=(g,v,u,d=0)=>{let x=ue(g,v,u,d);a(x(lt([[-46,74],[-54,48],[-84,40],[-80,14],[-98,-30],[-82,-88],[-40,-116],[0,-120],[44,-114],[84,-84],[98,-30],[80,14],[84,42],[54,50],[46,74]],!1)),8*u);for(let y of[-1,1])l(x(lt([[y*16,6],[y*24,-16],[y*50,-30],[y*72,-18],[y*70,10],[y*46,24]])),e[1],8*u);a(x([[0,22],[-13,48],[13,48],[0,22]]),6*u),a(x([[-46,74],[-44,118],[0,128],[44,118],[46,74]]),8*u),a(x([[-45,96],[45,96]]),6*u);for(let y of[-28,-10,10,28])a(x([[y,76],[y,122]]),5*u)},h=(g,v,u,d,x)=>{let y=ue(g,v,u,d);l(y([[-12,-30],[12,-30],[62,112],[34,122],[0,46],[-34,122],[-62,112]]),x,8*u),a(y([[-7,-30],[-7,-190],[-16,-206],[0,-246],[16,-206],[7,-190],[7,-30]]),6*u);for(let M=0;M<9;M++)a(y([[-6,-178+M*17],[6,-178+M*17]]),4*u)},f=(g,v,u,d,x)=>l(ue(g,v,u,d)([[14,-60],[-30,8],[-4,8],[-16,60],[32,-14],[6,-14],[34,-60]]),x,7),p=(g,v,u,d)=>a(Array.from({length:6},(x,y)=>[g+Math.sin(y*2.513)*u,v-Math.cos(y*2.513)*u]),6,d);Me(61),i.fillStyle="#272b30",i.fillRect(0,0,jn,fi),i.lineCap="butt",i.strokeStyle="#c9cfcc";for(let g=0;g<15;g++){let v=q(-150,jn-250),u=q(60,fi-40),d=q(380,760),x=q(-70,70),y=16;for(let M=0;M<y;M++){i.globalAlpha=q(.012,.075),i.lineWidth=q(3,9);let E=M*6;i.beginPath(),i.moveTo(v+q(0,40),u+E),i.quadraticCurveTo(v+d/2,u+E+x,v+d-q(0,60),u+E+x*.3),i.stroke()}}i.globalAlpha=1,He(i,jn,fi,34,"#15181c",3,160),i.globalAlpha=.3,Vn(i,jn/2,fi/2,jn*.6,300,"#d8dcd6",3),i.globalAlpha=1;let m=o("Placar de l\xEDderes",84,158,124,ur,"left",1180);a(lt([[84,192],[84+m*.3,183],[84+m*.65,196],[84+m,184]],!1),9,e[2]);for(let[g,v]of[["guitar","Guitarra"],["bass","Baixo"]]){let[u,d,x,y]=vh[g],M=t.inst===g;o(v,u+x/2,d+y*.68,62,M?ur:Lx,"center",x-34),M&&a(lt(et(u+x/2,d+y/2,x*.52,y*.5,.4,6.9,14),!1,4),7,e[5])}t.vazio?(t.vazio.split(`
`).forEach((v,u)=>o(v,96,400+u*104,74,ur,"left",1180)),c(1560,520,1.55,.08),h(960,860,.95,.95,e[3]),f(1880,420,1.5,.2,e[2]),p(1810,720,52,e[4]),o("S\xF3 mais uma!",1600,930,92,e[1],"center"),o("ensaio quinta",110,960,62,e[0]),a([[108,984],[520,976]],6,e[0])):(t.listas.forEach(([g,v],u)=>{let d=[92,826,1424][u],x=d+[650,515,515][u];o(g,d,306,60,e[[0,4,3][u]],"left",545),u&&a([[d-58,262],[d-54,800]],3,"#6d7376");for(let y=0;y<6;y++){let M=398+y*80,E=v[y],b=E?y?ur:e[2]:"#6d7376",_=y?52:58;if(o(y+1+".",d,M,_,b),!E){a([[d+72,M-12],[x,M-14]],3,"#6d7376");continue}let A=o(E[1],x,M,_,b,"right",235);o(E[0],d+72,M,_,b,"left",x-d-100-A)}}),c(1024,984,.68,-.06),a(ue(1024,984,.68,-.06)([[-62,-112],[-78,-186],[-34,-148],[0,-200],[34,-148],[78,-186],[62,-112]]),7,e[2]),h(1330,960,.8,.95,e[1]),f(780,930,1.05,.25,e[2]),p(620,960,40,e[5]),p(1210,890,28,e[4]),o("S\xF3 mais uma!",1960,985,72,e[1],"right"),o("ensaio quinta",110,985,54,e[0])),r.globalCompositeOperation="destination-out",r.fillStyle=r.createPattern(Dx(),"repeat"),r.setTransform(1.7,0,0,1.7,0,0),r.fillRect(0,0,jn,fi),i.drawImage(s,0,0)}var xn="#3aa657",Se="#d9434a",Ae="#f0c62c",Sn="#3f82dd",di="#f08a24",Ii="#9558d6",jt="#fff3d2",ma="#22a6a0",Dl="#e2559a",Pi="#b9c4cc",Nl="#7a4a2c",ys=(n,t,e,i=0)=>Array.from({length:n*2},(s,r)=>{let a=r/n*Math.PI-Math.PI/2+i,o=r%2?e:t;return[Math.cos(a)*o,Math.sin(a)*o]}),Nx={disco:et(0,0,97,97,0,6.2832,40),escudo:lt([[0,-96],[46,-84],[88,-88],[92,-10],[70,52],[0,101],[-70,52],[-92,-10],[-88,-88],[-46,-84]],!0,5),palheta:lt([[0,-92],[60,-86],[97,-52],[84,6],[46,66],[0,101],[-46,66],[-84,6],[-97,-52],[-60,-86]],!0,5),hexa:Array.from({length:6},(n,t)=>[Math.cos(t*1.0472)*103,Math.sin(t*1.0472)*103]),losango:[[0,-105],[105,0],[0,105],[-105,0]],quadro:lt([[-84,-88],[84,-88],[90,-82],[90,82],[84,88],[-84,88],[-90,82],[-90,-82]],!0,1),faixa:[[-103,-70],[103,-70],[103,70],[-103,70]],sol:ys(14,105,88),caixao:[[-42,-103],[42,-103],[78,-44],[46,103],[-46,103],[-78,-44]],tri:lt([[0,-100],[12,-92],[104,76],[96,88],[-96,88],[-104,76],[-12,-92]],!0,1)};function Te(n,t,e,i,s){let r=Nx[t],a=r.map(([o,l])=>[o*.83,l*.83]);P(n,r,e,0);for(let o=0,l=0;o<r.length;o++){let c=r[o],h=r[(o+1)%r.length],f=Math.max(1,Math.round(Math.hypot(h[0]-c[0],h[1]-c[1])/8));for(let p=0;p<f;p++){let m=c[0]+(h[0]-c[0])*p/f,g=c[1]+(h[1]-c[1])*p/f;n.strokeStyle=l++%2?"rgba(27,16,34,.3)":"rgba(255,243,210,.3)",n.lineWidth=2.6,n.beginPath(),n.moveTo(m*.98,g*.98),n.lineTo(m*.86-g*.03,g*.86+m*.03),n.stroke()}}k(n,r,5),P(n,a,i,0),s&&De(n,a,()=>{for(let o=0;o<12;o++){let l=o/12*6.283+.1;P(n,[[0,0],[Math.cos(l)*150,Math.sin(l)*150],[Math.cos(l+.26)*150,Math.sin(l+.26)*150]],s,0)}}),k(n,a,4)}var ga=(n,t,...e)=>De(n,t,()=>en(n,...e)),Qf=(n,t,e,i,s=di,r=Ae)=>{let a=ue(t,e,i);P(n,a(lt([[0,40],[-34,26],[-40,-6],[-24,-30],[-20,-8],[-8,-34],[4,-70],[16,-38],[22,-16],[32,-34],[42,0],[32,28]])),s,4),P(n,a(lt([[0,38],[-18,24],[-16,2],[-4,-8],[2,-30],[12,-4],[20,10],[14,30]])),r,3)},jf=(n,t,e,i,s)=>{let r=ue(t,e,i,.06);P(n,r([[-6,34],[-6,-52],[52,-64],[52,20],[42,20],[42,-40],[4,-32],[4,34]]),s,4);for(let[a,o]of[[-12,36],[34,22]])P(n,r(et(a,o,20,14)),s,4)},yh=(n,t,e,i,s,r,a)=>P(n,t(lt([[e-s/2,i],[e-s/2,i-r+s/2],[e,i-r],[e+s/2,i-r+s/2],[e+s/2,i]],!0,4)),a,4),td={plug:n=>{Te(n,"disco",Se,Ae,"#f7d95a");let t=ue(4,2,1.05,-.7);k(n,lt([[-78,44],[-50,58],[-34,40],[-48,20]],!1),13),k(n,lt([[-78,44],[-50,58],[-34,40],[-48,20]],!1),6,Ii,!1),P(n,t(Nt(-62,-17,52,34)),Ii,4);for(let e of[-50,-38,-26])k(n,t([[e,-12],[e,12]]),3,st,!1);P(n,t(Nt(-10,-13,14,26)),Pi,4),P(n,t(Nt(4,-8,34,16)),jt,4),P(n,t(Nt(18,-8,6,16)),st,0),P(n,t(lt([[38,-7],[50,-9],[60,0],[50,9],[38,7]])),Pi,4),Ri(n,48,26,.55,.3,jt,4),Ri(n,-30,-48,.5,-.5,jt,4)},teste:n=>{Te(n,"quadro",Ae,ma,"#2fb8b1");{let t=[[-38,-56],[38,-56],[46,62],[-46,62]];P(n,t,xn,5),ga(n,t,22,-60,100,130,9,2)}for(let t of[-18,18])P(n,et(t,-34,13),jt,4),k(n,[[t,-34],[t+6,-44]],4,st,!1);P(n,et(0,-8,6),Se,3),P(n,et(0,34,19),Pi,5),P(n,et(0,32,11),jt,3);for(let t of[-1,1])for(let e of[56,68])k(n,lt([[t*e,-26],[t*(e+7),0],[t*e,26]],!1),5,st,!1)},auto:n=>{Te(n,"faixa",Sn,jt),k(n,lt([[-72,14],[-56,-34],[-44,-18],[-58,26],[-34,-6],[-24,14],[-12,-8],[-4,14],[10,-12],[18,14],[34,2]],!1),7,Se,!1),k(n,[[-70,38],[66,32]],4,st,!1);let t=ue(46,-14,1,.75);P(n,t([[-9,-50],[9,-50],[9,12],[-9,12]]),Ii,4),P(n,t([[-9,-50],[9,-50],[9,-30],[-9,-30]]),Ae,4),P(n,t([[-7,12],[7,12],[2,28],[-3,28]]),st,2)},vaia:n=>{Te(n,"sol",xn,Ae,"#f7d95a"),P(n,lt([[-4,-58],[14,-34],[46,-52],[38,-18],[68,2],[36,16],[44,52],[10,36],[-14,66],[-22,30],[-62,34],[-36,6],[-64,-26],[-28,-24]],!0,5),Se,5),_n(n,et(4,4,40,40,-.4,2.6),4,4,20,3,6),P(n,et(0,2,22,18),"#f07a5a",4);for(let[t,e]of[[-8,-2],[6,-4],[0,8],[11,6]])P(n,et(t,e,3.4,4.6),Ae,2);P(n,lt([[-10,-36],[-30,-54],[-6,-46],[6,-66],[8,-44],[28,-46],[8,-32]]),xn,4);for(let[t,e]of[[-34,58],[58,38],[-54,-46]])P(n,et(t,e,6),Se,3)},raspa:n=>{Te(n,"losango",Dl,Sn,"#5a96e6");let t=ue(0,0,1,-.35);P(n,t([[-62,-30],[-54,-30],[-54,-36],[54,-36],[54,-30],[62,-30],[62,30],[54,30],[54,36],[-54,36],[-54,30],[-62,30]]),Pi,5),De(n,t(Nt(-60,-34,120,68)),()=>{for(let e of[-30,10,44])k(n,t([[e,-36],[e-24,36]]),5,"#eef4f6",!1)}),P(n,t(lt([[-42,0],[-34,-9],[-14,-4],[-7,-13],[7,-13],[14,-4],[34,-9],[42,0],[34,9],[14,4],[7,13],[-7,13],[-14,4],[-34,9]],!0,3)),Sn,4);for(let[e,i]of[[44,34],[54,18]])P(n,lt([[e,i-12],[e+7,i+3],[e,i+9],[e-7,i+3]]),Se,3)},seq50:n=>{Te(n,"palheta",di,Sn,"#5a96e6");let t=ue(0,14,1,.3);P(n,t(Nt(-6,-14,12,74)),"#e0b478",4),P(n,t(et(0,-18,12,15)),Se,4),Qf(n,9,-30,.82),k(n,lt([[-34,32],[-42,16],[-32,2]],!1),4,jt,!1),Ge(n,"50",-36,6,30,50,jt,"Pincel",8)},madruga:n=>{Te(n,"disco",Ae,"#4a5fc0","#566cd0");{let t=lt([[20,-66],[-26,-58],[-54,-18],[-48,32],[-8,62],[36,52],[54,34],[16,30],[-8,2],[-2,-38]],!0,6);P(n,t,Ae,5),ga(n,t,-60,26,110,40,8,2)}k(n,lt([[-36,-10],[-28,-16],[-20,-8]],!1),4,st,!1),P(n,et(-14,22,7,9),st,0);for(let[t,e,i]of[[34,-36,15],[56,-4,9],[22,-4,8]])P(n,ys(5,i,i*.45).map(([s,r])=>[s+t,r+e]),jt,3);Ri(n,40,8,.42,.2,di,3)},denovo:n=>{Te(n,"hexa",ma,Dl,"#ea6dab"),P(n,et(0,0,54),"#6b5a94",5);for(let t of[46,38,30])k(n,et(0,0,t,t,.5,2.7),2.4,st,!1),k(n,et(0,0,t,t,3.6,5.8),2.4,st,!1);k(n,et(0,0,42,42,4,4.7),6,"#a392cc",!1),P(n,et(0,0,21),Ae,4),P(n,et(0,0,5),st,0);for(let t of[0,Math.PI]){let e=ue(0,0,1,t);k(n,e(et(0,0,66,66,-1.2,.7)),12,st,!1),k(n,e(et(0,0,66,66,-1.2,.7)),6,jt,!1),P(n,e([[34,40],[66,44],[42,66]]),jt,4)}},notas1:n=>{Te(n,"escudo",Sn,di,"#f59f49"),jf(n,-16,-10,.92,jt),Ge(n,"1000",0,54,40,96,Ae,"Pincel",10)},bis:n=>{Te(n,"tri",xn,Ii,"#a56de0");let t=ue(2,22,.92,-.08);P(n,t([[-26,38],[24,38],[28,62],[-30,62]]),Se,4),yh(n,t,-26,2,18,66,jt),yh(n,t,26,2,17,58,jt),P(n,t(lt([[-36,-8],[-18,-16],[20,-16],[36,-8],[36,22],[24,42],[-24,42],[-38,20]],!0,4)),jt,4);for(let e of[-8,9])P(n,t(lt([[e-9,-12],[e,-22],[e+9,-12],[e+8,12],[e-8,12]],!0,4)),jt,4);P(n,t(lt([[-42,4],[-32,12],[6,10],[12,20],[2,28],[-30,28],[-44,18]],!0,4)),jt,4);for(let[e,i]of[[-52,44],[54,46]])Ri(n,e,i,.34,.1,Ae,3)},baixo:n=>{Te(n,"disco",Ii,Sn,"#5a96e6"),P(n,lt([[0,-28],[22,-54],[54,-44],[58,-10],[34,24],[0,58],[-34,24],[-58,-10],[-54,-44],[-22,-54]],!0,6),Se,5),k(n,lt([[-42,-26],[-34,-38],[-20,-36]],!1),7,"#f59a94",!1),k(n,lt([[-22,-6],[-14,-22],[8,-24],[18,-6],[10,16],[-20,34]],!1),15,st,!1),k(n,lt([[-22,-6],[-14,-22],[8,-24],[18,-6],[10,16],[-20,34]],!1),8,jt,!1),P(n,et(-19,-5,9),jt,4);for(let t of[-16,2])P(n,et(33,t,5.5),jt,3)},volta:n=>{Te(n,"caixao",Pi,"#8a7ad0","#998ae0"),P(n,lt([[-30,-20],[-24,-62],[0,-74],[24,-62],[30,-20],[30,60],[-30,60]],!0,4),"#cfd6dc",5),Ge(n,"RIP",0,-36,27,50);let t=ue(0,24,.8,.12);for(let[e,i,s]of[[-24,46,15],[-8,58,15],[9,56,15],[25,42,14]])yh(n,t,e,-4,s,i,xn);{let e=t(lt([[-32,-12],[32,-12],[30,18],[16,48],[-16,48],[-34,20]],!0,4));P(n,e,xn,4),ga(n,e,-26,22,60,40,7,2)}P(n,t(lt([[30,8],[46,-14],[56,-8],[44,20],[28,30]],!0,4)),xn,4),P(n,lt([[-44,78],[-38,56],[-14,48],[14,52],[36,54],[44,78]],!0,4),Nl,5)},coroa:n=>{Te(n,"escudo",Se,Ii,"#a56de0");{let t=[[-58,34],[-66,-28],[-32,0],[0,-56],[32,0],[66,-28],[58,34]];P(n,t,Ae,5),ga(n,t,14,-20,60,56,8,2.2)}P(n,Nt(-60,32,120,17),di,5);for(let[t,e,i]of[[-66,-32,Se],[0,-60,xn],[66,-32,Sn]])P(n,et(t*.96,e,9),i,4);for(let[t,e]of[[-38,Sn],[0,Se],[38,xn]])P(n,et(t,40,6.5),e,3);P(n,[[0,-16],[12,4],[0,22],[-12,4]],Dl,4)},est5:n=>{Te(n,"disco",Sn,Se,"#e55c5f");for(let[e,i,s,r]of[[-50,18,19,jt],[50,18,19,jt],[-29,48,17,jt],[29,48,17,jt]])P(n,ys(5,s,s*.45).map(([a,o])=>[a+e,o+i]),r,4);let t=ys(5,58,25).map(([e,i])=>[e,i-14]);P(n,t,Ae,5),De(n,t,()=>en(n,2,-60,50,90,9,2.4)),k(n,[[-16,-30],[-5,-48]],6,"#fff9d8",!1)},talo:n=>{Te(n,"hexa",di,jt);for(let e=0;e<=10;e++){let i=2.36+e*.471;k(n,[[Math.cos(i)*56,Math.sin(i)*56+4],[Math.cos(i)*68,Math.sin(i)*68+4]],e>8?8:5,e>8?Se:st,!1)}let t=ue(0,4);P(n,t(ys(16,48,43)),Se,5),P(n,t(et(0,0,33)),"#e8696a",4),_n(n,t(et(0,0,33,33,-.5,2)),0,4,16,3,5),k(n,t([[14,14],[31,31]]),9,st,!1),Ge(n,"11",-2,12,36,50,jt,"Pincel",9)},seq100:n=>{Te(n,"palheta",Ae,Se,"#e55c5f"),Qf(n,0,10,1.5),Ge(n,"100",0,52,44,96,jt,"Pincel",11)},tempo:n=>{Te(n,"tri",di,ma,"#2fb8b1"),P(n,[[-17,-48],[17,-48],[42,62],[-42,62]],Nl,5),P(n,[[-12,-38],[12,-38],[26,34],[-26,34]],jt,4);for(let t=0;t<6;t++)k(n,[[-7,-26+t*10],[7,-26+t*10]],2.6,st,!1);k(n,[[0,34],[32,-46]],6,st,!1),P(n,ue(20,-16,1,.38)([[-10,-8],[10,-8],[7,9],[-7,9]]),Se,4),P(n,Nt(-46,58,92,11),"#9a6238",4)},digitos:n=>{Te(n,"faixa",Dl,"#8a7ad0","#998ae0"),P(n,Nt(-72,-34,144,68),"#2f8067",5),k(n,Nt(-64,-27,128,54),2.5,"#8dffc0"),Ge(n,"100000",0,17,56,122,"#d4ffe7","TV"),Ge(n,"HI-SCORE",0,-14,18,80,Ae,"TV");for(let[t,e]of[[-84,-52],[84,-52],[-84,52],[84,52]].map(([i,s])=>[i*.88,s*.84]))P(n,et(t,e,4.5),Ae,3)},marat:n=>{Te(n,"quadro",xn,Ae,"#f7d95a");let t=ue(-4,0,1.08);{let e=t([[-34,-56],[12,-56],[14,-6],[34,6],[58,14],[62,40],[-36,40]]);P(n,e,Se,5),ga(n,e,-44,0,60,44,9,2.4)}P(n,t([[-38,38],[64,38],[64,54],[-38,54]]),jt,5),k(n,t([[-36,46],[62,46]]),3,st,!1),P(n,t(lt([[36,8],[58,14],[62,38],[34,38]],!0,4)),jt,4);for(let e=0;e<5;e++)k(n,t([[-6+e*2.5,-44+e*11],[14+e*3,-48+e*11]]),5,jt,!1),P(n,t(et(-8+e*2.5,-43+e*11,2.6)),st,0);P(n,t(et(-22,-22,11)),jt,3),P(n,ys(5,8,3.6).map(([e,i])=>[e-28,i-24]),Sn,2);for(let e of[-20,4,26])k(n,[[-76,e],[-54,e]],5,st,!1)},semana:n=>{Te(n,"escudo",ma,xn,"#4cb868"),P(n,Nt(-52,-44,104,96),jt,5),P(n,Nt(-52,-44,104,26),Se,5);for(let t of[-30,0,30])P(n,Nt(t-4,-56,8,22),Pi,3);for(let t=0;t<7;t++){let e=-36+t%4*24,i=0+Math.floor(t/4)*28;k(n,[[e-7,i-8],[e+7,i+8]],5,Se,!1),k(n,[[e+7,i-8],[e-7,i+8]],5,Se,!1)}jf(n,36,32,.3,Sn);for(let t of[15])k(n,[[-48,t],[48,t]],2.4,st,!1)},duplo:n=>{Te(n,"losango",Ae,xn,"#4cb868"),cr(n,-15,12,.32,.6,Se,10),cr(n,15,12,.32,-.6,Sn,10)},meia:n=>{Te(n,"hexa",Se,"#7fc6e8","#97d3ee"),P(n,Nt(-46,40,20,22),"#5a4a6e",4),P(n,Nt(26,40,20,22),"#5a4a6e",4),P(n,lt([[-50,44],[-56,0],[-46,-46],[-20,-58],[20,-58],[46,-46],[56,0],[50,44]],!0,4),di,5),P(n,[[-40,-40],[40,-40],[44,-10],[-44,-10]],"#cfeaf5",4),k(n,[[0,-40],[0,-10]],4,st,!1);for(let t of[-30,10])k(n,[[t,-16],[t+14,-34]],4,"#ffffff",!1);P(n,[[-52,-2],[0,28],[52,-2],[51,40],[-51,40]],jt,4);for(let t of[-34,34])P(n,et(t,18,11),Ae,4);cn(n,0,8,.14,{traz:11}),P(n,Nt(-56,38,112,10),Pi,4),k(n,[[-40,-64],[40,-64]],6,st,!1),P(n,Nt(-28,-78,56,14),Nl,4)},milhao:n=>{Te(n,"quadro","#c98d4a",Se,"#e55c5f"),P(n,et(0,-8,56),Ae,5);for(let t of[48,40,32])k(n,et(0,-8,t,t,.4,2.8),2.2,"#a8741a",!1),k(n,et(0,-8,t,t,3.6,6),2.2,"#a8741a",!1);k(n,et(0,-8,45,45,3.8,4.6),7,"#fff9d8",!1),P(n,et(0,-8,23),Se,4),P(n,et(0,-8,4),st,0),P(n,Nt(-44,44,88,24),jt,4),Ge(n,"1 MILH\xC3O",0,62,20,76)},hora:n=>{Te(n,"disco",xn,di,"#f59f49");for(let t of[-1,1])P(n,ue(t*32,-46,1,t*.6)(lt([[-20,8],[-14,-12],[0,-17],[14,-12],[20,8]],!0,4)),Se,4),k(n,[[t*26,44],[t*38,62]],9,st,!1);P(n,et(0,4,50),Se,5),P(n,et(0,4,39),jt,4);for(let t=0;t<12;t++){let e=t*.5236;k(n,[[Math.cos(e)*31,Math.sin(e)*31+4],[Math.cos(e)*36,Math.sin(e)*36+4]],t%3?3:6,st,!1)}k(n,[[0,4],[0,-22]],6,st,!1),k(n,[[0,4],[13,25]],7,st,!1),P(n,et(0,4,5),Se,3),P(n,Nt(-4,-64,8,14),Pi,3)},baixo10:n=>{Te(n,"sol",Sn,jt,"#ffe9b0");let t=ue(-6,4,1,-.5);P(n,t(Nt(44,-9,44,18)),Nl,5),P(n,t(et(0,0,54)),"#6a6480",5),P(n,t(et(0,0,43)),"#8b84a4",4),P(n,t(lt([[-30,-8],[-14,-30],[14,-26],[32,-6],[24,20],[2,24],[-14,32],[-32,14]],!0,5)),"#ffffff",4);for(let[e,i]of[[-10,4],[12,-6]])P(n,t(et(e,i,11)),Ae,4),k(n,t(et(e,i,6,6,3.4,4.6)),3,"#fff9d8",!1);for(let e of[-34,-14,6])k(n,lt([[e,-56],[e+6,-64],[e,-72]],!1),4,st,!1)},dif10:n=>{Te(n,"escudo","#c98d4a",ma,"#2fb8b1");for(let t of[-1,1]){let e=lt([[t*30,-34],[t*58,-34],[t*70,-56],[t*66,-76],[t*82,-52],[t*74,-20],[t*34,-12]],!0,5);P(n,e,jt,4);for(let[i,s,r,a]of[[52,-36,56,-16],[64,-44,74,-30]])k(n,[[t*i,s],[t*r,a]],3,st,!1)}cn(n,0,16,.43,{traz:9}),P(n,lt([[-46,-14],[-42,-44],[-22,-62],[0,-68],[22,-62],[42,-44],[46,-14],[0,-22]],!0,4),Pi,5),P(n,[[-7,-66],[7,-66],[7,8],[0,18],[-7,8]],Ae,4),P(n,lt([[-47,-10],[0,-20],[47,-10],[47,-22],[0,-32],[-47,-22]],!0,4),Ae,4);for(let t of[-30,30])P(n,et(t,-21,3.4),st,0)},dono:n=>{Te(n,"palheta",Ii,xn,"#4cb868");let t=ue(-4,6,.98,.5);P(n,t(Nt(-8,-6,16,76)),Ae,5);for(let e of[36,54])P(n,t([[8,e],[30,e],[30,e+11],[8,e+11]]),Ae,4);P(n,t(et(0,-36,41)),Ae,5),cn(n,...t([[0,-38]])[0],.27,{traz:11,giro:.2}),k(n,t(et(0,-36,35,35,3.5,4.5)),5,"#fff9d8",!1)},seq250:n=>{Te(n,"disco",di,Ii,"#a56de0"),P(n,lt([[-50,40],[-66,4],[-56,-30],[-46,-10],[-40,-52],[-24,-34],[-8,-78],[8,-46],[26,-68],[34,-36],[50,-50],[50,-14],[66,-24],[62,14],[46,46],[0,70]],!0,5),Se,5),P(n,lt([[-42,34],[-52,2],[-38,-14],[-30,-36],[-14,-24],[-2,-54],[14,-28],[28,-40],[36,-12],[52,2],[42,36],[0,60]],!0,5),Ae,3),cn(n,0,14,.42,{traz:9})},perfeito:n=>{Te(n,"sol",jt,Ii,"#a56de0"),P(n,[[-34,-46],[34,-46],[62,-14],[0,62],[-62,-14]],"#8fe0f2",5),P(n,[[-34,-46],[-18,-14],[-62,-14]],"#d5f6fc",3),P(n,[[34,-46],[18,-14],[62,-14]],"#5cbfe0",3),P(n,[[-18,-14],[18,-14],[0,62]],"#b9eef8",3),P(n,[[18,-14],[62,-14],[0,62]],"#4aa6d2",3),P(n,[[-34,-46],[0,-46],[-18,-14]],"#ffffff",3),Ge(n,"100%",0,16,36,84,Ae,"Pincel",10);for(let[e,i,s]of[[-56,-44,12],[58,30,10],[-50,40,8]])P(n,ys(4,s,s*.3).map(([r,a])=>[r+e,a+i]),"#ffffff",2.5)},zerou:n=>{Te(n,"escudo",Ae,Se,"#e55c5f");for(let t of[.75,-.75])cr(n,t*-6,28,.38,t,t>0?Sn:xn,9);for(let t of[-1,1])for(let e=3;e>=0;e--)P(n,ue(t*20,0,1,t*(-.62+e*.3))(lt([[0,-9],[t*40,-14],[t*(78-e*8),-6],[t*(62-e*6),6],[t*20,10]],!0,4)),e%2?"#ffe39a":jt,4);cn(n,0,6,.38,{traz:10}),P(n,[[-24,-38],[-30,-66],[-12,-52],[0,-76],[12,-52],[30,-66],[24,-38]],Ae,4);for(let t of[-14,0,14])P(n,et(t,-45,3.4),Se,2);P(n,[[-58,52],[58,52],[50,64],[58,76],[-58,76],[-50,64]],jt,4),Ge(n,"LENDA",0,73,25,90)}},Ul=Object.keys(td),ed="#33283f";function Mh(n,t,e,i,s,r,a=0){let o=Math.ceil(224*i),l=document.createElement("canvas");l.width=l.height=o;let c=l.getContext("2d",{willReadFrequently:!r});if(c.scale(i,i),c.translate(112,112),Me(300+Ul.indexOf(s)*17),td[s](c),!r){let h=c.getImageData(0,0,o,o),f=h.data,p=o*o,m=new Uint8Array(p),g=Math.round(4.6*i),v=[[g,0],[-g,0],[0,g],[0,-g],[g*.7,g*.7],[-g*.7,g*.7],[g*.7,-g*.7],[-g*.7,-g*.7]].map(([u,d])=>Math.round(u)+Math.round(d)*o);for(let u=0;u<p;u++){let d=u*4,x=.3*f[d]+.59*f[d+1]+.11*f[d+2];m[u]=f[d+3]*Math.max(0,Math.min(1,(56-x)/28))}for(let u=0;u<p;u++){let d=u*4;f[d]=146,f[d+1]=138,f[d+2]=156,f[d+3]=m[u]&&v.every(x=>m[u+x]>200)?0:m[u]}c.putImageData(h,0,0)}n.save(),n.translate(t,e),n.rotate(a),r&&(n.shadowColor="rgba(12,6,18,.75)",n.shadowOffsetX=5*i,n.shadowOffsetY=7*i),n.drawImage(l,-o/2,-o/2),n.restore()}oe.enabled=!1;var Dn=["#3aa657","#d9434a","#f0c62c","#3f82dd","#f08a24","#9558d6"],sd=[...Dn,"#22a6a0","#e2559a"],Ke,hn,Ch,de,dr,Bl,rd,$i=["STEEL","HERO"],pi=new O,nn=null,Vl=!1,mi="titulo",Ih="carreira",va=[0,0],Sh=0,Gn=3,_a=0,gr=[],Ph=!1,_r,xr,Ji,zl=[],ad=matchMedia("(prefers-reduced-motion:reduce)"),Lh=[7.75,1.2,-3.2,1.72,1.92],pr=1720,mr=1920,Mr=11.3,vr=[2.42,-.5,4.7,2.5];function ke(n,t,e,i=1,s=1){let r=document.createElement("canvas");r.width=n,r.height=t;let a=r.getContext("2d");e(a,n,t),a.globalAlpha=1;let o=new bi(r);return o.wrapS=o.wrapT=Hs,o.repeat.set(i,s),o.anisotropy=8,o}var Fl=(n,t,e=26,i=26,s)=>ke(1024,1024,(r,a,o)=>{if(r.fillStyle=n,r.fillRect(0,0,a,o),gn(r,a,o,i,t,520,e*2),s){He(r,a,o,46,s,4,150),He(r,a,o,30,st,4,90);for(let l=0;l<9;l++){let c=q(0,a),h=q(0,o),f=q(12,34);Ci(r,ue(c,h,1,q(-.7,.7))(et(0,0,f*1.7,f*.5,0,6.2832,9)),{fundo:s,base:s,veio:s,L:3,amp:7,passo:11})}}}),Th=204.8,Ol=(n,t,e)=>ke(3072,2151,i=>{i.scale(1.5,1.5);let s=2048,r=1434,a=(l,c)=>[(l-n)*Th,(7-c)*Th];i.fillStyle="#34858a",i.fillRect(0,0,s,r);for(let l of[-s,0])Me(21),i.save(),i.translate(l,0),gn(i,s*1.2,r,190,["#2d7a80","#3f9292","#2f7f86","#3a8b86"],420,40),i.restore();Me(77+Math.abs(n));for(let l=0;l<26;l++){let c=q(0,s),h=q(0,r*.55),f=q(120,460);i.globalAlpha=q(.18,.4),k(i,[[c,h],[c+q(-4,4),h+f]],q(8,26),"#1f5f68",!1)}i.globalAlpha=1,Vn(i,s/2,r/2,s*.7,420,"#1f5f68",6);for(let[l,c,h]of t){let[f,p]=a(l,c),m=h*40,g=h*27,v=Qn(Array.from({length:13},(u,d)=>{let x=d/13*6.283,y=q(.66,1.2);return[f+Math.cos(x)*y*m,p+Math.sin(x)*y*g]}),5,15);P(i,ue(5,9)(v),"#a8c4b4",5),P(i,v,"#4a2038",0),De(i,v,()=>{for(let u=-5;u<6;u++)for(let d=-4;d<5;d++){let x=f+d*84+(u&1)*42+q(-3,3),y=u*36+p+q(-2,2),M=Qn(Nt(x,y,76,29),1.6,17);P(i,M,["#b8502f","#a94630","#c9623c","#9d3f30"][Math.floor(q(0,4))],3.6),_n(i,[[x+3,y+28],[x+74,y+28]],x+38,y-60,11,2.4,7),q()>.7&&Vn(i,x+38,y+14,26,7,st,2.6)}_n(i,v.slice(0,v.length>>1),f,p,34,6,9)}),k(i,v,6);for(let u=0;u<5;u++){let d=q(0,6.283),x=f+Math.cos(d)*m*.9,y=p+Math.sin(d)*g*.9,M=[[x,y]];for(let E=0;E<5;E++)M.push([x+=Math.cos(d)*q(14,30)+q(-13,13),y+=Math.sin(d)*q(14,30)+q(-13,13)]);k(i,M,4.4,st,!1)}}e(i,a),He(i,s,r*.8,60,"#34858a",3,70);let o=r-205;i.fillStyle="#5a2a55",i.fillRect(0,o,s,205);for(let l=0;l<s;l+=128){i.fillStyle=l/128%2?"#643060":"#532650",i.fillRect(l,o,128,205);for(let c=0;c<4;c++){let h=l+q(16,112);k(i,lt([[h,o+8],[h+q(-6,6),o+70],[h+q(-6,6),o+140],[h,r]],!1),2.6,"#371634",!1)}k(i,[[l,o+6],[l+q(-2,2),r]],5.5,st,!1),q()>.5&&Ci(i,et(l+q(-4,4),o+q(20,190),q(5,11),q(18,46),0,6.2832,10),{L:2.4,amp:5,passo:9,fundo:"#8d5a3c",base:"#a98058"})}i.fillStyle="#d18f33",i.fillRect(0,o-26,s,28),He(i,s,1,0,st);for(let l=0;l<9;l++){let c=q(0,s);Ci(i,Nt(c,o-24,q(20,60),12),{L:2.6,amp:3,passo:10,fundo:"#8a5428"})}k(i,[[0,o-27],[s,o-27]],6,st,!1),k(i,[[0,o+3],[s,o+3]],7,st,!1)}),Ux=()=>{let n=Th/100,t=()=>Ol(-20,[[-18.2,5.2,5],[-15.6,1.9,4],[-11.4,4.4,5]],(a,o)=>{cn(a,...o(-13.75,4.75),1.15*n,{osso:"#e9dcb8",bandana:"#b3302f"})}),e=()=>Ol(-10,[[-8.7,5.4,4],[-3.1,3.2,3.2],[-2.5,6.1,3],[-6.4,1.3,3]],(a,o)=>{let[l,c]=o(-5.75,5.35);Vn(a,l,c,330,260,"#e9dcb8",5);for(let h of[-1.02,1.02])cr(a,l,c+40,2.15,h,"#c4342f",4);cn(a,l,c,.92*n,{osso:"#eee2c2",sombra:"#bfae88",traz:4.6});for(let[h,f,p]of[[-54,24,150],[-38,30,90],[50,28,190],[64,20,110]])Ll(a,l+h*1.88,c+f*1.88,p*.8,8,st);Zi(a,"MAIS ALTO!",...o(-.92,2.3),61,"#eec25a",{giro:-.05,pingos:5,gordo:.02}),Zi(a,"rock",...o(-8.6,3.7),170,st,{giro:-.12,gordo:.03})}),i=()=>Ol(0,[[3.9,5.75,3.2],[7.6,5.4,4.2],[9.2,3.2,3]],(a,o)=>{let[l,c]=o(5.35,3.2);Vn(a,l,c-40,340,300,st,6),cn(a,l,c+30,1.2*n,{osso:"#f3e8cb",sombra:"#c2ad86",moicano:"#c4342f",giro:.07,traz:4.8});for(let[h,f,p]of[[-60,28,120],[-42,30,210],[46,34,150]])Ll(a,l+h*2.45,c+30+f*2.45,p,10,st);Ri(a,...o(3.55,3.9),1.5,.2,"#e0a02e",5),Zi(a,"SEM",...o(7.55,3.95),130,"#d8433a",{giro:.06,gordo:.03}),Zi(a,"VOLTA",...o(7.6,3.3),130,"#d8433a",{giro:.06,gordo:.03})}),s=()=>Ol(20,[[20.9,5.5,3],[27.7,2.5,4.4],[28.4,5.9,3]],(a,o)=>{Zi(a,"QUEBRA TUDO",...o(23.3,4.4),138,"#c4342f",{giro:-.07,gordo:.02,pingos:6}),Ri(a,...o(26.5,3.5),1.6,-.2,"#e0a02e",5),Zi(a,"ROCK",...o(27.9,4.5),130,st,{giro:.1,gordo:.02})}),r=t();return[r,e(),i(),r,s()]},Fx=()=>ke(1024,1024,(n,t,e)=>{Me(5);for(let i=0;i<6;i++){let s=i*e/6,r=e/6;n.fillStyle=["#c67a3e","#b96d36","#d08646","#bd7139","#c97f42","#b2672f"][i],n.fillRect(0,s,t,r);for(let o=0;o<6;o++){let l=s+q(20,r-20),c=q(0,t*.7);k(n,lt([[c,l],[c+90,l+q(-9,9)],[c+200,l+q(-6,6)],[c+q(260,330),l]],!1),3.4,"#7d3f22",!1)}k(n,[[0,s+2],[t,s+2]],7,st,!1);let a=q(120,t-120);k(n,[[a,s],[a,s+r]],7,st,!1);for(let o of[-22,22])for(let l of[30,r-30])P(n,et(a+o,s+l,5),st,0)}},8.4,2.4),Ox=()=>ke(1024,640,(n,t,e)=>{Me(8),P(n,Nt(0,0,t,e),"#ffc93a",0),P(n,Nt(26,26,t-52,e-52),"#26316f",7),P(n,Nt(86,86,t-172,e-172),"#ffc93a",7),P(n,Nt(102,102,t-204,e-204),"#d8323c",6);for(let i=0;i<24;i++)P(n,et(70+i*38.5,57,9),"#ff8a4a",3),P(n,et(70+i*38.5,e-57,9),"#ff8a4a",3);for(let i=0;i<7;i++)for(let s=0;s<3;s++){let r=188+i*108,a=178+s*142;P(n,[[r,a-54],[r+40,a],[r,a+54],[r-40,a]],(i+s)%2?"#ffc93a":"#26316f",6),P(n,[[r,a-22],[r+16,a],[r,a+22],[r-16,a]],(i+s)%2?"#26316f":"#ff8a4a",4)}gn(n,t,e,24,["rgba(255,240,200,.16)"],260,12)}),Bx=n=>ke(1536,1170,(t,e,i)=>{Me(n?12:44),t.scale(1.5,1.5),e/=1.5,i/=1.5,t.fillStyle="#d8bf86",t.fillRect(0,0,e,i);let s=[.257,.743].flatMap(c=>[.26,.74].map(h=>[c*e,h*i])),r=168;s.forEach(([c,h],f)=>$f(t,c,h,r,n?{fita:f===2,amassado:f===1}:{rasgado:f===1,amassado:f===2}));let a=document.createElement("canvas");a.width=e,a.height=i;let o=a.getContext("2d");o.fillStyle="rgba(216,191,134,.3)",o.fillRect(0,0,e,i);for(let c=-i;c<e;c+=15)k(o,[[c,0],[c+i,i]],2,"#7d5f34",!1),k(o,[[c+i,0],[c,i]],2,"#a88850",!1);for(let c=0;c<7;c++)o.globalAlpha=.35,P(o,lt(Qn(et(q(0,e),q(0,i),q(30,90),q(20,60),0,6.2832,7),14,60)),"#8a6a3a",0);o.globalAlpha=1;let l=n?Qn([[e*.5,i*.04],[e*.97,i*.03],[e*.96,i*.46],[e*.8,i*.5],[e*.66,i*.44],[e*.54,i*.3]],9,24):Qn([[e*.04,i*.56],[e*.16,i*.47],[e*.36,i*.5],[e*.49,i*.6],[e*.5,i*.86],[e*.38,i*.98],[e*.1,i*.97],[e*.03,i*.8]],9,24);o.globalCompositeOperation="destination-out",P(o,l,"#000",0),t.drawImage(a,0,0),k(t,l,5);for(let c=0;c<l.length;c+=2){let[h,f]=l[c],p=Math.atan2(i*(n?.26:.74)-f,e*(n?.743:.257)-h)+q(-.7,.7),m=q(12,40);k(t,lt([[h,f],[h+Math.cos(p)*m*.5+q(-6,6),f+Math.sin(p)*m*.5],[h+Math.cos(p)*m,f+Math.sin(p)*m+6]],!1),3,c%4?"#a88850":st,!1)}n?hr(t,ue(e*.5,i*.5,1,-.12)(et(0,0,74)),"#c4342f",()=>cn(t,e*.5,i*.5-6,.44,{giro:-.12})):hr(t,ue(e*.515,i*.27,1,.16)(Nt(-88,-34,176,68)),"#efb52f",()=>{t.save(),t.translate(e*.515,i*.27),t.rotate(.16),Ge(t,"NO 11",0,21,60,150,st,"Pincel"),t.restore()}),k(t,Nt(5,5,e-10,i-10),9)}),zx=()=>ke(1024,512,(n,t,e)=>{Me(35),n.fillStyle="#2b4c8f",n.fillRect(0,0,t,e),gn(n,t,e,18,["#33589f","#264483"],420,26),He(n,t,e,40,"#7f9cc9",3,120),He(n,t,e,26,st,3,80),Zi(n,"FR\xC1GIL",400,300,120,"#e9dcb8",{giro:-.04,fonte:"Pincel",gordo:.02,pingos:0}),hr(n,et(770,230,104),"#e0a02e",()=>cn(n,770,222,.62,{giro:.1})),hr(n,ue(210,420,1,.12)(Nt(-90,-30,180,60)),"#c4342f",()=>Ri(n,210,420,.42,.3,"#f3e8cb",6));for(let i of[[0,0,t,30],[0,e-30,t,30],[0,0,30,e],[t-30,0,30,e]])P(n,Nt(...i),"#d6a02f",5),He(n,1,1,0,st);for(let i of[0,t-84])for(let s of[0,e-84])P(n,Nt(i,s,84,84),"#b9c4cc",7),en(n,i+8,s+40,66,38,8,2.6),P(n,et(i+42,s+34,11),"#f1e6c8",5)}),nd=(n,t)=>ke(512,512,(e,i,s)=>{Me(31),e.fillStyle=n,e.fillRect(0,0,i,s),gn(e,i,s,14,[t],260,22);for(let r of[[0,0,i,34],[0,s-34,i,34],[0,0,34,s],[i-34,0,34,s]])P(e,Nt(...r),"#ffc93a",5);for(let r of[0,i-88])for(let a of[0,s-88])P(e,Nt(r,a,88,88),"#f08a24",7),P(e,et(r+44,a+44,12),"#fff0c0",5)}),Vx=(n,t,e,i,s)=>{let r=$i.map((o,l)=>{let c=Cl(o,l?-1:1);return{...c,e:Math.min(i/c.L,i/26,i/11.5/$i.length)}}),a=e-r.reduce((o,l)=>o+l.e*13.2,0)/2;r.forEach((o,l)=>{let c=o.e;a+=c*11.6;for(let h of o.letras){n.beginPath();for(let f of h)f.forEach(([p,m],g)=>g?n.lineTo(t+p*c,a-m*c):n.moveTo(t+p*c,a-m*c));n.lineJoin="round",n.lineWidth=2.6*c,n.strokeStyle=st,n.stroke(),n.fillStyle=s[l%s.length],n.fill("evenodd")}a+=1.6*c})};function Gx(n){n.forEach((t,e)=>{gr[e]&&(Jf(gr[e].canvas,e,t,$i.join(" "),sd[e]),gr[e].tex.needsUpdate=!0)}),Gn=3}var Ts={ancora:{value:new ct},fP:{value:[]},fD:{value:[]},fC:{value:[]}},bs=[[[.6,6.6,4.5],[.5,2.6,-4],4.7],[[-13.8,6.4,1],[-13.7,1.7,-4],1.8],[[-10.6,6.4,1],[-10.4,1.7,-4],1.75],[[-7.6,6.4,1],[-7.3,1.7,-4],1.75],[[-4.6,6.4,1],[-4.2,1.7,-4],1.7],[[5.4,6,1.6],[5.4,1.1,-3.6],1.65],[[8.3,6,1.6],[8.3,1.2,-3.6],2]],od=`vec3 torto(vec3 p){ float a=.012*smoothstep(1.2,2.4,abs(p.x-7.75)); return vec3((sin(p.y*2.3+p.z*1.1)+sin(p.x*1.7+p.y*.7+2.)*.7)*a,(sin(p.x*2.1+p.z*.8+1.)+sin(p.x*.9-p.y*1.3)*.7)*a*smoothstep(0.,.4,p.y),0.); }
`,ld=`float al(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(al(i),al(i+vec2(1,0)),f.x),mix(al(i+vec2(0,1)),al(i+vec2(1,1)),f.x),f.y); }
`,cd="vec4 mundo=modelMatrix*vec4(transformed,1.); mundo.xyz+=torto(mundo.xyz); vec4 mvPosition=viewMatrix*mundo; gl_Position=projectionMatrix*mvPosition;",Ss=(n,t,e)=>{if(!n.includes(t))throw Error("three mudou: "+t);return n.replace(t,e)};function Hx(n){Object.assign(n.uniforms,Ts),n.vertexShader=Ss(Ss(Ss(n.vertexShader,"#include <common>",`#include <common>
attribute float aid; varying float vAid; varying vec3 vMundo,vNM;
`+od),"#include <project_vertex>",cd),"#include <worldpos_vertex>",`#include <worldpos_vertex>
vAid=aid; vMundo=(modelMatrix*vec4(transformed,1.)).xyz; vNM=normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=Ss(Ss(n.fragmentShader,"#include <common>",`#include <common>
layout(location=1) out highp vec4 gDados; varying float vAid; varying vec3 vMundo,vNM; uniform vec3 fP[${bs.length}],fD[${bs.length}]; uniform float fC[${bs.length}];
`+ld+`float corte(float a,float v){ float w=fwidth(v)*.8+1e-4; return smoothstep(a-w,a+w,v); }
float linhas(float x,float l){ float w=fwidth(x)*.9; return 1.-smoothstep(l-w,l+w,abs(fract(x)-.5)); }`),"#include <opaque_fragment>",`
vec3 base=diffuseColor.rgb, an=abs(vNM); vec2 q=an.z>.6?vMundo.xy:an.y>.6?vMundo.xz:vMundo.zy; float fundura=vViewPosition.z;
#ifndef VIVO
float l=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(base,vec3(1.)),.02), n=ru(q*3.1)*.65+ru(q*11.)*.35-.5, foco=0.;
for(int i=0;i<${bs.length};i++){ float c=dot(normalize(vMundo-fP[i]),fD[i]); foco=max(foco,corte(fC[i]+n*.02,c)); }
float claro=corte(.34+n*.12,l)*foco, meio=corte(.09+n*.06,l);
base*=.95+.1*corte(.52,ru(vec2(q.x*1.3+q.y*.4,q.y*9.)));
vec3 sombra=base*vec3(.4,.3,.52)+vec3(.015,.0,.035), media=base*vec3(.68,.58,.74)+vec3(.01,.0,.02);
vec3 cor=mix(mix(sombra,media,meio),base*vec3(1.06,1.03,.95),claro);
float d=(q.x+q.y)*13.+ru(q*4.)*.5, perto=smoothstep(3.6,1.6,fundura), e=.13+.07*ru(q*7.);
float risco=max(linhas(d,e),linhas(d+.5,e*perto)); // a hachura mora no objeto; de perto ganha riscos no meio
cor=mix(cor,cor*vec3(.5,.42,.6),risco*(1.-meio)*.8); cor=mix(cor,cor*vec3(.66,.58,.72),risco*(1.-claro)*meio*corte(.56,ru(q*1.7+3.))*.7);
#else
vec3 cor=base;
#endif
gl_FragColor=vec4(cor,1.); gDados=vec4(normalize(vNormal).xy,vAid,fundura);`)}var me=n=>{let{vivo:t,...e}=n,i=new jr(e);return t&&(i.defines={...i.defines,VIVO:1}),i.onBeforeCompile=Hx,i},ge=n=>me({color:n}),Wx=`uniform sampler2D tCor,tDados; uniform vec2 tam,ancora; varying vec2 vUv;
`+ld+`
void main(){ float e=tam.y/1080.; vec2 px=vUv*tam/e-ancora; // o traco anda junto com a parede: a tremida e do desenho, nao da tela
 vec2 w=(vec2(ru(px/60.),ru(px/60.+50.))-.5)*2.6+(vec2(ru(px/11.),ru(px/11.+80.))-.5)*1.1, uv=vUv+w*e/tam;
 vec4 c=texture2D(tDados,uv); vec3 cor=texture2D(tCor,uv+vec2(.9,-.7)*e/tam).rgb;
 float perto=1e3,obj=0.,quina=0.; for(int i=0;i<8;i++){ float a=float(i)*.7854; perto=min(perto,texture2D(tDados,uv+vec2(cos(a),sin(a))*3.*e/tam).w); } perto=min(perto,c.w);
 float r=(1.1+2.*ru(px/58.+3.)+.5*ru(px/12.))*clamp(3.4/perto,.62,1.75)*e;
 for(int i=0;i<16;i++){ float a=float(i)*.3927+.2; vec4 d=texture2D(tDados,uv+vec2(cos(a),sin(a))*r*(1.+.55*cos(a-2.3))/tam); // mais grosso no lado da sombra
  float o=step(.5,abs(d.z-c.z)); obj+=o; quina+=(1.-o)*max(step(.34,distance(d.xy,c.xy)),step(.05*c.w+.02,abs(d.w-c.w))); }
 float t=max(smoothstep(.06,.24,obj/16.),smoothstep(.12,.34,quina/16.)*.92); t*=1.-.55*smoothstep(.88,.95,ru(px/vec2(12.,4.)));
 cor=mix(cor,vec3(.106,.063,.133),t);
 float v=length((vUv-.5)*vec2(1.15,1.05))+(ru(px/170.)-.5)*.1; cor*=1.-.16*smoothstep(.6,.606,v)-.2*smoothstep(.7,.706,v);
 cor*=.965+.06*ru(px/1.6)*ru(px/5.); gl_FragColor=vec4(cor,1.); }`,yr=n=>Math.max(1,Math.min(48,Math.ceil(n/.22)));function Oe(n,t,e,i,s,r=hn){let a=new yn(n,t);return a.position.set(e,i,s),a.castShadow=a.receiveShadow=!0,r.add(a),a}var ve=(n,t,e,i,s,r,a,o)=>Oe(new Vi(n,t,e,yr(n),yr(t),yr(e)),i,s,r,a,o),We=(n,t,e,i,s,r,a,o,l=24)=>Oe(new $s(n,t,e,l,yr(e)),i,s,r,a,o),fr=(n,t,e,i,s,r,a)=>Oe(new On(n,t,yr(n),yr(t)),e,i,s,r,a);function id(n,t,e,i){let s=new vn;hn.children.slice(n).forEach(r=>s.add(r)),s.scale.setScalar(t),s.position.set(i[0]-e[0]*t,0,i[1]-e[1]*t),hn.add(s)}function kx(n,t,e){let i=new tn,s=81,r=[];i.setAttribute("position",new En(new Float32Array(s*6),3));for(let l=0;l<s-1;l++){let c=l*2;r.push(c,c+1,c+2,c+1,c+3,c+2)}i.setIndex(r);let a=new Js({color:n,side:In,depthTest:!1,transparent:!0});a.onBeforeCompile=l=>{l.vertexShader=Ss(Ss(l.vertexShader,"#include <common>",`#include <common>
`+od),"#include <project_vertex>",cd)};let o=new yn(i,a);return o.frustumCulled=!1,o.userData.l=t,e.add(o),o}function Xx(n,t){let e=n.geometry.attributes.position,i=n.userData.l,s=t.length-1;for(let r=0;r<=80;r++){let a=r/80*s,o=Math.min(s-1,Math.floor(a)),[l,c,h]=t[o].map((f,p)=>f+(t[o+1][p]-f)*(a-o));e.setXYZ(r*2,l-i,c,h),e.setXYZ(r*2+1,l+i,c,h)}e.needsUpdate=!0}var Ah=n=>(n-2.5)*.029,Eh=n=>[-.056+n*.0118,1.71+.108+n*.078];function qx(){let n=new vn,t=new Jn;t.moveTo(-.1,.36);for(let u of[[-.14,.46,-.2,.62,-.31,.57],[-.42,.5,-.37,.3,-.3,.16],[-.25,.04,-.36,-.08,-.42,-.24],[-.5,-.5,-.26,-.66,0,-.64],[.28,-.64,.47,-.48,.41,-.22],[.37,-.06,.24,.02,.28,.16],[.33,.3,.36,.43,.25,.47],[.16,.49,.13,.4,.1,.36]])t.bezierCurveTo(...u);t.closePath();let e=ke(1024,1320,(u,d,x)=>{Me(4);let y=A=>A.map(([w,R])=>[(w+.5)*d,(.6-R)/1.28*x]),M=(A,w)=>lt(Array.from({length:16},(R,I)=>{let N=I/16*6.283,L=A*q(.94,1.06);return[d/2+Math.cos(N)*L*.92,x*.57+Math.sin(N)*L*1.12+w]}));u.fillStyle="#7e1a20",u.fillRect(0,0,d,x),P(u,M(470,0),"#b5321f",0),P(u,M(376,8),"#dd6a22",0),P(u,M(268,16),"#efab35",0),gn(u,d,x,26,["rgba(60,16,20,.22)","rgba(255,226,160,.16)"],460,16);let E=y(t.getPoints(14).map(A=>[A.x,A.y]));_n(u,[...E,E[0]],d/2,x*.57,74,7,11,"#3a0f1c");for(let A of[[[-.56,-.06],[-.4,-.1],[-.33,-.2],[-.36,-.33],[-.27,-.42],[-.24,-.52],[-.12,-.58],[-.1,-.72],[-.56,-.72]],[[.52,.05],[.29,.05],[.27,-.03],[.34,-.1],[.38,-.2],[.52,-.22]],[[.18,.6],[.2,.43],[.27,.4],[.29,.3],[.5,.3],[.5,.6]],[[.06,-.72],[.1,-.59],[.2,-.6],[.27,-.54],[.38,-.5],[.42,-.72]],[[-.2,.02],[-.27,-.06],[-.25,-.2],[-.17,-.27],[-.13,-.2],[-.16,-.08]],[[-.42,.6],[-.4,.44],[-.31,.47],[-.26,.6]]])Ci(u,y(A),{L:6,amp:10,passo:26});for(let A=0;A<26;A++){let[w,R]=y([[q(-.4,.4),q(-.6,.5)]])[0];Ci(u,et(w,R,q(4,15),q(4,12),0,6.2832,7),{L:3,amp:3,passo:9})}He(u,d,x,40,"#f0dcae",3.4,150),He(u,d,x,34,"#3a0f1c",4,130),k(u,y(lt([[-.36,.3],[-.38,.4],[-.34,.5]],!1)),13,"#f8e6bd",!1);let[b,_]=y([[.09,-.475]])[0];hr(u,et(b,_,66),"#1f7a6d",()=>cn(u,b,_-4,.4,{giro:-.15}),4)});e.repeat.set(1,1/1.28),e.offset.set(.5,.68/1.28),Oe(new Fn(t,{depth:.09,bevelSize:.022,bevelThickness:.022,bevelSegments:3,curveSegments:18}),[me({map:e}),ge("#6a3a24")],0,0,0,n);let i=ge("#e6d3a4"),s=ge("#a9b4b8"),r=ge("#2a2136"),a=ge("#c98d4a"),o=ke(768,1024,(u,d,x)=>{Me(23);let y=(M,E)=>[(M+.25)/.6*d,(.4-E)/.8*x];u.fillStyle="#e6d3a4",u.fillRect(0,0,d,x),gn(u,d,x,22,["#d6bf88","#efe0b8","#cdb47c"],260,26),He(u,d,x,70,"#8a6f45",3,120),k(u,[y(.2,.3),y(.13,.2),y(.16,.12),y(.1,.04)],6,st,!1),k(u,[y(.16,.12),y(.2,.1)],5,st,!1),k(u,[y(-.17,.1),y(-.12,.06),y(-.13,-.02)],6,st,!1);{let[M,E]=y(.27,-.33);Vn(u,M,E,60,60,"#6b4a2c",6)}{let[M,E]=y(-.11,.27);P(u,et(M,E,20,12),"#4a2f22",4),P(u,et(M+4,E+2,9,5),st,0)}en(u,...y(.12,-.1),200,260,17,4,"#8a6f45")});o.repeat.set(1/.6,1/.8),o.offset.set(.25/.6,.4/.8);let l=new Jn;l.moveTo(-.1,.33),l.bezierCurveTo(-.2,.4,-.24,.2,-.17,.08),l.bezierCurveTo(-.13,-.02,-.16,-.1,-.13,-.2),l.lineTo(.13,-.2),l.bezierCurveTo(.2,-.36,.34,-.36,.33,-.24),l.bezierCurveTo(.3,-.05,.14,.02,.19,.18),l.bezierCurveTo(.21,.32,.14,.36,.1,.33),Oe(new Fn(l,{depth:.006,bevelEnabled:!1}),[me({map:o}),i],0,0,.114,n),[[.2,"#2a2136"],[.05,"#e6d3a4"],[-.1,"#2a2136"]].forEach(([u,d],x)=>{let y=ge(d),M=me({map:ke(512,176,(E,b,_)=>{Me(60+x),E.fillStyle=d,E.fillRect(0,0,b,_),k(E,Nt(10,10,b-20,_-20),5,x===1?"#b99f6a":"#54466c");for(let A=0;A<6;A++){let w=81+A*70;P(E,et(w,_/2,21),"#c3ccd0",6),k(E,et(w-2,_/2-2,11,11,3.4,4.8),5,"#ffffff",!1)}for(let A of[30,b-30])P(E,et(A,_/2,9),"#8f9aa0",4);He(E,b,_,10,x===1?"#8a6f45":"#6d6280",3,60)})});ve(.2,.066,.026,[y,y,y,y,M,y],0,u,.128,n).rotation.z=x===2?.09:0});let c=me({map:ke(768,512,(u,d,x)=>{Me(33),u.fillStyle="#a9b4b8",u.fillRect(0,0,d,x),gn(u,d,x,14,["#bcc7ca","#97a3a8"],380,24);for(let y=0;y<6;y++){let M=384+(y-2.5)*89.1;k(u,[[M,210],[M,400]],15,st,!1);for(let E=0;E<6;E++)k(u,[[M-15,232+E*24],[M+15,222+E*24]],7,"#e3eaec",!1);P(u,et(M,436,21),st,0),k(u,et(M,436,25),6,"#6f7b82")}for(let y of[42,d-42])for(let M of[52,x-52])P(u,et(y,M,23),"#d3dbdd",6),k(u,[[y-13,M-8],[y+13,M+8]],7,st,!1);He(u,d,x,22,"#dfe6e8",4,90)})});ve(.25,.15,.018,[s,s,s,s,c,s],0,-.302,.122,n);for(let u=0;u<6;u++)ve(.026,.042,.026,ge(u%2?"#c3ccd0":"#b3bdc2"),Ah(u),-.262,.138,n);for(let[u,d]of[[.2,-.12],[.245,-.2],[.27,-.285]])We(d===-.2?.01:.026,d===-.2?.01:.03,.03,d===-.2?s:ge("#d6a02f"),u,d,.134,n).rotation.x=Math.PI/2;let h=(u,d,x,y)=>new Jn([[-u,x],[u,x],[d,y],[-d,y]].map(M=>new ct(...M))),f=ke(352,2816,(u,d,x)=>{Me(6),u.fillStyle="#5f2f22",u.fillRect(0,0,d,x);for(let E=0;E<46;E++){let b=q(0,d),_=q(-100,x);k(u,lt([[b,_],[b+q(-10,10),_+170],[b+q(-10,10),_+q(300,520)]],!1),q(3,9),["#74402c","#4a2219","#82492f"][E%3],!1)}let y=E=>x*(1-2**(-E/12))/.703,M=E=>(y(E)+y(E-1))/2;for(let E of[1,2,3,4,5,7,9,12])for(let b of[70,128,186,244,292])q()>.35&&P(u,Qn(et(b+q(-9,9),M(E)+q(-14,14),q(12,24),q(26,48),0,6.2832,9),4,14),"#a06a44",0);for(let E=1;E<=21;E++){let b=y(E);en(u,d-74,b-34,74,30,12,3.4),k(u,[[0,b+9],[d,b+9]],13,st,!1),k(u,[[0,b],[d,b]],13,"#b7c2c6",!1),k(u,[[14,b-3],[d-14,b-3]],4.5,"#ffffff",!1)}for(let E of[3,5,7,9,12,15,17,19])for(let b of E===12?[d*.27,d*.73]:[d/2]){let _=M(E),A=E<13?27:20;P(u,et(b,_,A),"#f1e6c8",7),k(u,et(b,_,A*.55,A*.55,3.3,4.9),6,"#ffffff",!1),_n(u,et(b,_,A,A,-.5,1.9),b,_,A*.7,4,8)}He(u,d,x,30,"#a06a44",3,80)});f.repeat.set(1/.172,1/1.42),f.offset.set(.5,-.28/1.42);let p=u=>({depth:u,bevelEnabled:!1});Oe(new Fn(h(.084,.068,.28,1.71),p(.05)),a,0,0,.066,n),Oe(new Fn(h(.086,.07,.28,1.7),p(.008)),i,0,0,.114,n),Oe(new Fn(h(.079,.063,.28,1.7),p(.01)),[me({map:f}),ge("#5e2a22")],0,0,.12,n).castShadow=!1,ve(.142,.024,.042,ge("#f3ead0"),0,1.711,.118,n);let m=lt([[-.066,0],[-.074,.036],[-.108,.068],[-.112,.12],[-.084,.3],[-.054,.47],[-.046,.55],[-.012,.604],[.05,.616],[.104,.582],[.118,.51],[.092,.455],[.088,.39],[.118,.3],[.13,.2],[.114,.1],[.076,.045],[.066,0]],!1,5),g=ke(768,1638,(u,d,x)=>{Me(38);let y=E=>E.map(([b,_])=>[(b+.15)/.3*d,(1-_/.64)*x]),M=y(m);u.fillStyle="#dda35a",u.fillRect(0,0,d,x);for(let E=0;E<26;E++){let b=q(0,d),_=q(0,x);k(u,lt([[b,_],[b+q(-16,16),_+200],[b+q(-20,20),_+460]],!1),q(4,10),["#c98a42","#edbb76","#b87a38"][E%3],!1)}_n(u,[...M,M[0]],d*.5,x*.5,84,9,15,"#8a5428"),Ci(u,y([[.07,.64],[.075,.585],[.1,.56],[.15,.56],[.15,.64]]),{L:7,amp:9,passo:26}),Ci(u,y([[.108,.24],[.15,.25],[.15,.15],[.112,.17]]),{L:7,amp:8,passo:24});{let[E,b]=y([[.074,.245]])[0];u.save(),u.translate(E,b),u.rotate(-1.571+.05),Ge(u,$i.join(" "),0,34,150,760,"#ffcf2e","Pincel",26),u.restore()}{let[E,b]=y([[.045,.535]])[0];cn(u,E,b,.62,{traz:7})}{let E=y([[-.02,.015],[.02,.015],[.013,.085],[0,.1],[-.013,.085]]);P(u,E,"#2a2136",9);let[b,_]=y([[0,.034]])[0];P(u,et(b,_,11),"#d3dbdd",5)}});g.repeat.set(1/.3,1/.64),g.offset.set(.5,0),Oe(new Fn(new Jn(m.map(u=>new ct(...u))),p(.045)),[me({map:g}),a],0,1.71,.064,n);let v=ge("#b98a48");for(let u=0;u<6;u++){let[d,x]=Eh(u),y=.112,M=d-.058;We(.023,.023,.008,s,d,x,y,n,14).rotation.x=Math.PI/2,We(.0155,.0155,.018,v,d,x,y+.012,n,12).rotation.x=Math.PI/2,We(.0125,.0125,.034,ge("#d3dbdd"),d,x,y+.016,n,12).rotation.x=Math.PI/2,ve(.05,.013,.014,s,M-.012,x+.003,.088,n);let E=We(.027,.027,.02,i,M-.052,x+.004,.088,n,16);E.rotation.x=Math.PI/2,E.scale.set(1.15,1,.78)}for(let[u,d]of[[1,[[.03,.03],[.075,.012],[.07,-.03],[.03,-.02]]],[5,[[.02,.05],[-.03,.1],[-.075,.075],[-.05,.035],[-.015,.07]]]]){let[x,y]=Eh(u);Oe(new js(new ls([[0,0],...d].map(([M,E],b)=>new O(x+M,y+E,.135+b*.006))),26,.0022,4),s,0,0,0,n)}return n}function Yx(n){let t=new vn;n.matrixWorld.decompose(t.position,t.quaternion,t.scale),Ch.add(t);for(let e=0;e<6;e++){let i=[.0034,.0031,.0028,.0021,.0018,.0015][e],s=(e-2.5)*.0212,[r,a]=Eh(e),o=[[Ah(e),-.354,.134],[Ah(e),-.262,.154],[s,1.711,.143],[r+.012,a,.134]],l=[0,.088,2.063,2.063+Math.hypot(r-s,a-1.711)],c=f=>{let p=f*l[3],m=p<l[1]?0:p<l[2]?1:2,g=(p-l[m])/(l[m+1]-l[m]);return o[m].map((v,u)=>v+(o[m+1][u]-v)*g)},h=Array.from({length:81},(f,p)=>c(p/80));h[Math.round(l[1]/l[3]*80)]=o[1],h[Math.round(l[2]/l[3]*80)]=o[2],[["#1b1022",i+.0023,1],[e<3?"#cda765":"#e6edee",i,2],[e<3?"#f3d9a0":"#ffffff",i*.34,3]].forEach(([f,p,m])=>{let g=kx(f,p,t);g.renderOrder=m,Xx(g,m===3?h.map(([v,u,d])=>[v-i*.4,u,d]):h)})}}function Zx(){let n=new vn;n.position.set(0,4.62,-3.25),hn.add(n),sinal=n;let t=$i.length,e=2.5/t,i=ke(512,512,(l,c,h)=>{Me(3);let f=(p,m,g)=>{let v=[[0,h],[0,p]];for(let u=0;u<=9;u++)v.push([u*c/9,p+(u%2?g:-g)*q(.5,1.2)]);v.push([c,h]),P(l,v,m,0)};l.fillStyle="#ffffff",l.fillRect(0,0,c,h),f(130,"#c9ecf6",14),f(212,"#7cc6e8",18),f(272,"#2c4f9e",13),f(306,"#4a86d0",16),f(372,"#a6dcf2",16),f(440,"#ffffff",14)}),s=ke(512,512,(l,c,h)=>{Me(9);let f=(p,m,g)=>{let v=[[0,h],[0,p]];for(let u=0;u<=11;u++)v.push([u*c/11,p+(u%2?g:-g)*q(.6,1.3)]);v.push([c,h]),P(l,v,m,0)};l.fillStyle="#fff3b0",l.fillRect(0,0,c,h),f(96,"#ffd23f",22),f(230,"#ff9a24",34),f(350,"#ee4a2c",38),f(452,"#b51f3e",22)});$i.forEach((l,c)=>{let h=Cl(l,c<(t-1)/2||t===1?1:-1),f=Math.min(e*.84/10,5.7/h.L),p=((t-1)/2-c)*e-5*f,m=([d,x])=>new ct(d*f,x*f+p),g=h.letras.map(([d,...x])=>{let y=new Jn(d.map(m));return y.holes=x.map(M=>new cs(M.map(m))),y}),v=(c%2?s:i).clone();v.repeat.set(1/1.6,1/(13.5*f)),v.offset.set(0,-(p-1.6*f)/(13.5*f)),v.needsUpdate=!0;let u=h.letras.map(([d])=>new Jn(d.map(m)));Oe(new Fn(u,{depth:.1,bevelSize:.085,bevelThickness:.02,bevelSegments:1,curveSegments:4}),[ge(c%2?"#4b1a4e":"#26235e"),ge(c%2?"#33123a":"#1a1844")],0,0,-.04-c*.05,n).userData.id=900+c,Oe(new Fn(g,{depth:.2,bevelEnabled:!1}),[me({map:v,vivo:1}),ge(c%2?"#b3263c":"#3f6fc0")],0,0,.1+c*.06,n).userData.id=910+c});let r=ge("#ffc93a"),a=Cl($i[0],1),o=Math.min(e*.84/10,5.7/a.L)*a.L*.42;for(let l of[-o,o])for(let c=0;c<9;c++){let h=Oe(new Gi(.055,.017,6,14),r,l,1.36+c*.1,.02,n);h.scale.y=1.35,h.rotation.y=c%2?1.2:.2}for(let l=0;l<6;l++){let c=Oe(new On(50,.05,200,1),me({color:Dn[l],vivo:1}),0,5.1-l*.19,-3.8);c.userData.id=1,c.rotation.z=.012}}function Jx(){Ux().forEach((w,R,I)=>{if(!(R>3)&&(Oe(new On(10,7,40,28),me({map:w}),-15+R*10,3.5,-4).userData.id=800,R%3===0)){let N=Oe(new On(10,7,40,28),me({map:I[4]}),R?Mr:-16.5,3.5,1);N.rotation.y=R?-Math.PI/2:Math.PI/2,N.castShadow=!1}}),Me(7);let n=Oe(new On(50,14,200,40),me({map:Fx()}),0,0,2);n.rotation.x=-Math.PI/2;let t=fr(5.2,2.7,me({map:Ox()}),.9,.012,-1.7);t.rotation.x=-Math.PI/2;let e=me({map:Fl("#4a3266",["#523a70","#422c5c"],26,18,"#6f5b8c")}),i=ge("#a9b7bf"),s=ge("#2f2542"),r=ge("#d6a02f"),a=me({map:nd("#2b4c8f","#33589f")});for(let w of[.62,1.82]){ve(1.5,1.18,.62,e,2.2,w,-3.35),ve(1.38,1.05,.03,[r,r,r,r,me({map:Bx(w<1)}),r],2.2,w,-3.03);for(let R of[-.7,.7])for(let I of[-.54,.54])ve(.13,.13,.05,i,2.2+R,w+I,-3.03)}ve(1.5,.5,.5,e,2.2,2.68,-3.38);let o=Oe(new Gi(.2,.025,6,14,Math.PI),s,2.2,2.93,-3.38);o.scale.y=.5;let l=ke(1024,256,(w,R,I)=>{Me(14),w.fillStyle="#e0b448",w.fillRect(0,0,R,I),gn(w,R,I,16,["#eac564","#d3a336"],400,20),He(w,R,I,36,"#8a6526",3,110),Vn(w,90,40,120,60,"#8a4a22",6),k(w,Nt(12,12,R-24,I-24),6),["Original","Banda","Tab","Escuta","N\xEDvel"].forEach((N,L)=>{Ge(w,N,156+L*144,218,42,132);for(let B=0;B<9;B++){let z=2.4+B*.586,Z=156+L*144,V=106;k(w,[[Z+Math.cos(z)*50,V+Math.sin(z)*50],[Z+Math.cos(z)*60,V+Math.sin(z)*60]],4,st,!1)}})});ve(1.36,.34,.03,[s,s,s,s,me({map:l}),s],2.2,2.68,-3.13);for(let w=0;w<5;w++){let R=1.727+w*.191;We(.042,.05,.05,ge("#d8323c"),R,2.71,-3.09).rotation.x=Math.PI/2;let I=new vn;I.position.set(R,2.71,-3.06),hn.add(I),ve(.013,.04,.006,ge("#fff3d2"),0,.022,0,I),I.userData.v=0,I.rotation.z=2.4,zl.push(I)}We(.026,.026,.03,me({color:"#ff5a3a",vivo:1}),2.8,2.7,-3.1).rotation.x=Math.PI/2;let c=ge("#2f6b3e"),h=ge("#7a4524"),f=me({map:ke(256,128,(w,R,I)=>{Me(40),w.fillStyle="#e9dcb8",w.fillRect(0,0,R,I),k(w,Nt(6,8,R-12,I-16),5,"#b3302f");for(let N of[64,192])cn(w,N,62,.34)},2,1)}),p=(w,R,I,N,L)=>{let B=new vn;B.position.set(w,R,I),L&&(B.rotation.set(Math.PI/2,0,L),B.position.y+=.058),hn.add(B),Oe(new Kr([[0,0],[.056,0],[.058,.02],[.058,.17],[.05,.205],[.024,.25],[.021,.33],[.027,.335],[.027,.355],[0,.355]].map(z=>new ct(...z)),20),N,0,0,0,B),Oe(new $s(.0595,.0595,.09,20,1,!0),f,0,.1,0,B)};p(2.72,2.93,-3.32,c),p(1.62,2.93,-3.42,h),p(3.2,0,-2.75,h),p(3.42,0,-3,c),p(-3.05,0,-2.5,c),p(1.9,.02,-2.1,c,1.1);let m=hn.children.length,g=qx();g.position.set(.72,.98,-2.35),g.rotation.set(-.13,-.2,.07),hn.add(g);for(let w of[.5,.95])We(.022,.022,.62,i,w,.31,-2.44),ve(.04,.035,.34,i,w,.33,-2.3),ve(.04,.035,.5,i,w,.02,-2.3);id(m,.7,[.72,-2.35],[1.05,-2.35]),g.updateWorldMatrix(!0,!1),Yx(g);let v=hn.children.length,u=me({map:Fl("#b52f33",["#c23f3a","#a5272e"],30,14,"#e2b48c")}),d=ge("#e9dcb8"),x=We(.46,.46,.5,u,-1.15,.47,-3.05,hn,36);x.rotation.x=Math.PI/2,Oe(new Hr(.43,36),me({map:ke(512,512,w=>{Me(2),w.fillStyle="#ecdfbd",w.fillRect(0,0,512,512),gn(w,512,512,18,["#dccb9f","#f3e8cb"],260,24),Vn(w,256,380,200,120,"#8a6a4a",5),He(w,512,512,24,"#a08a62",2.4,90);for(let R=0;R<16;R++){let I=R/16*6.283;P(w,[[256+Math.cos(I-.1)*170,256+Math.sin(I-.1)*170],[256+Math.cos(I)*246,256+Math.sin(I)*246],[256+Math.cos(I+.1)*170,256+Math.sin(I+.1)*170]],"#d6a02f",5)}Vx(w,256,256,330,["#2f62b0","#c4342f"]),k(w,[[404,122],[378,140],[388,158],[360,178]],6,st,!1);for(let R of[.5,-.9])P(w,Qn(ue(392,144,1,R)(Nt(-46,-11,92,22)),2,12),"#c9cdd6",4)})}),-1.15,.47,-2.795),Oe(new Gi(.46,.026,8,36),r,-1.15,.47,-2.8);for(let w=0;w<6;w++){let R=w/6*6.283+.3;ve(.05,.05,.1,i,-1.15+Math.cos(R)*.47,.47+Math.sin(R)*.47,-2.82).rotation.z=R}for(let[w,R,I,N,L]of[[-1.38,1.12,-3.05,.18,.22],[-.93,1.12,-3.05,.18,.22],[-.42,.62,-2.95,.24,.3],[-1.92,.76,-2.8,.2,.15]]){We(N,N,L,u,w,R,I).rotation.x=.2;for(let[B,z,Z]of[[L/2,r,.03],[L/2+.012,d,.012]]){let V=We(N*(z===d?.93:1.05),N*(z===d?.93:1.05),Z,z,w,R+B,I+.03);V.rotation.x=.2}R<1&&We(.018,.018,R,i,w,R/2,I-.05)}We(.025,.025,.4,i,-1.15,1,-3.1);let y=me({map:ke(256,256,w=>{Me(17),w.fillStyle="#d9a530",w.fillRect(0,0,256,256),Vn(w,128,128,130,90,"#8a5a1c",5);for(let R of[40,70,100])k(w,et(128,128,R),3,"#c07a1c");k(w,et(128,128,84,84,3.6,4.6),10,"#fff6cf",!1)}),side:In});for(let[w,R,I,N]of[[-1.98,1.62,-3.2,.34],[-.2,1.72,-3.25,.38],[-2.15,1.12,-2.6,.22]]){We(.015,.018,R,i,w,R/2,I),We(.04,N,.05,y,w,R,I,hn,32).rotation.set(.26,0,.1);for(let B of[-.25,.25]){let z=We(.012,.012,.5,i,w+B*.7,.13,I);z.rotation.z=B*4}}id(v,1.5,[-1.15,-3.05],[-.85,-2.95]);for(let w=0;w<sd.length;w++){let R=document.createElement("canvas");R.width=960,R.height=1400;let I=new bi(R);I.anisotropy=8;let N=fr(1.1,1.6,me({map:I}),-14.3+w*1.55,1.85+(w%2?-.04:.05),-3.96);N.rotation.z=[.02,-.025,.015,-.02,.03,-.012,.022,-.018][w],N.userData.i=w,gr.push({m:N,canvas:R,tex:I});for(let L of[-.5,.5]){let B=fr(.24,.085,ge(Dn[(w+2)%6]),N.position.x+L,N.position.y+.78,-3.95);B.rotation.z=L<0?.7:-.7}}{let w=Mr-.04,[R,I]=vr,N=vr[2],L=vr[3],B=me({map:ke(512,128,(V,J,X)=>{Me(27),V.fillStyle="#a8693a",V.fillRect(0,0,J,X);for(let nt=0;nt<9;nt++){let ft=q(8,X-8);k(V,lt([[0,ft],[J/2,ft+q(-9,9)],[J,ft]],!1),4,"#6d3d20",!1)}He(V,J,X,14,"#dcae7c",3,60)})}),z=document.createElement("canvas");z.width=jn,z.height=fi,_r={c:z,t:new bi(z)},_r.t.anisotropy=8;let Z=fr(N,L,me({map:_r.t,vivo:1}),w,R,I);Z.rotation.y=-Math.PI/2,Z.castShadow=!1;for(let V of[-1,1])ve(.09,.13,N+.26,B,w-.02,R+V*(L/2+.06),I).castShadow=!1,ve(.09,L,.13,B,w-.02,R,I+V*(N/2+.06)).castShadow=!1;ve(.2,.045,N*.96,B,w-.11,R-L/2-.14,I),Dn.forEach((V,J)=>{We(.021,.021,J%2?.2:.14,ge(V),w-.13-J%3*.02,R-L/2-.097,I-1.5+J*.3).rotation.set(Math.PI/2,0,.3-J*.13)}),ve(.11,.08,.3,ge("#e6d3a4"),w-.12,R-L/2-.08,I+1.35),ve(.11,.035,.3,ge("#4a3266"),w-.12,R-L/2-.03,I+1.35)}ve(1.5,.75,.8,[a,a,a,a,me({map:zx()}),a],5.3,.375,-3.2);let M=me({map:ke(512,128,(w,R,I)=>{Me(19),w.fillStyle="#e09a4e",w.fillRect(0,0,R,I);for(let N=0;N<6;N++){let L=q(14,I-14);k(w,lt([[q(0,90),L],[R/2,L+q(-9,9)],[R-q(0,90),L]],!1),4,"#9a5426",!1)}})});for(let w of[-3.52,-2.86])for(let R of[.84,1])ve(1.1,.13,.03,M,5.3,R,w);for(let w of[4.76,5.84])ve(.04,.32,.7,M,w,.92,-3.19);for(let w=0;w<6;w++){Me(50+w);let R=Dn[w%6],I=ge(R),N=ge("#fff3d2"),L=me({map:ke(512,512,z=>{z.fillStyle=R,z.fillRect(0,0,512,512);let Z=(w+3)%4,V=Dn[(w+2)%6];if(Z===0){for(let J=0;J<12;J++){let X=J/12*6.283;P(z,[[256,256],[256+Math.cos(X)*400,256+Math.sin(X)*400],[256+Math.cos(X+.26)*400,256+Math.sin(X+.26)*400]],"#fff3d2",0)}cn(z,256,262,1.3,{moicano:"#c4342f",traz:6})}else if(Z===1)for(let J=60;J<460;J+=92)k(z,lt([[30,J],[150,J+46],[270,J-10],[390,J+46],[490,J]],!1),34,"#fff3d2",!1);else Z===2?(P(z,et(256,250,170),V,10),P(z,[[290,60],[160,280],[250,280],[210,450],[370,210],[270,210]],"#fff3d2",10)):(P(z,Nt(80,80,352,352),"#fff3d2",9),Ge(z,"\u266A",256,370,330,400,V,"Pincel",18));k(z,et(256,256,214),3,"rgba(27,16,34,.35)"),He(z,512,512,26,"#e9dcb8",3,70);for(let[J,X]of[[0,0],[512,0],[0,512],[512,512]])Ci(z,et(J,X,38,30,0,6.2832,9),{L:4,amp:6,fundo:"#e9dcb8",veio:"#c9b38c"});k(z,Nt(6,6,500,500),12)})});ve(.92-q(0,.06),.74,.03,[I,N,N,I,L,I],5.3+q(-.03,.03),1.15+q(-.03,.04),-3.42+w*.092).rotation.set(-.06-w*.022,0,q(-.03,.03))}{let[w,R,I,N,L]=Lh,B=document.createElement("canvas");B.width=pr,B.height=mr,xr={c:B,t:new bi(B)},xr.t.anisotropy=8;let z=me({map:Fl("#33283f",["#3d3049","#2b2136"],26,18,"#6f5b8c")});ve(N+.1,L+.1,.7,z,w,R,I-.36),fr(N,L,me({map:xr.t,vivo:1}),w,R,I).castShadow=!1;for(let V of[-1,1]){ve(.07,L+.16,.1,i,w+V*(N/2+.05),R,I-.02),ve(N+.16,.07,.1,i,w,R+V*(L/2+.05),I-.02);for(let J of[-1,1])ve(.2,.2,.14,r,w+V*(N/2+.01),R+J*(L/2+.01),I-.02),We(.02,.02,.02,s,w+V*(N/2+.01),R+J*(L/2+.01),I+.055).rotation.x=Math.PI/2;We(.07,.07,.06,s,w+V*N*.38,.07,I-.2).rotation.z=Math.PI/2,ve(.16,.1,.05,r,w+V*N*.28,R+L/2+.12,I-.1)}let Z=Oe(new Gi(.19,.03,6,14,Math.PI),s,w,R+L/2+.08,I-.36);Z.scale.y=.55}let E=9.95;ve(1.7,.6,.9,me({map:nd("#8a2f7a","#9a3a88")}),E,.3,-3.2),ve(1.42,1.12,.75,me({map:Fl("#c9602a",["#d56e34","#b95424"],26,26,"#e9b07c")}),E,1.16,-3.3),ve(1.3,1,.04,ge("#4a3560"),E,1.16,-2.92);let b=document.createElement("canvas");b.width=320,b.height=240,Ji={c:b,t:new bi(b),n:""},fr(1.12,.84,me({map:Ji.t,vivo:1}),E,1.17,-2.895).castShadow=!1;for(let w of[0,.06,.12])We(.022,.026,.03,r,E+.42+w,.69,-2.9).rotation.x=Math.PI/2;for(let w of[-.25,.25])We(.012,.012,.7,i,E+w,2.02,-3.3).rotation.z=-w*2,Oe(new Qr(.04,12,8),ge("#e23a3f"),E+w*1.7,2.35,-3.3);Zx(),ve(26,.07,.07,s,-1,6.42,-2.4);for(let[w,R,I]of[[-3.7,Dn[0],.3],[-1.3,Dn[1],.14],[1.5,Dn[4],-.14],[3.9,Dn[3],-.3],[-8,Dn[2],.15],[6.8,Dn[5],-.1]]){let N=We(.13,.2,.36,ge(R),w,6.12,-2.4);N.rotation.z=I}for(let w of[[[1.05,.02,-2.2],[1.5,.02,-.9],[2.6,.02,-1.6],[2.5,.04,-3]],[[-1,.02,-2.6],[-2.6,.02,-1.2],[-4,.02,-2.4],[-6,.02,-3.7]]])Oe(new js(new ls(w.map(R=>new O(...R))),40,.022,6),s,0,0,0);let _=new na("#fff",1*Math.PI);_.position.set(-5.4,9.5,10),_.target.position.set(-1.4,1,-4),_.castShadow=!0,_.shadow.mapSize.set(4096,1536),Object.assign(_.shadow.camera,{left:-16,right:13,top:6.5,bottom:-5,near:2,far:30}),_.shadow.bias=-.004,_.shadow.normalBias=.012,hn.add(_,_.target),Ts.fP.value=bs.map(w=>new O(...w[0])),Ts.fD.value=bs.map(w=>new O(...w[1]).sub(new O(...w[0])).normalize()),Ts.fC.value=bs.map(([w,R,I])=>Math.cos(Math.atan(I/new O(...w).distanceTo(new O(...R)))));let A=0;hn.traverse(w=>{if(!w.isMesh)return;let R=w.userData.id||++A;w.geometry.setAttribute("aid",new En(new Float32Array(w.geometry.attributes.position.count).fill(R),1))})}var hd=0,Es={titulo:()=>[[0,1.9,5.2],[0,3.02,-4]],inicio:()=>[As,dd(...fd(Ih))],carreira:()=>{let n=gr[hd].m.position.x;return[[n+.8,1.84,-1.5],[n+.86,1.82,-4]]},lib:()=>[[5.75,1.95,-.7],[6.05,1.15,-3.3]],conq:()=>{let[n,t,e,i,s]=Lh,r=Math.tan(de.fov*Math.PI/360),a=Math.max((s/2+.13)/.9,(i+.24)/de.aspect/.97),o=n+a*de.aspect*.5;return[[o,t-a*.05,e+a/r],[o,t-a*.05,e]]},tplacar:()=>{let[n,t,e,i]=vr,s=Math.tan(de.fov*Math.PI/360),r=Math.max((i/2+.16)/.84,(e/2+.16)/de.aspect/.97)/s;return[[Mr-.04-r,n-.1,t],[Mr,n-.1,t]]},tsom:()=>[[1.7,.97,-1],[1.62,.83,-2.39]],opcoes:()=>[[2.95,2.6,-1.1],[3.05,2.45,-3.2]]},As=[0,1.7,2.6],ud={carreira:[-6.6,1.75,-4],lib:[5.3,1.15,-3.2],conq:[8.5,1.35,-3.2],tplacar:[Mr,2.1,vr[1]],tsom:[1.05,1.05,-2.35],opcoes:[2.2,1.75,-3.2]};function fd(n){let t=ud[n],e=t[0]-As[0],i=As[2]-t[2];return[Math.atan2(e,i)-Math.atan(.4*Math.tan(de.fov*Math.PI/360)*de.aspect),Math.atan2(t[1]-As[1],Math.hypot(e,i))]}var dd=(n,t)=>[As[0]+Math.sin(n)*Math.cos(t)*7,As[1]+Math.sin(t)*7,As[2]-Math.cos(n)*Math.cos(t)*7],Sr=n=>new O(...n);function $x(n,t){if(t!==void 0&&(hd=t),!Es[n])return 0;if(!Ph)return mi=n,0;let[e,i]=Es[n]().map(Sr),s=de.position.distanceTo(e);return mi=n,va=[0,0],Gn=3,ad.matches||!Vl?(nn=null,de.position.copy(e),pi.copy(i),0):(nn={p0:de.position.clone(),m0:pi.clone(),p:e,m:i,t:performance.now(),dur:Math.min(1500,560+s*105)},nn.dur)}var Kx=n=>{if(!ud[n]||(Ih=n,Gn=3,mi!=="inicio"||!Ph))return;let t=Sr(Es.inicio()[1]);nn?nn.m=t:ad.matches&&pi.copy(t)},Qx=n=>zl.forEach((t,e)=>{t.userData.v=n[e]??0,Gn=3}),pd=n=>[30+n%5*332,30+Math.floor(n/5)*310,332,310];function jx(n,t){if(!xr)return;let e=xr.c.getContext("2d");Me(71),e.fillStyle=ed,e.fillRect(0,0,pr,mr),gn(e,pr,mr,40,["#3a2e47","#2d2339"],620,60),He(e,pr,mr,60,"#4d3f5c",4,170),He(e,pr,mr,26,"#221a2c",4,120),n.forEach(([i,s],r)=>{let[a,o,l,c]=pd(r);Mh(e,a+l/2,o+c/2,1.34,i,s,s?[-.06,.05,.02,-.04,.07,-.02][r*7%6]:0)}),xr.t.needsUpdate=!0,Ji.g=t,Gn=3}function tv(){if(!Ke)return null;let n=de.clone(),[t,e]=Es.conq().map(Sr),[i,s,r,a,o]=Lh;n.position.copy(t),n.lookAt(e),n.updateMatrixWorld();let l=(c,h)=>{let f=new O(i-a/2+c/pr*a,s+o/2-h/mr*o,r).project(n);return[(f.x+1)/2*innerWidth,(1-f.y)/2*innerHeight]};return Ul.map((c,h)=>{let[f,p,m,g]=pd(h),[v,u]=l(f,p),[d,x]=l(f+m,p+g);return[v,u,d-v,x-u]})}function ev(n,t){nn=null,de.position.set(...n),pi.set(...t),Gn=3}var nv=()=>Ke?.info.render.frame??0;function iv(n){_r&&(Kf(_r.c,n,Dn),_r.t.needsUpdate=!0,Gn=3)}function md(){let n=de.clone(),[t,e]=Es.tplacar().map(Sr);n.position.copy(t),n.lookAt(e),n.updateMatrixWorld();let[i,s,r,a]=vr;return(o,l)=>{let c=new O(Mr-.04,i+a/2-l/fi*a,s-r/2+o/jn*r).project(n);return[(c.x+1)/2*innerWidth,(1-c.y)/2*innerHeight]}}function sv(){let n=md();return Object.fromEntries(Object.entries(vh).map(([t,[e,i,s,r]])=>{let[a,o]=n(e,i),[l,c]=n(e+s,i+r);return[t,[a,o,l-a,c-o]]}))}var rv=()=>{let n=md();return[...n(0,0),...n(jn,fi)]},av=n=>{Vl=n,Gn=3};function ov(n,t){if(!Ke)return-1;let e=new ia;return e.setFromCamera(new ct(n/innerWidth*2-1,1-t/innerHeight*2),de),e.intersectObjects(gr.map(i=>i.m))[0]?.object.userData.i??-1}var lv=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function cv(){let n=(Ji.g||0)+" G";if(Ji.n===n)return;Ji.n=n;let t=Ji.c.getContext("2d");t.fillStyle="#0c3b34",t.fillRect(0,0,320,240),t.fillStyle="#8dffc0",t.textAlign="center",t.font='48px "TV"',t.fillText("CONQUISTAS",160,82),t.fillStyle="#ffe04a",t.font='92px "TV"',t.fillText(n,160,170),t.fillStyle="rgba(0,20,20,.22)";for(let e=0;e<240;e+=5)t.fillRect(0,e,320,2);Ji.t.needsUpdate=!0}var wh=1,xa=0;function hv(n){n>400||(xa=n>24?xa+1:Math.max(0,xa-1),xa>45&&wh>.5&&(wh-=.17,xa=0,Rh()))}var Ms=new O,bh=new O;function gd(n){if(requestAnimationFrame(gd),!Vl||document.hidden||n-Sh<15)return;let t=n-Sh,e=Math.min(.25,t/1e3);Sh=n;let i=[0,0],s;if(mi==="inicio"&&!nn){let l=pi.clone().sub(de.position).normalize();s=[Math.atan2(l.x,-l.z),Math.asin(l.y)],i=fd(Ih).map((c,h)=>c-s[h])}let r=i.some(l=>Math.abs(l)>4e-4)||va.some(l=>Math.abs(l)>.001);if(!Gn&&!nn&&!r&&zl.every(l=>Math.abs(2.4-4.8*l.userData.v-l.rotation.z)<.004)){_a=0;return}Gn&&Gn--,_a++>2&&hv(t),_a>1&&(de.getWorldDirection(bh),Ms.copy(de.position).addScaledVector(bh,(-4-de.position.z)/Math.min(-.2,bh.z)).project(de));let a=Ms.x,o=Ms.y;if(_a>1&&Ms.unproject(de),nn){let l=Math.min(1,(performance.now()-nn.t)/nn.dur),c=lv(l);de.position.lerpVectors(nn.p0,nn.p,c),pi.lerpVectors(nn.m0,nn.m,c),l===1&&(nn=null)}else if(r){let l=Math.min(e,.05);va=va.map((c,h)=>c+(42*i[h]-13*c)*l),pi.set(...dd(...s.map((c,h)=>c+va[h]*l)))}de.lookAt(pi),de.updateMatrixWorld(),_a>1&&(Ms.project(de),Ts.ancora.value.x+=(Ms.x-a)*540*de.aspect,Ts.ancora.value.y+=(Ms.y-o)*540),zl.forEach(l=>{l.rotation.z+=(2.4-4.8*l.userData.v-l.rotation.z)*.18}),cv(),Ke.setRenderTarget(dr),Ke.render(hn,de),Ke.setRenderTarget(null),Ke.render(Bl,rd),Ke.autoClear=!1,Ke.render(Ch,de),Ke.autoClear=!0}function Rh(){let n=Math.min(innerHeight*devicePixelRatio,1440);Ke.setPixelRatio(n/innerHeight*wh),Ke.setSize(innerWidth,innerHeight,!1);let t=Ke.getDrawingBufferSize(new ct);if(dr.setSize(t.x,t.y),Bl.children[0].material.uniforms.tam.value.copy(t),de.aspect=innerWidth/innerHeight,de.fov=de.aspect<1.4?58:46,de.updateProjectionMatrix(),mi&&!nn){let[e,i]=Es[mi]().map(Sr);de.position.copy(e),pi.copy(i)}Gn=3}async function uv(n,t){t&&($i=t.map(o=>o.normalize("NFD").replace(/[^A-Za-z]/g,"").toUpperCase()));try{Ke=new Al({canvas:n,antialias:!0,powerPreference:"default"})}catch{return n.hidden=!0,!1}await Promise.all(["40px Pincel",'40px "TV"',"40px Marcador","40px Mao"].map(async o=>{for(let l=0;l<60;l++){if((await document.fonts.load(o).catch(()=>[])).length)return;await new Promise(c=>setTimeout(c,50))}})),Ke.outputColorSpace=as,Ke.shadowMap.enabled=!0,Ke.shadowMap.type=fs,dr=new pn(4,4,{count:2,minFilter:je,magFilter:je}),Object.assign(dr.textures[1],{type:Pn,minFilter:Pe,magFilter:Pe}),rd=new us(-1,1,1,-1,0,1),Bl=new os;let e=new yn(new On(2,2),new Bn({uniforms:{tCor:{value:dr.textures[0]},tDados:{value:dr.textures[1]},tam:{value:new ct},ancora:Ts.ancora},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Wx,depthTest:!1,depthWrite:!1}));e.frustumCulled=!1,Bl.add(e),hn=new os,hn.background=new le("#2a1838"),Ch=new os,de=new fn(46,2,.05,40);let i=performance.now();Jx(),Ph=!0,performance.measure("monta",{start:i}),Ke.shadowMap.autoUpdate=!1,Ke.shadowMap.needsUpdate=!0;let s=mi;mi="",Rh(),mi=s,addEventListener("resize",Rh);let[r,a]=Es[mi]().map(Sr);return de.position.copy(r),pi.copy(a),Vl=!n.classList.contains("fora"),requestAnimationFrame(gd),!0}return wd(fv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
