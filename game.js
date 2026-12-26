var ti=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var o0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function l0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Aa("canvas");return i.style.display="block",i}function Ra(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=hp(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=hp(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in zd||(zd[t]=!0,de(...i))}function up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function u0(i,t){return(i%t+t)%t}function mh(i,t,e){return(1-e)*i+e*t}function Bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function d0(){let i={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wa]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:kd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}function bh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function C0(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Is,o),l===null)return null;il.copy(o),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jo),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,jo);let h=C0(i,t,e,n,Jo,Ko,jo,sf);if(h){let u=new X;Ia.getBarycoord(sf,Jo,Ko,jo,u),s&&(i.getVertexAttribute("uv",o,Qo),i.getVertexAttribute("uv",l,tl),i.getVertexAttribute("uv",c,el),h.uv=new It().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),r&&(i.getVertexAttribute("uv1",o,Qo),i.getVertexAttribute("uv1",l,tl),i.getVertexAttribute("uv1",c,el),h.uv1=new It().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),a&&(i.getVertexAttribute("normal",o,tf),i.getVertexAttribute("normal",l,ef),i.getVertexAttribute("normal",c,nf),h.normal=new X().addScaledVector(tf,u.x).addScaledVector(ef,u.y).addScaledVector(nf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};Ia.getNormal(Jo,Ko,jo,d.normal),h.face=d,h.barycoord=u}return h}function pf(i,t,e,n,s,r,a){let o=Zh.distanceSqToPoint(i);if(o<e){let l=new X;Zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Cu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function xf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function D0(i,t){let e=1-i;return e*e*t}function N0(i,t){return 2*(1-i)*i*t}function U0(i,t){return i*i*t}function Sa(i,t,e,n){return D0(i,t)+N0(i,e)+U0(i,n)}function F0(i,t){let e=1-i;return e*e*e*t}function O0(i,t){let e=1-i;return 3*e*e*i*t}function B0(i,t){return 3*(1-i)*i*i*t}function z0(i,t){return i*i*i*t}function ba(i,t,e,n,s){return F0(i,t)+O0(i,e)+B0(i,n)+z0(i,s)}function H0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=X0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Xa(r,a,e,o,l,c,0),a}function gp(i,t,e,n,s){let r;if(s===ng(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_f(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_f(a/n|0,i[a],i[a+1],r);return r&&Gr(r,r.next)&&(Ya(r),r=r.next),r}function Qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||en(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&J0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?G0(i,n,s,r):k0(i)){t.push(l.i,i.i,c.i),Ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=V0(Qs(i),t),Xa(i,t,e,n,s,r,2)):a===2&&W0(i,t,e,n,s,r):Xa(Qs(i),t,e,n,s,r,1);break}}}function k0(i){let t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Ma(s,o,r,l,a,c,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function G0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),m=$h(f,x,t,e,n),v=$h(y,p,t,e,n),R=i.prevZ,M=i.nextZ;for(;R&&R.z>=m&&M&&M.z<=v;){if(R.x>=f&&R.x<=y&&R.y>=x&&R.y<=p&&R!==s&&R!==a&&Ma(o,h,l,u,c,d,R.x,R.y)&&en(R.prev,R,R.next)>=0||(R=R.prevZ,M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Ma(o,h,l,u,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;R&&R.z>=m;){if(R.x>=f&&R.x<=y&&R.y>=x&&R.y<=p&&R!==s&&R!==a&&Ma(o,h,l,u,c,d,R.x,R.y)&&en(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Ma(o,h,l,u,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function V0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&_p(n,e,e.next,s)&&qa(n,s)&&qa(s,n)&&(t.push(n.i,e.i,s.i),Ya(e),Ya(e.next),e=i=s),e=e.next}while(e!==i);return Qs(e)}function W0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q0(a,o)){let l=yp(a,o);a=Qs(a,a.next),l=Qs(l,l.next),Xa(a,t,e,n,s,r,0),Xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function X0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=gp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(j0(c))}s.sort(q0);for(let r=0;r<s.length;r++)e=Y0(s[r],e);return e}function q0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Y0(i,t){let e=Z0(i,t);if(!e)return t;let n=yp(e,i);return Qs(n,n.next),Qs(e,e.next)}function Z0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);qa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&$0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function $0(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function J0(i,t,e,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,K0(s)}function K0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function j0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ma(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xp(i,t,e,n,s,r,a,o)}function Q0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tg(i,t)&&(qa(i,t)&&qa(t,i)&&eg(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||Gr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=ul(en(i,t,e)),r=ul(en(i,t,n)),a=ul(en(e,n,i)),o=ul(en(e,n,t));return!!(s!==r&&a!==o||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||a===0&&hl(e,i,n)||o===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function tg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qa(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function eg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yp(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _f(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function yf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function sg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function rg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mf(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Cf(i,t){return i.distance-t.distance}function eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)eu(r[a],t,e,!0)}}function Du(i,t,e,n){let s=yg(n);switch(e){case Mu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case fo:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case $n:case xu:return{byteLength:1,components:1};case Yr:case _u:case ri:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Bi:case ec:case Jn:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Pf,iu,If,ir,Lf,Xr,Is,gn,Re,sr,qr,su,ru,au,Df,rr,Nf,Uf,Ff,Of,Bf,zf,Hf,kf,ou,lu,Gf,Vf,Wf,Xf,qf,Yf,Zf,$f,Jf,_l,yl,vl,Lr,Ml,Sl,bl,El,Ql,Kf,jf,$i,cu,hu,uu,ro,du,fu,pu,Vh,Qf,mu,hs,Ls,ao,oo,di,ci,wl,nn,tc,gu,Vn,tp,ar,$n,xu,_u,Yr,ec,Bi,Jn,ri,nc,ic,or,yu,vu,Mu,Su,mi,Xi,Ji,sc,rc,Ds,ac,oc,lo,co,ho,uo,lc,cc,hc,uc,dc,fc,pc,mc,gc,fo,xc,_c,yc,vc,Mc,Sc,bc,Ec,wc,Tc,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,po,Oc,Ea,Tl,gl,Wh,Xh,qh,Yh,ep,mo,np,ai,hn,wa,Ta,Ge,xl,ip,sp,rp,ap,bu,op,lp,Eu,wu,Tu,Au,Ru,hi,Dr,c0,zd,Nr,dp,qi,Un,ph,Al,Nu,It,Cn,Uu,X,gh,Hd,Fu,xe,xh,kd,Gd,Ce,xr,Rl,f0,Ur,p0,yh,Wn,Ou,De,Cl,Xn,Ca,Pl,jl,ge,_r,Ti,m0,g0,vs,zo,ei,Vd,Wd,On,Fr,x0,Xd,yr,is,Ho,fa,_0,y0,qd,Yd,Zd,$d,v0,vr,vh,Mh,Sh,an,be,M0,Or,mp,Ai,Xs,ee,Fn,Pa,Js,Ri,ss,Eh,rs,Mr,Sr,Jd,wh,Th,Ah,Rh,Ch,Ph,Ia,Ii,as,Ci,ko,br,Er,wr,Ms,Ss,qs,pa,Go,Vo,Ys,S0,dn,Wo,b0,Le,Ks,La,fe,E0,ma,Lh,Li,w0,li,Dh,Tr,ni,ga,Gi,Xo,qo,Ne,Il,Gn,Di,Nh,T0,A0,Pi,R0,Yi,os,Uh,Yo,Zo,js,qn,jd,Zs,$o,Qd,Jo,Ko,jo,tf,ef,nf,Qo,tl,el,Fh,nl,sf,il,qt,xa,rf,af,of,_a,rl,Oh,lf,Bh,Da,Br,zr,cf,P0,Na,Es,Ar,hf,al,uf,I0,ya,va,Zn,$s,L0,ol,ws,df,Ll,Hr,ff,Zh,ll,cl,Ua,Fa,fi,cs,Oa,Ba,Tn,Ni,Ui,He,Ts,ii,kr,Dl,mf,gf,zh,Hh,kh,Fi,za,Nl,Ha,Ul,ka,Ga,Va,Fl,Ol,Wa,Oi,Kh,Wi,Za,ig,tr,ke,er,Ye,As,Zi,Hc,og,lg,pi,Bl,sn,mn,$a,zl,Hl,Rs,kl,Gl,Vl,Wl,si,Cs,Xl,ql,Yl,Ja,Ps,Zl,$l,Mp,Jl,Vr,Ka,Gh,Ef,wf,ja,fl,pl,Vi,Qa,bs,Tf,Af,Rn,jh,to,eo,Qh,no,io,nr,Cr,Pr,Wr,Kl,Iu,ug,Lu,dg,fg,pg,mg,gg,xg,_g,ml,tu,je,Q1,Rf,so,Bu,nu,zu=ti(()=>{Pf=0,iu=1,If=2,ir=1,Lf=2,Xr=3,Is=0,gn=1,Re=2,sr=0,qr=1,su=2,ru=3,au=4,Df=5,rr=100,Nf=101,Uf=102,Ff=103,Of=104,Bf=200,zf=201,Hf=202,kf=203,ou=204,lu=205,Gf=206,Vf=207,Wf=208,Xf=209,qf=210,Yf=211,Zf=212,$f=213,Jf=214,_l=0,yl=1,vl=2,Lr=3,Ml=4,Sl=5,bl=6,El=7,Ql=0,Kf=1,jf=2,$i=0,cu=1,hu=2,uu=3,ro=4,du=5,fu=6,pu=7,Vh="attached",Qf="detached",mu=300,hs=301,Ls=302,ao=303,oo=304,di=1e3,ci=1001,wl=1002,nn=1003,tc=1004,gu=1005,Vn=1006,tp=1007,ar=1008,$n=1009,xu=1010,_u=1011,Yr=1012,ec=1013,Bi=1014,Jn=1015,ri=1016,nc=1017,ic=1018,or=1020,yu=35902,vu=35899,Mu=1021,Su=1022,mi=1023,Xi=1026,Ji=1027,sc=1028,rc=1029,Ds=1030,ac=1031,oc=1033,lo=33776,co=33777,ho=33778,uo=33779,lc=35840,cc=35841,hc=35842,uc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,fo=37490,xc=37491,_c=37808,yc=37809,vc=37810,Mc=37811,Sc=37812,bc=37813,Ec=37814,wc=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Dc=36494,Nc=36495,Uc=36283,Fc=36284,po=36285,Oc=36286,Ea=2300,Tl=2301,gl=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402,ep=3200,mo=0,np=1,ai="",hn="srgb",wa="srgb-linear",Ta="linear",Ge="srgb",xl=7680,ip=519,sp=512,rp=513,ap=514,bu=515,op=516,lp=517,Eu=518,wu=519,Tu=35044,Au=35048,Ru="300 es",hi=2e3,Dr=2001;c0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c0.Float16Array=Float16Array);zd={},Nr=null;dp={[_l]:_l,[vl]:bl,[Ml]:Ml,[Lr]:Sl,[yl]:yl,[bl]:vl,[El]:El,[Sl]:Lr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ph=Math.PI/180,Al=180/Math.PI;Nu=class Nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nu.prototype.isVector2=!0;It=Nu,Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*y;p<0&&(d=-d,f=-f,x=-x,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),R=Math.sin(v);m=Math.sin(m*v)/R,o=Math.sin(o*v)/R,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uu=class Uu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uu.prototype.isVector3=!0;X=Uu,gh=new X,Hd=new Cn,Fu=class Fu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],v=s[1],R=s[4],M=s[7],P=s[2],w=s[5],g=s[8];return r[0]=a*y+o*v+l*P,r[3]=a*p+o*R+l*w,r[6]=a*m+o*M+l*g,r[1]=c*y+h*v+u*P,r[4]=c*p+h*R+u*w,r[7]=c*m+h*M+u*g,r[2]=d*y+f*v+x*P,r[5]=d*p+f*R+x*w,r[8]=d*m+f*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;xe=Fu,xh=new xe,kd=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce=d0();Rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Aa("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};p0=0,yh=new X,Wn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=Vn,a=ar,o=mi,l=$n,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=us(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=mu;Wn.DEFAULT_ANISOTROPY=1;Ou=class Ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,M=(f+1)/2,P=(m+1)/2,w=(h+d)/4,g=(u+y)/4,_=(x+p)/4;return R>M&&R>P?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=g/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=_/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=g/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ou.prototype.isVector4=!0;De=Ou,Cl=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Pl=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},jl=class jl{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d+y*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,g0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),vs.crossVectors(n,ei),vs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),vs.crossVectors(n,ei)),vs.normalize(),zo.crossVectors(ei,vs),s[0]=vs.x,s[4]=zo.x,s[8]=ei.x,s[1]=vs.y,s[5]=zo.y,s[9]=ei.y,s[2]=vs.z,s[6]=zo.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],v=n[3],R=n[7],M=n[11],P=n[15],w=s[0],g=s[4],_=s[8],L=s[12],S=s[1],O=s[5],W=s[9],k=s[13],Y=s[2],Z=s[6],tt=s[10],K=s[14],it=s[3],rt=s[7],ut=s[11],St=s[15];return r[0]=a*w+o*S+l*Y+c*it,r[4]=a*g+o*O+l*Z+c*rt,r[8]=a*_+o*W+l*tt+c*ut,r[12]=a*L+o*k+l*K+c*St,r[1]=h*w+u*S+d*Y+f*it,r[5]=h*g+u*O+d*Z+f*rt,r[9]=h*_+u*W+d*tt+f*ut,r[13]=h*L+u*k+d*K+f*St,r[2]=x*w+y*S+p*Y+m*it,r[6]=x*g+y*O+p*Z+m*rt,r[10]=x*_+y*W+p*tt+m*ut,r[14]=x*L+y*k+p*K+m*St,r[3]=v*w+R*S+M*Y+P*it,r[7]=v*g+R*O+M*Z+P*rt,r[11]=v*_+R*W+M*tt+P*ut,r[15]=v*L+R*k+M*K+P*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,R=o*f-c*u,M=o*d-l*u,P=a*f-c*h,w=a*d-l*h,g=a*u-o*h;return e*(y*v-p*R+m*M)-n*(x*v-p*P+m*w)+s*(x*R-y*P+m*g)-r*(x*M-y*w+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*a,R=e*l-s*a,M=e*c-r*a,P=n*l-s*o,w=n*c-r*o,g=s*c-r*l,_=h*y-u*x,L=h*p-d*x,S=h*m-f*x,O=u*p-d*y,W=u*m-f*y,k=d*m-f*p,Y=v*k-R*W+M*O+P*S-w*L+g*_;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/Y;return t[0]=(o*k-l*W+c*O)*Z,t[1]=(s*W-n*k-r*O)*Z,t[2]=(y*g-p*w+m*P)*Z,t[3]=(d*w-u*g-f*P)*Z,t[4]=(l*S-a*k-c*L)*Z,t[5]=(e*k-s*S+r*L)*Z,t[6]=(p*M-x*g-m*R)*Z,t[7]=(h*g-d*M+f*R)*Z,t[8]=(a*W-o*S+c*_)*Z,t[9]=(n*S-e*W-r*_)*Z,t[10]=(x*w-y*M+m*v)*Z,t[11]=(u*M-h*w-f*v)*Z,t[12]=(o*L-a*O-l*_)*Z,t[13]=(e*O-n*L+s*_)*Z,t[14]=(y*R-x*P-p*v)*Z,t[15]=(h*P-u*R+d*v)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,y=a*h,p=a*u,m=o*u,v=l*c,R=l*h,M=l*u,P=n.x,w=n.y,g=n.z;return s[0]=(1-(y+m))*P,s[1]=(f+M)*P,s[2]=(x-R)*P,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(x+R)*g,s[9]=(p-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,h=1/o,u=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,e.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===hi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Dr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===hi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Dr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};jl.prototype.isMatrix4=!0;ge=jl,_r=new X,Ti=new ge,m0=new X(0,0,0),g0=new X(1,1,1),vs=new X,zo=new X,ei=new X,Vd=new ge,Wd=new Cn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x0=0,Xd=new X,yr=new Cn,is=new ge,Ho=new X,fa=new X,_0=new X,y0=new Cn,qd=new X(1,0,0),Yd=new X(0,1,0),Zd=new X(0,0,1),$d={type:"added"},v0={type:"removed"},vr={type:"childadded",child:null},vh={type:"childremoved",child:null},Mh=!0,Sh=!0,an=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new On,n=new Cn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new xe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Mh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(fa,Ho,this.up):is.lookAt(Ho,fa,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(is),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),vr.child=t,this.dispatchEvent(vr),vr.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};an.DEFAULT_UP=new X(0,1,0);be=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},M0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Xs={h:0,s:0,l:0};ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=u0(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bh(a,r,t+1/3),this.g=bh(a,r,t),this.b=bh(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=mp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Ce.workingToColorSpace(Fn.copy(this),t),Math.round(we(Fn.r*255,0,255))*65536+Math.round(we(Fn.g*255,0,255))*256+Math.round(we(Fn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=hn){Ce.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Xs),Ai.s===0&&(Ai.h=Xs.h),Xs.s===0&&(Xs.h=Ai.h);let n=mh(Ai.h,Xs.h,e),s=mh(Ai.s,Xs.s,e),r=mh(Ai.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ee;ee.NAMES=mp;Pa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new X,ss=new X,Eh=new X,rs=new X,Mr=new X,Sr=new X,Jd=new X,wh=new X,Th=new X,Ah=new X,Rh=new De,Ch=new De,Ph=new De,Ia=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),ss.subVectors(n,e),Eh.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(ss),l=Ri.dot(Eh),c=ss.dot(ss),h=ss.dot(Eh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(a,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),ss.subVectors(t,e),Ri.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ri.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,n),Sr.subVectors(r,n),wh.subVectors(t,n);let l=Mr.dot(wh),c=Sr.dot(wh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=Mr.dot(Th),u=Sr.dot(Th);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Mr,a);Ah.subVectors(t,r);let f=Mr.dot(Ah),x=Sr.dot(Ah);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Sr,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return Jd.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Jd,o);let m=1/(p+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(pa),Go.subVectors(this.max,pa),br.subVectors(t.a,pa),Er.subVectors(t.b,pa),wr.subVectors(t.c,pa),!Ih(S0,br,Er,wr,Go)))return!1;Ms.subVectors(Er,br),Ss.subVectors(wr,Er),qs.subVectors(br,wr);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-qs.z,qs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,qs.z,0,-qs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-qs.y,qs.x,0];return Ih(e,br,Er,wr,Go)?(Vo.crossVectors(Ms,Ss),e=[Vo.x,Vo.y,Vo.z],Ih(e,br,Er,wr,Go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new X,new X,new X,new X,new X,new X,new X,new X],Ci=new X,ko=new Ii,br=new X,Er=new X,wr=new X,Ms=new X,Ss=new X,qs=new X,pa=new X,Go=new X,Vo=new X,Ys=new X,S0=[1,0,0,0,1,0,0,0,1];dn=new X,Wo=new It,b0=0,Le=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.array)}},Ks=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}},La=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}},fe=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},E0=new Ii,ma=new X,Lh=new X,Li=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Lh)),this.expandByPoint(ma.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w0=0,li=new ge,Dh=new an,Tr=new X,ni=new Ii,ga=new Ii,Gi=new X,Xo=new X,qo=new X,Ne=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(l0(t)?La:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,ni.min),qo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Xo.addVectors(ni.min,ga.min),qo.addVectors(ni.max,ga.max),ni.expandByPoint(Xo),ni.expandByPoint(qo)):(ni.expandByPoint(ga.min),ni.expandByPoint(ga.max))}ni.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),Gi.add(Tr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new X,l[L]=new X;let h=new X,u=new X,d=new X,f=new It,x=new It,y=new It,p=new X,m=new X;function v(L,S,O){c[L]=c[S]=c[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,L),x.fromBufferAttribute(r,S),y.fromBufferAttribute(r,O),u.sub(h),d.sub(h),x.sub(f),y.sub(f);let W=1/(x.x*y.y-y.x*x.y);isFinite(W)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(W),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(W),o[L].add(p),o[S].add(p),o[O].add(p),l[L].add(m),l[S].add(m),l[O].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let L=0,S=R.length;L<S;++L){let O=R[L],W=O.start,k=O.count;for(let Y=W,Z=Math.min(t.count,W+k);Y<Z;Y+=3)v(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let M=new X,P=new X,w=new X,g=new X;function _(L){w.fromBufferAttribute(s,L),g.copy(w);let S=o[L];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),P.crossVectors(g,S);let W=P.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,W)}for(let L=0,S=n.count;L<S;++L)c[L]&&_(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new Le(d,h,u)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Gn=new X,Di=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pp(t,this.data.array)}},Nh=new X,T0=new X,A0=new xe,Pi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nh.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||A0.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R0=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=us(),this.name="",this.type="Material",this.blending=qr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=new X,Uh=new X,Yo=new X,Zo=new X,js=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=Zo.dot(this.direction),l=-Zo.dot(Yo),c=Zo.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uh).addScaledVector(Yo,d),f}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,R=n.z-a.z,M=Math.abs(l),P=Math.abs(c),w=Math.abs(h),g,_,L,S,O,W,k,Y,Z,tt,K,it;if(M>=P&&M>=w?(L=l,W=u,Z=x,it=m,l>=0?(g=c,_=h,S=d,O=f,k=y,Y=p,tt=v,K=R):(g=h,_=c,S=f,O=d,k=p,Y=y,tt=R,K=v)):P>=w?(L=c,W=d,Z=y,it=v,c>=0?(g=h,_=l,S=f,O=u,k=p,Y=x,tt=R,K=m):(g=l,_=h,S=u,O=f,k=x,Y=p,tt=m,K=R)):(L=h,W=f,Z=p,it=R,h>=0?(g=l,_=c,S=u,O=d,k=x,Y=y,tt=m,K=v):(g=c,_=l,S=d,O=u,k=y,Y=x,tt=v,K=m)),L===0)return null;let rt=g/L,ut=_/L,St=1/L,gt=S-rt*W,Pt=O-ut*W,A=k-rt*Z,V=Y-ut*Z,I=tt-rt*it,B=K-ut*it,C=I*V-B*A,U=gt*B-Pt*I,lt=A*Pt-V*gt;if(s){if(C<0||U<0||lt<0)return null}else if((C<0||U<0||lt<0)&&(C>0||U>0||lt>0))return null;let ct=C+U+lt;if(ct===0)return null;let bt=St*(C*W+U*Z+lt*it);return(ct>0?bt<0:bt>0)?null:this.at(bt/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new ge,Zs=new js,$o=new Li,Qd=new X,Jo=new X,Ko=new X,jo=new X,tf=new X,ef=new X,nf=new X,Qo=new It,tl=new It,el=new It,Fh=new De,nl=new De,sf=new X,il=new X,qt=class extends an{constructor(t=new Ne,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Fh.fromBufferAttribute(a[c],e),o?nl.addScaledVector(Fh,u):nl.addScaledVector(Fh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!($o.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere($o,Qd)===null||Zs.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),R=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,P=R;M<P;M+=3){let w=o.getX(M),g=o.getX(M+1),_=o.getX(M+2);s=sl(this,m,t,n,c,h,u,w,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=o.getX(p),R=o.getX(p+1),M=o.getX(p+2);s=sl(this,a,t,n,c,h,u,v,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),R=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,P=R;M<P;M+=3){let w=M,g=M+1,_=M+2;s=sl(this,m,t,n,c,h,u,w,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=p,R=p+1,M=p+2;s=sl(this,a,t,n,c,h,u,v,R,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};xa=new De,rf=new De,af=new De,of=new De,_a=new De,rl=new X,Oh=new Li,lf=new ge,Bh=new js,Da=class extends qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oh.copy(this.boundingSphere),Oh.applyMatrix4(s),t.ray.intersectsSphere(Oh)!==!1&&(lf.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(lf),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(_a.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,_a),n.x=_a.x,n.y=_a.y,n.z=_a.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new De,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qf?this.bindMatrixInverse.copy(this.bindMatrix).invert():de("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;rf.fromBufferAttribute(s.attributes.skinIndex,t),af.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(xa.copy(e),e.set(0,0,0,0)):(xa.set(e.x,e.y,e.z,1),e.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=af.getComponent(r);if(a!==0){let o=rf.getComponent(r);of.copy(xa).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(of,a)}}return e.isVector4&&(e.w=xa.w),e.applyMatrix4(this.bindMatrixInverse)}},Br=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new ge,P0=new ge,Na=class i{constructor(t=[],e=[]){this.uuid=us(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){de("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:P0;cf.multiplyMatrices(o,e[r]),cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new zr(e,t,t,mi,Jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(de("Skeleton: No bone found with UUID:",r),a=new Br),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Es=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new ge,hf=new ge,al=[],uf=new Ii,I0=new ge,ya=new qt,va=new Li,Zn=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),uf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(uf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),va.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),t.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),hf.multiplyMatrices(n,Ar),ya.matrixWorld=hf,ya.raycast(t,al);for(let a=0,o=al.length;a<o;a++){let l=al[a];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,sc,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Li,L0=new It(.5,.5),ol=new X,ws=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],y=r[9],p=r[10],m=r[11],v=r[12],R=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,m-x,P-v).normalize(),s[1].setComponents(c+a,f+h,m+x,P+v).normalize(),s[2].setComponents(c+o,f+u,m+y,P+R).normalize(),s[3].setComponents(c-o,f-u,m-y,P-R).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,P-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,P-M).normalize(),e===hi)s[5].setComponents(c+l,f+d,m+p,P+M).normalize();else if(e===Dr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=L0.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new ge,Ll=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Hr=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ff=new ge,Zh=new js,ll=new Li,cl=new X,Ua=class extends an{constructor(t=new Ne,e=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;ff.copy(s).invert(),Zh.copy(t.ray).applyMatrix4(ff);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,y=f;x<y;x++){let p=c.getX(x);cl.fromBufferAttribute(u,p),pf(cl,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,y=f;x<y;x++)cl.fromBufferAttribute(u,x),pf(cl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Fa=class extends Wn{constructor(t=[],e=hs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends Wn{constructor(t,e,n=Bi,s,r,a,o=nn,l=nn,c,h=Xi,u=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends cs{constructor(t,e=Bi,n=hs,s,r,a=nn,o=nn,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tn=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(y,p,m,v,R,M,P,w,g,_,L){let S=M/g,O=P/_,W=M/2,k=P/2,Y=w/2,Z=g+1,tt=_+1,K=0,it=0,rt=new X;for(let ut=0;ut<tt;ut++){let St=ut*O-k;for(let gt=0;gt<Z;gt++){let Pt=gt*S-W;rt[y]=Pt*v,rt[p]=St*R,rt[m]=Y,c.push(rt.x,rt.y,rt.z),rt[y]=0,rt[p]=0,rt[m]=w>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(gt/g),u.push(1-ut/_),K+=1}}for(let ut=0;ut<_;ut++)for(let St=0;St<g;St++){let gt=d+St+Z*ut,Pt=d+St+Z*(ut+1),A=d+(St+1)+Z*(ut+1),V=d+(St+1)+Z*ut;l.push(gt,Pt,V),l.push(Pt,A,V),it+=6}o.addGroup(f,it,L),f+=it,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ni=class i extends Ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,y=s+1,p=new X,m=new X;for(let v=0;v<=x;v++){let R=0,M=0,P=0,w=0;if(v<=n){let L=v/n,S=L*Math.PI/2;M=-h-t*Math.cos(S),P=t*Math.sin(S),w=-t*Math.cos(S),R=L*u}else if(v<=n+r){let L=(v-n)/r;M=-h+L*e,P=t,w=0,R=u+L*d}else{let L=(v-n-r)/n,S=L*Math.PI/2;M=h+t*Math.sin(S),P=t*Math.cos(S),w=t*Math.sin(S),R=u+d+L*u}let g=Math.max(0,Math.min(1,R/f)),_=0;v===0?_=-.5/s:v===x&&(_=.5/s);for(let L=0;L<=s;L++){let S=L/s,O=S*Math.PI*2,W=Math.sin(O),k=Math.cos(O);m.x=-P*k,m.y=M,m.z=P*W,o.push(m.x,m.y,m.z),p.set(-P*k,w,P*W),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+_,g)}if(v>0){let L=(v-1)*y;for(let S=0;S<s;S++){let O=L+S,W=L+S+1,k=v*y+S,Y=v*y+S+1;a.push(O,W,k),a.push(W,Y,k)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ui=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],p=n/2,m=0;v(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function v(){let M=new X,P=new X,w=0,g=(e-t)/n;for(let _=0;_<=r;_++){let L=[],S=_/r,O=S*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,Y=k*l+o,Z=Math.sin(Y),tt=Math.cos(Y);P.x=O*Z,P.y=-S*n+p,P.z=O*tt,u.push(P.x,P.y,P.z),M.set(Z,g,tt).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-S),L.push(x++)}y.push(L)}for(let _=0;_<s;_++)for(let L=0;L<r;L++){let S=y[L][_],O=y[L+1][_],W=y[L+1][_+1],k=y[L][_+1];(t>0||L!==0)&&(h.push(S,O,k),w+=3),(e>0||L!==r-1)&&(h.push(O,W,k),w+=3)}c.addGroup(m,w,0),m+=w}function R(M){let P=x,w=new It,g=new X,_=0,L=M===!0?t:e,S=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),x++;let O=x;for(let W=0;W<=s;W++){let Y=W/s*l+o,Z=Math.cos(Y),tt=Math.sin(Y);g.x=L*tt,g.y=p*S,g.z=L*Z,u.push(g.x,g.y,g.z),d.push(0,S,0),w.x=Z*.5+.5,w.y=tt*.5*S+.5,f.push(w.x,w.y),x++}for(let W=0;W<s;W++){let k=P+W,Y=O+W;M===!0?h.push(Y,Y+1,k):h.push(Y+1,Y,k),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ts=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new ge;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(we(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(we(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends kr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};mf=new X,gf=new X,zh=new Cu,Hh=new Cu,kh=new Cu,Fi=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gf.subVectors(s[0],s[1]).add(s[0]),c=gf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),zh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,y,p),Hh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,y,p),kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,y,p)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zh.calc(l),Hh.calc(l),kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};za=class extends ii{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends ii{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(t,s.x,r.x,a.x,o.x),ba(t,s.y,r.y,a.y,o.y),ba(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends ii{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends ii{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends ii{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends ii{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y),Sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(xf(o,l.x,c.x,h.x,u.x),xf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Fi,CubicBezierCurve:za,CubicBezierCurve3:Nl,EllipseCurve:kr,LineCurve:Ha,LineCurve3:Ul,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Ga,SplineCurve:Va}),Ol=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wa=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ha(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ka(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new za(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Va(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new kr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Oi=class extends Wa{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}};Kh=class{static triangulate(t,e,n=2){return H0(t,e,n)}},Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yf(t),vf(n,t);let a=t.length;e.forEach(yf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,vf(n,e[l]);let o=Kh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Za=class i extends Ne{constructor(t=new Oi([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ig,R,M=!1,P,w,g,_;if(m){R=m.getSpacedPoints(h),M=!0,d=!1;let mt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,mt),w=new X,g=new X,_=new X}d||(p=0,f=0,x=0,y=0);let L=o.extractPoints(c),S=L.shape,O=L.holes;!Wi.isClockWise(S)&&(S=S.reverse());for(let mt=0,Et=O.length;mt<Et;mt++){let N=O[mt];Wi.isClockWise(N)&&(O[mt]=N.reverse())}function k(mt){let N=10000000000000001e-36,j=mt[0];for(let G=1;G<=mt.length;G++){let Q=G%mt.length,nt=mt[Q],ft=nt.x-j.x,pt=nt.y-j.y,At=ft*ft+pt*pt,H=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(j.x),Math.abs(j.y)),Ut=N*H*H;if(At<=Ut){mt.splice(Q,1),G--;continue}j=nt}}k(S),O.forEach(k);let Y=O.length,Z=S;for(let mt=0;mt<Y;mt++){let Et=O[mt];S=S.concat(Et)}function tt(mt,Et,N){return Et||me("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Et,N)}let K=S.length;function it(mt,Et,N){let j,G,Q,nt=mt.x-Et.x,ft=mt.y-Et.y,pt=N.x-mt.x,At=N.y-mt.y,H=nt*nt+ft*ft,Ut=nt*At-ft*pt;if(Math.abs(Ut)>Number.EPSILON){let kt=Math.sqrt(H),se=Math.sqrt(pt*pt+At*At),dt=Et.x-ft/kt,Jt=Et.y+nt/kt,Nt=N.x-At/se,jt=N.y+pt/se,D=((Nt-dt)*At-(jt-Jt)*pt)/(nt*At-ft*pt);j=dt+nt*D-mt.x,G=Jt+ft*D-mt.y;let E=j*j+G*G;if(E<=2)return new It(j,G);Q=Math.sqrt(E/2)}else{let kt=!1;nt>Number.EPSILON?pt>Number.EPSILON&&(kt=!0):nt<-Number.EPSILON?pt<-Number.EPSILON&&(kt=!0):Math.sign(ft)===Math.sign(At)&&(kt=!0),kt?(j=-ft,G=nt,Q=Math.sqrt(H)):(j=nt,G=ft,Q=Math.sqrt(H/2))}return new It(j/Q,G/Q)}let rt=[];for(let mt=0,Et=Z.length,N=Et-1,j=mt+1;mt<Et;mt++,N++,j++)N===Et&&(N=0),j===Et&&(j=0),rt[mt]=it(Z[mt],Z[N],Z[j]);let ut=[],St,gt=rt.concat();for(let mt=0,Et=Y;mt<Et;mt++){let N=O[mt];St=[];for(let j=0,G=N.length,Q=G-1,nt=j+1;j<G;j++,Q++,nt++)Q===G&&(Q=0),nt===G&&(nt=0),St[j]=it(N[j],N[Q],N[nt]);ut.push(St),gt=gt.concat(St)}let Pt;if(p===0)Pt=Wi.triangulateShape(Z,O);else{let mt=[],Et=[];for(let N=0;N<p;N++){let j=N/p,G=f*Math.cos(j*Math.PI/2),Q=x*Math.sin(j*Math.PI/2)+y;for(let nt=0,ft=Z.length;nt<ft;nt++){let pt=tt(Z[nt],rt[nt],Q);U(pt.x,pt.y,-G),j===0&&mt.push(pt)}for(let nt=0,ft=Y;nt<ft;nt++){let pt=O[nt];St=ut[nt];let At=[];for(let H=0,Ut=pt.length;H<Ut;H++){let kt=tt(pt[H],St[H],Q);U(kt.x,kt.y,-G),j===0&&At.push(kt)}j===0&&Et.push(At)}}Pt=Wi.triangulateShape(mt,Et)}let A=Pt.length,V=x+y;for(let mt=0;mt<K;mt++){let Et=d?tt(S[mt],gt[mt],V):S[mt];M?(g.copy(P.normals[0]).multiplyScalar(Et.x),w.copy(P.binormals[0]).multiplyScalar(Et.y),_.copy(R[0]).add(g).add(w),U(_.x,_.y,_.z)):U(Et.x,Et.y,0)}for(let mt=1;mt<=h;mt++)for(let Et=0;Et<K;Et++){let N=d?tt(S[Et],gt[Et],V):S[Et];M?(g.copy(P.normals[mt]).multiplyScalar(N.x),w.copy(P.binormals[mt]).multiplyScalar(N.y),_.copy(R[mt]).add(g).add(w),U(_.x,_.y,_.z)):U(N.x,N.y,u/h*mt)}for(let mt=p-1;mt>=0;mt--){let Et=mt/p,N=f*Math.cos(Et*Math.PI/2),j=x*Math.sin(Et*Math.PI/2)+y;for(let G=0,Q=Z.length;G<Q;G++){let nt=tt(Z[G],rt[G],j);U(nt.x,nt.y,u+N)}for(let G=0,Q=O.length;G<Q;G++){let nt=O[G];St=ut[G];for(let ft=0,pt=nt.length;ft<pt;ft++){let At=tt(nt[ft],St[ft],j);M?U(At.x,At.y+R[h-1].y,R[h-1].x+N):U(At.x,At.y,u+N)}}}I(),B();function I(){let mt=s.length/3;if(d){let Et=0,N=K*Et;for(let j=0;j<A;j++){let G=Pt[j];lt(G[2]+N,G[1]+N,G[0]+N)}Et=h+p*2,N=K*Et;for(let j=0;j<A;j++){let G=Pt[j];lt(G[0]+N,G[1]+N,G[2]+N)}}else{for(let Et=0;Et<A;Et++){let N=Pt[Et];lt(N[2],N[1],N[0])}for(let Et=0;Et<A;Et++){let N=Pt[Et];lt(N[0]+K*h,N[1]+K*h,N[2]+K*h)}}n.addGroup(mt,s.length/3-mt,0)}function B(){let mt=s.length/3,Et=0;C(Z,Et),Et+=Z.length;for(let N=0,j=O.length;N<j;N++){let G=O[N];C(G,Et),Et+=G.length}n.addGroup(mt,s.length/3-mt,1)}function C(mt,Et){let N=mt.length;for(;--N>=0;){let j=N,G=N-1;G<0&&(G=mt.length-1);for(let Q=0,nt=h+p*2;Q<nt;Q++){let ft=K*Q,pt=K*(Q+1),At=Et+j+ft,H=Et+G+ft,Ut=Et+G+pt,kt=Et+j+pt;ct(At,H,Ut,kt)}}}function U(mt,Et,N){l.push(mt),l.push(Et),l.push(N)}function lt(mt,Et,N){bt(mt),bt(Et),bt(N);let j=s.length/3,G=v.generateTopUV(n,s,j-3,j-2,j-1);Xt(G[0]),Xt(G[1]),Xt(G[2])}function ct(mt,Et,N,j){bt(mt),bt(Et),bt(j),bt(Et),bt(N),bt(j);let G=s.length/3,Q=v.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);Xt(Q[0]),Xt(Q[1]),Xt(Q[3]),Xt(Q[1]),Xt(Q[2]),Xt(Q[3])}function bt(mt){s.push(l[mt*3+0]),s.push(l[mt*3+1]),s.push(l[mt*3+2])}function Xt(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,t.options)}},ig={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new It(r,a),new It(o,l),new It(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new It(a,1-l),new It(c,1-u),new It(d,1-x),new It(y,1-m)]:[new It(o,1-l),new It(h,1-u),new It(f,1-x),new It(p,1-m)]}};tr=class i extends Ne{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new X,d=new It,f=new X,x=new X,y=new X,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(x)}for(let v=0;v<=e;v++){let R=n+v*h*s,M=Math.sin(R),P=Math.cos(R);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*P,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let g=l[3*w+0]*M,_=l[3*w+1],L=l[3*w+0]*P;c.push(g,_,L)}}for(let v=0;v<e;v++)for(let R=0;R<t.length-1;R++){let M=R+v*t.length,P=M,w=M+t.length,g=M+t.length+1,_=M+1;r.push(P,w,_),r.push(g,_,w)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ke=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let R=0;R<c;R++){let M=R*u-r;x.push(M,-v,0),y.push(0,0,1),p.push(R/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let R=v+c*m,M=v+c*(m+1),P=v+1+c*(m+1),w=v+1+c*m;f.push(R,M,w),f.push(M,P,w)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends Ne{constructor(t=new Oi([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let v=x[p];Wi.isClockWise(v)===!0&&(x[p]=v.reverse())}let y=Wi.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let v=x[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=y.length;p<m;p++){let v=y[p],R=v[0]+u,M=v[1]+u,P=v[2]+u;n.push(R,M,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};Ye=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,d=new X,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],R=m/n,M=a+R*o,P=t*Math.cos(M),w=Math.sqrt(t*t-P*P),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let _=0;_<=e;_++){let L=_/e,S=s+L*r;u.x=-w*Math.cos(S),u.y=P,u.z=w*Math.sin(S),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(L+g,1-R),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let R=h[m][v+1],M=h[m][v],P=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(R,M,w),(m!==n-1||l<Math.PI)&&f.push(M,P,w)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},As=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new X,f=new X,x=new X;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,R=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,R,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Zi=class i extends Ne{constructor(t=new Ga(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new It,h=new X,u=[],d=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){for(let R=0;R<e;R++)p(R);p(r===!1?e:0),v(),m()}function p(R){h=t.getPointAt(R/e,h);let M=a.normals[R],P=a.binormals[R];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,_=Math.sin(g),L=-Math.cos(g);l.x=L*M.x+_*P.x,l.y=L*M.y+_*P.y,l.z=L*M.z+_*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let R=1;R<=e;R++)for(let M=1;M<=s;M++){let P=(s+1)*(R-1)+(M-1),w=(s+1)*R+(M-1),g=(s+1)*R+M,_=(s+1)*(R-1)+M;x.push(P,w,_),x.push(w,g,_)}}function v(){for(let R=0;R<=e;R++)for(let M=0;M<=s;M++)c.x=R/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Hc={clone:lr,merge:Bn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},$a=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zl=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-n;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*n-e;break;case Yh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-d*p+2*d*y-d*x,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*x+1,R=(-1-f)*p+(1.5+f)*y+.5*x,M=f*p-f*y;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+v*a[c+P]+R*a[l+P]+M*a[u+P];return r}},Gl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),y=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[c+x],p=a[l+x],m=f*d+x*2,v=u[m],R=u[m+1],M=t*d+x*2,P=h[M],w=h[M+1],g=hg(n,e,v,P,s);r[x]=vp(g,y,R,w,p)}return r}};si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:Rr(t.settings.inTangents,Array),outTangents:Rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Tl:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(Sf(this.settings.inTangents,t),Sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&h0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Tl;Cs=class extends si{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ea;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;Xl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="color";ql=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="number";Yl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends si{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ea;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;Zl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";$l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new $l,Jl=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";Vr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ka=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gh=new ge,Ef=new X,wf=new X,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ef),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new X,pl=new Cn,Vi=new X,Qa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,pl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new X,Tf=new It,Af=new It,Rn=class extends Qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Al*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ph*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jh=class extends ja{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends Vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},eo=class extends Qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qh=class extends ja{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},io=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},nr=class extends Il{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Cr=-90,Pr=1,Wr=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Cr,Pr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Cr,Pr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Cr,Pr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Cr,Pr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Cr,Pr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Cr,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Kl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Iu="\\[\\]\\.:\\/",ug=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",dg="[^"+Iu.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),xg=new RegExp("^"+fg+pg+mg+gg+"$"),_g=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],tu=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(n)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=tu;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Q1=new Float32Array(1),Rf=new ge,so=class{constructor(t,e,n=0,s=1/0){this.ray=new js(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,n=[]){return eu(t,this,n,e),n.sort(Cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)eu(t[s],this,n,e);return n.sort(Cf),n}};Bu=class Bu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bu.prototype.isMatrix2=!0;nu=Bu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Vp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],p=d[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let p=d[x];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Wc(i,t,e){return new _o(i,{minFilter:ar,generateMipmaps:t,type:ri,colorSpace:wa,depthBuffer:e})}function Jr(i,t,e){return new pi({name:i,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:gn,blending:sr,depthTest:!1,depthWrite:!1})}function Sp(i){return Jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(i){return Jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function iy(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ry(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function y(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let g=w.mapping;(g===hs||g===Ls||g===ao||g===oo)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(P):w=t.get(w)}return w}function p(P){let w=P.background,g=f.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(P,g));let _=P.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==_){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new Gu(i)),g.renderTarget=x.fromTexture(w,_,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(P){let w=!1,g=y(P);g===null?R(a,o):g&&g.isColor&&(R(g,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,w){let g=y(w);g&&g.isCubeTexture?(c===void 0&&(c=new qt(new Tn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:lr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,L,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wp),c.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Ge,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new qt(new ke(2,2),new pi({name:"BackgroundMaterial",uniforms:lr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(g.colorSpace)!==Ge,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function R(P,w){P.getRGB(kc,Pu(i)),e.buffers.color.setClear(kc.r,kc.g,kc.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,w=1){a.set(P),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,R(a,o)},render:m,addToRenderList:v,dispose:M}}function ay(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,W,k,Y,Z){let tt=!1,K=u(O,Y,k,W);r!==K&&(r=K,c(r.object)),tt=f(O,Y,k,Z),tt&&x(O,Y,k,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,M(O,W,k,Y),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,W,k,Y){let Z=Y.wireframe===!0,tt=n[W.id];tt===void 0&&(tt={},n[W.id]=tt);let K=O.isInstancedMesh===!0?O.id:0,it=tt[K];it===void 0&&(it={},tt[K]=it);let rt=it[k.id];rt===void 0&&(rt={},it[k.id]=rt);let ut=rt[Z];return ut===void 0&&(ut=d(l()),rt[Z]=ut),ut}function d(O){let W=[],k=[],Y=[];for(let Z=0;Z<e;Z++)W[Z]=0,k[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:Y,object:O,attributes:{},index:null}}function f(O,W,k,Y){let Z=r.attributes,tt=W.attributes,K=0,it=k.getAttributes();for(let rt in it)if(it[rt].location>=0){let St=Z[rt],gt=tt[rt];if(gt===void 0&&(rt==="instanceMatrix"&&O.instanceMatrix&&(gt=O.instanceMatrix),rt==="instanceColor"&&O.instanceColor&&(gt=O.instanceColor)),St===void 0||St.attribute!==gt||gt&&St.data!==gt.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function x(O,W,k,Y){let Z={},tt=W.attributes,K=0,it=k.getAttributes();for(let rt in it)if(it[rt].location>=0){let St=tt[rt];St===void 0&&(rt==="instanceMatrix"&&O.instanceMatrix&&(St=O.instanceMatrix),rt==="instanceColor"&&O.instanceColor&&(St=O.instanceColor));let gt={};gt.attribute=St,St&&St.data&&(gt.data=St.data),Z[rt]=gt,K++}r.attributes=Z,r.attributesNum=K,r.index=Y}function y(){let O=r.newAttributes;for(let W=0,k=O.length;W<k;W++)O[W]=0}function p(O){m(O,0)}function m(O,W){let k=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;k[O]=1,Y[O]===0&&(i.enableVertexAttribArray(O),Y[O]=1),Z[O]!==W&&(i.vertexAttribDivisor(O,W),Z[O]=W)}function v(){let O=r.newAttributes,W=r.enabledAttributes;for(let k=0,Y=W.length;k<Y;k++)W[k]!==O[k]&&(i.disableVertexAttribArray(k),W[k]=0)}function R(O,W,k,Y,Z,tt,K){K===!0?i.vertexAttribIPointer(O,W,k,Z,tt):i.vertexAttribPointer(O,W,k,Y,Z,tt)}function M(O,W,k,Y){y();let Z=Y.attributes,tt=k.getAttributes(),K=W.defaultAttributeValues;for(let it in tt){let rt=tt[it];if(rt.location>=0){let ut=Z[it];if(ut===void 0&&(it==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),it==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor)),ut!==void 0){let St=ut.normalized,gt=ut.itemSize,Pt=t.get(ut);if(Pt===void 0)continue;let A=Pt.buffer,V=Pt.type,I=Pt.bytesPerElement,B=V===i.INT||V===i.UNSIGNED_INT||ut.gpuType===ec;if(ut.isInterleavedBufferAttribute){let C=ut.data,U=C.isInterleavedBuffer===!0?C.stride:C.itemSize,lt=ut.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let ct=0;ct<rt.locationSize;ct++)m(rt.location+ct,C.meshPerAttribute);O.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ct=0;ct<rt.locationSize;ct++)p(rt.location+ct);i.bindBuffer(i.ARRAY_BUFFER,A);for(let ct=0;ct<rt.locationSize;ct++)R(rt.location+ct,gt/rt.locationSize,V,St,U*I,(lt+gt/rt.locationSize*ct)*I,B)}else{if(ut.isInstancedBufferAttribute){for(let C=0;C<rt.locationSize;C++)m(rt.location+C,ut.meshPerAttribute);O.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let C=0;C<rt.locationSize;C++)p(rt.location+C);i.bindBuffer(i.ARRAY_BUFFER,A);for(let C=0;C<rt.locationSize;C++)R(rt.location+C,gt/rt.locationSize,V,St,gt*I,gt/rt.locationSize*C*I,B)}}else if(K!==void 0){let St=K[it];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(rt.location,St);break;case 3:i.vertexAttrib3fv(rt.location,St);break;case 4:i.vertexAttrib4fv(rt.location,St);break;default:i.vertexAttrib1fv(rt.location,St)}}}}v()}function P(){L();for(let O in n){let W=n[O];for(let k in W){let Y=W[k];for(let Z in Y){let tt=Y[Z];for(let K in tt)h(tt[K].object),delete tt[K];delete Y[Z]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let W=n[O.id];for(let k in W){let Y=W[k];for(let Z in Y){let tt=Y[Z];for(let K in tt)h(tt[K].object),delete tt[K];delete Y[Z]}}delete n[O.id]}function g(O){for(let W in n){let k=n[W];for(let Y in k){let Z=k[Y];if(Z[O.id]===void 0)continue;let tt=Z[O.id];for(let K in tt)h(tt[K].object),delete tt[K];delete Z[O.id]}}}function _(O){for(let W in n){let k=n[W],Y=O.isInstancedMesh===!0?O.id:0,Z=k[Y];if(Z!==void 0){for(let tt in Z){let K=Z[tt];for(let it in K)h(K[it].object),delete K[it];delete Z[tt]}delete k[Y],Object.keys(k).length===0&&delete n[W]}}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function oy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ly(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==mi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==$n&&g!==Jn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:M,maxSamples:P,samples:w}}function cy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pi,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,R=v*4,M=m.clippingState||null;l.value=M,M=h(x,d,R,f);for(let P=0;P!==R;++P)M[P]=e[P];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,M=f;R!==y;++R,M+=4)a.copy(u[R]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function my(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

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
	`)}function gy(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function xy(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function _y(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===oo)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new _o(x.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ao||f===oo,y=f===hs||f===Ls;if(x||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new $r(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new $r(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ao?d.mapping=hs:f===oo&&(d.mapping=Ls),d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function vy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,R=p.count>=65535?La:Ks,M=new R(Math.ceil(v/3)*6,1),P=M.array;if(y!==null){let g=y.array;m=y.version;for(let _=0,L=0;_<v;_+=3){let S=g[_+0],O=g[_+1],W=g[_+2];P[L++]=S,P[L++]=O,P[L++]=O,P[L++]=W,P[L++]=W,P[L++]=S}}else{m=p.version;for(let g=0,_=0;g<v;g+=3){let L=g+0,S=g+1,O=g+2;P[_++]=L,P[_++]=S,P[_++]=S,P[_++]=O,P[_++]=O,P[_++]=L}}M.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,M)}function d(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function My(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function by(i,t,e){let n=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let M=o.attributes.position.count*R,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*P*4*u),g=new Ca(w,M,P,u);g.type=Jn,g.needsUpdate=!0;let _=R*4;for(let S=0;S<u;S++){let O=p[S],W=m[S],k=v[S],Y=M*P*4*S;for(let Z=0;Z<O.count;Z++){let tt=Z*_;f===!0&&(s.fromBufferAttribute(O,Z),w[Y+tt+0]=s.x,w[Y+tt+1]=s.y,w[Y+tt+2]=s.z,w[Y+tt+3]=0),x===!0&&(s.fromBufferAttribute(W,Z),w[Y+tt+4]=s.x,w[Y+tt+5]=s.y,w[Y+tt+6]=s.z,w[Y+tt+7]=0),y===!0&&(s.fromBufferAttribute(k,Z),w[Y+tt+8]=s.x,w[Y+tt+9]=s.y,w[Y+tt+10]=s.z,w[Y+tt+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new It(M,P)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ey(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Ty(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new eo(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,v=null,R=[],M=!1,P=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let _=0;_<R.length;_++){let L=R[_];L.setSize&&L.setSize(w,g)}},this.setEffects=function(w){R=w,M=R.length>0&&R[0].isRenderPass===!0;let g=a.width,_=a.height;R.length>0&&o===null&&(o=new Xn(g,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(g,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&R.some(S=>S.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new cs(g,_),r===!0&&(c.format=Ji,c.type=or)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let S=0;S<R.length;S++){let O=R[S];O.setSize&&O.setSize(g,_),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,g){if(p||w.toneMapping===$i&&R.length===0)return!1;if(v=g,g!==null){let _=g.width,L=g.height;(a.width!==_||a.height!==L)&&this.setSize(_,L)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,p=!0;let g=performance.now(),_=(g-P)/1e3;P=g;let L=a,S=o;for(let O=0;O<R.length;O++){let W=R[O];W.enabled!==!1&&(W.render(w,S,L,_),W.needsSwap!==!1&&(L=S,S=S===o?l:o))}if(x!==w.outputColorSpace||y!==w.toneMapping){x=w.outputColorSpace,y=w.toneMapping,u.defines={},Ce.getTransfer(x)===Ge&&(u.defines.SRGB_TRANSFER="");let O=wy[y];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(v),w.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=Ap[t];e===void 0&&(e=new Int32Array(t),Ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function Py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function Iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Pp.set(n),i.uniformMatrix2fv(this.addr,!1,Pp),_n(e,n)}}function Ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Cp.set(n),i.uniformMatrix3fv(this.addr,!1,Cp),_n(e,n)}}function Dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Rp.set(n),i.uniformMatrix4fv(this.addr,!1,Rp),_n(e,n)}}function Ny(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(Zp):r=Yp,e.setTexture2D(t||r,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kp,s)}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc($p):r=jp,e.setTextureCube(t||r,s)}function Xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jp,s)}function qy(i){switch(i){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return Hy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(i,t){i.uniform1fv(this.addr,t)}function Zy(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function $y(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function Jy(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ky(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jy(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qy(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tv(i,t){i.uniform1iv(this.addr,t)}function ev(i,t){i.uniform2iv(this.addr,t)}function nv(i,t){i.uniform3iv(this.addr,t)}function iv(i,t){i.uniform4iv(this.addr,t)}function sv(i,t){i.uniform1uiv(this.addr,t)}function rv(i,t){i.uniform2uiv(this.addr,t)}function av(i,t){i.uniform3uiv(this.addr,t)}function ov(i,t){i.uniform4uiv(this.addr,t)}function lv(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yc(Zp):a=Yp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function cv(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kp,r[a])}function hv(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yc($p):a=jp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function uv(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jp,r[a])}function dv(i){switch(i){case 5126:return Yy;case 35664:return Zy;case 35665:return $y;case 35666:return Jy;case 35674:return Ky;case 35675:return jy;case 35676:return Qy;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}function Ip(i,t){i.seq.push(t),i.map[t.id]=t}function fv(i,t,e){let n=i.name,s=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),a=Hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ip(e,c===void 0?new Vu(o,i,t):new Wu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Xu(o),Ip(e,u)),e=u}}}function Lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function gv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function xv(i){Ce._getMatrix(Dp,Ce.workingColorSpace,i);let t=`mat3( ${Dp.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Np(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gv(i.getShaderSource(t),o)}else return r}function _v(i,t){let e=xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vv(i,t){let e=yv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Mv(){Ce.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),t=Gc.y.toFixed(4),e=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ev(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xo(i){return i!==""}function Up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function qu(i){return i.replace(wv,Tv)}function Tv(i,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(e)}function Op(i){return i.replace(Av,Rv)}function Rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pv(i){return Cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[i.combine]||"ENVMAP_BLENDING_NONE"}function Uv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Pv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lv(e),u=Nv(e),d=Sv(e),f=bv(r),x=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(y=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Te.tonemapping_pars_fragment:"",e.toneMapping!==$i?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=qu(a),a=Up(a,e),a=Fp(a,e),o=qu(o),o=Up(o,e),o=Fp(o,e),a=Op(a),o=Op(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,R=m+p+o,M=Lp(s,s.VERTEX_SHADER,v),P=Lp(s,s.FRAGMENT_SHADER,R);s.attachShader(x,M),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(S){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(P)||"",Y=O.trim(),Z=W.trim(),tt=k.trim(),K=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,P);else{let rt=Np(s,M,"vertex"),ut=Np(s,P,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Y+`
`+rt+`
`+ut)}else Y!==""?de("WebGLProgram: Program Info Log:",Y):(Z===""||tt==="")&&(it=!1);it&&(S.diagnostics={runnable:K,programLog:Y,vertexShader:{log:Z,prefix:y},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(M),s.deleteShader(P),g=new Zr(s,x),_=Ev(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,pv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=P,this}function Ov(i){return i===Ds||i===fo||i===po}function Bv(i,t,e,n,s,r){let a=new Fr,o=new Yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,L,S,O,W){let k=S.fog,Y=O.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=t.get(g.envMap||Z,tt),it=d[g.type],rt=n.precision;g.precision!==null&&(rt=n.getMaxPrecision(g.precision),rt!==g.precision&&de("WebGLProgram.getParameters:",g.precision,"not supported, using",rt,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=ut!==void 0?ut.length:0,gt=0;Y.morphAttributes.position!==void 0&&(gt=1),Y.morphAttributes.normal!==void 0&&(gt=2),Y.morphAttributes.color!==void 0&&(gt=3);let Pt,A,V,I;if(it){let Tt=ji[it];Pt=Tt.vertexShader,A=Tt.fragmentShader}else{Pt=g.vertexShader,A=g.fragmentShader;let Tt=o.getVertexShaderStage(g),ne=o.getFragmentShaderStage(g);o.update(g,Tt,ne),V=Tt.id,I=ne.id}let B=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),U=O.isInstancedMesh===!0,lt=O.isBatchedMesh===!0,ct=!!g.map,bt=!!g.matcap,Xt=!!K,mt=Xt&&K.isPMREMTexture===!0,Et=!!g.aoMap,N=!!g.lightMap,j=!!g.bumpMap&&g.wireframe===!1,G=!!g.normalMap,Q=!!g.displacementMap,nt=!!g.emissiveMap,ft=!!g.metalnessMap,pt=!!g.roughnessMap,At=g.anisotropy>0,H=g.clearcoat>0,Ut=g.diffuseRoughness>0,kt=g.dispersion>0,se=g.retroreflectivity>0,dt=g.iridescence>0,Jt=g.sheen>0,Nt=g.transmission>0,jt=At&&!!g.anisotropyMap,D=H&&!!g.clearcoatMap,E=H&&!!g.clearcoatNormalMap,et=H&&!!g.clearcoatRoughnessMap,wt=Ut&&!!g.diffuseRoughnessMap,Mt=dt&&!!g.iridescenceMap,Ot=dt&&!!g.iridescenceThicknessMap,Gt=Jt&&!!g.sheenColorMap,_t=Jt&&!!g.sheenRoughnessMap,yt=!!g.specularMap,zt=!!g.specularColorMap,te=!!g.specularIntensityMap,b=Nt&&!!g.transmissionMap,F=Nt&&!!g.thicknessMap,$=!!g.gradientMap,J=!!g.alphaMap,ot=g.alphaTest>0,xt=!!g.alphaHash,Vt=!!g.extensions,vt=$i;g.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Dt=mt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ct={shaderID:it,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:A,defines:g.defines,customVertexShaderID:V,customFragmentShaderID:I,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:rt,batching:lt,batchingColor:lt&&O._colorsTexture!==null,instancing:U,instancingColor:U&&O.instanceColor!==null,instancingMorph:U&&O.morphTexture!==null,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ct,matcap:bt,envMap:Xt,envMapMode:Xt&&K.mapping,envMapPMREM:mt,envMapMaxLod:mt?Dt.length-1:null,envMapSize:mt?Dt[0].width:null,aoMap:Et,lightMap:N,bumpMap:j,normalMap:G,displacementMap:Q,emissiveMap:nt,normalMapObjectSpace:G&&g.normalMapType===np,normalMapTangentSpace:G&&g.normalMapType===mo,packedNormalMap:G&&g.normalMapType===mo&&Ov(g.normalMap.format),metalnessMap:ft,roughnessMap:pt,anisotropy:At,anisotropyMap:jt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:et,diffuseRoughness:Ut,diffuseRoughnessMap:wt,dispersion:kt,retroreflection:se,iridescence:dt,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:Jt,sheenColorMap:Gt,sheenRoughnessMap:_t,specularMap:yt,specularColorMap:zt,specularIntensityMap:te,transmission:Nt,transmissionMap:b,thicknessMap:F,gradientMap:$,opaque:g.transparent===!1&&g.blending===qr&&g.alphaToCoverage===!1,alphaMap:J,alphaTest:ot,alphaHash:xt,combine:g.combine,mapUv:ct&&f(g.map.channel),aoMapUv:Et&&f(g.aoMap.channel),lightMapUv:N&&f(g.lightMap.channel),bumpMapUv:j&&f(g.bumpMap.channel),normalMapUv:G&&f(g.normalMap.channel),displacementMapUv:Q&&f(g.displacementMap.channel),emissiveMapUv:nt&&f(g.emissiveMap.channel),metalnessMapUv:ft&&f(g.metalnessMap.channel),roughnessMapUv:pt&&f(g.roughnessMap.channel),anisotropyMapUv:jt&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:_t&&f(g.sheenRoughnessMap.channel),specularMapUv:yt&&f(g.specularMap.channel),specularColorMapUv:zt&&f(g.specularColorMap.channel),specularIntensityMapUv:te&&f(g.specularIntensityMap.channel),transmissionMapUv:b&&f(g.transmissionMap.channel),thicknessMapUv:F&&f(g.thicknessMap.channel),alphaMapUv:J&&f(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(G||At),vertexNormals:!!Y.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ct||J),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Y.attributes.normal===void 0&&G===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:C,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:gt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ct&&g.map.isVideoTexture===!0&&Ce.getTransfer(g.map.colorSpace)===Ge,decodeVideoTextureEmissive:nt&&g.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(g.emissiveMap.colorSpace)===Ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Re,flipSided:g.side===gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Vt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&g.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function y(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)_.push(L),_.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(p(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let _=d[g.type],L;if(_){let S=ji[_];L=Hc.clone(S.uniforms)}else L=g.uniforms;return L}function R(g,_){let L=h.get(_);return L!==void 0?++L.usedTimes:(L=new Uv(i,_,g,s),c.push(L),h.set(_,L)),L}function M(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:R,releaseProgram:M,releaseShaderCache:P,programs:c,dispose:w}}function zv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,x,y,p,m,v){v.reversedDepth===!0&&(p=-p);let R=o(d,f,x,y,p,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(d,f,x,y,p,m){let v=o(d,f,x,y,p,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Hv),n.length>1&&n.sort(f||zp),s.length>1&&s.sort(f||zp)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hp,i.set(n,[a])):s>=r.length?(a=new Hp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ee};break;case"SpotLight":e={position:new X,direction:new X,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qv(i){let t=new Gv,e=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ge,a=new ge;function o(c){let h=0,u=0,d=0,f=0,x=0,y=0,p=0,m=0,v=0,R=0,M=0,P=0,w=0,g=0,_=0,L=0;c.sort(Xv);for(let O=0,W=c.length;O<W;O++){let k=c[O],Y=k.color,Z=k.intensity,tt=k.distance,K=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ds?K=k.shadow.map.texture:K=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Y.r*Z,u+=Y.g*Z,d+=Y.b*Z;else if(k.isSunLight){let it=t.get(k);if(it.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let rt=k.shadow,ut=e.get(k);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[x]=ut,n.sunShadowMap[x]=K;let St=rt.getViewportCount();for(let gt=0;gt<St;gt++)n.sunShadowMatrix[y+gt]=rt.getMatrix(gt),n.sunShadowCascade[y+gt]=rt._cascadeData[gt];y+=St,x++}n.sun[f]=it,f++}else if(k.isDirectionalLight){let it=t.get(k);if(it.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let rt=k.shadow,ut=e.get(k);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=k.shadow.matrix,P++}n.directional[p]=it,p++}else if(k.isSpotLight){let it=t.get(k);it.position.setFromMatrixPosition(k.matrixWorld),it.color.copy(Y).multiplyScalar(Z),it.distance=tt,it.coneCos=Math.cos(k.angle),it.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),it.decay=k.decay,n.spot[v]=it;let rt=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,rt.updateMatrices(k),k.castShadow&&L++),n.spotLightMatrix[v]=rt.matrix,k.castShadow){let ut=e.get(k);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,n.spotShadow[v]=ut,n.spotShadowMap[v]=K,g++}v++}else if(k.isRectAreaLight){let it=t.get(k);it.color.copy(Y).multiplyScalar(Z),it.halfWidth.set(k.width*.5,0,0),it.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=it,R++}else if(k.isPointLight){let it=t.get(k);if(it.color.copy(k.color).multiplyScalar(k.intensity),it.distance=k.distance,it.decay=k.decay,k.castShadow){let rt=k.shadow,ut=e.get(k);ut.shadowIntensity=rt.intensity,ut.shadowBias=rt.bias,ut.shadowNormalBias=rt.normalBias,ut.shadowRadius=rt.radius,ut.shadowMapSize=rt.mapSize,ut.shadowCameraNear=rt.camera.near,ut.shadowCameraFar=rt.camera.far,n.pointShadow[m]=ut,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=k.shadow.matrix,w++}n.point[m]=it,m++}else if(k.isHemisphereLight){let it=t.get(k);it.skyColor.copy(k.color).multiplyScalar(Z),it.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[M]=it,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==p||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==R||S.hemiLength!==M||S.numSunShadows!==x||S.numDirectionalShadows!==P||S.numPointShadows!==w||S.numSpotShadows!==g||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=R,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-L,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=L,S.sunLength=f,S.directionalLength=p,S.pointLength=m,S.spotLength=v,S.rectAreaLength=R,S.hemiLength=M,S.numSunShadows=x,S.numDirectionalShadows=P,S.numPointShadows=w,S.numSpotShadows=g,S.numSpotMaps=_,n.version=Wv++)}function l(c,h){let u=0,d=0,f=0,x=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,R=c.length;v<R;v++){let M=c[v];if(M.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),d++}else if(M.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function kp(i){let t=new qv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kp(i),t.set(s,[o])):r>=a.length?(o=new kp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function jv(i,t,e){let n=new ws,s=new It,r=new It,a=new De,o=new zl,l=new Hl,c={},h=e.maxTextureSize,u={[Is]:gn,[gn]:Is,[Re]:Re},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Zv,fragmentShader:$v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ne;x.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(w,g,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Lf&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let L=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),W=i.state;W.setBlending(sr),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=m!==this.type;k&&g.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(Z=>Z.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,Z=w.length;Y<Z;Y++){let tt=w[Y],K=tt.shadow;if(K===void 0){de("WebGLShadowMap:",tt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let it=K.getFrameExtents();s.multiply(it),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,K.mapSize.y=r.y));let rt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=rt,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Xr){if(tt.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Xn(s.x,s.y,{format:Ds,type:ri,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),K.map.texture.name=tt.name+".shadowMap",K.map.depthTexture=new cs(s.x,s.y,Jn),K.map.depthTexture.name=tt.name+".shadowMapDepth",K.map.depthTexture.format=Xi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn}else tt.isPointLight?(K.map=new _o(s.x),K.map.depthTexture=new Oa(s.x,Bi)):(K.map=new Xn(s.x,s.y),K.map.depthTexture=new cs(s.x,s.y,Bi)),K.map.depthTexture.name=tt.name+".shadowMap",K.map.depthTexture.format=Xi,this.type===ir?(K.map.depthTexture.compareFunction=rt?Eu:bu,K.map.depthTexture.minFilter=Vn,K.map.depthTexture.magFilter=Vn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ut=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();tt.isPointLight!==!0&&K.updateMatrices(tt,_);let St=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:_.layers;for(let gt=0;gt<ut;gt++){let Pt=K.getCamera(gt);if(tt.isPointLight){let A=K.camera,V=K.matrix,I=tt.distance||A.far;I!==A.far&&(A.far=I,A.updateProjectionMatrix()),go.setFromMatrixPosition(tt.matrixWorld),A.position.copy(go),ku.copy(A.position),ku.add(Jv[gt]),A.up.copy(Kv[gt]),A.lookAt(ku),A.updateMatrixWorld(),V.makeTranslation(-go.x,-go.y,-go.z),Gp.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Gp,A.coordinateSystem,A.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(K.map),i.clear());let A=K.getViewport(gt);a.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),W.viewport(a)}n=K.getFrustum(gt),M(g,_,Pt,tt,St,this.type)}K.isPointLightShadow!==!0&&this.type===Xr&&v(K,_),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,S,O)};function v(w,g){let _=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Xn(s.x,s.y,{format:Ds,type:ri}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,_,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,_,f,y,null)}function R(w,g,_,L){let S=null,O=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)S=O;else if(S=_.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=S.uuid,k=g.uuid,Y=c[W];Y===void 0&&(Y={},c[W]=Y);let Z=Y[k];Z===void 0&&(Z=S.clone(),Y[k]=Z,g.addEventListener("dispose",P)),S=Z}if(S.visible=g.visible,S.wireframe=g.wireframe,L===Xr?S.side=g.shadowSide!==null?g.shadowSide:g.side:S.side=g.shadowSide!==null?g.shadowSide:u[g.side],S.alphaMap=g.alphaMap,S.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,S.map=g.map,S.clipShadows=g.clipShadows,S.clippingPlanes=g.clippingPlanes,S.clipIntersection=g.clipIntersection,S.displacementMap=g.displacementMap,S.displacementScale=g.displacementScale,S.displacementBias=g.displacementBias,S.wireframeLinewidth=g.wireframeLinewidth,S.linewidth=g.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=_}return S}function M(w,g,_,L,S,O){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let Y=t.update(w),Z=w.material;if(Array.isArray(Z)){let tt=Y.groups;for(let K=0,it=tt.length;K<it;K++){let rt=tt[K],ut=Z[rt.materialIndex];if(ut&&ut.visible){let St=R(w,ut,L,O);w.onBeforeShadow(i,w,g,_,Y,St,rt),i.renderBufferDirect(_,null,Y,St,w,rt),w.onAfterShadow(i,w,g,_,Y,St,rt)}}}else if(Z.visible){let tt=R(w,Z,L,O);w.onBeforeShadow(i,w,g,_,Y,tt,null),i.renderBufferDirect(_,null,Y,tt,w,null),w.onAfterShadow(i,w,g,_,Y,tt,null)}}let k=w.children;for(let Y=0,Z=k.length;Y<Z;Y++)M(k[Y],g,_,L,S,O)}function P(w){w.target.removeEventListener("dispose",P);for(let _ in c){let L=c[_],S=w.target.uuid;S in L&&(L[S].dispose(),delete L[S])}}}function Qv(i,t){function e(){let b=!1,F=new De,$=null,J=new De(0,0,0,0);return{setMask:function(ot){$!==ot&&!b&&(i.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){b=ot},setClear:function(ot,xt,Vt,vt,Dt){Dt===!0&&(ot*=vt,xt*=vt,Vt*=vt),F.set(ot,xt,Vt,vt),J.equals(F)===!1&&(i.clearColor(ot,xt,Vt,vt),J.copy(F))},reset:function(){b=!1,$=null,J.set(-1,0,0,0)}}}function n(){let b=!1,F=!1,$=null,J=null,ot=null;return{setReversed:function(xt){if(F!==xt){let Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),F=xt;let vt=ot;ot=null,this.setClear(vt)}},getReversed:function(){return F},setTest:function(xt){xt?C(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!b&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(F&&(xt=dp[xt]),J!==xt){switch(xt){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=xt}},setLocked:function(xt){b=xt},setClear:function(xt){ot!==xt&&(ot=xt,F&&(xt=1-xt),i.clearDepth(xt))},reset:function(){b=!1,$=null,J=null,ot=null,F=!1}}}function s(){let b=!1,F=null,$=null,J=null,ot=null,xt=null,Vt=null,vt=null,Dt=null;return{setTest:function(Ct){b||(Ct?C(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Ct){F!==Ct&&!b&&(i.stencilMask(Ct),F=Ct)},setFunc:function(Ct,Tt,ne){($!==Ct||J!==Tt||ot!==ne)&&(i.stencilFunc(Ct,Tt,ne),$=Ct,J=Tt,ot=ne)},setOp:function(Ct,Tt,ne){(xt!==Ct||Vt!==Tt||vt!==ne)&&(i.stencilOp(Ct,Tt,ne),xt=Ct,Vt=Tt,vt=ne)},setLocked:function(Ct){b=Ct},setClear:function(Ct){Dt!==Ct&&(i.clearStencil(Ct),Dt=Ct)},reset:function(){b=!1,F=null,$=null,J=null,ot=null,xt=null,Vt=null,vt=null,Dt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,R=null,M=null,P=null,w=null,g=null,_=new ee(0,0,0),L=0,S=!1,O=null,W=null,k=null,Y=null,Z=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,it=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(rt)[1]),K=it>=1):rt.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),K=it>=2);let ut=null,St={},gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),A=new De().fromArray(gt),V=new De().fromArray(Pt);function I(b,F,$,J){let ot=new Uint8Array(4),xt=i.createTexture();i.bindTexture(b,xt),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(F+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return xt}let B={};B[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),C(i.DEPTH_TEST),a.setFunc(Lr),G(!1),Q(iu),C(i.CULL_FACE),N(sr);function C(b){h[b]!==!0&&(i.enable(b),h[b]=!0)}function U(b){h[b]!==!1&&(i.disable(b),h[b]=!1)}function lt(b,F){return b===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===F&&d[i.READ_FRAMEBUFFER]===F?!1:(i.bindFramebuffer(i.FRAMEBUFFER,F),d[i.DRAW_FRAMEBUFFER]=F,d[i.READ_FRAMEBUFFER]=F,!0):d[b]===F?!1:(i.bindFramebuffer(b,F),d[b]=F,!0)}function ct(b){return b===i.FRAMEBUFFER&&(b=i.DRAW_FRAMEBUFFER),d[b]||null}function bt(b,F){let $=x,J=!1;if(b){$=f.get(F),$===void 0&&($=[],f.set(F,$));let ot=b.textures;if($.length!==ot.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Vt=ot.length;xt<Vt;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=ot.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function Xt(b){return y!==b?(i.useProgram(b),y=b,!0):!1}let mt={[rr]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Uf]:i.FUNC_REVERSE_SUBTRACT};mt[Ff]=i.MIN,mt[Of]=i.MAX;let Et={[Bf]:i.ZERO,[zf]:i.ONE,[Hf]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function N(b,F,$,J,ot,xt,Vt,vt,Dt,Ct){if(b===sr){p===!0&&(U(i.BLEND),p=!1);return}if(p===!1&&(C(i.BLEND),p=!0),b!==Df){if(b!==m||Ct!==S){if((v!==rr||P!==rr)&&(i.blendEquation(i.FUNC_ADD),v=rr,P=rr),Ct)switch(b){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",b);break}else switch(b){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",b);break}R=null,M=null,w=null,g=null,_.set(0,0,0),L=0,m=b,S=Ct}return}ot=ot||F,xt=xt||$,Vt=Vt||J,(F!==v||ot!==P)&&(i.blendEquationSeparate(mt[F],mt[ot]),v=F,P=ot),($!==R||J!==M||xt!==w||Vt!==g)&&(i.blendFuncSeparate(Et[$],Et[J],Et[xt],Et[Vt]),R=$,M=J,w=xt,g=Vt),(vt.equals(_)===!1||Dt!==L)&&(i.blendColor(vt.r,vt.g,vt.b,Dt),_.copy(vt),L=Dt),m=b,S=!1}function j(b,F){b.side===Re?U(i.CULL_FACE):C(i.CULL_FACE);let $=b.side===gn;F&&($=!$),G($),b.blending===qr&&b.transparent===!1?N(sr):N(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let J=b.stencilWrite;o.setTest(J),J&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ft(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(b){O!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),O=b)}function Q(b){b!==Pf?(C(i.CULL_FACE),b!==W&&(b===iu?i.cullFace(i.BACK):b===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),W=b}function nt(b){b!==k&&(K&&i.lineWidth(b),k=b)}function ft(b,F,$){b?(C(i.POLYGON_OFFSET_FILL),(Y!==F||Z!==$)&&(Y=F,Z=$,a.getReversed()&&(F=-F,$=-$),i.polygonOffset(F,$))):U(i.POLYGON_OFFSET_FILL)}function pt(b){b?C(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function At(b){b===void 0&&(b=i.TEXTURE0+tt-1),ut!==b&&(i.activeTexture(b),ut=b)}function H(b,F,$){$===void 0&&(ut===null?$=i.TEXTURE0+tt-1:$=ut);let J=St[$];J===void 0&&(J={type:void 0,texture:void 0},St[$]=J),(J.type!==b||J.texture!==F)&&(ut!==$&&(i.activeTexture($),ut=$),i.bindTexture(b,F||B[b]),J.type=b,J.texture=F)}function Ut(){let b=St[ut];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(b){me("WebGLState:",b)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(b){me("WebGLState:",b)}}function dt(){try{i.texSubImage2D(...arguments)}catch(b){me("WebGLState:",b)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(b){me("WebGLState:",b)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(b){me("WebGLState:",b)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(b){me("WebGLState:",b)}}function D(){try{i.texStorage2D(...arguments)}catch(b){me("WebGLState:",b)}}function E(){try{i.texStorage3D(...arguments)}catch(b){me("WebGLState:",b)}}function et(){try{i.texImage2D(...arguments)}catch(b){me("WebGLState:",b)}}function wt(){try{i.texImage3D(...arguments)}catch(b){me("WebGLState:",b)}}function Mt(b){return u[b]!==void 0?u[b]:i.getParameter(b)}function Ot(b,F){u[b]!==F&&(i.pixelStorei(b,F),u[b]=F)}function Gt(b){A.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),A.copy(b))}function _t(b){V.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),V.copy(b))}function yt(b,F){let $=c.get(F);$===void 0&&($=new WeakMap,c.set(F,$));let J=$.get(b);J===void 0&&(J=i.getUniformBlockIndex(F,b.name),i.uniformBlockBinding(F,J,J),$.set(b,J))}function zt(b,F,$){let ot=c.get(F).get(b);l[ot]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,$),l[ot]=$)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ut=null,St={},d={},l={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,R=null,M=null,P=null,w=null,g=null,_=new ee(0,0,0),L=0,S=!1,O=null,W=null,k=null,Y=null,Z=null,A.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:C,disable:U,bindFramebuffer:lt,getBoundFramebuffer:ct,drawBuffers:bt,useProgram:Xt,setBlending:N,setMaterial:j,setFlipSided:G,setCullFace:Q,setLineWidth:nt,setPolygonOffset:ft,setScissorTest:pt,activeTexture:At,bindTexture:H,unbindTexture:Ut,compressedTexImage2D:kt,compressedTexImage3D:se,texImage2D:et,texImage3D:wt,pixelStorei:Ot,getParameter:Mt,updateUBOMapping:yt,uniformBlockBinding:zt,texStorage2D:D,texStorage3D:E,texSubImage2D:dt,texSubImage3D:Jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:jt,scissor:Gt,viewport:_t,reset:te}}function t1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(D=>x.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return p?new OffscreenCanvas(D,E):Aa("canvas")}function v(D,E,et){let wt=1,Mt=jt(D);if((Mt.width>et||Mt.height>et)&&(wt=et/Math.max(Mt.width,Mt.height)),wt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ot=Math.floor(wt*Mt.width),Gt=Math.floor(wt*Mt.height);d===void 0&&(d=m(Ot,Gt));let _t=E?m(Ot,Gt):d;return _t.width=Ot,_t.height=Gt,_t.getContext("2d").drawImage(D,0,0,Ot,Gt),de("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Ot+"x"+Gt+")."),_t}else return"data"in D&&de("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),D;return D}function R(D){return D.type===Jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,E,et,wt,Mt,Ot=!1){if(D!==null){if(i[D]!==void 0)return i[D];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Gt;wt&&(Gt=t.get("EXT_texture_norm16"),Gt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=E;if(E===i.RED&&(et===i.FLOAT&&(_t=i.R32F),et===i.HALF_FLOAT&&(_t=i.R16F),et===i.UNSIGNED_BYTE&&(_t=i.R8),et===i.UNSIGNED_SHORT&&Gt&&(_t=Gt.R16_EXT),et===i.SHORT&&Gt&&(_t=Gt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.R8UI),et===i.UNSIGNED_SHORT&&(_t=i.R16UI),et===i.UNSIGNED_INT&&(_t=i.R32UI),et===i.BYTE&&(_t=i.R8I),et===i.SHORT&&(_t=i.R16I),et===i.INT&&(_t=i.R32I)),E===i.RG&&(et===i.FLOAT&&(_t=i.RG32F),et===i.HALF_FLOAT&&(_t=i.RG16F),et===i.UNSIGNED_BYTE&&(_t=i.RG8),et===i.UNSIGNED_SHORT&&Gt&&(_t=Gt.RG16_EXT),et===i.SHORT&&Gt&&(_t=Gt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RG8UI),et===i.UNSIGNED_SHORT&&(_t=i.RG16UI),et===i.UNSIGNED_INT&&(_t=i.RG32UI),et===i.BYTE&&(_t=i.RG8I),et===i.SHORT&&(_t=i.RG16I),et===i.INT&&(_t=i.RG32I)),E===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),et===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),et===i.UNSIGNED_INT&&(_t=i.RGB32UI),et===i.BYTE&&(_t=i.RGB8I),et===i.SHORT&&(_t=i.RGB16I),et===i.INT&&(_t=i.RGB32I)),E===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),et===i.UNSIGNED_INT&&(_t=i.RGBA32UI),et===i.BYTE&&(_t=i.RGBA8I),et===i.SHORT&&(_t=i.RGBA16I),et===i.INT&&(_t=i.RGBA32I)),E===i.RGB&&(et===i.UNSIGNED_SHORT&&Gt&&(_t=Gt.RGB16_EXT),et===i.SHORT&&Gt&&(_t=Gt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),E===i.RGBA){let yt=Ot?Ta:Ce.getTransfer(Mt);et===i.FLOAT&&(_t=i.RGBA32F),et===i.HALF_FLOAT&&(_t=i.RGBA16F),et===i.UNSIGNED_BYTE&&(_t=yt===Ge?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Gt&&(_t=Gt.RGBA16_EXT),et===i.SHORT&&Gt&&(_t=Gt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function g(D,E){let et;return D?E===null||E===Bi||E===or?et=i.DEPTH24_STENCIL8:E===Jn?et=i.DEPTH32F_STENCIL8:E===Yr&&(et=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===or?et=i.DEPTH_COMPONENT24:E===Jn?et=i.DEPTH_COMPONENT32F:E===Yr&&(et=i.DEPTH_COMPONENT16),et}function _(D,E){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==nn&&D.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function L(D){let E=new WeakRef(D);n.get(D).__ref=E,x.add(E),y.register(D,E,E)}function S(D){let E=n.get(D).__ref;E!==void 0&&(x.delete(E),y.unregister(E))}function O(D){k(D.target)}function W(D){Y(D.target)}function k(D){D.removeEventListener("dispose",O),S(D),tt(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function Y(D){D.removeEventListener("dispose",W),S(D),it(D)}function Z(){for(let D of x){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?Y(E):k(E))}x.clear(),u.clear()}function tt(D){let E=n.get(D);if(E.__webglInit===void 0)return;let et=D.source,wt=f.get(et);if(wt){let Mt=wt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&K(D),Object.keys(wt).length===0&&f.delete(et)}n.remove(D)}function K(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let et=D.source,wt=f.get(et);delete wt[E.__cacheKey],a.memory.textures--}function it(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let et=D.depthTexture;if(et&&et.renderTarget===D&&k(et),D.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(E.__webglFramebuffer[Mt]))for(let Ot=0;Ot<E.__webglFramebuffer[Mt].length;Ot++)i.deleteFramebuffer(E.__webglFramebuffer[Mt][Ot]);else i.deleteFramebuffer(E.__webglFramebuffer[Mt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let Mt=0;Mt<E.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[Mt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Mt=0;Mt<E.__webglColorRenderbuffer.length;Mt++)E.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Mt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let wt=D.textures;for(let Mt=0,Ot=wt.length;Mt<Ot;Mt++){let Gt=n.get(wt[Mt]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),a.memory.textures--),n.remove(wt[Mt])}n.remove(D)}let rt=0;function ut(){rt=0}function St(){return rt}function gt(D){rt=D}function Pt(){let D=rt;return D>=s.maxTextures&&de("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,D}function A(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function V(D,E){let et=n.get(D);if(D.isVideoTexture&&Jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&et.__version!==D.version){let wt=D.image;if(wt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{N(et,D,E);return}}else D.isExternalTexture&&(et.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+E)}function I(D,E){let et=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&et.__version!==D.version){N(et,D,E);return}else D.isExternalTexture&&(et.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+E)}function B(D,E){let et=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&et.__version!==D.version){N(et,D,E);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+E)}function C(D,E){let et=n.get(D);if(D.version>0&&et.__version!==D.version){j(et,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+E)}let U={[di]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},lt={[nn]:i.NEAREST,[tc]:i.NEAREST_MIPMAP_NEAREST,[gu]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[tp]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},ct={[sp]:i.NEVER,[wu]:i.ALWAYS,[rp]:i.LESS,[bu]:i.LEQUAL,[ap]:i.EQUAL,[Eu]:i.GEQUAL,[op]:i.GREATER,[lp]:i.NOTEQUAL};function bt(D,E){let et=E.magFilter,wt=E.minFilter;if(E.type===Jn&&E.format!==Xi&&E.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((et!==nn||wt!==nn&&wt!==tc)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=nn,wt=wt!==nn&&wt!==Vn&&E.mipmaps.length>0?tc:nn),i.texParameteri(D,i.TEXTURE_WRAP_S,U[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,U[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,U[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,lt[et]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,lt[wt]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==gu&&E.minFilter!==ar||E.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(D,E){let et=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",O),L(E));let wt=E.source,Mt=f.get(wt);Mt===void 0&&(Mt={},f.set(wt,Mt));let Ot=A(E);if(Ot!==D.__cacheKey){Mt[Ot]===void 0&&(Mt[Ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),Mt[Ot].usedTimes++;let Gt=Mt[D.__cacheKey];Gt!==void 0&&(Mt[D.__cacheKey].usedTimes--,Gt.usedTimes===0&&K(E)),D.__cacheKey=Ot,D.__webglTexture=Mt[Ot].texture}return et}function mt(D,E,et){return Math.floor(Math.floor(D/et)/E)}function Et(D,E,et,wt){let Ot=D.updateRanges;if(Ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,et,wt,E.data);else{Ot.sort((te,b)=>te.start-b.start);let Gt=0;for(let te=1;te<Ot.length;te++){let b=Ot[Gt],F=Ot[te],$=b.start+b.count,J=mt(F.start,E.width,4),ot=mt(b.start,E.width,4);F.start<=$+1&&J===ot&&mt(F.start+F.count-1,E.width,4)===J?b.count=Math.max(b.count,F.start+F.count-b.start):(++Gt,Ot[Gt]=F)}Ot.length=Gt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),yt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let te=0,b=Ot.length;te<b;te++){let F=Ot[te],$=Math.floor(F.start/4),J=Math.ceil(F.count/4),ot=$%E.width,xt=Math.floor($/E.width),Vt=J,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,ot,xt,Vt,vt,et,wt,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function N(D,E,et){let wt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(wt=i.TEXTURE_3D);let Mt=Xt(D,E),Ot=E.source;e.bindTexture(wt,D.__webglTexture,i.TEXTURE0+et);let Gt=n.get(Ot);if(Ot.version!==Gt.__version||Mt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=Ce.getPrimaries(Ce.workingColorSpace),Dt=E.colorSpace===ai?null:Ce.getPrimaries(E.colorSpace),Ct=E.colorSpace===ai||vt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let yt=v(E.image,!1,s.maxTextureSize);yt=Nt(E,yt);let zt=r.convert(E.format,E.colorSpace),te=r.convert(E.type),b=w(E.internalFormat,zt,te,E.normalized,E.colorSpace,E.isVideoTexture);bt(wt,E);let F,$=E.mipmaps,J=E.isVideoTexture!==!0,ot=Gt.__version===void 0||Mt===!0,xt=Ot.dataReady,Vt=_(E,yt);if(E.isDepthTexture)b=g(E.format===Ji,E.type),ot&&(J?e.texStorage2D(i.TEXTURE_2D,1,b,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,b,yt.width,yt.height,0,zt,te,null));else if(E.isDataTexture)if($.length>0){J&&ot&&e.texStorage2D(i.TEXTURE_2D,Vt,b,$[0].width,$[0].height);for(let vt=0,Dt=$.length;vt<Dt;vt++)F=$[vt],J?xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,F.width,F.height,zt,te,F.data):e.texImage2D(i.TEXTURE_2D,vt,b,F.width,F.height,0,zt,te,F.data);E.generateMipmaps=!1}else J?(ot&&e.texStorage2D(i.TEXTURE_2D,Vt,b,yt.width,yt.height),xt&&Et(E,yt,zt,te)):e.texImage2D(i.TEXTURE_2D,0,b,yt.width,yt.height,0,zt,te,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){J&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,b,$[0].width,$[0].height,yt.depth);for(let vt=0,Dt=$.length;vt<Dt;vt++)if(F=$[vt],E.format!==mi)if(zt!==null)if(J){if(xt)if(E.layerUpdates.size>0){let Ct=Du(F.width,F.height,E.format,E.type);for(let Tt of E.layerUpdates){let ne=F.data.subarray(Tt*Ct/F.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Tt,F.width,F.height,1,zt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,F.width,F.height,yt.depth,zt,F.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,b,F.width,F.height,yt.depth,0,F.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,F.width,F.height,yt.depth,zt,te,F.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,b,F.width,F.height,yt.depth,0,zt,te,F.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{J&&ot&&e.texStorage2D(i.TEXTURE_2D,Vt,b,$[0].width,$[0].height);for(let vt=0,Dt=$.length;vt<Dt;vt++)F=$[vt],E.format!==mi?zt!==null?J?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,F.width,F.height,zt,F.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,b,F.width,F.height,0,F.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,F.width,F.height,zt,te,F.data):e.texImage2D(i.TEXTURE_2D,vt,b,F.width,F.height,0,zt,te,F.data)}else if(E.isDataArrayTexture)if(J){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,b,yt.width,yt.height,yt.depth),xt)if(E.layerUpdates.size>0){let vt=Du(yt.width,yt.height,E.format,E.type);for(let Dt of E.layerUpdates){let Ct=yt.data.subarray(Dt*vt/yt.data.BYTES_PER_ELEMENT,(Dt+1)*vt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,yt.width,yt.height,1,zt,te,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,zt,te,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,b,yt.width,yt.height,yt.depth,0,zt,te,yt.data);else if(E.isData3DTexture)J?(ot&&e.texStorage3D(i.TEXTURE_3D,Vt,b,yt.width,yt.height,yt.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,zt,te,yt.data)):e.texImage3D(i.TEXTURE_3D,0,b,yt.width,yt.height,yt.depth,0,zt,te,yt.data);else if(E.isFramebufferTexture){if(ot)if(J)e.texStorage2D(i.TEXTURE_2D,Vt,b,yt.width,yt.height);else{let vt=yt.width,Dt=yt.height;for(let Ct=0;Ct<Vt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,b,vt,Dt,0,zt,te,null),vt>>=1,Dt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==vt){vt.appendChild(yt),u.add(E),vt.onpaint=ne=>{let Ee=ne.changedElements;for(let Fe of u)Ee.includes(Fe.image)&&(Fe.needsUpdate=!0)},vt.requestPaint();return}let Dt;try{Dt=vt.getElementImageDefaultSize(yt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;vt.requestPaint();return}let Ct=Math.ceil(Dt.width),Tt=Math.ceil(Dt.height);if(Ct===0||Tt===0)return;(ot||D.__width!==Ct||D.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ct,D.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,yt,{width:Ct,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($.length>0){if(J&&ot){let vt=jt($[0]);e.texStorage2D(i.TEXTURE_2D,Vt,b,vt.width,vt.height)}for(let vt=0,Dt=$.length;vt<Dt;vt++)F=$[vt],J?xt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,zt,te,F):e.texImage2D(i.TEXTURE_2D,vt,b,zt,te,F);E.generateMipmaps=!1}else if(J){if(ot){let vt=jt(yt);e.texStorage2D(i.TEXTURE_2D,Vt,b,vt.width,vt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,te,yt)}else e.texImage2D(i.TEXTURE_2D,0,b,zt,te,yt);R(E)&&E.mipmapsAutoUpdate===!0&&M(wt),Gt.__version=Ot.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,et){if(E.image.length!==6)return;let wt=Xt(D,E),Mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+et);let Ot=n.get(Mt);if(Mt.version!==Ot.__version||wt===!0){e.activeTexture(i.TEXTURE0+et);let Gt=Ce.getPrimaries(Ce.workingColorSpace),_t=E.colorSpace===ai?null:Ce.getPrimaries(E.colorSpace),yt=E.colorSpace===ai||Gt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let zt=E.isCompressedTexture||E.image[0].isCompressedTexture,te=E.image[0]&&E.image[0].isDataTexture,b=[];for(let Tt=0;Tt<6;Tt++)!zt&&!te?b[Tt]=v(E.image[Tt],!0,s.maxCubemapSize):b[Tt]=te?E.image[Tt].image:E.image[Tt],b[Tt]=Nt(E,b[Tt]);let F=b[0],$=r.convert(E.format,E.colorSpace),J=r.convert(E.type),ot=w(E.internalFormat,$,J,E.normalized,E.colorSpace),xt=E.isVideoTexture!==!0,Vt=Ot.__version===void 0||wt===!0,vt=Mt.dataReady,Dt=_(E,F);bt(i.TEXTURE_CUBE_MAP,E);let Ct;if(E.isDepthTexture){if(ot=g(E.format===Ji,E.type),Vt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,F.width,F.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ot,F.width,F.height,0,$,J,null)}else if(zt){xt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ot,F.width,F.height);for(let Tt=0;Tt<6;Tt++){Ct=b[Tt].mipmaps;for(let ne=0;ne<Ct.length;ne++){let Ee=Ct[ne];E.format!==mi?$!==null?xt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,Ee.width,Ee.height,$,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,ot,Ee.width,Ee.height,0,Ee.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,Ee.width,Ee.height,$,J,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,ot,Ee.width,Ee.height,0,$,J,Ee.data)}}}else{if(Ct=E.mipmaps,xt&&Vt){Ct.length>0&&Dt++;let Tt=jt(b[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ot,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(te){xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,b[Tt].width,b[Tt].height,$,J,b[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ot,b[Tt].width,b[Tt].height,0,$,J,b[Tt].data);for(let ne=0;ne<Ct.length;ne++){let Fe=Ct[ne].image[Tt].image;xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,Fe.width,Fe.height,$,J,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,ot,Fe.width,Fe.height,0,$,J,Fe.data)}}else{xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$,J,b[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ot,$,J,b[Tt]);for(let ne=0;ne<Ct.length;ne++){let Ee=Ct[ne];xt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,$,J,Ee.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,ot,$,J,Ee.image[Tt])}}}R(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ot.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function G(D,E,et,wt,Mt,Ot){let Gt=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),yt=w(et.internalFormat,Gt,_t,et.normalized,et.colorSpace),zt=n.get(E),te=n.get(et);if(te.__renderTarget=E,!zt.__hasExternalTextures){let b=Math.max(1,E.width>>Ot),F=Math.max(1,E.height>>Ot);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Ot,yt,b,F,E.depth,0,Gt,_t,null):e.texImage2D(Mt,Ot,yt,b,F,0,Gt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,Mt,te.__webglTexture,0,se(E)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,Mt,te.__webglTexture,Ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(D,E,et){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let wt=E.depthTexture,Mt=wt&&wt.isDepthTexture?wt.type:null,Ot=g(E.stencilBuffer,Mt),Gt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(E),Ot,E.width,E.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(E),Ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,D)}else{let wt=E.textures;for(let Mt=0;Mt<wt.length;Mt++){let Ot=wt[Mt],Gt=r.convert(Ot.format,Ot.colorSpace),_t=r.convert(Ot.type),yt=w(Ot.internalFormat,Gt,_t,Ot.normalized,Ot.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(E),yt,E.width,E.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(D,E,et){let wt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=n.get(E.depthTexture);Mt.__renderTarget=E;let Ot=wt?E.depthTexture.image[0]:E.depthTexture.image;(!Mt.__webglTexture||Ot.width!==E.width||Ot.height!==E.height)&&(Ot.width=E.width,Ot.height=E.height,E.depthTexture.needsUpdate=!0),wt?C(E.depthTexture,0):V(E.depthTexture,0);let Gt=Mt.__webglTexture,_t=se(E),yt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,zt=E.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,yt,Gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,zt,yt,Gt,0);else if(E.depthTexture.format===Ji)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,yt,Gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,zt,yt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(D){let E=n.get(D),et=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let wt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),wt){let Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,wt.removeEventListener("dispose",Mt)};wt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=wt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(et)for(let wt=0;wt<6;wt++)nt(E.__webglFramebuffer[wt],D,wt);else D.texture.mipmaps.length>0?nt(E.__webglFramebuffer[0],D,0):nt(E.__webglFramebuffer,D,0);else if(et){E.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[wt]),E.__webglDepthbuffer[wt]===void 0)E.__webglDepthbuffer[wt]=i.createRenderbuffer(),Q(E.__webglDepthbuffer[wt],D,!1);else{let Mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=E.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ot)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Q(E.__webglDepthbuffer,D,!1);else{let Mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(D,E,et){let wt=n.get(D);E!==void 0&&G(wt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&ft(D)}function At(D){let E=D.texture,et=n.get(D),wt=n.get(E);D.addEventListener("dispose",W),L(D);let Mt=D.textures,Ot=D.isWebGLCubeRenderTarget===!0,Gt=Mt.length>1;if(Gt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=E.version,a.memory.textures++),Ot){et.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps.length>0){et.__webglFramebuffer[_t]=[];for(let yt=0;yt<E.mipmaps.length;yt++)et.__webglFramebuffer[_t][yt]=i.createFramebuffer()}else et.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(E.mipmaps.length>0){et.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)et.__webglFramebuffer[_t]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let _t=0,yt=Mt.length;_t<yt;_t++){let zt=n.get(Mt[_t]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&dt(D)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let _t=0;_t<Mt.length;_t++){let yt=Mt[_t];et.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[_t]);let zt=r.convert(yt.format,yt.colorSpace),te=r.convert(yt.type),b=w(yt.internalFormat,zt,te,yt.normalized,yt.colorSpace,D.isXRRenderTarget===!0),F=se(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,b,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,et.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(et.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ot){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)G(et.__webglFramebuffer[_t][yt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else G(et.__webglFramebuffer[_t],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);R(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let _t=0,yt=Mt.length;_t<yt;_t++){let zt=Mt[_t],te=n.get(zt),b=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(b=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(b,te.__webglTexture),bt(b,zt),G(et.__webglFramebuffer,D,zt,i.COLOR_ATTACHMENT0+_t,b,0),R(zt)&&M(b)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_t=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,wt.__webglTexture),bt(_t,E),E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)G(et.__webglFramebuffer[yt],D,E,i.COLOR_ATTACHMENT0,_t,yt);else G(et.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,_t,0);R(E)?M(_t):E.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ft(D)}function H(D){let E=D.textures;for(let et=0,wt=E.length;et<wt;et++){let Mt=E[et];if(R(Mt)&&Mt.mipmapsAutoUpdate===!0){let Ot=P(D),Gt=n.get(Mt).__webglTexture;e.bindTexture(Ot,Gt),M(Ot),e.unbindTexture()}}}let Ut=[];function kt(D){if(D.samples>0){if(dt(D)===!1){let E=D.textures,et=D.width,wt=D.height,Mt=i.COLOR_BUFFER_BIT,Ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(D),_t=E.length>1;if(_t)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);let te=n.get(E[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,et,wt,0,0,et,wt,Mt,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+zt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ut.push(Ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[zt]);let te=n.get(E[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function se(D){return Math.min(s.maxSamples,D.samples)}function dt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Jt(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Nt(D,E){let et=D.colorSpace,wt=D.format,Mt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||et!==wa&&et!==ai&&(Ce.getTransfer(et)===Ge?(wt!==mi||Mt!==$n)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",et)),E}function jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=ut,this.getTextureUnits=St,this.setTextureUnits=gt,this.setTexture2D=V,this.setTexture2DArray=I,this.setTexture3D=B,this.setTextureCube=C,this.rebindTextures=pt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=G,this.useMultisampledRTT=dt,this.dispose=Z}function e1(i,t){function e(n,s=ai){let r,a=Ce.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xu)return i.BYTE;if(n===_u)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===Su)return i.RGB;if(n===mi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===fo||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Dc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===po||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function r1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Pu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),R=v.envMap,M=v.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a1(i,t,e,n){let s={},r={};function a(v,R){let M=R.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,R){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let P=R.program;n.updateUBOMapping(v,P);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let R=i.createBuffer(),M=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,P),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(v){let R=s[v.id],M=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,g=M.length;w<g;w++){let _=M[w];if(Array.isArray(_))for(let L=0,S=_.length;L<S;L++)h(_[L],w,L,P);else h(_,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,R,M,P){if(d(v,R,M,P)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let _=0;for(let L=0;L<g.length;L++){let S=g[L],O=y(S,!0);u(S,v.__data,_),_+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,R,M){typeof v=="number"||typeof v=="boolean"?R[M]=v:v.isMatrix3?(R[M]=v.elements[0],R[M+1]=v.elements[1],R[M+2]=v.elements[2],R[M+3]=0,R[M+4]=v.elements[3],R[M+5]=v.elements[4],R[M+6]=v.elements[5],R[M+7]=0,R[M+8]=v.elements[6],R[M+9]=v.elements[7],R[M+10]=v.elements[8],R[M+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-M),M):v.toArray(R,M)}function d(v,R,M,P){let w=v.value,g=R+"_"+M;if(Array.isArray(w)){P[g]===void 0&&(P[g]=[]);let _=P[g],L=!1;for(let S=0;S<w.length;S++)f(w[S],_,S)===!0&&(L=!0);return L}return f(w,P,g)}function f(v,R,M){if(R[M]===void 0)return typeof v=="number"||typeof v=="boolean"?R[M]=v:ArrayBuffer.isView(v)?R[M]=v.slice():R[M]=v.clone(),!0;{let P=R[M];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return R[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function x(v){let R=v.uniforms,M=0,P=16;for(let g=0,_=R.length;g<_;g++){let L=Array.isArray(R[g])?R[g]:[R[g]];for(let S=0,O=L.length;S<O;S++){let W=L[S],k=Array.isArray(W.value)?W.value:[W.value],Y=Array.isArray(R[g])||Array.isArray(W.value),Z=M;for(let K=0,it=k.length;K<it;K++){let rt=k[K],ut=y(rt,Y),St=M%P,gt=St%ut.boundary,Pt=St+gt;M+=gt,Pt!==0&&P-Pt<ut.storage&&(M+=P-Pt),K===0&&(Z=M),M+=ut.storage}let tt=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new tt((M-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}let w=M%P;return w>0&&(M+=P-w),v.__size=M,v.__cache={},this}function y(v,R){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):de("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let R=v.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function l1(){return Ki===null&&(Ki=new zr(o1,16,16,Ds,ri),Ki.name="DFG_LUT",Ki.minFilter=Vn,Ki.magFilter=Vn,Ki.wrapS=ci,Ki.wrapT=ci,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,Hg,kg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,yx,vx,Mx,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,y_,v_,M_,S_,b_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,H_,k_,G_,V_,W_,X_,q_,Y_,Z_,$_,J_,K_,j_,Q_,ty,Te,_o,Vc,ey,Ep,ny,Gu,Yt,ji,kc,sy,Wp,wp,hy,uy,Xp,qp,dy,fy,py,$r,wy,Yp,Zp,$p,Jp,Kp,jp,Tp,Ap,Rp,Cp,Pp,Vu,Wu,Xu,Hu,Zr,pv,mv,Dp,yv,Gc,wv,Av,Cv,Iv,Dv,Fv,Yu,Zu,Wv,Zv,$v,Jv,Kv,Gp,go,ku,n1,i1,$u,Ju,s1,Qp,o1,Ki,Xc,ds=ti(()=>{zu();zu();Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ANISOTROPY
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform float backgroundBlurriness;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,R_=`#if DEPTH_PACKING == 3200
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
}`,C_=`#define DISTANCE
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
}`,P_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,W_=`#define PHONG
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
}`,X_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,j_=`uniform vec3 color;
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
}`,Q_=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Sg,alphahash_pars_fragment:bg,alphamap_fragment:Eg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Pg,batching_vertex:Ig,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ng,iridescence_fragment:Ug,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:kg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Wg,common:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:Zg,emissivemap_fragment:$g,emissivemap_pars_fragment:Jg,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:tx,envmap_pars_fragment:ex,envmap_pars_vertex:nx,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:dx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:vx,lights_fragment_maps:Mx,lights_fragment_end:Sx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Rx,map_pars_fragment:Cx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Ux,morphnormal_vertex:Fx,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:zx,normal_fragment_maps:Hx,normal_pars_fragment:kx,normal_pars_vertex:Gx,normal_vertex:Vx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:Jx,premultiplied_alpha_fragment:Kx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:t_,roughnessmap_fragment:e_,roughnessmap_pars_fragment:n_,shadowmap_pars_fragment:i_,shadowmap_pars_vertex:s_,shadowmap_vertex:r_,shadowmask_pars_fragment:a_,skinbase_vertex:o_,skinning_pars_vertex:l_,skinning_vertex:c_,skinnormal_vertex:h_,specularmap_fragment:u_,specularmap_pars_fragment:d_,tonemapping_fragment:f_,tonemapping_pars_fragment:p_,transmission_fragment:m_,transmission_pars_fragment:g_,uv_pars_fragment:x_,uv_pars_vertex:__,uv_vertex:y_,worldpos_vertex:v_,background_vert:M_,background_frag:S_,backgroundCube_vert:b_,backgroundCube_frag:E_,cube_vert:w_,cube_frag:T_,depth_vert:A_,depth_frag:R_,distance_vert:C_,distance_frag:P_,equirect_vert:I_,equirect_frag:L_,linedashed_vert:D_,linedashed_frag:N_,meshbasic_vert:U_,meshbasic_frag:F_,meshlambert_vert:O_,meshlambert_frag:B_,meshmatcap_vert:z_,meshmatcap_frag:H_,meshnormal_vert:k_,meshnormal_frag:G_,meshphong_vert:V_,meshphong_frag:W_,meshphysical_vert:X_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:Z_,points_vert:$_,points_frag:J_,shadow_vert:K_,shadow_frag:j_,sprite_vert:Q_,sprite_frag:ty},_o=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:sr});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===ar&&(e.minFilter=Vn),new Wr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new qt(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ey=256,Ep=256,ny=512,Gu=class{constructor(t){this._cubeMapGenerator=new Vc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bc(6/r),16),ey),o=Math.min(2*a,Ep),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wc(a,!1,!1),n.texture.minFilter=Vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=iy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bc(s),Ep),ny);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Yt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Bn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Bn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Bn([Yt.points,Yt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Bn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Bn([Yt.common,Yt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Bn([Yt.sprite,Yt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:Bn([Yt.common,Yt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:Bn([Yt.lights,Yt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};kc={r:0,b:0,g:0},sy=new ge,Wp=new xe;Wp.set(-1,0,0,0,1,0,0,0,1);wp=256,hy=3,uy=20,Xp=256,qp=16,dy=3,fy=new X,py=new ee,$r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(py));let p=new Wr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,Bc(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ls?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-hy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=my(),this._integrationMaterial=gy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};wy={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};Yp=new Wn,Zp=new cs(1,1),$p=new Oa(1),Jp=new Ca,Kp=new Pl,jp=new Fa,Tp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qy(e.type)}},Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dv(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};pv=37297,mv=0;Dp=new xe;yv={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[ro]:"ACESFilmic",[fu]:"AgX",[pu]:"Neutral",[du]:"Custom"};Gc=new X;wv=/^[ \t]*#include +<([\w\d./]+)>/gm;Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Cv={[ir]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};Iv={[Ls]:"ENVMAP_MODE_REFRACTION"};Dv={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};Fv=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zu(t),e.set(t,n)),n}},Zu=class{constructor(t){this.id=Fv++,this.code=t,this.usedTimes=0}};Wv=0;Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,Jv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Kv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Gp=new ge,go=new X,ku=new X;n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",p=new $u,m={},v=e.getContextAttributes(),R=null,M=null,P=[],w=[],g=new It,_=null,L=null,S=new Rn;S.viewport=new De;let O=new Rn;O.viewport=new De;let W=[S,O],k=new Kl,Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let V=P[A];return V===void 0&&(V=new Or,P[A]=V),V.getTargetRaySpace()},this.getControllerGrip=function(A){let V=P[A];return V===void 0&&(V=new Or,P[A]=V),V.getGripSpace()},this.getHand=function(A){let V=P[A];return V===void 0&&(V=new Or,P[A]=V),V.getHandSpace()};function tt(A){let V=w.indexOf(A.inputSource);if(V===-1)return;let I=P[V];I!==void 0&&(I.update(A.inputSource,A.frame,c||a),I.dispatchEvent({type:A.type,data:A.inputSource}))}function K(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",it);for(let A=0;A<P.length;A++){let V=w[A];V!==null&&(w[A]=null,P[A].disconnect(V))}Y=null,Z=null,p.reset();for(let A in m)delete m[A];if(t.setRenderTarget(R),f=null,d=null,u=null,s=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),L!==null){let A=L.camera;A.fov=L.fov,A.zoom=L.zoom,A.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let I=null,B=null,C=null;v.depth&&(C=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=v.stencil?Ji:Xi,B=v.stencil?or:Bi);let U={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(U),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Xn(d.textureWidth,d.textureHeight,{format:mi,type:$n,depthTexture:new cs(d.textureWidth,d.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let I={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Xn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it(A){for(let V=0;V<A.removed.length;V++){let I=A.removed[V],B=w.indexOf(I);B>=0&&(w[B]=null,P[B].disconnect(I))}for(let V=0;V<A.added.length;V++){let I=A.added[V],B=w.indexOf(I);if(B===-1){for(let U=0;U<P.length;U++)if(U>=w.length){w.push(I),B=U;break}else if(w[U]===null){w[U]=I,B=U;break}if(B===-1)break}let C=P[B];C&&C.connect(I)}}function rt(A,V){V===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(V.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let V=A.near,I=A.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(I=p.depthFar)),k.near=O.near=S.near=V,k.far=O.far=S.far=I,(Y!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,Z=k.far),k.layers.mask=A.layers.mask|6,S.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let B=A.parent,C=k.cameras;rt(k,B);for(let U=0;U<C.length;U++)rt(C[U],B);k.projectionMatrix.copy(S.projectionMatrix),k.projectionMatrixInverse.copy(S.projectionMatrixInverse),L===null&&A.isPerspectiveCamera&&(L={camera:A,fov:A.fov,zoom:A.zoom}),ut(A,k,B)};function ut(A,V,I){I===null?A.matrix.copy(V.matrixWorld):(A.matrix.copy(I.matrixWorld),A.matrix.invert(),A.matrix.multiply(V.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(V.projectionMatrix),A.projectionMatrixInverse.copy(V.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Al*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(A){l=A,d!==null&&(d.fixedFoveation=A),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=A)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(A){return m[A]};let St=null;function gt(A,V){if(h=V.getViewerPose(c||a),x=V,h!==null){let I=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let B=!1;I.length!==k.cameras.length&&(k.cameras.length=0,B=!0);for(let ct=0;ct<I.length;ct++){let bt=I[ct],Xt=null;if(f!==null)Xt=f.getViewport(bt);else{let Et=u.getViewSubImage(d,bt);Xt=Et.viewport,ct===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let mt=W[ct];mt===void 0&&(mt=new Rn,mt.layers.enable(ct),mt.viewport=new De,W[ct]=mt),mt.matrix.fromArray(bt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(bt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),ct===0&&(k.matrix.copy(mt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),B===!0&&k.cameras.push(mt)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ct=u.getDepthInformation(I[0]);ct&&ct.isValid&&ct.texture&&p.init(ct,s.renderState)}if(C&&C.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ct=0;ct<I.length;ct++){let bt=I[ct].camera;if(bt){let Xt=m[bt];Xt||(Xt=new Ba,m[bt]=Xt);let mt=u.getCameraImage(bt);Xt.sourceTexture=mt}}}}for(let I=0;I<P.length;I++){let B=w[I],C=P[I];B!==null&&C!==void 0&&C.update(B,V,c||a)}St&&St(A,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}let Pt=new Vp;Pt.setAnimationLoop(gt),this.setAnimationLoop=function(A){St=A},this.dispose=function(){}}},s1=new ge,Qp=new xe;Qp.set(-1,0,0,0,1,0,0,0,1);o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;Xc=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,p=new Set([oc,ac,rc]),m=new Set([$n,Bi,Yr,or,nc,ic]),v=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,g=[],_=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,O=!1,W=null,k=null,Y=null,Z=null;this._outputColorSpace=hn;let tt=0,K=0,it=null,rt=-1,ut=null,St=new De,gt=new De,Pt=null,A=new ee(0),V=0,I=e.width,B=e.height,C=1,U=null,lt=null,ct=new De(0,0,I,B),bt=new De(0,0,I,B),Xt=!1,mt=new ws,Et=new Ll,N=!1,j=!1,G=new ge,Q=new X,nt=new De,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function At(){return it===null?C:1}let H=n;function Ut(T,q){return e.getContext(T,q)}let kt,se,dt,Jt,Nt,jt,D,E,et,wt,Mt,Ot,Gt,_t,yt,zt,te,b,F,$,J,ot,xt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),H===null){let q="webgl2";if(H=Ut(q,T),H===null)throw Ut(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),me("WebGLRenderer: "+T.message),T}function Vt(){kt=new yy(H),kt.init(),J=new e1(H,kt),se=new ly(H,kt,t,J),dt=new Qv(H,kt),se.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),k=H.createFramebuffer(),Y=H.createFramebuffer(),Z=H.createFramebuffer(),Jt=new Sy(H),Nt=new zv,jt=new t1(H,kt,dt,Nt,se,J,Jt),D=new _y(S),E=new Mg(H),ot=new ay(H,E),et=new vy(H,E,Jt,ot),wt=new Ey(H,et,E,ot,Jt),b=new by(H,se,jt),yt=new cy(Nt),Mt=new Bv(S,D,kt,se,ot,yt),Ot=new r1(S,Nt),Gt=new kv,_t=new Yv(kt),te=new ry(S,D,dt,wt,x,l),zt=new jv(S,wt,se),xt=new a1(H,Jt,se,dt),F=new oy(H,kt,Jt),$=new My(H,kt,Jt),Jt.programs=Mt.programs,S.capabilities=se,S.extensions=kt,S.properties=Nt,S.renderLists=Gt,S.shadowMap=zt,S.state=dt,S.info=Jt}y!==$n&&(L=new Ty(y,e.width,e.height,o,s,r));let vt=new Ju(S,H);this.xr=vt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(T){T===void 0||T===C||(C=T,this.setSize(I,B,!1))},this.getSize=function(T){return T.set(I,B)},this.setSize=function(T,q,ht=!0){if(vt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}I=T,B=q,e.width=Math.floor(T*C),e.height=Math.floor(q*C),ht===!0&&(e.style.width=T+"px",e.style.height=q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(I*C,B*C).floor()},this.setDrawingBufferSize=function(T,q,ht){I=T,B=q,C=ht,e.width=Math.floor(T*ht),e.height=Math.floor(q*ht),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(y===$n){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(St)},this.getViewport=function(T){return T.copy(ct)},this.setViewport=function(T,q,ht,st){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,q,ht,st),dt.viewport(St.copy(ct).multiplyScalar(At()).round())},this.getScissor=function(T){return T.copy(bt)},this.setScissor=function(T,q,ht,st){T.isVector4?bt.set(T.x,T.y,T.z,T.w):bt.set(T,q,ht,st),dt.scissor(gt.copy(bt).multiplyScalar(At()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){dt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){U=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,ht=!0){let st=0;if(T){let at=!1;if(it!==null){let Bt=it.texture.format;at=p.has(Bt)}if(at){let Bt=it.texture.type,ie=m.has(Bt),Ht=te.getClearColor(),Zt=te.getClearAlpha(),le=Ht.r,ue=Ht.g,Me=Ht.b;ie?(v[0]=le,v[1]=ue,v[2]=Me,v[3]=Zt,H.clearBufferuiv(H.COLOR,0,v)):(R[0]=le,R[1]=ue,R[2]=Me,R[3]=Zt,H.clearBufferiv(H.COLOR,0,R))}else st|=H.COLOR_BUFFER_BIT}q&&(st|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),W=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),te.dispose(),Gt.dispose(),_t.dispose(),jt.dispose(),Nt.dispose(),D.dispose(),wt.dispose(),et.dispose(),ot.dispose(),xt.dispose(),Mt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",rn),vt.removeEventListener("sessionend",Qe),cn.stop()};function Dt(T){T.preventDefault(),Ra("WebGLRenderer: Context Lost."),O=!0}function Ct(){Ra("WebGLRenderer: Context Restored."),O=!1;let T=Jt.autoReset,q=zt.enabled,ht=zt.autoUpdate,st=zt.needsUpdate,at=zt.type;Vt(),Jt.autoReset=T,zt.enabled=q,zt.autoUpdate=ht,zt.needsUpdate=st,zt.type=at}function Tt(T){me("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let q=T.target;q.removeEventListener("dispose",ne),Ee(q)}function Ee(T){Fe(T),Nt.remove(T)}function Fe(T){let q=Nt.get(T).programs;q!==void 0&&(q.forEach(function(ht){Mt.releaseProgram(ht)}),(T.isShaderMaterial||T.isNodeMaterial)&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,ht,st,at,Bt){q===null&&(q=ft);let ie=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ht=_s(T,q,ht,st,at);dt.setMaterial(st,ie);let Zt=ht.index,le=1;if(st.wireframe===!0){if(Zt=et.getWireframeAttribute(ht),Zt===void 0)return;le=2}let ue=ht.drawRange,Me=ht.attributes.position,re=ue.start*le,Se=(ue.start+ue.count)*le;Bt!==null&&(re=Math.max(re,Bt.start*le),Se=Math.min(Se,(Bt.start+Bt.count)*le)),Zt!==null?(re=Math.max(re,0),Se=Math.min(Se,Zt.count)):Me!=null&&(re=Math.max(re,0),Se=Math.min(Se,Me.count));let Je=Se-re;if(Je<0||Je===1/0)return;ot.setup(at,st,Ht,ht,Zt);let Ve,qe=F;if(Zt!==null&&(Ve=E.get(Zt),qe=$,qe.setIndex(Ve)),at.isMesh)st.wireframe===!0?(dt.setLineWidth(st.wireframeLinewidth*At()),qe.setMode(H.LINES)):qe.setMode(H.TRIANGLES);else if(at.isLine){let Dn=st.linewidth;Dn===void 0&&(Dn=1),dt.setLineWidth(Dn*At()),at.isLineSegments?qe.setMode(H.LINES):at.isLineLoop?qe.setMode(H.LINE_LOOP):qe.setMode(H.LINE_STRIP)}else at.isPoints?qe.setMode(H.POINTS):at.isSprite&&qe.setMode(H.TRIANGLES);if(at.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))qe.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Dn=at._multiDrawStarts,ae=at._multiDrawCounts,kn=at._multiDrawCount,ze=Zt?E.get(Zt).bytesPerElement:1,Vs=Nt.get(st).currentProgram.getUniforms();for(let Nn=0;Nn<kn;Nn++)Vs.setValue(H,"_gl_DrawID",Nn),qe.render(Dn[Nn]/ze,ae[Nn])}else if(at.isInstancedMesh)qe.renderInstances(re,Je,at.count);else if(ht.isInstancedBufferGeometry){let Dn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,ae=Math.min(ht.instanceCount,Dn);qe.renderInstances(re,Je,ae)}else qe.render(re,Je)};function ve(T,q,ht,st){W!==null&&T.isNodeMaterial&&W.setObject(st,T),N===!0&&yt.setState(T,ht,!1),T.transparent===!0&&T.side===Re&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Qn(T,q,st),T.side=Is,T.needsUpdate=!0,Qn(T,q,st),T.side=Re):Qn(T,q,st)}this.compile=function(T,q,ht=null){ht===null&&(ht=T),W!==null&&W.renderStart(T,q,ht),w=_t.get(ht),w.init(q),_.push(w),ht.traverseVisible(function(at){at.isLight&&at.layers.test(q.layers)&&(w.pushLight(at),at.castShadow&&w.pushShadow(at))}),T!==ht&&T.traverseVisible(function(at){at.isLight&&at.layers.test(q.layers)&&(w.pushLight(at),at.castShadow&&w.pushShadow(at))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),j=this.localClippingEnabled,N=yt.init(this.clippingPlanes,j),N===!0&&yt.setGlobalState(this.clippingPlanes,q),W!==null&&zt.render(w.state.shadowsArray,ht,q);let st=new Set;return T.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Bt=at.material;if(Bt)if(Array.isArray(Bt))for(let ie=0;ie<Bt.length;ie++){let Ht=Bt[ie];ve(Ht,ht,q,at),st.add(Ht)}else ve(Bt,ht,q,at),st.add(Bt)}),w=_.pop(),W!==null&&W.renderEnd(),st},this.compileAsync=function(T,q,ht=null){let st=this.compile(T,q,ht);return new Promise(at=>{function Bt(){if(st.forEach(function(ie){let Zt=Nt.get(ie).currentProgram;(Zt===void 0||Zt.isReady())&&st.delete(ie)}),st.size===0){at(T);return}setTimeout(Bt,10)}kt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ae=null;function Ie(T){Ae&&Ae(T)}function rn(){cn.stop()}function Qe(){cn.start()}let cn=new Vp;cn.setAnimationLoop(Ie),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(T){Ae=T,vt.setAnimationLoop(T),T===null?cn.stop():cn.start()},vt.addEventListener("sessionstart",rn),vt.addEventListener("sessionend",Qe),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(T,q);let ht=vt.enabled===!0&&vt.isPresenting===!0,st=L!==null&&(it===null||ht)&&L.begin(S,it);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(q),q=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,q,it),w=_t.get(T,_.length),w.init(q),w.state.textureUnits=jt.getTextureUnits(),_.push(w),G.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Et.setFromArrayCamera(q):mt.setFromProjectionMatrix(G,hi,q.reversedDepth),j=this.localClippingEnabled,N=yt.init(this.clippingPlanes,j),P=Gt.get(T,g.length),P.init(),g.push(P),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let ie=S.xr.getDepthSensingMesh();ie!==null&&Oe(ie,q,-1/0,S.sortObjects)}Oe(T,q,0,S.sortObjects),P.finish(),W!==null&&W.updateLights(w.state.lightsArray),S.sortObjects===!0&&P.sort(U,lt),pt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,pt&&te.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),N===!0&&yt.beginShadows();let at=w.state.shadowsArray;if(zt.render(at,T,q),N===!0&&yt.endShadows(),(st&&L.hasRenderPass())===!1){let ie=P.opaque,Ht=P.transmissive;if(w.setupLights(),q.isArrayCamera){let Zt=q.cameras;if(Ht.length>0)for(let le=0,ue=Zt.length;le<ue;le++){let Me=Zt[le];Ln(ie,Ht,T,Me)}pt&&te.render(T);for(let le=0,ue=Zt.length;le<ue;le++){let Me=Zt[le];fn(P,T,Me,Me.viewport)}}else Ht.length>0&&Ln(ie,Ht,T,q),pt&&te.render(T),fn(P,T,q)}it!==null&&K===0&&(jt.updateMultisampleRenderTarget(it),jt.updateRenderTargetMipmap(it)),st&&L.end(S),T.isScene===!0&&T.onAfterRender(S,T,q),ot.resetDefaultState(),rt=-1,ut=null,_.pop(),_.length>0?(w=_[_.length-1],jt.setTextureUnits(w.state.textureUnits),N===!0&&yt.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,W!==null&&W.renderEnd()};function Oe(T,q,ht,st){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)ht=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let ie=q.isArrayCamera?Et:mt;if(!T.frustumCulled||T.intersectsFrustum(ie)){st&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(G);let Ht=wt.update(T),Zt=T.material;Zt.visible&&P.push(T,Ht,Zt,ht,nt.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let ie=q.isArrayCamera?Et:mt;if(!T.frustumCulled||T.intersectsFrustum(ie)){let Ht=wt.update(T),Zt=T.material;if(st&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),nt.copy(Ht.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(G)),Array.isArray(Zt)){let le=Ht.groups;for(let ue=0,Me=le.length;ue<Me;ue++){let re=le[ue],Se=Zt[re.materialIndex];Se&&Se.visible&&P.push(T,Ht,Se,ht,nt.z,re,q)}}else Zt.visible&&P.push(T,Ht,Zt,ht,nt.z,null,q)}}}let Bt=T.children;for(let ie=0,Ht=Bt.length;ie<Ht;ie++)Oe(Bt[ie],q,ht,st)}function fn(T,q,ht,st){let{opaque:at,transmissive:Bt,transparent:ie}=T;w.setupLightsView(ht),N===!0&&yt.setGlobalState(S.clippingPlanes,ht),st&&dt.viewport(St.copy(st)),at.length>0&&$e(at,q,ht),Bt.length>0&&$e(Bt,q,ht),ie.length>0&&$e(ie,q,ht),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ln(T,q,ht,st){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[st.id]===void 0){let re=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[st.id]=new Xn(1,1,{generateMipmaps:!0,type:re?ri:$n,minFilter:ar,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Bt=w.state.transmissionRenderTarget[st.id],ie=st.viewport||St;Bt.setSize(ie.z*S.transmissionResolutionScale,ie.w*S.transmissionResolutionScale);let Ht=S.getRenderTarget(),Zt=S.getActiveCubeFace(),le=S.getActiveMipmapLevel();S.setRenderTarget(Bt),S.getClearColor(A),V=S.getClearAlpha(),V<1&&S.setClearColor(16777215,.5),S.clear(),pt&&te.render(ht);let ue=S.toneMapping;S.toneMapping=$i;let Me=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),w.setupLightsView(st),N===!0&&yt.setGlobalState(S.clippingPlanes,st),$e(T,ht,st),jt.updateMultisampleRenderTarget(Bt),jt.updateRenderTargetMipmap(Bt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Se=0,Je=q.length;Se<Je;Se++){let Ve=q[Se],{object:qe,geometry:Dn,material:ae,group:kn}=Ve;if(ae.side===Re&&qe.layers.test(st.layers)){let ze=ae.side;ae.side=gn,ae.needsUpdate=!0,Yn(qe,ht,st,Dn,ae,kn),ae.side=ze,ae.needsUpdate=!0,re=!0}}re===!0&&(jt.updateMultisampleRenderTarget(Bt),jt.updateRenderTargetMipmap(Bt))}S.setRenderTarget(Ht,Zt,le),S.setClearColor(A,V),Me!==void 0&&(st.viewport=Me),S.toneMapping=ue}function $e(T,q,ht){let st=q.isScene===!0?q.overrideMaterial:null;for(let at=0,Bt=T.length;at<Bt;at++){let ie=T[at],{object:Ht,geometry:Zt,group:le}=ie,ue=ie.material;ue.allowOverride===!0&&st!==null&&(ue=st),Ht.layers.test(ht.layers)&&Yn(Ht,q,ht,Zt,ue,le)}}function Yn(T,q,ht,st,at,Bt){W!==null&&at.isNodeMaterial&&W.setObject(T,at),T.onBeforeRender(S,q,ht,st,at,Bt),T.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),at.onBeforeRender(S,q,ht,st,T,Bt),at.transparent===!0&&at.side===Re&&at.forceSinglePass===!1?(at.side=gn,at.needsUpdate=!0,S.renderBufferDirect(ht,q,st,at,T,Bt),at.side=Is,at.needsUpdate=!0,S.renderBufferDirect(ht,q,st,at,T,Bt),at.side=Re):S.renderBufferDirect(ht,q,st,at,T,Bt),T.onAfterRender(S,q,ht,st,at,Bt)}function Hn(T){let q=0;for(let ht of T)ht.texture!==null&&q++;return q}function Qn(T,q,ht){q.isScene!==!0&&(q=ft);let st=Nt.get(T),at=w.state.lights,Bt=w.state.shadowsArray,ie=at.state.version,Ht=Mt.getParameters(T,at.state,Bt,q,ht,w.state.lightProbeGridArray),Zt=Mt.getProgramCacheKey(Ht),le=st.programs;st.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,st.fog=q.fog;let ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;st.envMap=D.get(T.envMap||st.environment,ue),st.envMapRotation=st.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,le===void 0&&(T.addEventListener("dispose",ne),le=new Map,st.programs=le,st.programVariants=new Map);let Me=le.get(Zt);if(Me!==void 0){if(st.currentProgram===Me&&st.lightsStateVersion===ie)return Ei(T,Ht),Me}else Ht.uniforms=Mt.getUniforms(T),W!==null&&T.isNodeMaterial&&W.build(T,ht,Ht),T.onBeforeCompile(Ht,S),Me=Mt.acquireProgram(Ht,Zt),le.set(Zt,Me),st.uniforms=Ht.uniforms;let re=st.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(re.clippingPlanes=yt.uniform),Ei(T,Ht),st.needsLights=gr(T),st.lightsStateVersion=ie,st.needsLights&&(re.ambientLightColor.value=at.state.ambient,re.sunLights.value=at.state.sun,re.sunLightShadows.value=at.state.sunShadow,re.directionalLights.value=at.state.directional,re.directionalLightShadows.value=at.state.directionalShadow,re.spotLights.value=at.state.spot,re.spotLightShadows.value=at.state.spotShadow,re.rectAreaLights.value=at.state.rectArea,re.ltc_1.value=at.state.rectAreaLTC1,re.ltc_2.value=at.state.rectAreaLTC2,re.pointLights.value=at.state.point,re.pointLightShadows.value=at.state.pointShadow,re.hemisphereLights.value=at.state.hemi,re.sunShadowMatrix.value=at.state.sunShadowMatrix,re.sunShadowCascade.value=at.state.sunShadowCascade,re.directionalShadowMatrix.value=at.state.directionalShadowMatrix,re.spotLightMatrix.value=at.state.spotLightMatrix,re.spotLightMap.value=at.state.spotLightMap,re.pointShadowMatrix.value=at.state.pointShadowMatrix),st.numLightProbeGrids=Hn(w.state.lightProbeGridArray),st.currentProgram=Me,st.uniformsList=null,Me}function xs(T,q,ht,st,at){let Bt=Nt.get(T),ie=Bt.currentProgram.id+","+st+","+at,Ht=Bt.programVariants.get(ie);return Ht===void 0?(Ht=Qn(T,q,ht),Bt.programVariants.set(ie,Ht)):(Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=st,Bt.toneMapping=at),Ht}function bi(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Zr.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Ei(T,q){let ht=Nt.get(T);ht.outputColorSpace=q.outputColorSpace,ht.batching=q.batching,ht.batchingColor=q.batchingColor,ht.instancing=q.instancing,ht.instancingColor=q.instancingColor,ht.instancingMorph=q.instancingMorph,ht.skinning=q.skinning,ht.morphTargets=q.morphTargets,ht.morphNormals=q.morphNormals,ht.morphColors=q.morphColors,ht.morphTargetsCount=q.morphTargetsCount,ht.numClippingPlanes=q.numClippingPlanes,ht.numIntersection=q.numClipIntersection,ht.vertexAlphas=q.vertexAlphas,ht.vertexTangents=q.vertexTangents,ht.toneMapping=q.toneMapping}function _s(T,q,ht,st,at){q.isScene!==!0&&(q=ft),jt.resetTextureUnits();let Bt=q.fog,ie=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?q.environment:null,Ht=it===null?S.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ce.workingColorSpace,Zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,le=D.get(st.envMap||ie,Zt),ue=st.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Me=!!ht.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!ht.morphAttributes.position,Se=!!ht.morphAttributes.normal,Je=!!ht.morphAttributes.color,Ve=$i;st.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ve=S.toneMapping);let qe=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Dn=qe!==void 0?qe.length:0,ae=Nt.get(st),kn=w.state.lights;if(N===!0&&(j===!0||T!==ut)){let Ke=T===ut&&st.id===rt;yt.setState(st,T,Ke)}let ze=!1,Vs=!1;st.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==kn.state.version||at.isBatchedMesh&&ae.batching===!1||!at.isBatchedMesh&&ae.batching===!0||at.isBatchedMesh&&ae.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ae.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ae.instancing===!1||!at.isInstancedMesh&&ae.instancing===!0||at.isSkinnedMesh&&ae.skinning===!1||!at.isSkinnedMesh&&ae.skinning===!0||at.isInstancedMesh&&ae.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ae.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ae.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ae.instancingMorph===!1&&at.morphTexture!==null||ae.envMap!==le||st.fog===!0&&ae.fog!==Bt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==yt.numPlanes||ae.numIntersection!==yt.numIntersection)||ae.vertexAlphas!==ue||ae.vertexTangents!==Me||ae.morphTargets!==re||ae.morphNormals!==Se||ae.morphColors!==Je||ae.morphTargetsCount!==Dn||ae.numLightProbeGrids!==Hn(w.state.lightProbeGridArray)?ze=!0:(ae.outputColorSpace!==Ht||ae.toneMapping!==Ve)&&(Vs=!0):(ze=!0,ae.__version=st.version);let Nn=ae.currentProgram;(ze===!0||Vs===!0)&&(Nn=Vs===!0?xs(st,q,at,Ht,Ve):Qn(st,q,at),W&&st.isNodeMaterial&&W.onUpdateProgram(st,Nn,ae));let Bo=!1,ys=!1,Ws=!1,Be=Nn.getUniforms(),wn=ae.uniforms;if(dt.useProgram(Nn.program)&&(Bo=!0,ys=!0,Ws=!0),st.id!==rt&&(rt=st.id,ys=!0),Bo||ut!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Be.setValue(H,"projectionMatrix",T.projectionMatrix),Be.setValue(H,"viewMatrix",T.matrixWorldInverse);let pn=Be.map.cameraPosition;pn!==void 0&&pn.setValue(H,Q.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Be.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Be.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),ut!==T&&(ut=T,ys=!0,Ws=!0)}if(ae.needsLights&&(kn.state.sunShadowMap.length>0&&Be.setValue(H,"sunShadowMap",kn.state.sunShadowMap,jt),kn.state.directionalShadowMap.length>0&&Be.setValue(H,"directionalShadowMap",kn.state.directionalShadowMap,jt),kn.state.spotShadowMap.length>0&&Be.setValue(H,"spotShadowMap",kn.state.spotShadowMap,jt),kn.state.pointShadowMap.length>0&&Be.setValue(H,"pointShadowMap",kn.state.pointShadowMap,jt)),at.isSkinnedMesh){Be.setOptional(H,at,"bindMatrix"),Be.setOptional(H,at,"bindMatrixInverse");let Ke=at.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Be.setValue(H,"boneTexture",Ke.boneTexture,jt))}at.isBatchedMesh&&(Be.setOptional(H,at,"batchingTexture"),Be.setValue(H,"batchingTexture",at._matricesTexture,jt),Be.setOptional(H,at,"batchingIdTexture"),Be.setValue(H,"batchingIdTexture",at._indirectTexture,jt),Be.setOptional(H,at,"batchingColorTexture"),at._colorsTexture!==null&&Be.setValue(H,"batchingColorTexture",at._colorsTexture,jt));let wi=ht.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&b.update(at,ht,Nn),(ys||ae.receiveShadow!==at.receiveShadow)&&(ae.receiveShadow=at.receiveShadow,Be.setValue(H,"receiveShadow",at.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=l1()),ys){if(Be.setValue(H,"toneMappingExposure",S.toneMappingExposure),ae.needsLights&&ks(wn,Ws),Bt&&st.fog===!0&&Ot.refreshFogUniforms(wn,Bt),Ot.refreshMaterialUniforms(wn,st,C,B,w.state.transmissionRenderTarget[T.id]),ae.needsLights&&ae.numLightProbeGrids>0){let Ke=M,pn=0;for(let ki of w.state.lightProbeGridArray)ki.texture!==null&&(Ke.textures[pn]=ki.texture,Ke.min[pn]=ki.boundingBox.min,Ke.max[pn]=ki.boundingBox.max,Ke.resolution[pn]=ki.resolution,Ke.intensity[pn]=ki.intensity,pn++);for(let ki in Ke)Ke[ki].length=pn;wn.probesSH.value=Ke.textures,wn.probesMin.value=Ke.min,wn.probesMax.value=Ke.max,wn.probesResolution.value=Ke.resolution,wn.probesIntensity.value=Ke.intensity}Zr.upload(H,bi(ae),wn,jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Zr.upload(H,bi(ae),wn,jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Be.setValue(H,"center",at.center),Be.setValue(H,"modelViewMatrix",at.modelViewMatrix),Be.setValue(H,"normalMatrix",at.normalMatrix),Be.setValue(H,"modelMatrix",at.matrixWorld),st.uniformsGroups!==void 0){let Ke=st.uniformsGroups;for(let pn=0,ki=Ke.length;pn<ki;pn++){let Bd=Ke[pn];xt.update(Bd,Nn),xt.bind(Bd,Nn)}}return Nn}function ks(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function gr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(T,q,ht){let st=Nt.get(T);st.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=q,Nt.get(T.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ht,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let ht=Nt.get(T);ht.__webglFramebuffer=q,ht.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,ht=0){it=T,tt=q,K=ht;let st=null,at=!1,Bt=!1;if(T){let Ht=Nt.get(T);if(Ht.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(H.FRAMEBUFFER,Ht.__webglFramebuffer),St.copy(T.viewport),gt.copy(T.scissor),Pt=T.scissorTest,dt.viewport(St),dt.scissor(gt),dt.setScissorTest(Pt),rt=-1;return}else if(Ht.__webglFramebuffer===void 0)jt.setupRenderTarget(T);else if(Ht.__hasExternalTextures)jt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ue=T.depthTexture;if(Ht.__boundDepthTexture!==ue){if(ue!==null&&Nt.has(ue)&&(T.width!==ue.image.width||T.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(T)}}let Zt=T.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Bt=!0);let le=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(le[q])?st=le[q][ht]:st=le[q],at=!0):T.samples>0&&jt.useMultisampledRTT(T)===!1?st=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(le)?st=le[ht]:st=le,St.copy(T.viewport),gt.copy(T.scissor),Pt=T.scissorTest}else St.copy(ct).multiplyScalar(C).round(),gt.copy(bt).multiplyScalar(C).round(),Pt=Xt;if(ht!==0&&(st=k),dt.bindFramebuffer(H.FRAMEBUFFER,st)&&dt.drawBuffers(T,st),dt.viewport(St),dt.scissor(gt),dt.setScissorTest(Pt),at){let Ht=Nt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ht.__webglTexture,ht)}else if(Bt){let Ht=q;for(let Zt=0;Zt<T.textures.length;Zt++){let le=Nt.get(T.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,le.__webglTexture,ht,Ht)}}else if(T!==null&&ht!==0){let Ht=Nt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,ht)}rt=-1};function Gs(T){let q=Nt.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=se.textureFormatReadable(T.format),q.__typeReadable=se.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,ht,st,at,Bt,ie,Ht=0){if(!(T&&T.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ie!==void 0&&(Zt=Zt[ie]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let le=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Zt);try{let ue=T.textures[Ht],Me=ue.format,re=ue.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht);let Se=Gs(ue);if(Se.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-st&&ht>=0&&ht<=T.height-at&&H.readPixels(q,ht,st,at,J.convert(Me),J.convert(re),Bt)}finally{dt.bindFramebuffer(H.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(T,q,ht,st,at,Bt,ie,Ht=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ie!==void 0&&(Zt=Zt[ie]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(q>=0&&q<=T.width-st&&ht>=0&&ht<=T.height-at){let le=dt.getBoundFramebuffer(H.READ_FRAMEBUFFER);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Zt);let ue=T.textures[Ht],Me=ue.format,re=ue.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht);let Se=Gs(ue);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Je),H.bufferData(H.PIXEL_PACK_BUFFER,Bt.byteLength,H.STREAM_READ),H.readPixels(q,ht,st,at,J.convert(Me),J.convert(re),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(H.READ_FRAMEBUFFER,le);let Ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await up(H,Ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Je),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Bt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Je),H.deleteSync(Ve),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,ht=0){let st=Math.pow(2,-ht),at=Math.floor(T.image.width*st),Bt=Math.floor(T.image.height*st),ie=q!==null?q.x:0,Ht=q!==null?q.y:0;jt.setTexture2D(T,0),dt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ht,0,0,ie,Ht,at,Bt),dt.unbindTexture()},this.copyTextureToTexture=function(T,q,ht=null,st=null,at=0,Bt=0){let ie,Ht,Zt,le,ue,Me,re,Se,Je,Ve=T.isCompressedTexture?T.mipmaps[Bt]:T.image;if(ht!==null)ie=ht.max.x-ht.min.x,Ht=ht.max.y-ht.min.y,Zt=ht.isBox3?ht.max.z-ht.min.z:1,le=ht.min.x,ue=ht.min.y,Me=ht.isBox3?ht.min.z:0;else{let Be=Math.pow(2,-at);ie=Math.floor(T.width*Be),Ht=Math.floor(T.height*Be),T.isDataArrayTexture?Zt=Ve.depth:T.isData3DTexture?Zt=Math.floor(Ve.depth*Be):Zt=1,le=0,ue=0,Me=0}st!==null?(re=st.x,Se=st.y,Je=st.z):(re=0,Se=0,Je=0);let qe=J.convert(q.format),Dn=J.convert(q.type),ae;q.isData3DTexture?(jt.setTexture3D(q,0),ae=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(jt.setTexture2DArray(q,0),ae=H.TEXTURE_2D_ARRAY):(jt.setTexture2D(q,0),ae=H.TEXTURE_2D),dt.activeTexture(H.TEXTURE0),dt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),dt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),dt.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);let kn=dt.getParameter(H.UNPACK_ROW_LENGTH),ze=dt.getParameter(H.UNPACK_IMAGE_HEIGHT),Vs=dt.getParameter(H.UNPACK_SKIP_PIXELS),Nn=dt.getParameter(H.UNPACK_SKIP_ROWS),Bo=dt.getParameter(H.UNPACK_SKIP_IMAGES);dt.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,le),dt.pixelStorei(H.UNPACK_SKIP_ROWS,ue),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let ys=T.isDataArrayTexture||T.isData3DTexture,Ws=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let Be=Nt.get(T),wn=Nt.get(q),wi=Nt.get(Be.__renderTarget),Ke=Nt.get(wn.__renderTarget);dt.bindFramebuffer(H.READ_FRAMEBUFFER,wi.__webglFramebuffer),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let pn=0;pn<Zt;pn++)ys&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,at,Me+pn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.get(q).__webglTexture,Bt,Je+pn)),H.blitFramebuffer(le,ue,le+ie,ue+Ht,re,Se,re+ie,Se+Ht,H.DEPTH_BUFFER_BIT,H.NEAREST);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(at!==0||T.isRenderTargetTexture||Nt.has(T)){let Be=Nt.get(T),wn=Nt.get(q);dt.bindFramebuffer(H.READ_FRAMEBUFFER,Y),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Z);for(let wi=0;wi<Zt;wi++)ys?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.__webglTexture,at,Me+wi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,at),Ws?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Bt,Je+wi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Bt),at!==0?H.blitFramebuffer(le,ue,le+ie,ue+Ht,re,Se,re+ie,Se+Ht,H.COLOR_BUFFER_BIT,H.NEAREST):Ws?H.copyTexSubImage3D(ae,Bt,re,Se,Je+wi,le,ue,ie,Ht):H.copyTexSubImage2D(ae,Bt,re,Se,le,ue,ie,Ht);dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ws?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(ae,Bt,re,Se,Je,ie,Ht,Zt,qe,Dn,Ve.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(ae,Bt,re,Se,Je,Ve.width,Ve.height,Zt,qe,Ve.data):H.texSubImage3D(ae,Bt,re,Se,Je,ie,Ht,Zt,qe,Dn,Ve):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Bt,re,Se,ie,Ht,qe,Dn,Ve.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Bt,re,Se,Ve.width,Ve.height,qe,Ve.data):H.texSubImage2D(H.TEXTURE_2D,Bt,re,Se,ie,Ht,qe,Dn,Ve);dt.pixelStorei(H.UNPACK_ROW_LENGTH,kn),dt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze),dt.pixelStorei(H.UNPACK_SKIP_PIXELS,Vs),dt.pixelStorei(H.UNPACK_SKIP_ROWS,Nn),dt.pixelStorei(H.UNPACK_SKIP_IMAGES,Bo),Bt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(ae),dt.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?jt.setTextureCube(T,0):T.isData3DTexture?jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?jt.setTexture2DArray(T,0):jt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){tt=0,K=0,it=null,dt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}});function Qr(i){return new $a({color:0,emissive:16777215,emissiveIntensity:i})}var Zc,tm=ti(()=>{ds();Zc=class extends Js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Tn;t.deleteAttribute("uv");let e=new sn({side:gn}),n=new sn,s=new to(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Zn(t,n,6),o=new an;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new qt(t,Qr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new qt(t,Qr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new qt(t,Qr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new qt(t,Qr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new qt(t,Qr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new qt(t,Qr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Kn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ta(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function Qi(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,d)=>ta(n+h,s+u,r+d);return Ft(Ft(Ft(c(0,0,0),c(1,0,0),a),Ft(c(0,1,0),c(1,1,0),a),o),Ft(Ft(c(0,0,1),c(1,0,1),a),Ft(c(0,1,1),c(1,1,1),a),o),l)}function yn(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function ea(i,t,e,n){let s=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let p=0;p<o;p++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+p*n);let h=(p,m,v)=>p+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),d=[],f=[],x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<o-1;p++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let R=[],M=0;for(let L=0;L<8;L++){let S=l[h(v+(L&1),m+(L>>1&1),p+(L>>2))];R.push(S),S<0&&(M|=1<<L)}if(M===0||M===255)continue;let P=0,w=0,g=0,_=0;for(let[L,S]of x){if(R[L]<0==R[S]<0)continue;let O=R[L]/(R[L]-R[S]);P+=Ft(L&1,S&1,O),w+=Ft(L>>1&1,S>>1&1,O),g+=Ft(L>>2,S>>2,O),_++}u[h(v,m,p)]=d.length/3,d.push(t[0]+(v+P/_)*n,t[1]+(m+w/_)*n,t[2]+(p+g/_)*n)}let y=(p,m,v,R,M)=>{p<0||m<0||v<0||R<0||(M?f.push(p,m,v,p,v,R):f.push(p,v,m,p,R,v))};for(let p=1;p<o-1;p++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let R=l[h(v,m,p)]<0;R!==l[h(v+1,m,p)]<0&&y(u[h(v,m-1,p-1)],u[h(v,m,p-1)],u[h(v,m,p)],u[h(v,m-1,p)],R),R!==l[h(v,m+1,p)]<0&&y(u[h(v-1,m,p-1)],u[h(v-1,m,p)],u[h(v,m,p)],u[h(v,m,p-1)],R),R!==l[h(v,m,p+1)]<0&&y(u[h(v-1,m-1,p)],u[h(v,m-1,p)],u[h(v,m,p)],u[h(v-1,m,p)],R)}return{P:new Float32Array(d),I:new Uint32Array(f)}}var oe,Ft,Lt,un,_e,Ns=ti(()=>{oe=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Lt=(i,t,e)=>{let n=oe((e-i)/(t-i));return n*n*(3-2*n)},un=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n));_e=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)]});function em(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],d=s-o,f=e-r[1],x=n-r[2],y=oe((d*c+f*h+x*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(d-c*y,f-h*y,x-u*y)-Ft(i.ra,i.rb,y)}function ju(i){return(t,e,n)=>{let s=9;for(let r of i){let a=em(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function hr(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function Mo(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=em(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let d=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,d))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function im(i,t,e){let n=$c(Ku,i),s=$c(Ku,Math.min(1,i+.02)),r=$c(Ku,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,x)=>f-a[x]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=$c(c1,i)*t,d=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*d)*e,n[1]+h[1]*u+l[1]*d,n[2]+h[2]*u+l[2]*d],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var Jc,gi,xi,zi,cr,on,yo,vo,Kc,Qu,nm,jc,Ku,c1,$c,Qc=ti(()=>{Ns();Jc=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],gi=Object.fromEntries(Jc.map((i,t)=>[i[0],t])),xi=Object.fromEntries(Jc.map(i=>[i[0],[i[2],i[3],i[4]]])),zi=[.272,4.05,2.045],cr=[0,3.73,2.6],on=(i,t,e,n,s,r={})=>({bone:gi[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),yo=[on("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),on("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),on("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),on("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),on("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),on("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),on("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),on("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),on("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),on("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),on("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),on("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];yo.push(on("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),on("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),on("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),on("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),on("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),on("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),on("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),on("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),on("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}vo=[on("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];Kc=yo.filter(i=>i.g==="t"),Qu=ju(yo),nm=ju(vo),jc=ju([...Kc]);Ku=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],c1=[.17,.24,.27,.25,.17,.05],$c=(i,t)=>{let e=i.length-1,n=oe(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=d=>i[oe(d,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(d,f,x,y)=>.5*(2*f+(x-d)*r+(2*d-5*f+4*x-y)*r*r+(3*f-d-3*x+y)*r*r*r);return Array.isArray(o)?o.map((d,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function nd(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Lt(.24,.46,n)*(1-.25*Lt(.7,1.1,e)),a=Math.min(s,e+1-.42*oe(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*oe(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*oe(2.7-t),r(.6));return[a,o,l]}function ed(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=Qi(i*3+9,t*3,e*3),c=Qi(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:gt,v:Pt,inner:A,t:V,w:I}=r,B=Math.abs(Pt),C=Lt(.62,1,gt),U=Lt(.62,1,B);return h={dark:ye.char,light:ye.silver,mix:oe(.16+.25*l+.35*U+.25*C),len:.17+.07*U+.045*C,dir:[V[0]+I[0]*Pt*.7,V[1]+I[1]*Pt*.7-.25,V[2]+I[2]*Pt*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:_e(ye.silver,ye.cream,.35*C+.4*U),tipm:.25+.35*Math.max(C,U)},A&&(h.light=ye.cream,h.mix=.55,h.len*=.8,h.dens=1.7),gt<.14&&(h.len*=.6+2.5*gt),h}if(s==="jaw"){let gt=Lt(1.9,2.35,e);h={dark:ye.tan,light:ye.white,mix:.55+.35*l,len:.155+.045*gt,dir:[o*.28*a*4,-1,.1+.25*gt],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ye.cream,tipm:.4};let Pt=Lt(3.38,3.52,t)*Lt(2,2.35,e);h.dark=_e(h.dark,ye.rust,.55*Pt),h.light=_e(h.light,ye.peach,.45*Pt),n[1]>.45&&(h.dens=0);let A=Lt(2.28,2.42,e)*Lt(.24,.12,a)*Lt(3.28,3.4,t);return h.len*=1-.66*A,h.lift*=1-.6*A,h.dir=_e(h.dir,[o*a*3,-1,0],A),h}let u=Lt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),d=Lt(2.15,1.35,t),f=Lt(.5,.15,t),x=Lt(-.35,-.8,n[1])*Lt(1.35,1.75,t)*Lt(.7,.2,a),y=e>-.4,p={dark:_e(ye.ink,ye.umber,.45),light:_e(ye.grey,ye.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ye.silver,tipm:.22},m=Lt(.55,1,e)*Lt(3.5,2.3,t);e>.55&&(p.dir=[i*.5,-1,-.35*(1-m)],p.len=.25,p.mix+=.1*m);{let gt=Lt(2.8,1.9,t);p.mix+=.18*gt,p.dark=_e(p.dark,ye.brown,.6*gt)}let v={dark:_e(ye.tan,ye.peach,f*.6+.25*l),light:_e(ye.cream,ye.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(y?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ye.cream,tipm:.35},R=oe(d*1+(l-.5)*.35*Lt(0,.5,d)*Lt(1,.5,d)),M=(gt,Pt,A)=>({...Pt,dark:_e(gt.dark,Pt.dark,A),light:_e(gt.light,Pt.light,A),mix:Ft(gt.mix,Pt.mix,A),len:Ft(gt.len,Pt.len,A),dir:_i(_e(_i(gt.dir),_i(Pt.dir),A)),lift:Ft(gt.lift,Pt.lift,A),amp:Ft(gt.amp,Pt.amp,A),freq:Ft(gt.freq,Pt.freq,A),dens:Ft(gt.dens,Pt.dens,A),clump:A<.5?gt.clump:Pt.clump,cl:Ft(gt.cl,Pt.cl,A),wid:Ft(gt.wid,Pt.wid,A),tipc:_e(gt.tipc,Pt.tipc,A),tipm:Ft(gt.tipm,Pt.tipm,A)});if(h=R<=0?p:M(p,v,R),x>0&&(h={...h,dark:_e(h.dark,_e(ye.umber,ye.pink,.35),x*.6),len:h.len*(1-.35*x),dens:h.dens*(1-.4*x)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let P=a-zi[0],w=t-zi[1],g=e-zi[2],_=Math.hypot(P,w,g),L=Lt(1.55,1.95,e),S={dark:ye.char,light:ye.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ye.silver,tipm:.35},O=Lt(.3,.5,a)*Lt(4.35,4.05,t);S.dir=_i(_e(S.dir,[o*.35,-1,-.12],O)),S.len=Ft(S.len,.25,O);let W=oe(Math.max(Lt(.36,.17,Math.hypot(P*.85,(w+.03)*1.15,g*.7)),Lt(.26,.12,a)*Lt(4.34,4.2,t)*L*Lt(3.7,3.8,t),.8*Lt(3.86,3.96,t)*Lt(4.2,4.08,t)*Lt(.75,.45,a)*L));S.dark=_e(S.dark,ye.ink,W),S.light=_e(S.light,_e(ye.char,ye.grey,.25),W),S.mix=Ft(S.mix,.3+.3*c,W),S.tipm*=1-.75*W,W>.3&&(S.dir=_i(_e(S.dir,[o*Ft(.1,.95,Lt(.2,.42,a)),Ft(.3,-.45,Lt(.2,.42,a)),-.35],W)),S.len=Ft(S.len,.18,W),S.lift=Ft(S.lift,.42,W));let k=Lt(2.12,2.36,e)*Lt(.24,.1,a)*Lt(3.78,3.88,t);k>0&&(S.dir=_i(_e(S.dir,[o*.85,.32,-.25],k)),S.dark=_e(S.dark,ye.umber,k),S.light=_e(S.light,_e(ye.char,ye.brown,.5),k),S.len=Ft(S.len,.15,k));let Y=t-(4.265+.07*Lt(.1,.45,a)),Z=oe(1.25*td(Y,.02,.08)*Lt(.055,.13,a)*Lt(.6,.42,a)*Lt(1.68,1.86,e));S.dark=_e(S.dark,_e(ye.grey,ye.tan,.6),Z),S.light=_e(S.light,_e(ye.silver,ye.cream,.7),Z),S.mix=Ft(S.mix,.36+.4*c,Z),S.tipc=_e(S.tipc,ye.cream,Z),Z>.15&&(S.dir=_i(_e(S.dir,[o*(.55+.9*a),.75-.6*Lt(.25,.55,a),.25],Z)),S.len=Ft(S.len,.25,Z),S.lift=Ft(S.lift,.5,Z),S.dens*=1+.5*Z);let tt=.55*td(a,.2,.13)*Lt(4.28,4.4,t)*Lt(1.45,1.8,e);S.dark=_e(S.dark,ye.grey,tt),S.light=_e(S.light,ye.cream,tt);let K=3.8-.08*Lt(.32,.12,a)-.02*Lt(.28,.6,a)-.02*Lt(2.2,2.45,e),it=Lt(K+.045,K-.05,t+(c-.5)*.1)*Lt(1.38,1.72,e);if(S.dark=_e(S.dark,_e(ye.tan,ye.cream,.35),it),S.light=_e(S.light,ye.white,it),S.mix=Ft(S.mix,.36+.4*l,it),S.tipc=_e(S.tipc,ye.cream,it),it>0){let gt=Lt(2.02,2.3,e);S.dir=_i(_e(S.dir,[o*(.18+.42*gt),-1,.02+.18*gt],it)),S.len=Ft(S.len,.215,it),S.lift=Ft(S.lift,.4,it),S.amp=Ft(S.amp,.03,it)}let rt=oe(1*td(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*.9),0,.2))*(.6+.6*c);S.dark=_e(S.dark,ye.rust,oe(rt)),S.light=_e(S.light,_e(ye.rust,ye.peach,.6),oe(rt*.9)),S.tipm*=1-.7*oe(rt);let ut=Lt(2.12,2.32,e)*Lt(.26,.12,a)*Lt(3.74,3.6,t);S.dir=_i(_e(S.dir,[o*(1.15+1.2*a),-1,.08],ut)),S.len*=1-.5*ut*Lt(.17,.05,a),S.lift=Ft(S.lift,.3,ut),S.dens*=1+.9*ut,S.wid=Ft(S.wid,.4,ut),ut>.4&&(S.clump=.06,S.cl=.35);let St=Math.hypot(i/1.25,t-cr[1],e-cr[2]);if(S.len*=Ft(.22,1,Lt(.12,.26,_))*(1-.55*Lt(.02,.1,w)*Lt(.3,.2,w)*Lt(.22,.1,Math.abs(P))*Lt(1.8,1.95,e))*Ft(Ft(.35,.62,ut),1,Lt(.17,.34,St)),(_<.115||St<.118)&&(S.dens=0),_<.34){let gt=Lt(.34,.18,_);S.dir=_i(_e(S.dir,[o*P/_,w/_,-.2],gt))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(S.dens=0),u>=1?S:M(h,S,u)}function sm(){let i=[],t=(e,n,s,r,a,o)=>{let l=ea(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),d=new Float32Array(c*4);for(let f=0;f<c;f++){let x=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(hr(e,...x),f*3);let y=Mo(n,...x);u.set(y.i,f*4),d.set(y.w,f*4)}i.push({...l,N:h,SI:u,SW:d,kind:o})};t(Qu,yo,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(nm,vo,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=gi[e>0?"earL":"earR"],d=gi[e>0?"earL2":"earR2"];for(let y of[1,-1])for(let p=0;p<=16;p++)for(let m=0;m<=10;m++){let v=p/16,R=m/10*2-1,M=im(v,R,e),P=y*.022*(1-R*R*.8);r.push(...M.p.map((L,S)=>L+M.n[S]*P)),a.push(...M.n.map(L=>L*y)),o.push({u:v,v:R,inner:y<0,t:M.t,w:M.w});let w=gi.head,g=Lt(0,.16,v),_=Lt(.32,.62,v);l.push(w,u,d,0),c.push(1-g,g*(1-_),g*_,0)}let f=11,x=17*f;for(let y=0;y<2;y++)for(let p=0;p<16;p++)for(let m=0;m<10;m++){let v=y*x+p*f+m;y===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}function rm(i,t,e=7){let n=Kn(e),s=[],r=0;for(let d of i){let{P:f,I:x,N:y}=d;d.dens=new Float32Array(f.length/3),d.ao=new Float32Array(f.length/3);for(let p=0;p<d.dens.length;p++){let m=[f[p*3],f[p*3+1],f[p*3+2]],v=[y[p*3],y[p*3+1],y[p*3+2]];d.dens[p]=ed(...m,v,d.kind,d.X&&d.X[p]).dens,d.ao[p]=d.kind==="ear"?d.X[p].inner?.9:1:u1(m,v)}for(let p=0;p<x.length;p+=3){let m=x[p]*3,v=x[p+1]*3,R=x[p+2]*3,M=[f[v]-f[m],f[v+1]-f[m+1],f[v+2]-f[m+2]],P=[f[R]-f[m],f[R+1]-f[m+1],f[R+2]-f[m+2]],w=.5*Math.hypot(M[1]*P[2]-M[2]*P[1],M[2]*P[0]-M[0]*P[2],M[0]*P[1]-M[1]*P[0]),g=(d.dens[x[p]]+d.dens[x[p+1]]+d.dens[x[p+2]])/3;r+=w*g,s.push([r,d,p])}}let a=new Float32Array(t*12),o=new Uint8Array(t*8),l=new Int8Array(t*4),c=new Uint8Array(t*8),h=0,u=0;for(;h<t&&u++<t*2;){let d=n()*r,f=0,x=s.length-1;for(;f<x;){let dt=f+x>>1;s[dt][0]<d?f=dt+1:x=dt}let[,y,p]=s[f],m=y.I[p],v=y.I[p+1],R=y.I[p+2],M=n(),P=n();M+P>1&&(M=1-M,P=1-P);let w=1-M-P,g=(dt,Jt,Nt)=>dt[m*Jt+Nt]*w+dt[v*Jt+Nt]*M+dt[R*Jt+Nt]*P,_=[g(y.P,3,0),g(y.P,3,1),g(y.P,3,2)],L=_i([g(y.N,3,0),g(y.N,3,1),g(y.N,3,2)]),S=y.X&&{u:y.X[m].u*w+y.X[v].u*M+y.X[R].u*P,v:y.X[m].v*w+y.X[v].v*M+y.X[R].v*P,inner:y.X[m].inner,t:y.X[m].t,w:y.X[m].w},O=ed(..._,L,y.kind,S);if(O.dens<=0)continue;let W=O.clump,k=Math.floor(_[0]/W),Y=Math.floor(_[1]/W),Z=Math.floor(_[2]/W),tt=9,K=_,it=.5;for(let dt=-1;dt<2;dt++)for(let Jt=-1;Jt<2;Jt++)for(let Nt=-1;Nt<2;Nt++){let jt=k+dt,D=Y+Jt,E=Z+Nt,et=[(jt+ta(jt,D,E))*W,(D+ta(jt+71,D,E))*W,(E+ta(jt,D+37,E))*W],wt=(et[0]-_[0])**2+(et[1]-_[1])**2+(et[2]-_[2])**2;wt<tt&&(tt=wt,K=et,it=ta(jt+5,D+11,E+3))}let rt=it*7.13%1,ut=it*13.7%1,St=it*29.3%1,gt=O.dir,Pt=gt[0]*L[0]+gt[1]*L[1]+gt[2]*L[2];{let dt=Math.hypot(...gt);gt=gt.map((Nt,jt)=>(Nt-L[jt]*Math.min(Pt,0))/dt);let Jt=Math.hypot(...gt);Jt<.35&&(gt=gt.map(Nt=>Nt/(Jt+1e-6)*.35))}let A=[L[1]*gt[2]-L[2]*gt[1],L[2]*gt[0]-L[0]*gt[2],L[0]*gt[1]-L[1]*gt[0]],V=(rt-.5)*(y.kind==="body"&&_[1]<3.4?.72:.9)+(n()-.5)*.38,I=Math.cos(V),B=Math.sin(V);gt=[0,1,2].map(dt=>gt[dt]*I+A[dt]*B);let C=n()<.05,U=oe(O.lift+(ut-.5)*.3+(n()-.5)*.22+(C?.25:0),.08,1),lt=O.len*(.72+.35*St+.3*n())*(C?1.2:1),ct=Math.sqrt(1-U*U*.8),bt=C?.15:O.cl*(.75+.4*n()),Xt=[0,1,2].map(dt=>K[dt]-_[dt]),mt=Xt[0]*L[0]+Xt[1]*L[1]+Xt[2]*L[2];Xt=Xt.map((dt,Jt)=>dt-L[Jt]*mt);let Et=[0,1,2].map(dt=>(L[dt]*(U*.75+.18)+gt[dt]*.3)*lt),N=[0,1,2].map(dt=>(gt[dt]*ct+L[dt]*U*.62)*lt+Xt[dt]*bt),j=oe(O.mix+(it-.5)*(y.kind==="body"&&_[1]<3.4?.26:.42)+(n()-.5)*.66),G=.86+.28*n(),Q=_e(O.dark,O.light,Lt(.15,.85,j)).map(dt=>dt*G),nt=_e(Q,O.tipc,O.tipm*(.3+.9*n())*(j>.25?1:.45));a.set([_[0],_[1],_[2],n()],h*12),a.set([...Et,.0062*O.wid*(.75+.5*n())],h*12+4),a.set([...N,O.amp*(.6+.7*ut)],h*12+8);let ft=dt=>Math.round(255*Math.sqrt(oe(dt)));o.set([...Q.map(ft),Math.round(255*oe(g(y.ao,1,0)*(1.05-.55*Math.sqrt(tt)/W))),...nt.map(ft),Math.round(255*((it*5.3+n()*.1)%1))],h*8);let pt=y.kind==="body"?jc(..._):9,At=0;pt<.1&&nd(..._).forEach((dt,Jt)=>{dt>0&&(At|=1<<Jt)}),y.kind==="body"&&h1(..._)>0&&_[2]>-2.05&&(At|=4);let H=S&&S.inner?_i([L[0]+Math.sign(_[0])*.9,L[1]+.9,L[2]*.4]):L;l.set([...H.map(dt=>Math.round(dt*127)),At],h*4);let Ut=new Map;for(let[dt,Jt]of[[m,w],[v,M],[R,P]])for(let Nt=0;Nt<4;Nt++){let jt=y.SW[dt*4+Nt]*Jt;jt>0&&Ut.set(y.SI[dt*4+Nt],(Ut.get(y.SI[dt*4+Nt])||0)+jt)}let kt=[...Ut].sort((dt,Jt)=>Jt[1]-dt[1]).slice(0,4),se=kt.reduce((dt,Jt)=>dt+Jt[1],0);kt.forEach(([dt,Jt],Nt)=>{c[h*8+Nt]=dt,c[h*8+4+Nt]=Math.round(255*Jt/se)}),a[h*12+3]=a[h*12+3]*.999+Math.round(O.freq*4),h++}return{F:a,K:o,NN:l,BB:c,count:h,cut:new Uint8Array(t).fill(255)}}function am(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=ed(...s,r,i.kind,i.X&&i.X[n]),o=_e(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=yn(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=yn(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=yn(2757911)),s[1]<.12&&r[1]<-.5&&(o=yn(1709588)),Math.hypot(Math.abs(s[0])-zi[0],s[1]-zi[1],s[2]-zi[2])<.17&&(o=yn(854538)),Math.hypot(s[0]/1.3,s[1]-cr[1]+.03,s[2]-cr[2])<.2&&(o=yn(1839888)),e.set(o,n*3)}return e}var ye,_i,td,h1,u1,id=ti(()=>{Ns();Qc();ye={ink:yn(2762277),char:yn(4538430),grey:yn(8025458),silver:yn(10722195),cream:yn(14470071),white:yn(15458257),tan:yn(12755082),peach:yn(12421740),rust:yn(10706991),brown:yn(5521455),umber:yn(3812644),pink:yn(12159616)},_i=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},td=(i,t,e)=>Math.exp(-(((i-t)/e)**2));h1=(i,t,e)=>e<-.8&&t>2?1:-1;u1=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=Qu(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*oe((n-r)/n*1)}return e}});function om(i,t){let e=new io,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new fe(n,3)),e.setIndex(s);let r=new nr(i.F,12),a=new nr(i.K,8),o=new nr(i.BB,8);e.setAttribute("aRoot",new Di(r,4,0)),e.setAttribute("aCtrl",new Di(r,4,4)),e.setAttribute("aTip",new Di(r,4,8)),e.setAttribute("aC0",new Di(a,4,0,!0)),e.setAttribute("aC1",new Di(a,4,4,!0)),e.setAttribute("aN",new Es(i.NN,4,!1)),e.setAttribute("aBi",new Di(o,4,0)),e.setAttribute("aBw",new Di(o,4,4,!0));let l=new Es(i.cut,1,!0);return l.setUsage(Au),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function lm(i){return new pi({lights:!0,side:Re,uniforms:Hc.merge([Yt.lights,{uB:{value:Array.from({length:i},()=>new ge)},uOutfit:{value:0},uSway:{value:new X},uWide:{value:1},uPx:{value:.001},uSun:{value:new X(.5,.8,.4)},uSunC:{value:new ee(3,2.8,2.5)},uSky:{value:new ee(.8,.85,.9)},uGnd:{value:new ee(.45,.36,.28)},uFill:{value:new ee(.3,.35,.4)},uWet:{value:0},uPet:{value:new De(0,0,0,0)}}]),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec4 aRoot,aCtrl,aTip,aC0,aC1,aN,aBi,aBw;attribute float aCut;
uniform mat4 uB[${i}];uniform int uOutfit;uniform vec3 uSway,uSun;uniform float uWide,uPx;uniform vec4 uPet;
varying vec3 vCol,vN,vT,vW;varying float vS,vAo,vt;
vec3 curve(float t,float freq,vec3 a,vec3 b){vec3 o=2.*t*(1.-t)*aCtrl.xyz+t*t*aTip.xyz;float ph=aC1.w*6.2832,w=freq*6.2832*t+ph,e=aTip.w*smoothstep(0.,.35,t);return o+(a*(cos(w)-cos(ph))+b*(sin(w)-sin(ph)))*e;}
void main(){
 float t=position.x,freq=floor(aRoot.w)*.25,rnd=fract(aRoot.w);int bits=int(aN.w+.5);
 if(uOutfit>0&&((bits>>(uOutfit-1))&1)==1){gl_Position=vec4(2.,2.,2.,1.);return;}
 ivec4 bi=ivec4(aBi+.5);mat4 M=uB[bi.x]*aBw.x+uB[bi.y]*aBw.y+uB[bi.z]*aBw.z+uB[bi.w]*aBw.w;mat3 R=mat3(M);
 vec3 ax=normalize(aTip.xyz),a=normalize(cross(ax,normalize(vec3(.31,.87,.23)))),b=cross(ax,a);
 vec3 o=curve(t*aCut,freq,a,b),o2=curve((t+.04)*aCut,freq,a,b);float L=length(aTip.xyz)*aCut;
 vec3 bent=(uSway*(.6+.8*rnd)+vec3(0.,-.22,0.))*L;
 vec3 root=(M*vec4(aRoot.xyz,1.)).xyz,N=normalize(R*(aN.xyz/127.));
 vec3 w0=R*o+bent*t*t,w1=R*o2+bent*(t+.04)*(t+.04);
 float into=dot(w0,N);if(into<.012*t)w0+=N*(.012*t-into);
 float pd=distance(root,uPet.xyz);w0-=N*max(dot(w0,N),0.)*uPet.w*.75*smoothstep(.75,.0,pd);
 vec3 P=root+w0;P.y=max(P.y,.012);vec3 T=normalize(w1-(R*o+bent*t*t)+1e-5);
 vec3 V=normalize(cameraPosition-P);float dist=distance(cameraPosition,P);vec3 S=normalize(cross(V,T));
 float w=max(aCtrl.w*uWide,uPx*dist*.62)*mix(1.4,1.,smoothstep(.1,.8,aCut))*(1.-.82*t*t*t);
 P+=S*w*position.y;
 vN=N;vT=T;vS=position.y;vW=P;vt=t;vAo=aC0.w;
 vec3 c0=aC0.rgb*aC0.rgb,c1=aC1.rgb*aC1.rgb;float tc=t*mix(aCut,1.,.55);vCol=mix(c0*mix(.42,1.,smoothstep(0.,.55,tc)),c1,smoothstep(.35,1.,tc));
 vec4 mv=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*mv;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*vec4(P+N*.10+uSun*.12,1.);
#endif
}`,fragmentShader:`
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
uniform vec3 uSun,uSunC,uSky,uGnd,uFill;uniform float uWet;
varying vec3 vCol,vN,vT,vW;varying float vS,vAo,vt;
void main(){
 vec3 T=normalize(vT),V=normalize(cameraPosition-vW),N=normalize(vN);
 float sh=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 DirectionalLightShadow ds=directionalLightShadows[0];
 sh=getShadow(directionalShadowMap[0],ds.shadowMapSize,ds.shadowIntensity,ds.shadowBias,ds.shadowRadius,vDirectionalShadowCoord[0]);
#endif
 // hair normal: across the strand, blended with the skin so the coat reads as one volume
 vec3 S=normalize(cross(V,T)),H=normalize(cross(T,S));vec3 n=normalize(N*1.15+H*.45+S*vS*.35);
 float dl=dot(n,uSun),dif=clamp((dl+.35)/1.35,0.,1.);dif*=dif*.35+.65;
 float occ=mix(.30,1.,pow(vt,.75))*mix(.35,1.,vAo);
 vec3 amb=mix(uGnd,uSky,n.y*.5+.5)+uFill*clamp(dot(n,normalize(vec3(-uSun.x,.25,-uSun.z)))*.5+.5,0.,1.);
 vec3 h=normalize(uSun+V);float th=dot(T,h),sp=sqrt(max(0.,1.-th*th));
 float s1=pow(sp,70.)*.055,s2=pow(sp,14.)*.10;
 float back=pow(clamp(dot(-V,uSun),0.,1.),3.)*pow(1.-abs(dot(N,V)),2.)*.9;
 vec3 c=vCol*(uSunC*dif*sh*mix(.45,1.,occ)+amb*occ)+uSunC*sh*occ*(s1*vec3(1.)+s2*vCol)*clamp(dl+.4,0.,1.)+vCol*uSunC*back*sh*vt;
 float rim=pow(1.-abs(dot(N,V)),3.);c+=vCol*uSky*rim*.45*vt;
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})}var cm=ti(()=>{ds()});function th(i,t,e=6,n=3){let s=new be,r=(o,l,c=22)=>{let h=[],u=[],d=[];for(let y=0;y<=c;y++){let p=y/c,m=o(p),v=o(Math.min(1,p+.01)),R=o(Math.max(0,p-.01)),M=new X().subVectors(v.p,R.p).normalize(),P=v.w||new X(0,0,1),w=l*(m.k??1);for(let g=0;g<5;g++){let _=g/4*2-1,L=m.p.clone().addScaledVector(m.w,_*w*.5);if(L.addScaledVector(new X().crossVectors(M,m.w),(1-_*_)*l*.07),h.push(L.x,L.y,L.z),u.push(p,g/4),y<c&&g<4){let S=y*5+g;d.push(S,S+5,S+1,S+1,S+5,S+6)}}}let f=new Ne;f.setAttribute("position",new fe(h,3)),f.setAttribute("uv",new fe(u,2)),f.setIndex(d),f.computeVertexNormals();let x=new qt(f,t);x.castShadow=x.receiveShadow=!0,s.add(x)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new X(Math.cos(l),0,Math.sin(l)),d=new X(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let x=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(x,.75)).add(new X(0,h*x*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:d,k:.36+.64*Math.min(1,x*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new X(Math.cos(l),0,Math.sin(l)),h=new X(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new X(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new qt(new Ye(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function dm(i,t){let n=(g,_,L)=>jc(g,_,L)-.135,s=ea(n,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),r=s.P.length/3,a=new Float32Array(r*3),o=new Uint16Array(r*4),l=new Float32Array(r*4),c=[0,1,2].map(()=>new Float32Array(r));for(let g=0;g<r;g++){let _=[s.P[g*3],s.P[g*3+1],s.P[g*3+2]];a.set(hr(n,..._,.04),g*3);let L=Mo(Kc,..._,.14);o.set(L.i,g*4),l.set(L.w,g*4),nd(..._).forEach((S,O)=>c[O][g]=S-.01)}let h=(g,_,L,S)=>{let O=new Ne;O.setAttribute("position",new Le(s.P,3)),O.setAttribute("normal",new Le(a,3)),O.setAttribute("skinIndex",new Le(o,4)),O.setAttribute("skinWeight",new Le(l,4)),O.setAttribute("aD",new Le(c[g],1));let W=[];for(let tt=0;tt<s.I.length;tt+=3)Math.max(c[g][s.I[tt]],c[g][s.I[tt+1]],c[g][s.I[tt+2]])>-.02&&W.push(s.I[tt],s.I[tt+1],s.I[tt+2]);O.setIndex(W);let k=new sn({roughness:S,side:Re,envMapIntensity:.7}),Y=g===0?m1():null;k.onBeforeCompile=tt=>{tt.uniforms.tP={value:_},Y&&(tt.uniforms.tL={value:Y}),tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(Y?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${g===0?"1.5":g===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${g===0?"1.5":g===1?".62":".70"}${g===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${L}
    ${Y?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},k.customProgramCacheKey=()=>"cloth"+g;let Z=i(O,k);return Z.castShadow=Z.receiveShadow=!0,Z},u=[0,1,2].map(()=>new be);u[0].add(h(0,d1(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),u[1].add(h(1,f1(),"pc=vD<.03?vec3(.02):pc;",.9)),u[2].add(h(2,hm(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let d=new sn({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:Re,depthWrite:!0,envMapIntensity:.9}),f=p1(),x=new sn({map:f,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:Re}),y=(g,_,L,S,O,W=.14)=>{let k=[],Y=[],Z=[],tt=[],K=[];for(let ut=0;ut<=g;ut++)for(let St=0;St<=_;St++){let gt=L(ut/g,St/_);k.push(...gt.p),Y.push(...S(ut/g,St/_));let Pt=Mo(Kc,...gt.b,W);if(tt.push(...Pt.i),K.push(...Pt.w),ut<g&&St<_){let A=ut*(_+1)+St;Z.push(A,A+_+1,A+1,A+1,A+_+1,A+_+2)}}let it=new Ne;it.setAttribute("position",new fe(k,3)),it.setAttribute("uv",new fe(Y,2)),it.setAttribute("skinIndex",new Ks(tt,4)),it.setAttribute("skinWeight",new fe(K,4)),it.setIndex(Z),it.computeVertexNormals();let rt=i(it,O);return rt.castShadow=rt.receiveShadow=!0,rt},p=(g,_,L)=>{let S=1.5;for(let O=0;O<40;O++){let W=n(S,g,_)-.01;if(W<.004)break;S-=Math.max(.01,W*.8)}return[Math.max(S,.05)*L,g,_]};for(let g of[1,-1])for(let _ of[0,1]){let L=_?.3:.4;u[2].add(y(150,5,(S,O)=>{let W=Ft(-.75,3.75,S),k=.63,Y=p(2.02+1.18*k*Math.sin(W),.56+k*Math.cos(W),g),Z=hr(n,...Y,.04),tt=[0,Math.sin(W),Math.cos(W)],K=Math.sin(Math.PI*S)**.5,it=Math.sin(S*62+_*1.7)*.075*O+Math.sin(S*27+_)*.05*O,rt=L*K*O;return{b:Y,p:Y.map((ut,St)=>ut+Z[St]*(rt*.85+it*.35+.005)-tt[St]*rt*(.1+_*.22)+(St===0?0:(St===1?Math.cos(W):-Math.sin(W))*it)-(St===1?rt*O*.25:0))}},(S,O)=>[S*9,1-O],d))}let m=(g,_)=>{let L=.4,S=[Math.sin(_),Math.cos(_)];for(let O=0;O<30;O++){let W=n(S[0]*L,2.6+S[1]*L,g);if(W>-.004)break;L-=W*.8}return L};u[2].add(y(96,4,(g,_)=>{let L=g*Math.PI*2,S=[0,.72,.69],O=[1,0,0],W=[0,.69,-.72],k=[0,3.02,.98],Y=.3,Z=[0,1,2].map(K=>O[K]*Math.sin(L)+W[K]*Math.cos(L));for(let K=0;K<30;K++){let it=n(k[0]+Z[0]*Y,k[1]+Z[1]*Y,k[2]+Z[2]*Y);if(it>-.004)break;Y-=it*.8}let tt=k.map((K,it)=>K+Z[it]*Y);return{b:tt,p:tt.map((K,it)=>K+Z[it]*(.045+.13*_+.018*_*Math.sin(g*70))-S[it]*(.34*_-.1))}},(g,_)=>[g*3.4,1-_],x));let v=(g,_,L,S,O,W)=>y(170,12,(k,Y)=>{let Z=Ft(-2.2,2.2,k),tt=O-_*Y,K=Math.max(tt,-1.55),it=Math.max(m(K,Z),.8)+g*Y*(1.1-.35*Math.cos(Z))+.03,rt=Math.sin(Z*17+W)*.055*Y+Math.sin(Z*29+W*2)*.03*Y,ut=.34*Y*Y*(.6+.4*Math.cos(Z));return{b:[Math.sin(Z)*.7,2.6+Math.cos(Z)*.7,K],p:[Math.sin(Z)*(it+rt),2.6+Math.cos(Z)*(it+rt)-ut,tt-rt*.3]}},(k,Y)=>[k*S[0],Y*S[1]],L,.2),R=new sn({map:hm(),roughness:.8,side:Re});u[2].add(v(.2,1.22,R,[2.6,.7],-.74,0),v(.3,1.42,d,[1,1],-.72,1.3),v(.1,.17,x,[5,-1],-.66,.6));let M=new mn({color:15044518,roughness:.34,sheen:.6,sheenColor:new ee(1,.8,.85),side:Re}),P=th(.5,M,4,2),w=m(-.72,0);return P.rotation.x=-.45,P.position.set(0,2.6+w+.1-2.68,-.72+.62),P.userData.bone="spine",u[2].userData.bow=P,u}var So,um,d1,f1,hm,p1,m1,sd=ti(()=>{ds();Ns();Qc();id();So=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fi(n);return s.colorSpace=hn,s.wrapS=s.wrapT=di,s.anisotropy=4,s},um=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},d1=()=>So(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=Kn(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),f1=()=>So(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=Kn(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;um(i,t,e,a,o,l,h=>{h.rotate(c);for(let d=0;d<11;d++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),hm=()=>So(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>um(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let d=0;d<=240;d++){let f=d/240*Math.PI*2,x=1+.055*Math.sin(f*18);u.lineTo(100*x*Math.sin(f),132*x*Math.cos(f))}u.stroke();for(let d of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(d*50,-180,d*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let d=-3;d<4;d++)u.beginPath(),u.moveTo(d*12,16),u.lineTo(d*9.5,70),u.stroke();u.fillStyle=l;for(let[d,f,x]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(d,f,x,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),p1=()=>So(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),m1=()=>{let i=So(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.font='900 132px "Arial Black",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="#fff",t.strokeText("SUGAR",e/2,n/2,490),t.fillStyle="#17151a",t.fillText("SUGAR",e/2,n/2,490)});return i.wrapS=i.wrapT=ci,i}});async function mm({count:i=9e4,seg:t=6,progress:e=async()=>{}}={}){let n=new be,s=[],r={};Jc.forEach(([b,F],$)=>{let J=new Br;J.name=b,s.push(J),r[b]=J;let ot=xi[b];if(F){let xt=xi[F];J.position.set(ot[0]-xt[0],ot[1]-xt[1],ot[2]-xt[2]),r[F].add(J)}else n.add(J)});let a=Object.fromEntries(Object.entries(r).map(([b,F])=>[b,F.position.clone()]));n.updateMatrixWorld(!0);let o=new Na(s);await e(.08);let l=sm();await e(.3);let c=new be;c.add(n);let h=(b,F)=>{let $=new Da(b,F);return $.bind(o,new ge),$.frustumCulled=!1,c.add($),$},u=new sn({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34);let d=rm(l,i);await e(.8);let f=l.map(b=>{let F=new Ne;F.setAttribute("position",new Le(b.P,3)),F.setAttribute("normal",new Le(b.N,3)),F.setAttribute("color",new Le(am(b),3)),F.setAttribute("skinIndex",new Le(b.SI,4)),F.setAttribute("skinWeight",new Le(b.SW,4)),F.setIndex(new Le(b.I,1));let $=h(F,u);return $.castShadow=!0,$.receiveShadow=!0,$}),x=lm(s.length),y=new qt(om(d,t),x);y.frustumCulled=!1,y.receiveShadow=!0,c.add(y);let p=(b,F,$,J,ot)=>(Math.hypot((b-J[0])/ot[0],(F-J[1])/ot[1],($-J[2])/ot[2])-1)*Math.min(...ot),m=(b,F,$)=>{let J=Math.max($-Math.abs(b-F),0);return Math.min(b,F)-J*J/(4*$)},v=(b,F,$)=>{let J=Math.abs(b),ot=p(b,F,$,[0,.015,0],[.15,.105,.13]);return ot=m(ot,p(J,F,$,[.078,-.012,.045],[.078,.078,.085]),.03),ot=m(ot,p(b,F,$,[0,-.065,.045],[.055,.06,.065]),.05),ot=Math.max(ot,-p(J,F,$,[.082,-.012,.125],[.034,.03,.06])),ot=Math.max(ot,-p(J,F,$,[.128,-.035,.09],[.05,.014,.05])),ot=Math.max(ot,-p(b,F,$,[0,-.05,.135],[.007,.08,.035])),ot+.0016*(Qi(b*90,F*90,$*90)-.5)},R=ea(v,[-.19,-.19,-.17],[.19,.16,.19],.0085),M=new Float32Array(R.P.length),P=new Float32Array(R.P.length);for(let b=0;b<R.P.length;b+=3){let F=R.P[b],$=R.P[b+1],J=R.P[b+2];M.set(hr(v,F,$,J,.004),b);let xt=1-.9*Math.max(Lt(.045,.02,Math.hypot(Math.abs(F)-.082,$+.012))*Lt(.13,.09,J),Lt(.02,0,Math.abs($+.035))*Lt(.1,.13,Math.abs(F)));P.set([.007*xt,.0062*xt,.0062*xt],b)}let w=new Ne;w.setAttribute("position",new Le(R.P,3)),w.setAttribute("normal",new Le(M,3)),w.setAttribute("color",new Le(P,3)),w.setIndex(new Le(R.I,1));let g=new qt(w,new mn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));g.position.copy(ur(cr,xi.head)).add(vn(0,-.005,.02)),g.rotation.x=-.12,r.head.add(g);let _=document.createElement("canvas");_.width=_.height=256;{let b=_.getContext("2d");b.fillStyle="#0a0605",b.fillRect(0,0,256,256);let F=b.createRadialGradient(128,128,10,128,128,58);F.addColorStop(0,"#020101"),F.addColorStop(.42,"#030202"),F.addColorStop(.5,"#241107"),F.addColorStop(.82,"#331808"),F.addColorStop(1,"#0b0604"),b.fillStyle=F,b.beginPath(),b.arc(128,128,58,0,7),b.fill()}let L=new fi(_);L.colorSpace=hn;let S=new mn({map:L,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),O=new Ye(.104,28,20);{let b=O.attributes.position,F=O.attributes.uv;for(let $=0;$<b.count;$++)F.setXY($,b.getZ($)>0?.5+b.getX($)/.208*.98:.02,b.getZ($)>0?.5+b.getY($)/.208*.98:.02)}let W=[],k=[];for(let b of[1,-1]){let F=new qt(O,S);F.position.copy(ur([zi[0]*b,zi[1],zi[2]],xi.head)),r.head.add(F),W.push(F);let $=new sn({color:328708,roughness:1,envMapIntensity:.1,side:Re}),J=new qt(new Ye(.113,20,10,0,Math.PI*2,0,Math.PI*.5),$),ot=new qt(new Ye(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),$);for(let xt of[J,ot])xt.position.copy(F.position),xt.rotation.order="YXZ",xt.rotation.y=.32*b,r.head.add(xt);k.push([J,ot])}let Y=new qn({color:new ee(2.2,2.3,2.4),toneMapped:!0});W.forEach((b,F)=>{let $=F?-1:1,J=new qt(new Ui(.019,12),Y),ot=vn(-.1+.08*$,.27,.95).normalize();J.position.copy(b.position).addScaledVector(ot,.1052),J.quaternion.setFromUnitVectors(g1,ot),r.head.add(J),b.userData.glint=J});let Z=new sn({color:1837579,roughness:.6}),tt=new mn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),K=new sn({color:13616032,roughness:.4}),it=new qt(new Ye(1,18,12),Z);it.scale.set(.17,.1,.34),it.position.copy(ur([0,3.545,2.1],xi.head)),r.head.add(it);let rt=(b,F,$,J,ot,xt,Vt,vt,Dt)=>{let Ct=[],Tt=Math.cos(xt),ne=Math.sin(xt),Ee=(ve,Ae)=>{let Ie=Ft($,J,ve);Ct.push(ur([Ie*ot*Tt*Math.cos(Ae),Ft(b[1],F[1],ve)+Ie*ne,Ft(b[2],F[2],ve)+Ie*Tt*Math.sin(Ae)],xi[Dt]))};for(let ve=0;ve<5;ve++)Ee(Ft(Vt,1,ve/5),0);for(let ve=0;ve<=8;ve++)Ee(1,Math.PI*ve/8);for(let ve=4;ve>=0;ve--)Ee(Ft(Vt,1,ve/5),Math.PI);let Fe=new qt(new Zi(new Fi(Ct),64,vt,8),tt);return Fe.castShadow=!0,r[Dt].add(Fe),Fe},ut=vo[0];rt(ut.a,ut.b,ut.ra,ut.rb,ut.sx,.62,.12,.026,"jaw"),rt([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let b=0;b<6;b++){let F=(b-2.5)/2.5,$=Math.abs(F)===1,J=new qt(new Ye(1,8,6),K);J.scale.set($?.015:.012,$?.03:.016,.011),J.position.copy(ur([F*($?.108:.085),$?3.572:3.574,2.425-.05*F*F],xi.jaw)),r.jaw.add(J)}for(let b of[1,-1]){let F=new qt(new Ts(.017,.07,8),K);F.rotation.x=Math.PI,F.position.copy(ur([b*.115,3.485,2.44],xi.head)),r.head.add(F)}let St=40,gt=14,Pt=(gt+1)*2,A=new Ne;{let b=(St+1)*Pt,F=new Float32Array(b*3),$=new Float32Array(b*2),J=[];for(let ot=0;ot<=St;ot++)for(let xt=0;xt<Pt;xt++){let Vt=ot/St,vt=xt<=gt,Dt=(vt?xt:Pt-1-xt)/gt*2-1,Ct=ot*Pt+xt,Tt=1-.42*Math.exp(-Dt*Dt*110)*(1-Lt(.86,1,Vt)),ne=Ft(.5,1,Lt(.12,.55,Vt)),Ee=1+.07*Math.sin(Vt*31+Dt*7)*Math.sin(Dt*19-Vt*11),Fe=1+.1*Lt(.6,1,Math.abs(Dt)),ve=Tt*ne*Ee*Fe*(vt?1:.8);if(F.set([.5*ve,.15*ve*Ft(.85,1.05,Vt),.19*ve],Ct*3),$.set([Dt*.5+.5,Vt*3],Ct*2),ot<St){let Ae=ot*Pt+(xt+1)%Pt;J.push(Ct,Ct+Pt,Ae,Ae,Ct+Pt,Ae+Pt)}}A.setAttribute("position",new Le(new Float32Array(b*3),3)),A.setAttribute("color",new Le(F,3)),A.setAttribute("uv",new Le($,2)),A.setIndex(J)}let V=document.createElement("canvas");V.width=V.height=128;{let b=V.getContext("2d");b.fillStyle="#777",b.fillRect(0,0,128,128);for(let F=0;F<1500;F++){let $=90+Math.random()*110|0;b.fillStyle=`rgba(${$},${$},${$},.5)`,b.beginPath(),b.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),b.fill()}}let I=new fi(V);I.wrapS=I.wrapT=di;let B=new qt(A,new mn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:I,bumpScale:.6,side:Re}));r.jaw.add(B),B.castShadow=B.receiveShadow=!0,B.frustumCulled=!1;function C(b,F,$){let J=A.attributes.position,ot=Ft(.36+.72*b,1.3,F),xt=3.6-xi.jaw[1],Vt=2.02-xi.jaw[2],vt=0,Dt=Ct=>1-Math.pow(1-Ct/St,1.7);for(let Ct=0;Ct<=St;Ct++){let Tt=Dt(Ct),ne=Tt*ot,Ee=Ft(-.02,-1.4,Lt(.38,.6,ne)*Lt(.05,.45,b))+.16*Lt(.72,1,Tt)*b,Fe=.02+1.75*Lt(.62,.9,ne)+.75*Lt(1,1.3,ne);vt=Ft(Ee,Fe,F);let ve=Math.cos(vt),Ae=Math.sin(vt),Ie=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Tt-.76)/.24),2.1))),rn=Ft(.112,.158,Lt(.25,.72,Tt))*Ie+.002,Qe=Ft(.034,.024,Tt)*(.25+.75*Ie),cn=F*.13*Lt(.55,1,Tt);for(let fn=0;fn<Pt;fn++){let Ln=fn<=gt,$e=(Ln?fn:Pt-1-fn)/gt*2-1,Yn=Math.sqrt(Math.max(0,1-$e*$e*$e*$e)),Hn=Ln?Qe*Yn*(1-.75*Math.exp(-$e*$e*55))+.022*$e*$e*(1-F)*Tt:-Qe*Yn+.022*$e*$e*(1-F)*Tt,Qn=Math.sin($*9+Tt*4)*.006*b*Tt;J.setXYZ(Ct*Pt+fn,$e*rn+cn,xt+Hn*ve,Vt-Hn*Ae+Qn)}let Oe=ot*(Dt(Ct+1<St?Ct+1:St)-Tt);xt+=Ae*Oe,Vt+=ve*Oe}J.needsUpdate=!0,A.computeVertexNormals()}await e(.86);let U=dm(h);U.forEach(b=>c.add(b));let lt=U[2].userData.bow;r.spine.add(lt),await e(.96);let ct={...Us},bt={},Xt=fm(),mt=fm(),Et=vn(),N=vn(),j=vn(),G=new ge,Q=2,nt=0,ft=(b,F=0,$=0,J=0)=>b.quaternion.setFromEuler(pt.set(F,$,J,"YXZ")),pt=new On;function At(b){let F=eh[b],$=b[1]==="L"?1:-1,J=r[F.u],ot=r[F.l],xt=r[F.p],Vt=r[F.par],vt=ct[b+"a"]+(bt[b+"a"]||0),Dt=$*ct[b+"x"]+(bt[b+"x"]||0),Ct=ct[b+"y"]+(bt[b+"y"]||0),Tt=ct[b+"z"]+(bt[b+"z"]||0),ne=Et.copy(ur(xi[F.p],F.sole)).applyAxisAngle(pm,vt).add(N.set(Dt,Math.max(Ct,0),Tt));G.copy(n.matrixWorld).invert().multiply(Vt.matrixWorld);let Ee=Xt.setFromRotationMatrix(G),Fe=G.clone().invert(),ve=ne.clone().applyMatrix4(Fe),Ae=a[F.u],Ie=ve.clone().sub(Ae),rn=a[F.l].length(),Qe=a[F.p].length(),cn=oe(Ie.length(),Math.abs(rn-Qe)+.05,(rn+Qe)*.995);Ie.normalize();let Oe=vn(0,0,F.kn).applyQuaternion(Ee.clone().invert());b[0]==="H"?Oe.add(vn($*.25,0,0)):Oe.add(vn($*.1,0,0));let fn=Oe.sub(Ie.clone().multiplyScalar(Oe.dot(Ie))).normalize(),Ln=oe((rn*rn+cn*cn-Qe*Qe)/(2*rn*cn),-1,1),$e=Math.sqrt(1-Ln*Ln),Yn=Ie.clone().multiplyScalar(Ln).addScaledVector(fn,$e),Hn=Ie.clone().multiplyScalar(cn).addScaledVector(Yn,-rn).normalize(),Qn=a[F.l].clone().normalize(),xs=vn(0,0,1),bi=(gr,Gs)=>{let T=gr.clone().normalize(),q=T.clone().cross(Gs).normalize(),ht=q.clone().cross(T);return new Cn().setFromRotationMatrix(G.makeBasis(q,T,ht))},Ei=fn.clone().multiplyScalar(F.kn);Math.abs(Yn.dot(Ei))>.98&&Ei.add(vn(0,.2,0));let _s=bi(Yn,Ei).multiply(bi(Qn,xs).invert());J.quaternion.copy(_s);let ks=bi(Hn,Ei).multiply(bi(a[F.p].clone().normalize(),xs).invert());ot.quaternion.copy(_s).invert().multiply(ks),xt.quaternion.copy(Ee).multiply(ks).invert().multiply(mt.setFromAxisAngle(pm,vt))}function H(b,F,$){let J=Dt=>ct[Dt]+(bt[Dt]||0);r.hips.position.set(J("x"),J("y"),J("z")),ft(r.hips,J("pitch"),J("yaw"),J("roll"));let ot=Math.sin(b*2.1)*.012*J("breath");ft(r.spine,J("spine")+ot*.4,J("spineYaw")*.5,0),ft(r.chest,J("chest")-ot*.4,J("spineYaw")*.5,0),r.chest.scale.setScalar(1+ot*.7),ft(r.neck,J("neck")*.62,J("neckYaw")*.5+$.x*.45,0),ft(r.head,J("neck")*.38+J("head")+$.y,J("neckYaw")*.5+J("headYaw")+$.x*.55,J("headRoll")),ft(r.jaw,oe(J("jaw"),0,.85)*.95);for(let[Dt,Ct]of[[1,"L"],[-1,"R"]])ft(r["ear"+Ct],0,0,Dt*J("ear")*.5+(Ct==="R"?J("earR"):0)),ft(r["ear"+Ct+"2"],J("ear")*-.12,0,Dt*J("ear")*.8);ft(r.tail,-J("tail")*.7,J("tailYaw"),0),ft(r.tail2,-J("tail")*.3,J("tailYaw")*.8,0),n.updateMatrixWorld(!0);for(let Dt in eh)At(Dt);n.updateMatrixWorld(!0),o.update(),Q-=F,Q<0&&(Q=2+Math.random()*4,nt=1),nt=Math.max(0,nt-F*6.5);let xt=Math.max(oe(J("lid")),Math.sin(oe(nt)*Math.PI));k.forEach(([Dt,Ct])=>{Dt.rotation.x=Ft(-1.28,.62,xt)-0,Ct.rotation.x=Ft(.8,.45,xt)}),W.forEach(Dt=>Dt.userData.glint.visible=xt<.55),C(oe(J("tongue")),oe(J("lick")),b);let Vt=x.uniforms.uB.value,vt=o.boneMatrices;for(let Dt=0;Dt<Vt.length;Dt++)Vt[Dt].fromArray(vt,Dt*16)}let Ut=d,kt=Ut.count,se=.22,dt=new Map,Jt=(b,F,$)=>(b+64)*16384+(F+64)*128+($+64),Nt=new Uint8Array(kt),jt=new Set([gi.earL,gi.earL2,gi.earR,gi.earR2]);for(let b=0;b<kt;b++){let F=Ut.F[b*12],$=Ut.F[b*12+1],J=Ut.F[b*12+2],ot=Jt(Math.floor(F/se),Math.floor($/se),Math.floor(J/se)),xt=dt.get(ot);xt||dt.set(ot,xt=[]),xt.push(b);let Vt=Ut.BB[b*8];Nt[b]=jt.has(Vt)?3:Vt===gi.head||Vt===gi.jaw?2:$<1.62?1:0}let D=y.geometry.attributes.aCut,E=l.map(b=>new Float32Array(b.P.length)),et=()=>{D.needsUpdate=!0};function wt(){let b=o.boneMatrices;l.forEach((F,$)=>{let J=E[$],ot=F.P;for(let xt=0,Vt=ot.length/3;xt<Vt;xt++){let vt=ot[xt*3],Dt=ot[xt*3+1],Ct=ot[xt*3+2],Tt=0,ne=0,Ee=0;for(let Fe=0;Fe<4;Fe++){let ve=F.SW[xt*4+Fe];if(!ve)continue;let Ae=F.SI[xt*4+Fe]*16;Tt+=ve*(b[Ae]*vt+b[Ae+4]*Dt+b[Ae+8]*Ct+b[Ae+12]),ne+=ve*(b[Ae+1]*vt+b[Ae+5]*Dt+b[Ae+9]*Ct+b[Ae+13]),Ee+=ve*(b[Ae+2]*vt+b[Ae+6]*Dt+b[Ae+10]*Ct+b[Ae+14])}J[xt*3]=Tt,J[xt*3+1]=ne,J[xt*3+2]=Ee}})}function Mt(b,F,$=0){let J=1e9,ot=null,xt=1e9,Vt=null;if(l.forEach((ve,Ae)=>{let Ie=E[Ae],rn=ve.I;for(let Qe=0;Qe<rn.length;Qe+=3){let cn=rn[Qe]*3,Oe=rn[Qe+1]*3,fn=rn[Qe+2]*3,Ln=Ie[cn],$e=Ie[cn+1],Yn=Ie[cn+2],Hn=Ie[Oe]-Ln,Qn=Ie[Oe+1]-$e,xs=Ie[Oe+2]-Yn,bi=Ie[fn]-Ln,Ei=Ie[fn+1]-$e,_s=Ie[fn+2]-Yn,ks=F.y*_s-F.z*Ei,gr=F.z*bi-F.x*_s,Gs=F.x*Ei-F.y*bi,T=Hn*ks+Qn*gr+xs*Gs,q=b.x-Ln,ht=b.y-$e,st=b.z-Yn;if($){let Me=-(q*F.x+ht*F.y+st*F.z),re=q+F.x*Me,Se=ht+F.y*Me,Je=st+F.z*Me,Ve=re*re+Se*Se+Je*Je;Ve<xt&&(xt=Ve,Vt={q:Ae,t:Qe,u:0,v:0,s:Me})}if(Math.abs(T)<1e-9)continue;let at=1/T,Bt=(q*ks+ht*gr+st*Gs)*at;if(Bt<0||Bt>1)continue;let ie=ht*xs-st*Qn,Ht=st*Hn-q*xs,Zt=q*Qn-ht*Hn,le=(F.x*ie+F.y*Ht+F.z*Zt)*at;if(le<0||Bt+le>1)continue;let ue=(bi*ie+Ei*Ht+_s*Zt)*at;ue>0&&ue<J&&(J=ue,ot={q:Ae,t:Qe,u:Bt,v:le,s:ue})}}),!ot&&$&&xt<$*$&&(ot=Vt),!ot)return null;let vt=l[ot.q],Dt=E[ot.q],Ct=[0,1,2].map(ve=>vt.I[ot.t+ve]*3),Tt=[1-ot.u-ot.v,ot.u,ot.v],ne=ve=>vn(...[0,1,2].map(Ae=>Ct.reduce((Ie,rn,Qe)=>Ie+ve[rn+Ae]*Tt[Qe],0))),Ee=vn(Dt[Ct[0]],Dt[Ct[0]+1],Dt[Ct[0]+2]),Fe=vn(Dt[Ct[1]],Dt[Ct[1]+1],Dt[Ct[1]+2]).sub(Ee).cross(vn(Dt[Ct[2]],Dt[Ct[2]+1],Dt[Ct[2]+2]).sub(Ee)).normalize();return Fe.dot(F)>0&&Fe.negate(),{p:ne(Dt),n:Fe,b:ne(vt.P),bn:ne(vt.N).normalize(),ear:vt.kind==="ear"}}function Ot(b,F,$,J=0){let{b:ot,bn:xt}=b,Vt=Math.ceil(F/se),vt=Math.floor(ot.x/se),Dt=Math.floor(ot.y/se),Ct=Math.floor(ot.z/se),Tt=Ut.cut,ne=0,Ee=0,Fe=0,ve=0,Ae=0;for(let Ie=-Vt;Ie<=Vt;Ie++)for(let rn=-Vt;rn<=Vt;rn++)for(let Qe=-Vt;Qe<=Vt;Qe++){let cn=dt.get(Jt(vt+Ie,Dt+rn,Ct+Qe));if(cn)for(let Oe of cn){let fn=Ut.F[Oe*12]-ot.x,Ln=Ut.F[Oe*12+1]-ot.y,$e=Ut.F[Oe*12+2]-ot.z;if(!(Math.sqrt(fn*fn+Ln*Ln+$e*$e)>F*(.82+.18*(Oe*7919%97)/97))&&!(!b.ear&&Ut.NN[Oe*4]*xt.x+Ut.NN[Oe*4+1]*xt.y+Ut.NN[Oe*4+2]*xt.z<-20))if(J)Tt[Oe]<255&&(Tt[Oe]=Math.min(255,Tt[Oe]+J*255),ne++);else{let Hn=255*$*(.93+.14*(Oe*104729%101)/101);Tt[Oe]>Hn+1&&(Ee+=(Tt[Oe]-Hn)/255,Tt[Oe]=Hn,ne++,Fe+=Ut.K[Oe*8],ve+=Ut.K[Oe*8+1],Ae+=Ut.K[Oe*8+2])}}}return ne&&et(),{n:ne,am:Ee,c:ne?[Fe/ne/255,ve/ne/255,Ae/ne/255].map(Ie=>Ie*Ie):null}}function Gt(b){let F=Math.abs(Ut.F[b*12]),$=Ut.F[b*12+1],J=Ut.F[b*12+2],ot=Nt[b];return ot===3?.26:ot===2?$>4.12&&$<4.4&&J>1.72&&F>.08&&F<.6?.42:J>1.95&&$<3.85?.34:.2:ot===1?Ft(.5,.26,Lt(.8,1.7,$)):.17}function _t(b){let F=0,$=Ut.cut;for(let J=0;J<kt;J++)if(Ut.F[J*12+2]<b){let ot=255*Gt(J)*(.93+.14*(J*104729%101)/101);$[J]>ot+1&&($[J]=ot,F++)}return F&&et(),F}function yt(b){let F=0,$=Ut.cut;for(let J=0;J<kt;J++)$[J]<255&&($[J]=Math.min(255,$[J]+b*255),F++);return F&&et(),F}function zt(){let b=[0,0,0,0],F=[0,0,0,0];for(let $=0;$<kt;$+=5)F[Nt[$]]++,Ut.cut[$]<190&&b[Nt[$]]++;return b.map(($,J)=>$/Math.max(1,F[J]))}let te={pose:wt,pick:Mt,trim:Ot,styleTo:_t,growAll:yt,trimmed:zt,cut:Ut.cut,cutDirty:et,group:c,root:n,B:r,cur:ct,off:bt,skel:o,fur:y,furMat:x,skins:f,clothes:U,eyes:W,solve:H,strands:d,to(b,F,$){for(let J in Us){let ot=b[J]??Us[J];ct[J]=un(ct[J],ot,F,$)}},snap(b){Object.assign(ct,Us,b)},outfit(b){x.uniforms.uOutfit.value=b,U.forEach((F,$)=>F.visible=$+1===b),lt.visible=b===3},world(b,F=vn()){return F.setFromMatrixPosition(r[b].matrixWorld)}};return te.outfit(0),te.solve(0,.016,{x:0,y:0}),te}var vn,fm,pm,mE,g1,ur,Us,ts,jn,eh,gm=ti(()=>{ds();Ns();Qc();id();cm();sd();vn=(i=0,t=0,e=0)=>new X(i,t,e),fm=()=>new Cn,pm=vn(1,0,0),mE=vn(0,1,0),g1=vn(0,0,1),ur=(i,t)=>vn(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Us={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},ts=i=>({...Us,...i}),jn={stand:Us,sit:ts({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:ts({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:ts({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:ts({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:ts({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:ts({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:ts({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:ts({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:ts({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:ts({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},eh={};for(let i of["L","R"])eh["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},eh["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1}});function yi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;bo.copy(t),bo[n]=0,bo.normalize();let c=.5*a/(a+o),h=1-bo.angleTo(i)/l;return Math.sign(bo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var bo,fs,rd=ti(()=>{ds();bo=new X;fs=class i extends Tn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new X,c=new X,h=new X(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,y=new X,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),f[v+0]=yi(y,c,"z","y",r,n),f[v+1]=1-yi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-yi(y,c,"z","y",r,n),f[v+1]=1-yi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-yi(y,c,"x","z",r,t),f[v+1]=yi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-yi(y,c,"x","z",r,t),f[v+1]=1-yi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-yi(y,c,"x","y",r,t),f[v+1]=1-yi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=yi(y,c,"x","y",r,t),f[v+1]=1-yi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function xm(i){let t=[],e={col:t,gifts:[],items:[]},n=(N,j,G,Q,nt,ft={})=>{let pt=new qt(N,j);return pt.position.set(G,Q,nt),pt.castShadow=ft.cast!==!1,pt.receiveShadow=!0,ft.ry&&(pt.rotation.y=ft.ry),(ft.p||i).add(pt),pt},s=(N,j,G,Q,nt,ft,pt,At={})=>n(At.r?new fs(N,j,G,4,At.r):new Tn(N,j,G),Q,nt,ft,pt,At),r=oi(128,128,N=>{let j=N.createRadialGradient(64,64,6,64,64,64);j.addColorStop(0,"rgba(0,0,0,.62)"),j.addColorStop(.55,"rgba(0,0,0,.32)"),j.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=j,N.fillRect(0,0,128,128)}),a=(N,j,G,Q,nt=.7,ft=.02)=>{let pt=new qt(new ke(G,Q),new qn({map:r,transparent:!0,opacity:nt,depthWrite:!1,color:1707270}));return pt.rotation.x=-Math.PI/2,pt.position.set(N,ft,j),pt.renderOrder=1,i.add(pt),pt};e.blob=a;let o=(N,j,G,Q,nt)=>{let pt=j/4,At=5;for(let H=0;H<4;H++)for(let Ut=0;Ut<4;Ut++)for(let kt=0;kt<At;kt++){N.save(),N.translate(H*pt+pt/2,Ut*pt+pt/2),H+Ut&1&&N.rotate(Math.PI/2);let se=-pt/2+kt*pt/At,dt=Q(),Jt=nt?70+Q()*25:0;N.fillStyle=nt?`rgb(${Jt+70},${Jt+70},${Jt+70})`:`hsl(${26+dt*6},${56+Q()*12}%,${40+Q()*13}%)`,N.fillRect(-pt/2,se,pt,pt/At),N.globalAlpha=nt?.25:.16;for(let Nt=0;Nt<26;Nt++){N.strokeStyle=Q()<.6?"#4a2408":"#ffd79a",N.lineWidth=.6+Q()*1.6,N.beginPath();let jt=se+Q()*pt/At,D=(Q()-.5)*7;N.moveTo(-pt/2,jt),N.bezierCurveTo(-pt/6,jt+D,pt/6,jt-D,pt/2,jt+(Q()-.5)*4),N.save(),N.stroke(),N.restore()}N.globalAlpha=1,N.fillStyle=nt?"#ddd":"rgba(50,22,6,.75)",N.fillRect(-pt/2,se,pt,1.6),N.fillRect(-pt/2,-pt/2,1.6,pt),N.restore()}},l=oi(1024,1024,(N,j,G,Q)=>o(N,j,G,Q,!1),[5.2,4]),c=ad(oi(512,512,(N,j,G,Q)=>o(N,j,G,Q,!0),[5.2,4])),h=n(new ke(Fs.x*2,Fs.z*2),We({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=oi(512,512,(N,j,G,Q)=>{N.fillStyle="#e6dbc9",N.fillRect(0,0,j,G);for(let nt=0;nt<9e3;nt++)N.fillStyle=`rgba(${Q()<.5?"255,250,240":"150,130,105"},.05)`,N.fillRect(Q()*j,Q()*G,3,3)},[6,3]),d=We({map:u,roughness:.95}),f=We({color:16052198,roughness:.55}),x=26,y=(N,j,G,Q)=>{let nt=n(new ke(N,x),d,j,x/2,G,{cast:!1});nt.rotation.y=Q;let ft=new be;ft.position.set(j,0,G),ft.rotation.y=Q,i.add(ft),s(N,1.5,.35,f,0,.75,.17,{p:ft,cast:!1}),s(N,.35,.25,f,0,8.6,.12,{p:ft,cast:!1});for(let pt=0;pt<N/5-1;pt++){let At=-N/2+5*(pt+.5)+N%5/2;s(3.9,.12,.12,f,At,7.6,.06,{p:ft,cast:!1}),s(3.9,.12,.12,f,At,2.4,.06,{p:ft,cast:!1}),s(.12,5.2,.12,f,At-1.95,5,.06,{p:ft,cast:!1}),s(.12,5.2,.12,f,At+1.95,5,.06,{p:ft,cast:!1})}return ft},p=[y(52,0,-20,0)],m=[y(40,26,0,-Math.PI/2)],v=[y(40,-26,0,Math.PI/2)],R=[y(52,0,20,Math.PI)];e.cut=N=>{let j=(G,Q)=>G.forEach(nt=>nt.visible=Q);j(p,N.z>-19.9),j(R,N.z<19.9),j(m,N.x<25.8),j(v,N.x>-25.8)};let M=n(new ke(52,40),We({color:16183784,roughness:1}),0,x,0,{cast:!1});M.rotation.x=Math.PI/2;let P=oi(512,512,(N,j,G,Q)=>{let nt=N.createLinearGradient(0,0,0,G);nt.addColorStop(0,"#bfe3f7"),nt.addColorStop(.5,"#f3f8f2"),nt.addColorStop(.62,"#b9d3a0"),nt.addColorStop(1,"#6f9a5a"),N.fillStyle=nt,N.fillRect(0,0,j,G);for(let At=0;At<130;At++)N.fillStyle=`hsla(${80+Q()*40},${22+Q()*20}%,${45+Q()*35}%,.55)`,N.beginPath(),N.arc(Q()*j,G*(.52+.5*Q()),12+Q()*34,0,7),N.fill();for(let At=0;At<26;At++)N.fillStyle="rgba(255,255,230,.35)",N.beginPath(),N.arc(Q()*j,G*(.35+.5*Q()),5+Q()*14,0,7),N.fill();let ft=document.createElement("canvas");ft.width=ft.height=22;let pt=ft.getContext("2d");pt.imageSmoothingQuality="high",pt.drawImage(N.canvas,0,0,22,22),N.imageSmoothingEnabled=!0,N.imageSmoothingQuality="high",N.drawImage(ft,0,0,j,G)}),w=new be;w.position.set(25.9,14,2),w.rotation.y=-Math.PI/2,i.add(w),m.push(w),n(new ke(17,14),new qn({map:P,color:new ee(1.7,1.65,1.55)}),0,0,.02,{p:w,cast:!1});for(let[N,j,G,Q]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(G,Q,.6,f,N,j,.2,{p:w,cast:!1});let g=We({color:15326411,roughness:1,side:Re});for(let N of[-1,1]){let j=new ke(5.6,21,60,1),G=j.attributes.position;for(let Q=0;Q<G.count;Q++)G.setZ(Q,.9+.38*Math.sin(G.getX(Q)*6.2)+.15*Math.sin(G.getX(Q)*13));j.computeVertexNormals(),n(j,g,N*10.6,-2.8,.1,{p:w,cast:!1})}let _=n(new He(.16,.16,29,10),We({color:9071173,roughness:.5}),0,8.1,1,{p:w});_.rotation.z=Math.PI/2;let L=oi(512,512,(N,j,G,Q)=>{let nt=N.createRadialGradient(j*.45,G*.35,20,j/2,G/2,j*.75);nt.addColorStop(0,"#7fcfc8"),nt.addColorStop(1,"#43aaa3"),N.fillStyle=nt,N.fillRect(0,0,j,G)});{let N=[],j=[],G=[];for(let At=0;At<=40;At++){let H=At/40,Ut=Math.min(1,Math.max(0,(H-.3)/.3))*Math.PI/2,kt=4,se,dt;H<.3?(se=.03,dt=Ft(4.4,-3,H/.3)):H<.6?(se=.03+kt*(1-Math.cos(Ut)),dt=-3-kt*Math.sin(Ut)):(se=.03+kt+(H-.6)/.4*13,dt=-7);for(let Jt of[-1,1])N.push(Jt*8.6,se,dt),j.push(Jt*.5+.5,H);if(At<40){let Jt=At*2;G.push(Jt,Jt+1,Jt+2,Jt+2,Jt+1,Jt+3)}}let ft=new Ne;ft.setAttribute("position",new fe(N,3)),ft.setAttribute("uv",new fe(j,2)),ft.setIndex(G),ft.computeVertexNormals();let pt=n(ft,We({map:L,roughness:.95,side:Re}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},p.push(pt)}let S=(N,j)=>[oi(512,512,(G,Q,nt,ft)=>{G.fillStyle=N,G.fillRect(0,0,Q,nt);for(let pt=0;pt<32;pt++)for(let At=0;At<32;At++){let H=At*16+(pt&1?8:0),Ut=pt*16+8,kt=G.createRadialGradient(H,Ut,1,H,Ut,10);kt.addColorStop(0,j),kt.addColorStop(1,"rgba(0,0,0,.10)"),G.fillStyle=kt,G.beginPath(),G.arc(H,Ut,10,0,7),G.fill()}for(let pt=0;pt<16e3;pt++){G.strokeStyle=ft()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",G.beginPath();let At=ft()*Q,H=ft()*nt;G.moveTo(At,H),G.lineTo(At+ft()*6-3,H+ft()*6-3),G.stroke()}},[3,2]),ad(oi(256,256,(G,Q,nt)=>{G.fillStyle="#000",G.fillRect(0,0,Q,nt);for(let ft=0;ft<16;ft++)for(let pt=0;pt<17;pt++){let At=pt*16+(ft&1?8:0),H=ft*16+8,Ut=G.createRadialGradient(At,H,1,At,H,9);Ut.addColorStop(0,"#fff"),Ut.addColorStop(1,"#000"),G.fillStyle=Ut,G.beginPath(),G.arc(At,H,9,0,7),G.fill()}},[6,4]))],O=(N,j)=>{let G=Q=>(nt,ft,pt,At)=>{nt.fillStyle=Q?"#333":N,nt.fillRect(0,0,ft,pt),nt.lineCap="round";for(let H=0;H<15e3;H++){let Ut=At()*ft,kt=At()*pt,se=Math.sin(Ut*.02)*1.2+Math.cos(kt*.023)*1.4+(At()-.5)*1.6,dt=7+At()*12,Jt=At();nt.globalAlpha=.55,nt.strokeStyle=Q?`rgb(${60+Jt*195|0},${60+Jt*195|0},${60+Jt*195|0})`:Jt<.45?"rgba(70,20,32,.55)":Jt<.8?N:j,nt.lineWidth=1.4+At()*1.6;for(let Nt of[-ft,0,ft])for(let jt of[-pt,0,pt])Ut+Nt<-20||Ut+Nt>ft+20||kt+jt<-20||kt+jt>pt+20||(nt.beginPath(),nt.moveTo(Ut+Nt,kt+jt),nt.quadraticCurveTo(Ut+Nt+Math.cos(se)*dt*.6,kt+jt+Math.sin(se)*dt*.6,Ut+Nt+Math.cos(se+.5)*dt,kt+jt+Math.sin(se+.5)*dt),nt.stroke())}nt.globalAlpha=1};return[oi(512,512,G(!1),[3,2]),ad(oi(512,512,G(!0),[3,2]))]},W=(N,j,G,Q,nt,ft=0,pt=!1)=>{let[At,H]=(pt?O:S)(...nt),Ut=s(N,.16,j,We({map:At,bumpMap:H,bumpScale:pt?1.2:2,roughness:1,envMapIntensity:.4}),G,.08,Q,{r:.07,ry:ft});return a(G,Q,N*1.12,j*1.14,.5,.015),Ut};W(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,W(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let k=We({color:3127728,roughness:.45,envMapIntensity:.7}),Y=new mn({color:14277858,roughness:.36,sheen:.25,sheenColor:new ee(1,1,1),side:Re,envMapIntensity:1});e.satin=Y;let Z=(N,j,G,Q,nt,ft=0,pt=!0)=>{let At=new be;At.position.set(N,ft,j),At.rotation.y=nt,i.add(At);let H={p:At};s(G,Q,G,k,0,Q/2,0,{...H,r:.04});let Ut=G*.17;s(G+.02,Q+.005,Ut,Y,0,Q/2,0,H),s(Ut,Q+.005,G+.02,Y,0,Q/2,0,H);let kt=new be;kt.position.y=Q,At.add(kt);let se=Math.min(.5,Q*.26);s(G+.1,se,G+.1,k,0,-se/2+.03,0,{p:kt,r:.04}),s(G+.125,se+.01,Ut,Y,0,-se/2+.032,0,{p:kt}),s(Ut,se+.01,G+.125,Y,0,-se/2+.032,0,{p:kt});let dt=th(G*.4,Y,6,3);dt.position.y=.05,kt.add(dt);let Jt=th(G*.34,Y,6,3);Jt.rotation.x=Math.PI/2,Jt.position.set(0,Q*.45,G/2+.03),At.add(Jt),ft<.3&&a(N,j,G*1.7,G*1.7,.75,e.matY+.01);let Nt={g:At,lid:kt,x:N,z:j,s:G,h:Q,r:G*.68,open:!1,t:0,base:ft};return ft<.3&&t.push({x:N,z:j,r:G*.66,h:Q+ft+.6}),pt&&e.gifts.push(Nt),Nt};Z(-10.4,-13.2,3.3,3,-.28,.16),Z(-10.6,-13.4,2,2,.2,3.16,!1),Z(-17.6,-11.4,2.1,1.9,.32,.16),Z(-18,-15,2.8,3.4,.5,.16),Z(8.6,-15.6,2.2,1.8,.6,0);let tt=oi(1024,512,(N,j,G,Q)=>{N.fillStyle="#d9ae78",N.fillRect(0,0,j,G);for(let pt=0;pt<500;pt++)N.fillStyle="rgba(245,222,180,.13)",N.beginPath(),N.arc(Q()*j,Q()*G,30*Q(),0,7),N.fill();let nt=[],ft=0;for(;ft++<9e3&&nt.length<430;){let pt=[Q()*j,Q()*G,11+Q()*7];nt.every(At=>Math.hypot(pt[0]-At[0],pt[1]-At[1])>pt[2]+At[2]+5)&&nt.push(pt)}for(let[pt,At,H]of nt){N.fillStyle="#a8692f",N.beginPath(),N.ellipse(pt,At,H*.75,H*.62,Q()*3,0,7),N.fill(),N.strokeStyle="#22140c",N.lineWidth=5.5,N.lineCap="round";let Ut=Q()*7;for(let kt=0;kt<3;kt++){let se=1+Q()*.7;N.beginPath(),N.arc(pt+Q()*2,At+Q()*2,H*.88,Ut,Ut+se),N.stroke(),Ut+=se+.5+Q()*.4}}},[3,1]),K=16,it=-11.5,rt=new be;rt.position.set(K,0,it),i.add(rt);let ut=We({map:tt,roughness:.85}),St=new As(3.3,1.05,22,64);{let N=St.attributes.position;for(let j=0;j<N.count;j++){let G=N.getX(j),Q=N.getY(j),nt=Math.atan2(Q,G),ft=1-.42*Math.exp(-((((nt+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),pt=1+.03*Math.sin(nt*9);N.setZ(j,N.getZ(j)*.95*pt*(N.getZ(j)>0?ft:1))}St.computeVertexNormals()}let gt=n(St,ut,0,.82,0,{p:rt});gt.rotation.x=-Math.PI/2;let Pt=n(new Ye(3.1,40,16),We({color:13482136,roughness:1}),0,.32,0,{p:rt});Pt.scale.y=.16,a(K,it,12,12,.85),e.bed={x:K,z:it,r:4.2,in:2.2};let A=oi(256,256,(N,j,G,Q)=>{N.fillStyle="#8f9aa3",N.fillRect(0,0,j,G);for(let nt=0;nt<j;nt+=3)for(let ft=0;ft<G;ft+=3)N.fillStyle=`rgba(${Q()<.5?"255,255,255":"30,35,45"},${Q()*.16})`,N.fillRect(nt,ft,3,2)},[4,2]),V=We({map:A,roughness:1,envMapIntensity:.4}),I=new be;I.position.set(1,0,-16.4),i.add(I),p.push(I),s(15,2.2,6,V,0,1.9,0,{p:I,r:.4}),s(15,5,1.9,V,0,4.6,-2.2,{p:I,r:.7});for(let N of[-1,1])s(1.9,3.9,6.2,V,N*7.4,2.7,0,{p:I,r:.7}),s(6.3,1.5,4.9,V,N*3.2,3.5,.5,{p:I,r:.55});s(3,3,1.1,We({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:I,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,ut,4.4,5.2,-.6,{p:I,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let U=We({color:11104575,roughness:.6}),lt=new be;lt.position.set(-24.3,0,6),lt.rotation.y=Math.PI/2,i.add(lt),v.push(lt);for(let N of[.3,4,7.7,11.4])s(11,.35,3,U,0,N,0,{p:lt});for(let N of[-5.4,5.4])s(.35,11.4,3,U,N,5.7,0,{p:lt});{let N=Kn(4),j=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let G of[.5,4.2,7.9]){let Q=-5;for(;Q<3.3;)if(N()<.7){let nt=.35+N()*.45,ft=2+N()*1;s(nt,ft,2,We({color:j[N()*7|0],roughness:.8}),Q+nt/2,G+ft/2,.1,{p:lt}),Q+=nt+.04}else s(1.6,1.5,1.6,We({color:j[N()*7|0],roughness:.7}),Q+1.6/2+.2,G+.75,0,{p:lt,r:.12}),Q+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let N=new be;N.position.set(-22,0,16.2),i.add(N),n(new He(1.7,1.3,2.8,28),We({color:15789026,roughness:.5}),0,1.4,0,{p:N}),n(new He(1.55,1.55,.1,24),We({color:3811870,roughness:1}),0,2.72,0,{p:N});let j=We({color:4158272,roughness:.5,side:Re}),G=Kn(9);for(let Q=0;Q<26;Q++){let nt=new ke(1.5,7+G()*4,4,12),ft=nt.attributes.position,pt=nt.parameters.height,At=.5+G()*1.1;for(let Ut=0;Ut<ft.count;Ut++){let kt=ft.getY(Ut)/pt+.5,se=ft.getX(Ut);ft.setXYZ(Ut,se*Math.sin(Math.PI*Math.min(1,kt*.93+.05))**.7,kt*pt*Math.cos(At*kt*.8),kt*kt*pt*.5*At+Math.abs(se)*.25)}nt.computeVertexNormals();let H=n(nt,j,0,2.6,0,{p:N});H.rotation.y=Q*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let ct=(N,j,G,Q)=>{let nt=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(pt=>new It(...pt)),ft=n(new tr(nt,48),new mn({color:G,roughness:.25,clearcoat:.8,side:Re}),N,.05,j);return a(N,j,4.6,4.6,.9),t.push({x:N,z:j,r:1.05,h:1}),ft};ct(20.6,7.2,15311022),ct(20.6,11.4,6277055);let bt=n(new Ui(1.24,40),new mn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});bt.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:bt,level:1},e.food={x:20.6,z:7.2,level:.55},W(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let Xt=new Zn(new Ye(.13,7,5),We({color:10116910,roughness:.9}),260);Xt.castShadow=Xt.receiveShadow=!0,Xt.frustumCulled=!1,i.add(Xt),e.kib=Xt,e.frames=[-5.5,1,7.5].map((N,j)=>{p.push(s(5,6,.3,j===1?We({color:5753795,roughness:.5}):f,N,14.5,-19.8,{cast:!1}));let G=n(new ke(4.2,5.2),new qn({color:16777215}),N,14.5,-19.62,{cast:!1});return p.push(G),G});let mt=(N,j,G,Q,nt,ft={})=>{j.traverse(At=>{At.isMesh&&(At.castShadow=At.receiveShadow=!0)}),j.position.set(G,ft.y0??nt,Q),i.add(j);let pt={name:N,o:j,x:G,z:Q,y:ft.y0??nt,r:nt,vx:0,vz:0,vy:0,held:!1,sh:a(G,Q,nt*3.2,nt*3.2,.75,.17),...ft};return e.items.push(pt),pt},Et=oi(256,128,(N,j,G)=>{N.fillStyle="#d9e24a",N.fillRect(0,0,j,G);let Q=Kn(2);for(let nt=0;nt<9e3;nt++){N.strokeStyle=`rgba(${Q()<.5?"255,255,190":"120,130,20"},.3)`,N.beginPath();let ft=Q()*j,pt=Q()*G;N.moveTo(ft,pt),N.lineTo(ft+Q()*4-2,pt+Q()*4-2),N.stroke()}N.strokeStyle="#fbfbf2",N.lineWidth=5,N.beginPath();for(let nt=0;nt<=j;nt++)N.lineTo(nt,G/2+Math.sin(nt/j*Math.PI*4)*30);N.stroke()});mt("\u6CE2\u6CE2",new qt(new Ye(.55,32,22),We({map:Et,roughness:1})),4,6,.55,{roll:!0});{let N=new be,j=We({color:15040402,roughness:.75}),G=new Oi;G.moveTo(0,-1.25),G.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),G.bezierCurveTo(.66,.7,.5,1.3,0,1.3),G.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),G.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let Q=new qt(new Za(G,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),j);Q.rotation.x=-Math.PI/2,N.add(Q);let nt=new qt(new As(.52,.11,10,26,Math.PI),We({color:16117486,roughness:.7}));nt.scale.set(1,.9,2.6),nt.position.set(0,.12,-.35),N.add(nt),N.rotation.y=.7,mt("\u62D6\u978B",N,-8,11,.5,{y0:.08})}{let N=new be,j=We({color:15787212,roughness:.7}),G=new qt(new Ni(.17,1.1,8,16),j);G.rotation.z=Math.PI/2,N.add(G);for(let Q of[-.65,.65])for(let nt of[-.15,.15]){let ft=new qt(new Ye(.23,16,12),j);ft.position.set(Q,0,nt),N.add(ft)}mt("\u9AA8\u982D",N,10,13,.24)}{let N=new be,j=[5753795,15986662,15044518];for(let G=0;G<3;G++){let Q=[];for(let nt=0;nt<=40;nt++){let ft=nt/40,pt=ft*22+G*2.09;Q.push(new X((ft-.5)*2.4,.12*Math.cos(pt),.12*Math.sin(pt)))}N.add(new qt(new Zi(new Fi(Q),90,.105,7),We({color:j[G],roughness:1})))}for(let G of[-.9,.9]){let Q=new qt(new Ye(.3,14,12),We({color:15986662,roughness:1}));Q.position.x=G,N.add(Q)}N.rotation.y=-.5,mt("\u7E69\u7D50",N,-3,1,.28,{y0:.42})}{let N=new be,j=new qt(new He(.85,.72,1.5,26,1,!0),We({color:16118508,roughness:.3,side:Re}));N.add(j);let G=new qt(new Ui(.72,26),j.material);G.rotation.x=Math.PI/2,G.position.y=-.75,N.add(G);let Q=new qt(new Ni(.17,2,6,12),j.material);Q.rotation.z=Math.PI/2,Q.position.set(1.9,.4,0),N.add(Q),N.traverse(nt=>{nt.isMesh&&(nt.castShadow=!0)}),N.visible=!1,i.add(N),e.scoop=N}return e}var oi,We,ad,Fs,_m=ti(()=>{ds();rd();sd();Ns();oi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,Kn(i+t+5));let r=new fi(s);return r.colorSpace=hn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=di,r.repeat.set(n[0],n[1])),r},We=i=>new sn(i),ad=i=>(i.colorSpace=ai,i),Fs={x:26,z:20}});function ym(i){let t={x:999,z:999},e=new Zn(new Ne,pe({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new be,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,d,f={})=>{let x=new qt(l,c);return x.position.set(h,u,d),x.castShadow=f.cast!==!1,x.receiveShadow=!0,f.ry&&(x.rotation.y=f.ry),(f.p||i).add(x),x},r=(l,c,h,u,d,f,x,y={})=>s(y.r?new fs(l,c,h,4,y.r):new Tn(l,c,h),u,d,f,x,y),a=Pn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,d=.6,f=.02)=>{let x=new qt(new ke(h,u),new qn({map:a,transparent:!0,opacity:d,depthWrite:!1,color:1182728}));return x.rotation.x=-Math.PI/2,x.position.set(l,f,c),x.renderOrder=1,i.add(x),x}}}function vm(i){let{W:t,add:e,box:n,blob:s}=ym(i),r=-8.5,a=Kn(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=()=>0,t.floor=r,t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Pn(512,512,(I,B,C,U)=>{for(let lt=0;lt<4;lt++)for(let ct=0;ct<4;ct++){let bt=lt+ct&1;I.fillStyle=bt?"#d9ded9":"#8fb7b1",I.fillRect(lt*128,ct*128,128,128);for(let Xt=0;Xt<160;Xt++)I.fillStyle=`rgba(${U()<.5?"255,255,255":"60,80,80"},.05)`,I.fillRect(lt*128+U()*124,ct*128+U()*124,4,3)}I.fillStyle="rgba(60,75,72,.5)";for(let lt=0;lt<4;lt++)I.fillRect(lt*128,0,2,C),I.fillRect(0,lt*128,B,2)},[4,3.2]),l=e(new ke(38,30),pe({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Pn(512,512,(I,B,C,U)=>{I.fillStyle="#c4cdca",I.fillRect(0,0,B,C);for(let lt=0;lt<8;lt++)for(let ct=-1;ct<5;ct++){let bt=92+U()*3;I.fillStyle=`hsl(165,${9+U()*4}%,${bt}%)`,I.fillRect(ct*128+(lt&1?64:0)+2,lt*64+2,124,60),I.fillStyle="rgba(255,255,255,.5)",I.fillRect(ct*128+(lt&1?64:0)+5,lt*64+5,118,3)}},[5,3]),h=pe({map:c,roughness:.22,envMapIntensity:.6}),u=pe({color:15983580,roughness:.95}),d=pe({color:16184300,roughness:.5}),f=24,x=[[],[],[],[]],y=(I,B,C,U,lt)=>{let ct=new be;ct.position.set(B,r,C),ct.rotation.y=U,i.add(ct),x[lt].push(ct);let bt=e(new ke(I,13),h,0,6.5,0,{p:ct,cast:!1}),Xt=e(new ke(I,f-13),u,0,13+(f-13)/2,0,{p:ct,cast:!1});return n(I,.35,.4,d,0,13,.15,{p:ct,cast:!1}),n(I,1,.3,d,0,.5,.12,{p:ct,cast:!1}),ct},p=y(38,0,-15,0,0),m=y(30,19,0,-Math.PI/2,1),v=y(38,0,15,Math.PI,2),R=y(30,-19,0,Math.PI/2,3),M=e(new ke(38,30),pe({color:16316144,roughness:1}),0,r+f,0,{cast:!1});M.rotation.x=Math.PI/2,t.cut=I=>{let B=(C,U)=>x[C].forEach(lt=>lt.visible=U);B(0,I.z>-14.8),B(1,I.x<18.8),B(2,I.z<14.8),B(3,I.x>-18.8),M.visible=I.y<r+f-.2};let P=Pn(256,256,(I,B,C)=>{let U=I.createLinearGradient(0,0,0,C);U.addColorStop(0,"#cfe9f6"),U.addColorStop(.7,"#f6faf6"),U.addColorStop(1,"#cfe0c4"),I.fillStyle=U,I.fillRect(0,0,B,C)});e(new ke(13,11),new qn({map:P,color:new ee(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[I,B,C,U]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(C,U,.5,d,I,B,.2,{p:m,cast:!1});let w=Pn(256,256,(I,B,C)=>{let U=I.createLinearGradient(0,0,B,C);U.addColorStop(0,"#dfeceb"),U.addColorStop(.45,"#b9cfcd"),U.addColorStop(.5,"#eef6f5"),U.addColorStop(1,"#a9c2c0"),I.fillStyle=U,I.fillRect(0,0,B,C)});n(10.6,9.6,.4,pe({color:15047334,roughness:.5}),-9,14.2,.2,{p,r:.15,cast:!1}),e(new ke(9.8,8.8),pe({map:w,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p,cast:!1});let g=pe({color:13146726,roughness:.6}),_=[15047334,7588033,15784360,16118250,10469274,13215695],L=[16118250,9424327,15775680];for(let I of[11.2,15.4]){n(15,.4,2.6,g,8.6,I,1.4,{p});let B=1.8;for(;B<15.2;)if(a()<.36&&B<13){let C=pe({color:L[a()*3|0],roughness:1});for(let U=0;U<3;U++){let lt=e(new He(.62,.62,2,20),C,B+.7+(U===2?.65:U*1.3),I+.82+(U===2?1.1:0),1.4,{p});lt.rotation.x=Math.PI/2}B+=2.9}else{let C=1.5+a()*1.1,U=.38+a()*.14,lt=_[a()*6|0];e(new He(U,U,C,18),pe({color:lt,roughness:.35}),B+U,I+.2+C/2,1.4,{p}),e(new He(U*.4,U*.5,.42,12),d,B+U,I+.4+C,1.4,{p}),e(new He(U*1.01,U*1.01,C*.45,18),d,B+U,I+.2+C*.48,1.4,{p}),B+=U*2+.35}}n(16,6.4,4.4,pe({color:9356735,roughness:.6}),8.4,3.2,2.4,{p,r:.12}),n(16.5,.45,4.8,d,8.4,6.6,2.5,{p,r:.1});for(let I=0;I<4;I++)n(3.6,5.2,.12,pe({color:10671053,roughness:.55}),2.4+I*4,3.1,4.65,{p,r:.05}),n(1,.14,.2,g,2.4+I*4,5.1,4.8,{p});let S=Pn(256,256,I=>{I.fillStyle="#fbf6ee",I.fillRect(0,0,256,256),I.fillStyle="#d8808f",I.beginPath(),I.ellipse(128,158,46,38,0,0,7),I.fill();for(let[B,C]of[[66,108],[104,74],[152,74],[190,108]])I.beginPath(),I.ellipse(B,C,19,26,(B-128)*.006,0,7),I.fill()});for(let[I,B]of[[-6,R],[6,R],[0,v]])n(5,5,.3,g,I,15.5,.15,{p:B,cast:!1}),e(new ke(4.3,4.3),pe({map:S,roughness:.9}),I,15.5,.32,{p:B,cast:!1});let O=pe({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),W=Pn(256,256,(I,B,C)=>{I.fillStyle="#34383a",I.fillRect(0,0,B,C);for(let U=0;U<16;U++)for(let lt=0;lt<16;lt++)I.fillStyle=U+lt&1?"#3f4446":"#2c3032",I.beginPath(),I.arc(U*16+8,lt*16+8,5,0,7),I.fill()},[7,5]);n(9.7,.5,6.9,O,0,-.36,0,{r:.18}),n(9.4,.16,6.6,pe({map:W,bumpMap:W,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new He(.7,.85,7,24),O,0,-4.2,0),e(new He(3.2,3.5,.5,40),pe({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new He(.13,.13,8.4,14),O,-4.35,4,-2.9);{let I=e(new He(.11,.11,3,14),O,-2.95,8.15,-2.9);I.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let k=new be;k.position.set(9.5,r,-3.5),k.rotation.y=-.35,i.add(k);for(let I of[2.2,5,7.6])n(4.6,.2,3.2,d,0,I,0,{p:k,r:.08});for(let I of[-2.1,2.1])for(let B of[-1.4,1.4])e(new He(.09,.09,7.4,10),O,I,3.9,B,{p:k});for(let I=0;I<5;I++)e(new He(.32,.32,1.4,16),pe({color:_[I],roughness:.35}),-1.7+I*.85,8.4,-.7,{p:k});n(1.8,.12,.5,pe({color:15047334,roughness:.5}),-.6,7.8,.8,{p:k,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let Y=Pn(64,64,(I,B,C,U)=>{I.lineCap="round";for(let lt=0;lt<34;lt++){let ct=170+U()*85|0;I.strokeStyle=`rgb(${ct},${ct},${ct})`,I.lineWidth=1.5+U();let bt=16+U()*32,Xt=(U()-.5)*26;I.beginPath(),I.moveTo(6+U()*10,bt),I.quadraticCurveTo(32,bt+Xt,48+U()*12,bt+Xt*.3),I.stroke()}}),Z=700,tt=new Zn(new ke(.27,.27),pe({map:Y,alphaTest:.4,side:Re,roughness:1}),Z);tt.frustumCulled=!1,tt.receiveShadow=!0,tt.count=Z;let K=Array.from({length:Z},()=>null),it=new ge,rt=new Cn,ut=new On,St=new ge().makeScale(0,0,0),gt=new ee;for(let I=0;I<Z;I++)tt.setMatrixAt(I,St),tt.setColorAt(I,gt);i.add(tt);let Pt=0;t.shed=(I,B,C)=>{let U=Pt++%Z;K[U]={p:I.clone(),v:ps(B.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,B.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},tt.setColorAt(U,gt.setRGB(C[0]*.62,C[1]*.6,C[2]*.57)),tt.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let I=0;I<Z;I++)K[I]=null,tt.setMatrixAt(I,St);tt.instanceMatrix.needsUpdate=!0},t.litter=()=>K.reduce((I,B)=>I+(B?1:0),0),t.update=I=>{let B=!1;for(let C=0;C<Z;C++){let U=K[C];if(!U||!U.on)continue;B=!0,U.v.y-=16*I,U.v.multiplyScalar(Math.exp(-2.6*I)),U.p.addScaledVector(U.v,I),U.a+=I*4,U.b+=I*3;let lt=Math.abs(U.p.x)<t.table.x&&Math.abs(U.p.z)<t.table.z&&U.p.y>-.4?.035:r+.04;U.p.y<lt&&(U.p.y=lt+C%9*.004,U.a=-Math.PI/2,U.on=!1),it.compose(U.p,rt.setFromEuler(ut.set(U.a,U.on?U.b:0,U.b)),ps(U.s,U.s,U.s)),tt.setMatrixAt(C,it)}B&&(tt.instanceMatrix.needsUpdate=!0)};let A={},V=()=>{let I=new be;return I.visible=!1,i.add(I),I};{let I=V();for(let B of[1,-1]){let C=new be,U=new qt(new Ts(.075,1.5,4),O);U.scale.z=.4,U.position.y=-.1,U.rotation.x=Math.PI,C.add(U);let lt=new qt(new He(.05,.05,.9,8),O);lt.position.set(B*.12,1,0),lt.rotation.z=-B*.25,C.add(lt);let ct=new qt(new As(.24,.06,10,24),pe({color:15044512,roughness:.4}));ct.position.set(B*.34,1.62,0),C.add(ct),I.add(C),I["h"+B]=C}A.cut=I}for(let[I,B]of[["clip",5750197],["shave",15044512]]){let C=V(),U=new qt(new fs(.62,2.1,.5,5,.2),pe({color:B,roughness:.35}));U.position.y=1.35,C.add(U);let lt=new qt(new fs(.7,.34,.34,3,.06),O);lt.position.y=.24,C.add(lt);for(let bt=0;bt<9;bt++){let Xt=new qt(new Tn(.035,.2,.1),O);Xt.position.set(-.28+bt*.07,.05,0),C.add(Xt)}let ct=new qt(new Tn(.16,.4,.06),d);ct.position.set(0,1.6,.25),C.add(ct),A[I]=C}{let I=V(),B=pe({color:13146726,roughness:.5}),C=new qt(new fs(1.1,.18,.6,4,.08),B);C.position.y=.32,I.add(C);let U=new qt(new Ni(.12,1.3,6,12),B);U.position.set(1.2,.36,0),U.rotation.z=Math.PI/2,I.add(U);let lt=new He(.012,.012,.26,5);for(let ct=0;ct<9;ct++)for(let bt=0;bt<4;bt++){let Xt=new qt(lt,O);Xt.position.set(-.44+ct*.11,.12,-.2+bt*.13),I.add(Xt)}A.grow=I}for(let I in A)A[I].traverse(B=>{B.isMesh&&(B.castShadow=!0)});return t.tools=A,t}function Mm(i){let{W:t,add:e,box:n,blob:s}=ym(i),r=Kn(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=A=>.26*oe((A-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Pn(1024,512,(A,V,I,B)=>{let C=A.createLinearGradient(0,0,0,I);C.addColorStop(0,"#5f9fd0"),C.addColorStop(.32,"#9cc8e4"),C.addColorStop(.49,"#dcebf0"),C.addColorStop(1,"#dcebf0"),A.fillStyle=C,A.fillRect(0,0,V,I);for(let U=0;U<26;U++){let lt=B()*V,ct=I*(.14+B()*.28),bt=30+B()*70;for(let Xt=0;Xt<26;Xt++){let mt=lt+(B()-.5)*bt*3,Et=ct+(B()-.6)*bt*.5,N=bt*(.15+B()*.4),j=A.createRadialGradient(mt,Et,0,mt,Et,N);j.addColorStop(0,"rgba(255,255,255,.16)"),j.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=j;for(let G of[-V,0,V])A.save(),A.translate(G,0),A.fillRect(mt-N,Et-N,N*2,N*2),A.restore()}}}),o=new qt(new Ye(420,40,24),new qn({map:a,side:gn,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=Pn(512,512,(A,V,I,B)=>{A.fillStyle="#808080",A.fillRect(0,0,V,I);for(let C=0;C<1500;C++){let U=B()*V,lt=B()*I,ct=12+B()*40,bt=B()<.5?255:0;A.strokeStyle=`rgba(${bt},${bt},${bt},.10)`,A.lineWidth=1+B()*3;for(let Xt of[-V,0,V])A.beginPath(),A.moveTo(U+Xt,lt),A.quadraticCurveTo(U+Xt+ct/2,lt-3-B()*4,U+Xt+ct,lt),A.stroke()}},[46,46],!0),c=e(new ke(700,900),pe({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[A,V,I,B,C]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let U=new Ye(1,40,18,0,Eo,0,Math.PI/2),lt=U.attributes.position;for(let bt=0;bt<lt.count;bt++){let Xt=lt.getX(bt),mt=lt.getZ(bt),Et=lt.getY(bt);lt.setY(bt,Et*(.55+.75*Qi(Xt*2.6+A,3,mt*2.6)))}U.computeVertexNormals(),e(U,pe({color:C,roughness:1,envMapIntensity:.3}),A,-17,V,{cast:!1}).scale.set(I*.55,B,I)}let h=A=>(V,I,B,C)=>{V.fillStyle=A?"#777":"#77797c",V.fillRect(0,0,I,B);for(let U=0;U<60;U++){let lt=C()*I,ct=C()*B,bt=40+C()*120,Xt=V.createRadialGradient(lt,ct,0,lt,ct,bt);Xt.addColorStop(0,C()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),Xt.addColorStop(1,"rgba(0,0,0,0)"),V.fillStyle=Xt;for(let mt of[-I,0,I])for(let Et of[-B,0,B])V.save(),V.translate(mt,Et),V.fillRect(lt-bt,ct-bt,bt*2,bt*2),V.restore()}for(let U=0;U<52e3;U++){let lt=A?C()*255|0:40+C()*150|0;V.fillStyle=`rgba(${lt},${lt},${lt+3},${A?.5:.42})`;let ct=1+C()*2.2;V.fillRect(C()*I,C()*B,ct,ct)}},u=e(new ke(16,280),pe({map:Pn(1024,1024,h(!1),[1.6,28]),bumpMap:Pn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let d=pe({color:13214268,roughness:.9});for(let A of[-6.9,-6.5,6.9,6.5]){let V=e(new ke(.16,280),d,A,.012,0,{cast:!1});V.rotation.x=-Math.PI/2}let f=new qn({color:2763565,transparent:!0,opacity:.5});for(let A=0;A<9;A++){let V=[],I=-6+r()*12,B=-55+A*13;for(let U=0;U<9;U++)V.push(ps(I,.013,B)),I+=(r()-.5)*1.5,B+=r()*1.3;let C=new qt(new Zi(new Fi(V),40,.022,3),f);C.scale.y=.1,C.position.y=.012,i.add(C)}let x=Pn(256,256,(A,V,I,B)=>{A.fillStyle="#b5b3ab",A.fillRect(0,0,V,I);for(let C=0;C<9e3;C++){let U=90+B()*150|0;A.fillStyle=`rgba(${U},${U},${U-6},.16)`,A.fillRect(B()*V,B()*I,2,2)}for(let C=0;C<14;C++)A.fillStyle="rgba(60,66,52,.07)",A.fillRect(B()*V,0,6+B()*20,I)},[40,1]),y=pe({map:x,roughness:.95});n(.5,.3,280,y,7.95,.13,0),n(2,.3,280,y,-9.6,.13,0);let p=Pn(512,512,(A,V,I,B)=>{A.fillStyle="#5f7a3c",A.fillRect(0,0,V,I);for(let C=0;C<14e3;C++){let U=B()*V,lt=B()*I,ct=5+B()*12,bt=B()*7;A.strokeStyle=`hsla(${70+B()*34},${28+B()*28}%,${20+B()*32}%,.55)`,A.lineWidth=1+B(),A.beginPath(),A.moveTo(U,lt),A.lineTo(U+Math.cos(bt)*ct,lt+Math.sin(bt)*ct),A.stroke()}},[2,56]),m=pe({map:p,roughness:1,envMapIntensity:.3}),v=e(new ke(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let R=Pn(512,256,(A,V,I,B)=>{A.fillStyle="#6d6a62",A.fillRect(0,0,V,I);for(let C=0;C<5;C++){let U=-B()*50;for(;U<V;){let lt=44+B()*56,ct=52+B()*20;A.fillStyle=`hsl(${36+B()*18},${6+B()*7}%,${ct}%)`,A.beginPath(),A.roundRect(U+2,C*51+2,lt-4,47,9),A.fill(),A.fillStyle="rgba(255,255,255,.10)",A.fillRect(U+6,C*51+5,lt-12,4),U+=lt}}for(let C=0;C<5e3;C++)A.fillStyle=`rgba(${B()<.5?"40,44,34":"230,228,215"},.10)`,A.fillRect(B()*V,B()*I,3,3)},[28,1]);n(.9,2.7,280,pe({map:R,bumpMap:R,bumpScale:3,roughness:1}),14.4,1.5,0);{let A=new ke(80,280,40,90),V=A.attributes.position;for(let C=0;C<V.count;C++){let U=V.getX(C)+40,lt=V.getY(C);V.setZ(C,Math.pow(U,.92)*.62+(Qi(U*.09,1,lt*.06)-.5)*9*oe(U/10)+(Qi(U*.4,5,lt*.4)-.5)*1.4)}A.computeVertexNormals();let I=p.clone();I.repeat.set(12,42);let B=e(A,pe({map:I,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});B.rotation.x=-Math.PI/2}{let A=e(new ke(26,280),m,-21,-7.6,0,{cast:!1});A.rotation.set(-Math.PI/2,-.68,0,"YXZ"),A.rotation.order="ZYX",A.rotation.set(-Math.PI/2,-.68,0)}{let V=new Zn(new Tn(.26,2.5,.42),pe({roughness:.7}),290),I=new ge,B=new ee;for(let U=0;U<290;U++)I.makeTranslation(-10,1.5,-138+U*.95),V.setMatrixAt(U,I),V.setColorAt(U,B.setHex(U&1?2500650:15855592));V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,i.add(V);let C=pe({color:15329247,roughness:.75});n(.42,.34,280,C,-10,2.85,0),n(.34,.22,280,C,-10,.55,0)}let M=Pn(256,256,(A,V,I,B)=>{for(let C=0;C<105;C++){let U=B()*7,lt=Math.sqrt(B())*96,ct=128+Math.cos(U)*lt,bt=128+Math.sin(U)*lt;A.save(),A.translate(ct,bt),A.rotate(B()*7),A.fillStyle=`hsl(${78+B()*34},${30+B()*26}%,${20+B()*32}%)`,A.beginPath(),A.moveTo(-17,0),A.quadraticCurveTo(0,-10,17,0),A.quadraticCurveTo(0,10,-17,0),A.fill(),A.strokeStyle="rgba(225,235,180,.35)",A.lineWidth=1,A.beginPath(),A.moveTo(-15,0),A.lineTo(15,0),A.stroke(),A.restore()}}),P=[],w=[],g=(A,V,I,B)=>{let C=A>14?3+(A-14.8)*.55:.26,U=e(new He(.22*B,.42*B,I,10),pe({color:6968386,roughness:1}),A,C+I/2,V);U.rotation.z=(r()-.5)*.1;for(let lt=0;lt<4;lt++)P.push([A+(r()-.5)*3.4*B,C+I+(r()-.2)*2*B,V+(r()-.5)*3.4*B,2.7*B,2.1*B,2.7*B,64]);A<14&&(t.col.push({x:A,z:V,r:.5*B,h:C+I}),t.sniff.push({x:A,z:V,r:.5*B,n:"\u5927\u6A39"}),s(A,V,5*B,5*B,.5,.29))};g(11.6,-30,7,1.1),g(11.4,2.5,6.5,1),g(11.8,44,7.4,1.15);for(let A=0;A<20;A++)g(20+r()*26,-120+A*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let A=-134;A<136;A+=5.2)P.push([15.8+r()*2,3.4+r()*.8,A+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let A=-130;A<130;A+=7.5)P.push([-13.6-r()*2,-1.7,A+r()*3,2.2,1.5+r()*.6,3,30]);for(let A of[1,-1])for(let V=0;V<7;V++)P.push([-7+V*3.1,1.3,A*(66+r()*2),2.4,2.2+r(),2,40]);{let A=P.reduce((U,lt)=>U+lt[6],0),V=new Zn(new ke(2,2),pe({map:M,alphaTest:.45,side:Re,roughness:.9,envMapIntensity:.35}),A),I=new an,B=new ee,C=0;for(let[U,lt,ct,bt,Xt,mt,Et]of P)for(let N=0;N<Et;N++){let j=r()*2-1,G=r()*Eo,Q=Math.sqrt(1-j*j),nt=ps(Q*Math.cos(G),j,Q*Math.sin(G)),ft=.72+.3*r();I.position.set(U+nt.x*bt*ft,lt+nt.y*Xt*ft,ct+nt.z*mt*ft),I.lookAt(I.position.x+nt.x+(r()-.5)*.9,I.position.y+nt.y+.35+(r()-.5)*.9,I.position.z+nt.z+(r()-.5)*.9),I.rotateZ(r()*7),I.scale.setScalar(.75+r()*.55),I.updateMatrix(),V.setMatrixAt(C,I.matrix);let pt=.62+.38*(j*.5+.5)+r()*.16;V.setColorAt(C++,B.setRGB(pt*(.94+r()*.14),pt,pt*.9))}V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,i.add(V)}{let A=new Ne;A.setAttribute("position",new fe([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),A.setAttribute("normal",new fe([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),A.setIndex([0,1,2,1,3,2,2,3,4]);let V=7e3,I=new Zn(A,pe({side:Re,roughness:.9,envMapIntensity:.3}),V),B=new an,C=new ee;for(let U=0;U<V;U++){let lt=U%7===0;B.position.set(lt?-10.75-r()*.9:8.35+r()*5.5,lt?-.15:.24,-62+r()*124),B.rotation.set(0,r()*7,(r()-.5)*.4),B.scale.set(1,.28+r()*r()*.75,1),B.updateMatrix(),I.setMatrixAt(U,B.matrix),C.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),I.setColorAt(U,C)}I.receiveShadow=!0,I.frustumCulled=!1,i.add(I)}{let A=new Ui(.16,6);A.scale(1,.55,1);let V=new Zn(A,pe({side:Re,roughness:1}),240),I=new an,B=new ee;for(let C=0;C<240;C++)I.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),I.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),I.scale.setScalar(.6+r()*.9),I.updateMatrix(),V.setMatrixAt(C,I.matrix),V.setColorAt(C,B.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));V.castShadow=V.receiveShadow=!0,V.frustumCulled=!1,i.add(V)}let _=pe({color:10134438,roughness:.45,metalness:.6});for(let A of[-46,-22,16,34,52]){e(new He(.16,.24,17,14),_,8.9,8.6,A);let V=e(new He(.1,.12,3.6,10),_,7.3,17,A);V.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,pe({color:15263970,roughness:.4}),5.4,17.2,A,{r:.08}),e(new He(.42,.46,1.5,14),_,8.9,1,A),t.col.push({x:8.9,z:A,r:.5,h:17}),t.sniff.push({x:8.9,z:A,r:.5,n:"\u71C8\u67F1"}),s(8.9,A,2.4,2.4,.6,.29)}{let A=pe({color:12069162,roughness:.45}),V=new be;V.position.set(9,.26,-10),i.add(V),e(new He(.55,.62,1.9,20),A,0,.95,0,{p:V}),e(new Ye(.56,20,12,0,Eo,0,Math.PI/2),A,0,1.9,0,{p:V}),e(new He(.75,.75,.2,20),A,0,.1,0,{p:V});for(let I of[-1,1]){let B=e(new He(.24,.24,.4,14),A,I*.65,1.35,0,{p:V});B.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let A=pe({color:9396024,roughness:.7}),V=pe({color:3488059,roughness:.5,metalness:.4}),I=new be;I.position.set(11.4,.26,-19),I.rotation.y=-Math.PI/2,i.add(I);for(let B=0;B<4;B++)n(6.4,.16,.46,A,0,1.75,-.75+B*.54,{p:I,r:.04});for(let B=0;B<3;B++){let C=n(6.4,.46,.14,A,0,2.35+B*.58,-1.05-B*.12,{p:I,r:.04});C.rotation.x=-.2}for(let B of[-2.7,2.7])n(.2,1.7,.2,V,B,.85,.8,{p:I}),n(.2,3.6,.2,V,B,1.8,-1.05,{p:I}).rotation.x=-.1,n(.2,.16,2,V,B,1.62,-.1,{p:I});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let A of[1,-1])for(let V=0;V<5;V++){let I=pe({color:V&1?15789798:14246188,roughness:.6});n(3,2.4,1,I,-6.4+V*3.2,1.2,A*58.5,{r:.25})}{let A=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(I=>new It(...I));e(new tr(A,40),new mn({color:15044512,roughness:.3,clearcoat:.6,side:Re}),4.8,.02,10);let V=e(new Ui(1.24,36),new mn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});V.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[A,V,I]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let B=new Oi,C=r()*9;for(let lt=0;lt<=40;lt++){let ct=lt/40*Eo,bt=I*(1+.16*Math.sin(ct*3+C)+.1*Math.sin(ct*5+C*2));lt?B.lineTo(Math.cos(ct)*bt*1.25,Math.sin(ct)*bt):B.moveTo(Math.cos(ct)*bt*1.25,Math.sin(ct)*bt)}let U=e(new er(B,24),new mn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),A,.016,V,{cast:!1});U.rotation.x=-Math.PI/2,t.puddles.push({x:A,z:V,r:I*1.05})}let L=pe({color:6112048,roughness:1});for(let[A,V]of[[10.9,-39],[10.6,25],[11,10]]){let I=new Ye(1,26,12,0,Eo,0,Math.PI/2),B=I.attributes.position;for(let U=0;U<B.count;U++){let lt=.8+.4*Qi(B.getX(U)*4+A,B.getY(U)*4,B.getZ(U)*4+V);B.setXYZ(U,B.getX(U)*lt,B.getY(U)*lt,B.getZ(U)*lt)}I.computeVertexNormals();let C=e(I,L,A,.24,V);C.scale.set(1.15,.34,1.15),t.mounds.push({x:A,z:V,o:C,done:!1})}let S=(A,V,I,B,C,U={})=>{V.traverse(lt=>{lt.isMesh&&(lt.castShadow=lt.receiveShadow=!0)}),i.add(V),t.items.push({name:A,o:V,x:I,z:B,y:U.y0??C,r:C,vx:0,vz:0,vy:0,held:!1,sh:s(I,B,C*3.2,C*3.2,.7,.03),...U})},O=Pn(256,128,(A,V,I,B)=>{A.fillStyle="#d9e24a",A.fillRect(0,0,V,I);for(let C=0;C<9e3;C++){A.strokeStyle=`rgba(${B()<.5?"255,255,190":"120,130,20"},.3)`,A.beginPath();let U=B()*V,lt=B()*I;A.moveTo(U,lt),A.lineTo(U+B()*4-2,lt+B()*4-2),A.stroke()}A.strokeStyle="#fbfbf2",A.lineWidth=5,A.beginPath();for(let C=0;C<=V;C++)A.lineTo(C,I/2+Math.sin(C/V*Math.PI*4)*30);A.stroke()});S("\u6CE2\u6CE2",new qt(new Ye(.55,30,20),pe({map:O,roughness:1})),2.5,-3,.55,{roll:!0});{let A=new be,V=pe({color:8018750,roughness:1}),I=new qt(new Zi(new Fi([ps(-1.5,0,0),ps(-.5,.08,.1),ps(.5,-.02,-.05),ps(1.5,.1,.12)]),24,.11,7),V);A.add(I);let B=new qt(new He(.04,.07,.7,6),V);B.position.set(.6,.22,.2),B.rotation.set(.7,0,-.5),A.add(B),S("\u6A39\u679D",A,-5.2,-24,.3,{y0:.12})}let W=pe({color:8226708,roughness:.75}),k=new mn({color:4942438,roughness:.4,sheen:1,sheenColor:new ee(.4,.2,.5)}),Y=pe({color:10134704,roughness:.8,side:Re}),Z=pe({color:3883080,roughness:.8,side:Re}),tt=pe({color:13068378,roughness:.7}),K=pe({color:14186794,roughness:.3}),it=new Oi;it.moveTo(0,.3),it.quadraticCurveTo(.6,.42,1.25,.05),it.quadraticCurveTo(.9,-.2,.5,-.34),it.quadraticCurveTo(.2,-.4,0,-.36);let rt=new er(it,10);rt.rotateX(-Math.PI/2);let ut=[],St=(A,V,I)=>{let B=new be,C=new qt(new Ye(.42,20,14),W);C.scale.set(.78,.82,1.35),C.position.y=.62,C.rotation.x=-.18,B.add(C);let U=new be;U.position.set(0,.86,.42);let lt=new qt(new Ni(.17,.26,6,12),k);lt.position.y=.1,lt.rotation.x=.25,U.add(lt);let ct=new qt(new Ye(.17,16,12),W);ct.position.set(0,.38,.08),U.add(ct);let bt=new qt(new Ts(.045,.2,8),Z);bt.rotation.x=Math.PI/2,bt.position.set(0,.36,.31),U.add(bt);for(let Et of[1,-1]){let N=new qt(new Ye(.03,8,6),K);N.position.set(Et*.14,.41,.15),U.add(N)}B.add(U);let Xt=new qt(new Tn(.4,.05,.62),Z);Xt.position.set(0,.55,-.72),Xt.rotation.x=.12,B.add(Xt);let mt=[];for(let Et of[1,-1]){let N=new be;N.position.set(Et*.26,.78,.05);let j=new qt(rt,Y);j.scale.x=Et,N.add(j),B.add(N),mt.push(N);let G=new qt(new Ye(.36,14,10),Y);G.scale.set(.28,.62,1.25),G.position.set(Et*.29,.66,-.08),B.add(G),(mt.fold||(mt.fold=[])).push(G);let Q=new qt(new He(.03,.03,.34,6),tt);Q.position.set(Et*.12,.17,.05),B.add(Q)}B.traverse(Et=>{Et.isMesh&&(Et.castShadow=!0)}),B.scale.setScalar(.92),i.add(B),ut.push({g:B,h:U,ws:mt,f:I,x:A,z:V,y:0,a:r()*7,t:r()*3,m:0,v:ps()})};[[1,-8],[-4,14],[2,-44]].forEach(([A,V],I)=>{for(let B=0;B<6;B++)St(A+(r()-.5)*5,V+(r()-.5)*5,I)}),t.scare=(A,V,I,B)=>{let C=new Set;for(let U of ut)U.m===0&&Math.hypot(U.x-A,U.z-V)<I&&C.add(U.f);if(C.size){for(let U of ut)if(C.has(U.f)&&U.m===0){U.m=1,U.t=-Math.random()*.25;let lt=Math.atan2(U.x-A,U.z-V)+(Math.random()-.5)*.9;U.v.set(Math.sin(lt)*8,8+Math.random()*3,Math.cos(lt)*8)}B&&B()}};let gt=[];for(let A=0;A<4;A++){let V=new be,I=new Oi;I.moveTo(0,0),I.bezierCurveTo(.1,.35,.42,.38,.4,.12),I.bezierCurveTo(.38,0,.2,-.02,.24,-.12),I.bezierCurveTo(.22,-.3,.04,-.22,0,0);let B=pe({color:[15913034,16777215,15766090,9422054][A],side:Re,roughness:.8}),C=new er(I,8);C.rotateX(-Math.PI/2);let U=[1,-1].map(lt=>{let ct=new qt(C,B);return ct.scale.x=lt,V.add(ct),ct});i.add(V),gt.push({g:V,w:U,x:10+r()*2,z:-40+A*26,p:r()*9})}let Pt=0;return t.update=(A,V,I,B)=>{Pt+=A,l.offset.set(Pt*.004,Pt*.006),o.position.set(V*.6,0,I),t.scare(V,I,B>9?6.5:B>1?3.4:2.2,t.onScare);for(let C of ut){C.t+=A;let U=C.g;if(C.m===0)C.t>1.4&&(C.t=-Math.random()*1.6,C.act=Math.random()<.55?"p":"w",C.a+=(Math.random()-.5)*2.2),C.t>0&&C.act==="w"?(C.x+=Math.sin(C.a)*A*1.1,C.z+=Math.cos(C.a)*A*1.1,C.x=oe(C.x,-7.5,6.5),C.h.position.z=.42+.07*Math.sin(C.t*18),C.h.rotation.x=0):C.h.rotation.x=C.act==="p"&&C.t>0?Math.max(0,Math.sin(C.t*9))*1.5:0,C.y=0,U.rotation.set(0,C.a,0);else if(C.m===1&&C.t>0){if(C.x+=C.v.x*A,C.z+=C.v.z*A,C.y+=C.v.y*A,C.v.y=Math.max(C.v.y-3*A,1.5),C.a=Math.atan2(C.v.x,C.v.z),U.rotation.set(-.35,C.a,0),C.t>5){if(C.m=2,C.t=0,ut.find(bt=>bt.f===C.f)===C){let bt;do bt=-48+Math.random()*96;while(Math.abs(bt-I)<22);C.lead=[(Math.random()-.5)*8,bt]}let ct=ut.find(bt=>bt.f===C.f).lead||[0,I>0?-30:30];C.tx=oe(ct[0]+(Math.random()-.5)*5,-7,6),C.tz=ct[1]+(Math.random()-.5)*5,C.x=C.tx-14,C.z=C.tz-10,C.y=16}}else if(C.m===2){let ct=oe(C.t/2.6);C.x=Ft(C.tx-14,C.tx,ct),C.z=Ft(C.tz-10,C.tz,ct),C.y=16*(1-ct)*(1-ct),U.rotation.set(.1-.3*ct,Math.atan2(14,10),0),ct>=1&&(C.m=0,C.t=0,C.a=Math.atan2(14,10))}let lt=C.m>0&&(C.m!==1||C.t>0);C.ws.forEach((ct,bt)=>{ct.visible=lt,ct.rotation.z=(bt?-1:1)*Math.sin(Pt*(C.m===1?34:24)+C.x)*1.05}),C.ws.fold.forEach(ct=>ct.visible=!lt),U.position.set(C.x,C.y+(C.y<.3?t.groundAt(C.x):0),C.z)}for(let C of gt){let U=Pt*.5+C.p;C.g.position.set(C.x+Math.sin(U*1.3)*3,1.9+Math.sin(U*2.7)*.7+Math.sin(Pt*9+C.p)*.12,C.z+Math.sin(U*.8)*7),C.g.rotation.y=U*1.3,C.w.forEach((lt,ct)=>lt.rotation.z=(ct?-1:1)*(.25+Math.abs(Math.sin(Pt*11+C.p))*1.1))}},t}var ps,Eo,Pn,pe,Sm=ti(()=>{ds();rd();Ns();ps=(i=0,t=0,e=0)=>new X(i,t,e),Eo=Math.PI*2,Pn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,Kn(i*3+t+7));let a=new fi(r);return a.colorSpace=s?ai:hn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=di,a.repeat.set(n[0],n[1])),a},pe=i=>new sn(i)});function Os(){try{if(!$t){$t=new(window.AudioContext||window.webkitAudioContext),es=$t.createGain(),es.gain.value=.7;let i=$t.createDynamicsCompressor();es.connect(i),i.connect($t.destination),wo=$t.createBuffer(1,$t.sampleRate*2,$t.sampleRate);let t=wo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}$t.state!=="running"&&$t.resume()}catch{}}function bm(i){ln=i,es&&(es.gain.value=i?0:.7)}function Mn(i,t,e,n,s,r="bandpass",a=.004){let o=$t.createBufferSource();o.buffer=wo,o.loop=!0;let l=$t.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=$t.createGain();return od(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(es),o.start(i,Math.random()),o.stop(i+t+.1),l}function ld(i=1){if(!(!$t||ln))for(let t=0;t<i;t++){let e=$t.currentTime+.02+t*.27,n=.94+Math.random()*.12,s=$t.createGain();od(s,e,.012,.85,.17),s.connect(es);let r=$t.createBiquadFilter(),a=$t.createBiquadFilter();r.type=a.type="bandpass",r.frequency.setValueAtTime(700*n,e),r.frequency.linearRampToValueAtTime(1150*n,e+.05),r.frequency.linearRampToValueAtTime(620*n,e+.17),r.Q.value=2.2,a.frequency.value=2300*n,a.Q.value=3,r.connect(s);let o=$t.createGain();o.gain.value=.5,a.connect(o),o.connect(s);for(let[l,c]of[[1,1],[1.505,.35]]){let h=$t.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(330*n*l,e),h.frequency.linearRampToValueAtTime(610*n*l,e+.045),h.frequency.exponentialRampToValueAtTime(270*n*l,e+.2);let u=$t.createGain();u.gain.value=c*1.4,h.connect(u),u.connect(r),u.connect(a),h.start(e),h.stop(e+.25)}Mn(e,.13,1500*n,.8,.28)}}function Em(i=1){if($t&&!ln){let t=$t.currentTime;Mn(t,.025,3600+Math.random()*1400,3,.05*i),Mn(t,.05,260,1,.1*i)}}function wm(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<3;t++)Mn(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Tm(){if($t&&!ln){let i=$t.currentTime;Mn(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Am(i){$t&&!ln&&Mn($t.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function Rm(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<13;t++)Mn(i+t*.085,.07,520+(t&1)*240,1.2,.22*(1-t/18),"bandpass",.02)}}function cd(){$t&&!ln&&Mn($t.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function Cm(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<42;t++)Mn(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function To(){if($t&&!ln){let i=$t.currentTime;[784,1047,1319].forEach((t,e)=>{let n=$t.createOscillator(),s=$t.createGain();n.type="sine",n.frequency.value=t,od(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(es),n.start(i+e*.09),n.stop(i+1)})}}function hd(){$t&&!ln&&Mn($t.currentTime,.12,300,1,.35)}function Pm(i){$t&&!ln&&Mn($t.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function Im(){$t&&!ln&&(Mn($t.currentTime,.03,3e3,1,.3),Mn($t.currentTime+.07,.04,2200,1,.25))}function ia(){if($t&&!ln)for(let i=0;i<6;i++)Mn($t.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function dr(i,t=0){if(!$t||!na&&!i)return;let e=$t.currentTime;if(!na){let n=$t.createGain();n.gain.value=0,n.connect(es);let s=$t.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=$t.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=$t.createOscillator();a.type="square",a.frequency.value=237;let o=$t.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=$t.createBufferSource();l.buffer=wo,l.loop=!0;let c=$t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=$t.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),na={g:n,o:r,f:s}}na.g.gain.setTargetAtTime(i?.1:0,e,.04),na.o.frequency.setTargetAtTime(118-t*22,e,.05),na.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function Lm(){if($t&&!ln){let i=$t.currentTime;Mn(i,.03,5200,5,.3),Mn(i+.055,.035,3700,6,.34)}}function Dm(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<4;t++)Mn(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function Nm(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<5;t++)Mn(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function Um(){if($t&&!ln){let i=$t.currentTime;for(let t=0;t<16;t++)Mn(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function ud(i){if(!$t||!nh&&!i)return;let t=$t.currentTime;if(!nh){let e=$t.createGain();e.gain.value=0,e.connect(es);let n=$t.createBufferSource();n.buffer=wo,n.loop=!0,n.playbackRate.value=.5;let s=$t.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=$t.createGain();r.gain.value=.6;let a=$t.createOscillator(),o=$t.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),nh={g:e}}nh.g.gain.setTargetAtTime(i?.13:0,t,.6)}var $t,es,wo,ln,od,na,nh,Fm=ti(()=>{ln=!1;od=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};na=null;nh=null});var K1=o0(()=>{ds();tm();gm();_m();Sm();Fm();Ns();var he=i=>document.querySelector(i),rh=Math.PI*2,Ue=(i=0,t=0,e=0)=>new X(i,t,e),la=i=>Math.atan2(Math.sin(i),Math.cos(i)),dd=new URLSearchParams(location.search),da=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,ms={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},gs=he("#c"),bn;try{bn=new Xc({canvas:gs,antialias:!0,powerPreference:"high-performance"})}catch(i){throw he("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Ym=Math.min(devicePixelRatio||1,2),ca=1,mr=Ym;bn.setPixelRatio(mr);bn.toneMapping=ro;bn.toneMappingExposure=1.02;bn.shadowMap.enabled=!0;bn.shadowMap.type=ir;var In=new Js;In.background=new ee(15327442);var _1=new $r(bn);In.environment=_1.fromScene(new Zc,.04).texture;In.environmentIntensity=.46;var Xe=new Rn(38,1,.15,140),Cd=Ue(.62,.8,.46).normalize(),zn=new no(16772306,2.15);zn.castShadow=!0;zn.shadow.mapSize.set(2048,2048);Object.assign(zn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});zn.shadow.bias=-.0012;zn.shadow.normalBias=.035;zn.shadow.radius=3;In.add(zn,zn.target);var Md=new Ka(15397631,13212266,.32);In.add(Md);var y1={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Po={},Pe=null,Rt=null,ce;function v1(i){if(Po[i])return Po[i];let t=new be;In.add(t);let e;return i==="groom"?e=vm(t):i==="walk"?e=Mm(t):(e=xm(t),Object.assign(e,{root:t,treats:[],room:Fs,light:y1,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Po[i]=e}function No(){let i=innerWidth,t=innerHeight;bn.setPixelRatio(mr),bn.setSize(i,t,!1),Xe.aspect=i/t,Xe.fov=i<t?46:36,Xe.updateProjectionMatrix()}addEventListener("resize",No);addEventListener("orientationchange",()=>setTimeout(No,250));No();var Zm={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u590F\u5929\u6E05\u723D\u88DD"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},Io=Zm.home,ns={},ah={},ch=i=>Pe==="home"?i:i+"."+Pe;function Pd(){let i=Io.filter(t=>(ns[t[0]]||0)>=(t[2]||1)).length;he("#tn").textContent=i+"/"+Io.length,he("#tl").innerHTML=Io.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(ns[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function Ze(i,t){let e=Io.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=ah[i]||(ah[i]=[]);if(r.includes(t))return;r.push(t),ms.set(ch("sets"),ah)}let s=ns[i]||0;s>=n||(ns[i]=s+1,ms.set(ch("prog"),ns),ns[i]>=n&&(Si("\u5B8C\u6210\uFF1A"+e[1]),To()),(i!=="walk"||ns[i]%10===0||ns[i]>=n)&&Pd())}var Om;function Si(i){let t=he("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(Om),Om=setTimeout(()=>t.classList.remove("on"),2300)}var Kt=Ue(-13.4,.16,-11.4),z={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},Qt={yaw:.05,pitch:.1,dist:13,tgt:Ue(),drag:0,ty:2.5,boost:0},En={x:0,y:0,run:!1,keys:{}},Sd=200,$m=[],ra=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<Sd;e++){let n=t()*rh,s=e/Sd,r=1.12*Math.sqrt(t())*(1-.35*s*s);$m.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var Ao=new ge,bd=new Cn,Bm=new On;function hh(){if(Pe!=="home")return;let i=Math.floor(Rt.food.level*Sd),t=0;for(let e=0;e<i;e++){let n=$m[e];Ao.compose(Ue(Rt.food.x+n[0],n[1]+.05,Rt.food.z+n[2]),bd.setFromEuler(Bm.set(n[3],n[3]*2,0)),Ue(1,.72,1)),Rt.kib.setMatrixAt(t++,Ao)}for(let e of ra)Ao.compose(e.p,bd.setFromEuler(Bm.set(e.a,e.a*1.3,0)),Ue(1,.72,1)),t<260&&Rt.kib.setMatrixAt(t++,Ao);Rt.kib.count=t,Rt.kib.instanceMatrix.needsUpdate=!0}var ha=-1;function M1(){if(!(ha>=0)){if(Rt.food.level>.8){Si("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}ha=0,Si("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),Cm(),Ze("call")}}function S1(i){if(Pe==="home"){if(ha>=0){ha+=i;let t=Rt.scoop,e=ha,n=Lt(0,.45,e)*(1-Lt(2,2.6,e));if(t.visible=!0,t.position.set(Rt.food.x+Ft(9,1.5,n),Ft(13,4.4,n),Rt.food.z),t.rotation.z=1.95*Lt(.35,.75,e)*(1-Lt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)ra.push({p:Ue(Rt.food.x+.25+(Math.random()-.5)*.6,3.9,Rt.food.z+(Math.random()-.5)*.6),v:Ue((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Rt.food.level=Math.min(1,Rt.food.level+i*.85)}e>2.7&&(ha=-1,t.visible=!1),hh()}if(ra.length){for(let t=ra.length-1;t>=0;t--){let e=ra[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*Rt.food.level&&ra.splice(t,1)}hh()}}}var Jm=new Ni(.13,.9,6,12),Km=new sn({color:11821615,roughness:.7});function b1(i,t){i.open=!0,i.t=0,ia(),Ze("gift",t);let e=new qt(Jm,Km);e.castShadow=!0;let n=Math.atan2(Kt.x-i.x,Kt.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),Rt.root.add(e),Rt.treats.push({m:e,v:Ue(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:Rt.studio&&i.z<-8&&i.x<0?.16:0})}function E1(i,t,e){let n=new qt(Jm,Km);n.castShadow=!0,n.position.set(i,t,e),Rt.root.add(n);let s=z.yaw+(Math.random()-.5);Rt.treats.push({m:n,v:Ue(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Rt.groundAt?Rt.groundAt(i,e):0})}var Oo=70,Id=new Ne,Lo=new Float32Array(Oo*3).fill(-50),Ed=Array.from({length:Oo},()=>Ue()),Ro=new Float32Array(Oo);Id.setAttribute("position",new Le(Lo,3));var Ld=new Ua(Id,new Hr({color:14129830,size:.13,transparent:!0,opacity:.75}));Ld.frustumCulled=!1;In.add(Ld);var w1=0;function zm(i,t,e=14129830){Ld.material.color.setHex(e);let n=w1++%Oo;Lo.set([i.x,i.y,i.z],n*3),Ed[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),Ro[n]=.8}function T1(i){let t=0;for(let e=0;e<Oo;e++)if(Ro[e]>0){t=1,Ro[e]-=i,Ed[e].y-=16*i;for(let n=0;n<3;n++)Lo[e*3+n]+=Ed[e].getComponent(n)*i;(Ro[e]<=0||Lo[e*3+1]<0)&&(Lo[e*3+1]=-50,Ro[e]=0)}t&&(Id.attributes.position.needsUpdate=!0)}var A1={sit:1,lie:1,sleep:1,beg:1,belly:1};function tn(i,t={}){if(!ce||!z.playing)return;Os();let e=z.act;if(!(e&&e.n==="jump")){if(z.idle=0,z.auto=null,A1[i]&&i!=="belly"&&z.rest===i&&!e){z.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){z.act=null,z.rest=i,z.restT=0,i==="beg"&&Ze("beg");return}i==="bark"&&(ld(2),Pe==="walk"&&(Rt.scare(Kt.x,Kt.z,13,Rt.onScare),Kt.x<-5&&Ze("bark")),Pe==="home"&&(Rt.food.level<.8&&Math.hypot(Kt.x-Rt.food.x,Kt.z-Rt.food.z)<14||Rt.food.level<.12)&&M1()),i==="shake"&&Rm(),i==="jump"&&(z.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(z.rest=null),z.act={n:i,t:0,k:0,...t}}}var R1={bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function fh(){let i=Ue(Math.sin(z.yaw),0,Math.cos(z.yaw)),t=Kt.x+i.x*2.2,e=Kt.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(z.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+z.held.name,f:jm};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};return Rt.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>sa(a.m.position.x,a.m.position.z,2.35,()=>tn("treat",{t0:a}))})),Rt.food.level>.03&&r(n(Rt.food.x,Rt.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>sa(Rt.food.x,Rt.food.z,3.02,()=>tn("eat"))}),r(n(Rt.water.x,Rt.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>sa(Rt.water.x,Rt.water.z,3.02,()=>tn("drink"))}),Rt.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>sa(a.x,a.z,2.3,()=>tn("grab",{it:a}))})),Rt.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>tn("open",{g:a,i:o})})}),Rt.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>sa(a.x,a.z,2.2,()=>tn("dig",{md:a}))})}),Rt.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>sa(a.x,a.z,a.r+2.5,()=>tn("sniff",{sn:a,i:o}))})),s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>tn("lick")}}function sa(i,t,e,n){z.rest=null,z.act=null;let s=Math.atan2(i-Kt.x,t-Kt.z);z.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function jm(){let i=z.held;if(!i)return;z.held=null,i.held=!1,Rt.root.attach(i.o);let t=i.o.getWorldPosition(Ue());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(z.yaw)*2,i.vz=Math.cos(z.yaw)*2;let e=Rt.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,Ze("bed",i.name),Si(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var Qm=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],wd=i=>{z.outfit=i,ce.outfit(i),he("#wn").textContent=Qm[i]};function Dd(i){z.want=i,z.outfit=i,ce.outfit(i),he("#wn").textContent=Qm[i],ms.set("outfit",i),i&&z.playing&&Ze("wear",i),i===1&&z.playing&&Ze("vest")}var C1=()=>{let i=ce.off;for(let t in i)i[t]=0},Wt=(i,t)=>{ce.off[i]=(ce.off[i]||0)+t},Hm={HL:0,FL:.25,HR:.5,FR:.75},P1={HL:0,FL:.5,HR:.5,FR:1},An=0,km=0,fd=Ue(),Co=Ue(),aa=0,Td=Ue();function I1(i){if(Rt.fixed){z.speed=0,z.vyaw=0;return}let t=En.x,e=En.y,n=En.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(En.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&z.playing)z.idle=0,z.auto=null,z.act&&z.act.n!=="jump"&&z.act.n!=="bark"&&z.act.n!=="lick"&&(z.act=null),z.rest&&z.rest!=="beg"&&(z.rest=null),z.rest==="beg"&&(z.rest=null),a=Qt.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Ft(2.6,7.6,s);else if(z.auto){let l=z.auto,c=Math.hypot(l.x-Kt.x,l.z-Kt.z);l.t+=i;let h=Math.atan2(l.fx-Kt.x,l.fz-Kt.z);if(c<.22||l.t>2.2){z.speed=un(z.speed,0,14,i);let d=la(h-z.yaw);z.yaw+=d*Math.min(1,i*9),Math.abs(d)<.08&&(z.auto=null,l.cb());return}if(a=Math.atan2(l.x-Kt.x,l.z-Kt.z),Math.abs(la(a-h))>1.9&&c<2.2){z.yaw+=la(h-z.yaw)*Math.min(1,i*7);let d=3*i;Kt.x+=Math.sin(a)*d,Kt.z+=Math.cos(a)*d,z.speed=un(z.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=la(a-z.yaw),c=r?5.5:7.5;z.vyaw=un(z.vyaw,oe(l*8,-c,c),14,i),z.yaw+=z.vyaw*i,o*=Ft(.25,1,Lt(-.2,.75,Math.cos(l)))}else z.vyaw=un(z.vyaw,0,12,i);z.speed=un(z.speed,o,o>z.speed?5:9,i),Math.abs(z.speed)<.03&&(z.speed=0),Kt.x+=Math.sin(z.yaw)*z.speed*i,Kt.z+=Math.cos(z.yaw)*z.speed*i}function L1(){if(!Rt.fixed)for(let i of[1,-1]){let t=Kt.x+Math.sin(z.yaw)*i,e=Kt.z+Math.cos(z.yaw)*i,n=.95,s=0,r=0;for(let l of Rt.col)if(l.r){let c=t-l.x,h=e-l.z,u=Math.hypot(c,h),d=n+l.r;u<d&&u>1e-4&&(s+=c/u*(d-u),r+=h/u*(d-u))}else{let c=oe(t,l.x0,l.x1),h=oe(e,l.z0,l.z1),u=t-c,d=e-h,f=Math.hypot(u,d);f<n&&(f>1e-4?(s+=u/f*(n-f),r+=d/f*(n-f)):r+=l.z1-e+n)}if(Rt.lim){let l=Rt.lim;s+=oe(t+s,l.x0,l.x1)-(t+s),r+=oe(e+r,l.z0,l.z1)-(e+r),Kt.x+=s,Kt.z+=r;continue}let a=Fs.x-1.7,o=Fs.z-1.7;s+=oe(t+s,-a,a)-(t+s),r+=oe(e+r,-o,o)-(e+r),t+s<-5.6&&t+s>-22.4&&e+r<-17.2&&(r+=-17.2-(e+r)),Kt.x+=s,Kt.z+=r}}function t0(){if(Rt.groundAt)return Rt.groundAt(Kt.x,Kt.z);let i=Math.hypot(Kt.x-Rt.bed.x,Kt.z-Rt.bed.z),t=0;Math.abs(Kt.x+14)<5.6&&Math.abs(Kt.z+12)<3.6&&(t=.16);let e=Rt.rug;return Math.abs(Kt.x-e.x)<e.w/2&&Math.abs(Kt.z-e.z)<e.d/2&&(t=.16),Math.abs(Kt.x-21)<3&&Math.abs(Kt.z-9.3)<5.2&&(t=.16),i<4.6&&(t=Ft(.78,0,Lt(2.3,4.6,i))+.95*Math.exp(-(((i-3.3)/.75)**2))),t}var D1=i=>Math.hypot(Kt.x-Rt[i].x,Kt.z-Rt[i].z);function N1(i){C1();let t=z.act,e=z.rest?jn[z.rest]:Us,n=z.rest?6:9,s=z.speed,r=oe(Math.abs(s)/2.2),a=Lt(8,15,s),o=Ft(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Ft(.62,.42,a);if(z.gait=(z.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let M=Math.min(2.25,Math.abs(s)*l/o);for(let g in Hm){let _=(z.gait+Ft(Hm[g],P1[g],Lt(4,9,s)))%1,L,S=0,O=0;if(_<l)L=.5-_/l,O=Ft(-.05,.35*(g[0]==="H"?1.2:1),Lt(.55,1,_/l));else{let W=(_-l)/(1-l);L=-.5+W*W*(3-2*W),S=Math.sin(Math.PI*Math.pow(W,.8))*Ft(.42,.85,a),O=Ft(.9,-.15,W)}Wt(g+"z",L*M*r+(g[0]==="F"?.12*a:0)),Wt(g+"y",S*r),Wt(g+"a",O*r)}let P=z.gait*rh*2;Wt("y",(Math.sin(P)*Ft(.045,.12,a)-.1*a)*r),Wt("pitch",Math.sin(P*(a>.5?.5:1)+1)*Ft(.015,.055,a)*r),Wt("roll",Math.sin(z.gait*rh)*.035*r*(1-a)),Wt("spineYaw",Math.sin(z.gait*rh)*.05*r+oe(z.vyaw*.06,-.3,.3)),Wt("neck",Ft(.1,.28,a)*r+Math.sin(P+1)*.03*r),Wt("head",-.16*a*r),Wt("ear",(Math.sin(P+2)*.22+.12)*a),Wt("jaw",.32*a),Wt("tongue",.55*a);let w=Math.floor(z.gait*4);if(w!==km&&(km=w,Em(Ft(.6,1,a)),z.playing)){Ze("walk");for(let[g,_]of Rt.puddles.entries())if(Math.hypot(Kt.x-_.x,Kt.z-_.z)<_.r+.6){Nm(),Ze("puddle",g);let L=Math.min(1.6,.5+Math.abs(z.speed)*.08);for(let S=0;S<7;S++)zm(Ue(Kt.x+(Math.random()-.5)*1.4,.1,Kt.z+(Math.random()-.5)*1.6),Ue((Math.random()-.5)*L,0,(Math.random()-.5)*L),13624042);break}}}z.happy=un(z.happy,.35,.12,i);let c=z.happy+a*.4,h=Ft(8,17,oe(z.happy));z.rest==="sleep"&&(c=0),Wt("tail",.25*z.happy),Wt("tailYaw",Math.sin(An*h)*c*.75),z.happy>.7&&Wt("spineYaw",Math.sin(An*h)*.035*z.happy);let u=!t&&!z.held&&z.rest!=="sleep";if(z.pant=un(z.pant,u&&(z.rest==="sit"||z.happy>.75||z.warm>0)?1:0,3,i),z.warm=Math.max(0,(z.warm||0)+(a>.5?i*2:-i*.5)),z.warm=Math.min(z.warm,8),z.pant>.05){let M=Math.sin(An*15);Wt("jaw",(.6+.06*M)*z.pant),Wt("tongue",(.62+.05*M)*z.pant),Wt("chest",.008*M*z.pant),z.playing&&Math.floor(An*4.77)!==z.pi&&(z.pi=Math.floor(An*4.77),z.pant>.6&&Am(z.pi&1))}z.held&&(Wt("jaw",.42),Wt("head",-.1));let d=0,f=0;if(fd.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let M=t.t,P=R1[t.n],w=Lt(0,.18,M)*(1-Lt(P-.2,P,M)),g=(_,L)=>{let S=Math.floor(M*_);S!==t.k&&(t.k=S,L(S))};if(t.n==="bark"){let _=Math.max(0,Math.sin(oe(M%.27/.2)*Math.PI))*(M<.54?1:0);Wt("jaw",_*.75),Wt("neck",-.16*_-.1*w),Wt("head",-.12*w),Wt("ear",.5*_),Wt("pitch",-.03*_),Wt("y",.05*_),z.happy=Math.max(z.happy,.7)}else if(t.n==="shake"){let _=Math.sin(M*46),L=Math.sin(M*46-1.1),S=w*(1-M/P*.4);Wt("roll",L*.2*S),Wt("headRoll",_*.62*S),Wt("neckYaw",Math.sin(M*46-.4)*.16*S),Wt("ear",Math.abs(_)*1.1*S),Wt("spineYaw",L*.1*S),Wt("tailYaw",L*.8*S),Wt("lid",.8*w);let O=Math.cos(z.yaw),W=-Math.sin(z.yaw);fd.set(O*_,.18,W*_).multiplyScalar(.75*S)}else if(t.n==="lick"){let _=M%1.2/1.2;Wt("jaw",.28*Math.sin(_*Math.PI)*w),Wt("lick",Math.sin(_*Math.PI)**1.5*w),Wt("tongue",.5*Math.sin(_*Math.PI)*w),Wt("head",-.06*w)}else if(t.n==="wash"){e=jn.wash;let _=Math.sin(M*11);Wt("FRy",_*.2),Wt("FRz",Math.cos(M*11)*.1),Wt("head",.16*_),Wt("headRoll",.08*_),Wt("lid",.75*w),Wt("lick",Math.max(0,Math.sin(M*5.5))*.5),Wt("jaw",.1),n=7}else if(t.n==="roll"){if(e=M<.45?jn.lie:M<P-.5?jn.belly:jn.lie,n=M<.45?9:7,e===jn.belly){let _=Math.sin((M-.9)*7);Wt("roll",_*.42),Wt("spineYaw",Math.cos((M-.9)*7)*.24);for(let[L,S]of[["FL",0],["FR",2],["HL",1],["HR",3]])Wt(L+"y",Math.sin(M*8+S)*.22),Wt(L+"z",Math.cos(M*7+S)*.2);Wt("ear",-.4)}z.happy=1}else if(t.n==="dig"){e=jn.dig;let _=M*17;Wt("FLz",.75+.55*Math.sin(_)),Wt("FLy",Math.max(0,Math.cos(_))*.5),Wt("FRz",.75-.55*Math.sin(_)),Wt("FRy",Math.max(0,-Math.cos(_))*.5),Wt("chest",.03*Math.sin(_)),Wt("roll",.03*Math.cos(_)),g(5.4,()=>{cd();let S=Ue(Kt.x+Math.sin(z.yaw)*1.6,Kt.y+.1,Kt.z+Math.cos(z.yaw)*1.6);if(Gm()||t.md||Pe==="walk"&&Kt.x>8)for(let O=0;O<4;O++)zm(S,Ue(-Math.sin(z.yaw),0,-Math.cos(z.yaw)),Pe==="walk"?7031860:void 0)});let L=t.md;L&&M>1.9&&!L.done&&(L.done=!0,L.o.scale.y=.1,E1(L.x,.5,L.z),Ze("mound",Rt.mounds.indexOf(L)),To(),z.happy=1)}else if(t.n==="sniff")e=jn.eat,n=6,Wt("neck",-.42+.05*Math.sin(M*13)),Wt("head",-.05+.05*Math.sin(M*17)),Wt("headYaw",.16*Math.sin(M*2.6)),g(1.3,()=>Dm()),M>1.2&&t.sn&&(Ze("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,z.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=jn.eat,n=8,M>.45){if(t.n==="drink"){let _=Math.max(0,Math.sin(M*20));Wt("jaw",.16+.1*_),Wt("tongue",.1+.32*_),Wt("head",.05*_),g(3.2,()=>Tm())}else{let _=Math.sin(M*21);Wt("jaw",.16+.16*_),Wt("head",.045*Math.sin(M*10.5)),Wt("neck",.05*Math.sin(M*5)),g(3.3,()=>wm())}if(t.n==="eat"){let _=Rt.food.level;Rt.food.level=_-i*.24<.07?0:_-i*.24,hh(),Rt.food.level<=.02&&_>.02&&(Ze("food"),Si("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&M>.9&&(Rt.root.remove(t.t0.m),Rt.treats.splice(Rt.treats.indexOf(t.t0),1),t.t0=null,Ze("treat"),z.happy=1)}M>P&&(t.n==="drink"&&Ze("water"),t.n!=="treat"&&(z.next="lick"))}else if(t.n==="open")Wt("neck",.5*w),Wt("head",.15*Math.sin(M*14)*w),Wt("FRy",.8*w),Wt("FRz",.7*w),M>.4&&!t.g.open&&b1(t.g,t.i),z.happy=1;else if(t.n==="grab"){if(e=jn.eat,n=11,Wt("jaw",.5*Lt(.1,.3,M)),M>.42&&!z.held){let _=t.it;_.held=!0,z.held=_,ce.B.jaw.attach(_.o),_.o.position.set(0,.14,.62),_.o.quaternion.identity(),_.name==="\u62D6\u978B"&&_.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(M<.16?Wt("y",-.55*Lt(0,.14,M)):(t.go||(t.go=1,z.jumpV=15.5),e=jn.jump,n=16,z.jumpV-=46*i,z.jumpY+=z.jumpV*i,Wt("ear",-z.jumpV*.05),z.jumpY<=0&&(z.jumpY=0,z.act=null,hd(),Wt("y",-.4),z.land=.22)));if(z.act&&M>P){let _=z.next;if(z.next=null,z.act=null,_&&tn(_),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let L={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||Gm()?Ze(L):Pe==="home"&&Si("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&Pe==="groom"&&W1()}}}if(z.land>0&&(z.land-=i,Wt("y",-.35*Math.sin(oe(z.land/.22)*Math.PI))),z.rest==="sleep"&&(z.restT=(z.restT||0)+i,Wt("y",Math.sin(An*1.7)*.02),Wt("chest",Math.sin(An*1.7)*.03),Math.floor(An*1.7/Math.PI)!==z.sn&&(z.sn=Math.floor(An*1.7/Math.PI),Pm(z.sn&1)),z.restT>4&&D1("bed")<3&&Ze("nap")),z.rest==="beg"&&(z.restT=(z.restT||0)+i,Wt("FLy",Math.sin(An*7)*.12),Wt("FRy",-Math.sin(An*7)*.12),Wt("roll",Math.sin(An*2.3)*.03),z.restT>5&&(z.rest="sit")),aa>0){aa-=i;let M=Lt(0,.3,aa);Wt("lid",.75*M),Wt("headRoll",.13*Math.sin(An*3)*M),Wt("head",-.08*M),z.happy=1}let x=z.look;x.t-=i;let y=!t&&z.rest!=="sleep"&&aa<=0&&!Sn&&uh<=0;if(x.t<0){x.t=1.6+Math.random()*2.8;let M=Math.random();x.mode=z.playing?M<.55?"cam":"rand":"cam",x.rx=(Math.random()-.5)*1.3,x.ry=(Math.random()-.5)*.3,x.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let p=0,m=0;if(y){if(x.mode==="cam"&&r<.5){let M=ce.world("head"),P=Ue().copy(Xe.position).sub(M),w=la(Math.atan2(P.x,P.z)-z.yaw);Math.abs(w)<1.9&&(p=oe(w,-1.05,1.05),m=-oe(Math.atan2(P.y,Math.hypot(P.x,P.z)),-.5,.55)*.8)}else r<.5&&(p=x.rx,m=x.ry);Wt("headRoll",x.roll*(1-r)*(z.rest!=="beg"?1:0))}x.r=un(x.r||0,ce.off.headRoll||0,t?40:6,i),ce.off.headRoll=x.r,x.x=un(x.x,p,5,i),x.y=un(x.y,m,5,i),Pe==="walk"&&z.rest==="sit"&&z.playing&&Kt.x<-5.5?(z.seaT=(z.seaT||0)+i,z.seaT>2.5&&Ze("sea")):z.seaT=0,!t&&!z.rest&&z.speed===0&&!z.auto&&z.playing&&Pe!=="groom"&&(z.idle+=i,z.idle>7&&(z.rest="sit")),z.ground=un(z.ground,t0(),14,i),Kt.y=z.ground,ce.root.position.set(Kt.x,Kt.y+z.jumpY,Kt.z),ce.root.rotation.y=z.yaw,ce.to(e,n,i),ce.solve(An,i,x);let v=Ue().subVectors(ce.root.position,Td).divideScalar(Math.max(i,.004));Td.copy(ce.root.position);let R=ce.furMat.uniforms;Co.lerp(v,1-Math.exp(-9*i)),R.uSway.value.set(-Co.x*.022+Math.sin(An*1.3)*.012,-Co.y*.02,-Co.z*.022).add(fd),R.uPet.value.w=un(R.uPet.value.w,aa>.3?1:0,10,i)}var Gm=()=>{let i=Rt.rug;return Math.abs(Kt.x-i.x)<i.w/2&&Math.abs(Kt.z-i.z)<i.d/2},pd=0;function U1(i){pd-=i;for(let t of Rt.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=Vm(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=Kt.x+Math.sin(z.yaw)*o,c=Kt.z+Math.cos(z.yaw)*o,h=t.x-l,u=t.z-c,d=Math.hypot(h,u),f=1.35;if(d<f&&z.jumpY<1){t.x=l+h/d*f,t.z=c+u/d*f;let x=Math.max(5,Math.abs(z.speed)*1.55);pd<0&&Math.abs(z.speed)>1&&(t.vx=h/d*x+Math.sin(z.yaw)*x*.5,t.vz=u/d*x+Math.cos(z.yaw)*x*.5,pd=.5,hd(),Ze("ball"),z.happy=1,x>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Rt.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=oe(t.x,o.x0,o.x1),c=oe(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,d=t.z-c,f=Math.hypot(u,d);if(f<h&&f>1e-4){let x=u/f,y=d/f;t.x=l+x*h,t.z=c+y*h;let p=t.vx*x+t.vz*y;p<0&&(t.vx-=1.6*p*x,t.vz-=1.6*p*y)}}}if(Rt.lim){let o=Rt.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let d=oe(t[l],h,u);d!==t[l]&&(t[l]=d,t[c]*=-.6)}}let e=(Rt.lim?300:Fs.x)-.5-t.r,n=Rt.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:Fs.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(bd.setFromAxisAngle(Ue(t.vz/s,0,-t.vx/s),s*i/t.r));let a=Vm(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Rt.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Rt.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*Lt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Lt(.05,.6,e)}}var Vm=(i,t)=>{if(Rt.groundAt)return Rt.groundAt(i,t);if(Math.hypot(i-Rt.bed.x,t-Rt.bed.z)<2.4)return .8;let n=Rt.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function F1(i){let t=z.speed>2&&Qt.drag<=0;if(Qt.drag-=i,t&&(En.x||En.y)){let c=la(z.yaw+Math.PI-Qt.yaw);Math.abs(c)<2.5&&(Qt.yaw+=c*Math.min(1,i*.75))}let e=z.rest==="lie"||z.rest==="sleep"||z.act&&z.act.n==="roll"?1.35:z.rest==="sit"||!z.playing?2.45:2.6;if(Qt.ty=un(Qt.ty,e,4,i),Qt.turn>.001){let c=Qt.turn*Math.min(1,i*6);Qt.yaw+=c,Qt.turn-=c}Qt.tgt.set(un(Qt.tgt.x,Kt.x+Math.sin(z.yaw)*.4,11,i),un(Qt.tgt.y,Kt.y+Qt.ty+z.jumpY*.75,9,i),un(Qt.tgt.z,Kt.z+Math.cos(z.yaw)*.4,11,i));let n=Qt.dist,s=0,r=c=>{let h=Math.cos(c),u=Math.sin(Qt.yaw)*h,d=Math.sin(c),f=Math.cos(Qt.yaw)*h;for(let x=2;x<=14;x++){let y=n*x/14,p=Qt.tgt.x+u*y,m=Qt.tgt.y+d*y,v=Qt.tgt.z+f*y;if(Math.abs(p)>Rt.room.x||Math.abs(v)>Rt.room.z)break;for(let R of Rt.col)if(!(m>R.h||R.r<1&&R.h>5)&&(R.r?Math.hypot(p-R.x,v-R.z)<R.r+.35:p>R.x0-.4&&p<R.x1+.4&&v>R.z0-.4&&v<R.z1+.4))return!0}return!1};for(;z.playing&&s<1.1&&Qt.pitch+s<1.35&&r(Qt.pitch+s);)s+=.1;Qt.ex=un(Qt.ex||0,s,5,i);let a=Math.min(1.4,Qt.pitch+Qt.ex),o=Math.cos(a),l=Ue(Math.sin(Qt.yaw)*o,Math.sin(a),Math.cos(Qt.yaw)*o);if(l.y<0&&(n=Math.min(n,(Qt.tgt.y-.35)/-l.y)),Qt.r=un(Qt.r??n,n,n<(Qt.r??n)?18:5,i),Xe.position.copy(Qt.tgt).addScaledVector(l,Qt.r),z.playing)Xe.lookAt(Qt.tgt.x,Qt.tgt.y+.15-(Pe==="groom"?Qt.r*(Xe.aspect<1?.085:.05):0),Qt.tgt.z);else{let c=Xe.aspect<1?0:Qt.r*.2,h=Ue(Math.cos(Qt.yaw),0,-Math.sin(Qt.yaw)),u=Qt.tgt.clone().addScaledVector(h,-c);u.y+=Xe.aspect<1?-Qt.r*.13:0,Xe.position.addScaledVector(h,-c),Xe.lookAt(u)}Rt.cut(Xe.position)}function O1(){let i=ce.furMat.uniforms,t=bn.domElement.height,e=2*Math.tan(Xe.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(Qt.r*e)/1500,s=oe(ca*oe(n*1.25,.35,1),.22,1);ce.fur.geometry.instanceCount=Math.floor(ce.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*B1}var B1=1,md=0,ih=0,gd=[],xd=!1,oh=2;function z1(i){if(document.hidden||i>.4)return;if(oh>0){oh-=i;return}if(md++,ih+=i,ih<1.4)return;let t=ih/md*1e3;if(md=ih=0,window.__ms=t,!(xd||t<22)){if(gd.push(t),gd.length>=3&&t>gd[0]*.88){ca=1,mr=Ym,xd=!0,No();return}ca>.45?ca=Math.max(.4,ca-.2):mr>1.25?(mr=Math.max(1.25,mr-.35),No()):xd=!0,oh=.6}}var lh=null;function H1(){if(!z.playing||Pe==="groom")return;let i=fh();(!lh||lh.d!==i.d)&&(he("#main b").textContent=i.l,he("#main").setAttribute("aria-label",i.d)),lh=i}function k1(){let i=.0126953125,t=Math.round(Kt.x/i)*i,e=Math.round(Kt.z/i)*i;zn.target.position.set(t,1,e),zn.position.set(t,1,e).addScaledVector(Cd,34),zn.target.updateMatrixWorld()}var _d=0,yd=0;function Do(i){An+=i,I1(i),L1(),S1(i),N1(i),U1(i),T1(i),Rt.update(i,Kt.x,Kt.z,Math.abs(z.speed)),V1(i),F1(i),yd-=i,yd<0&&(yd=.12,H1()),k1(),O1()}var Ad=!1;function e0(i){if(requestAnimationFrame(e0),Ad||document.hidden)return;let t=Math.min(.05,(i-_d)/1e3||.016),e=(i-_d)/1e3;_d=i,Do(t),bn.render(In,Xe),z1(e)}var G1={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},vi="clip",Sn=null,uh=0,fr=0,pr=0,Hi=-1,Bs=null,sh=0,vd=0;function V1(i){if(uh-=i,Pe!=="groom")return;let t=Rt.tools[vi];if(Hi>=0){Hi+=i;let e=Ft(-2.8,3.1,oe(Hi/2.8)),n=ce.styleTo(e);if(pr=1,dr(!0,.6),n)for(let s=0;s<5;s++)Rt.shed(Ue((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Ue(0,1,0),z.yaw),Ue(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);Hi>3&&(Hi=-1,dr(!1),Ze("style"),To(),Si("\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),z.happy=1)}if(Sn){ce.pose();let e=Sn.x/innerWidth*2-1,n=1-(Sn.y-Sn.lift)/innerHeight*2;Hs.setFromCamera(new It(e,n),Xe);let s=ce.pick(Hs.ray.origin,Hs.ray.direction,.22);if(Bs=s,uh=1.2,s){sh=.35;let r=G1[vi],a;if(vi==="grow"?(a=ce.trim(s,r.r,1,i*1.6),a.n&&(Ze("grow"),fr-=i,fr<0&&(fr=.28,ia()))):vi==="cut"?(fr-=i,fr<0&&(fr=.17,a=ce.trim(s,r.r,r.len),Lm())):(a=ce.trim(s,r.r,r.len),dr(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&vi!=="grow"){pr=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Rt.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(pr=1)}else(vi==="clip"||vi==="shave")&&dr(!0,0)}else Hi<0&&dr(!1);sh-=i;for(let e in Rt.tools)Rt.tools[e].visible=e===vi&&sh>0&&!!Bs;if(Bs&&sh>0){let e=Ue(0,1,0),n=Bs.n;t.position.copy(Bs.p).addScaledVector(n,vi==="grow"?.16:.1);let s=Ue().copy(Xe.position).sub(Bs.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Ue().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(Ao.makeBasis(o,r,a)),vi==="cut"){let l=.3*Math.abs(Math.sin(An*18))*(Sn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else Sn&&vi!=="grow"&&(t.position.x+=Math.sin(An*190)*.006)}if(vd-=i,vd<0&&pr){vd=.5;let e=ce.trimmed();e.forEach((s,r)=>{s>.7&&Ze("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;he("#pct").textContent=Math.round(n*100)+"%",n>.5&&Ze("half"),!Sn&&Hi<0&&(pr=0,X1())}}function W1(){for(let i=0;i<24;i++)Rt.shed(Ue((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Ue(0,1,0),z.yaw),Ue((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function X1(){let i="",t=ce.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){ms.set("cut",null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));ms.set("cut",{n:t.length,d:btoa(i)})}function q1(){let i=ms.get("cut",null);if(!(!i||i.n!==ce.cut.length))try{let t=atob(i.d);for(let e=0;e<t.length;e++)ce.cut[e]=t.charCodeAt(e);ce.cutDirty()}catch{}}function Nd(i){vi=i,Bs=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{Os(),Nd(i.dataset.t),i.blur()}));var dh={turn(){Qt.turn=(Qt.turn||0)+Math.PI/3},pose(){z.act=null,z.rest=z.rest==="sit"?null:"sit",uh=0},shake(){tn("shake")},style(){Hi<0&&(z.act=null,z.rest=null,Hi=0)},sweep(){Rt.litter()?(cd(),ia(),Rt.sweep(),Ze("sweep"),Si("\u6383\u4E7E\u6DE8\u5587")):Si("\u672A\u6709\u788E\u6BDB")},regrow(){ce.growAll(1),pr=1,To(),Si("\u5572\u6BDB\u751F\u8FD4\u6652"),he("#pct").textContent="0%"}};document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{Os(),dh[i.dataset.g](),i.blur()}));var zs=he("#joy"),n0=he("#knob"),Uo=null;function i0(i){let t=zs.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;En.x=o,En.y=-l,En.run=a>.94,n0.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,zs.classList.toggle("run",En.run)}zs.addEventListener("pointerdown",i=>{Os(),Uo=i.pointerId,zs.setPointerCapture(Uo),zs.classList.add("on"),i0(i),i.preventDefault()});zs.addEventListener("pointermove",i=>{i.pointerId===Uo&&i0(i)});var Y1=i=>{i.pointerId===Uo&&(Uo=null,En.x=En.y=0,En.run=!1,n0.style.transform="",zs.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])zs.addEventListener(i,Y1);var Mi=new Map,Fo=0,ua=0;gs.addEventListener("pointerdown",i=>{if(Os(),gs.setPointerCapture(i.pointerId),Mi.set(i.pointerId,[i.clientX,i.clientY]),Mi.size===1&&(Fo=0),Pe==="groom"&&z.playing&&Mi.size===1&&Hi<0){let t=i.pointerType==="touch"?34:0;ce.pose(),Hs.setFromCamera(new It(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),Xe),ce.pick(Hs.ray.origin,Hs.ray.direction,.22)&&(Sn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},fr=0)}if(Mi.size>1&&(Sn=null),Mi.size===2){let[t,e]=[...Mi.values()];ua=Math.hypot(t[0]-e[0],t[1]-e[1]),Fo=99}});gs.addEventListener("pointermove",i=>{let t=Mi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,Sn){Sn.id===i.pointerId&&(Sn.x=i.clientX,Sn.y=i.clientY);return}if(Pe==="groom"&&Mi.size===2&&(Qt.yaw-=e*.0031,Qt.pitch=oe(Qt.pitch+n*.0022,-.12,1.25)),Mi.size===1)Fo+=Math.abs(e)+Math.abs(n),Fo>7&&(Qt.yaw-=e*.0062,Qt.pitch=oe(Qt.pitch+n*.0045,-.12,1.25),Qt.drag=2.5);else if(Mi.size===2){let[s,r]=[...Mi.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);ua&&s0(ua/a),ua=a}});var s0=i=>{Qt.dist=oe(Qt.dist*i,5.4,24)},r0=i=>{if(Mi.delete(i.pointerId)){if(Sn&&Sn.id===i.pointerId){Sn=null,ua=0;return}ua=0,i.type==="pointerup"&&Fo<=7&&z.playing&&Pe!=="groom"&&Z1(i.clientX,i.clientY)}};gs.addEventListener("pointerup",r0);gs.addEventListener("pointercancel",r0);gs.addEventListener("wheel",i=>{s0(Math.exp(oe(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var Hs=new so;function Z1(i,t){Hs.setFromCamera(new It(i/innerWidth*2-1,1-t/innerHeight*2),Xe),ce.skins.forEach(n=>{n.computeBoundingSphere()});let e=Hs.intersectObjects(ce.skins,!1)[0];e&&(ce.furMat.uniforms.uPet.value.set(e.point.x,e.point.y,e.point.z,ce.furMat.uniforms.uPet.value.w),aa=1.3,z.idle=0,z.rest==="sleep"&&(z.rest="lie"),Ze("pet"),Math.random()<.3&&!z.act&&!z.held&&tn("lick"),ia())}var Wm={KeyE:()=>fh().f(),Space:()=>tn("jump"),KeyG:()=>tn("bark"),KeyL:()=>tn("lick"),KeyR:()=>tn("sit"),KeyP:()=>tn("lie"),KeyX:()=>tn("sleep"),KeyC:()=>tn("wash"),KeyT:()=>tn("shake"),KeyZ:()=>tn("roll"),KeyF:()=>tn("dig"),KeyV:()=>tn("beg"),KeyB:()=>Dd((z.outfit+1)%4),KeyK:()=>Fd(),KeyM:()=>Ud()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(z.playing&&Pe==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?Nd(t):i.code==="KeyR"?dh.pose():i.code==="KeyT"?dh.shake():i.code==="KeyK"?Fd():i.code==="KeyM"&&Ud();return}if(!z.playing){i.code==="Enter"&&ce&&document.activeElement===document.body&&Od();return}En.keys[i.code]=1,!i.repeat&&Wm[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&Wm[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete En.keys[i.code]});addEventListener("blur",()=>{En.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot")||i.preventDefault()},{passive:!1});var Xm=0;document.addEventListener("touchend",i=>{let t=Date.now();t-Xm<320&&!i.target.closest("button,a")&&i.preventDefault(),Xm=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{tn(i.dataset.a),i.blur()}));he("#main").addEventListener("click",()=>{fh().f(),he("#main").blur()});he("#wear").addEventListener("click",()=>{ia(),Dd((z.outfit+1)%4),he("#wear").blur()});he("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");he("#more").setAttribute("aria-expanded",i),i&&(da||innerHeight<600)&&he("#tasks").classList.remove("open"),he("#more").blur()});he("#th").addEventListener("click",()=>{let i=he("#tasks").classList.toggle("open");he("#th").setAttribute("aria-expanded",i),i&&(da||innerHeight<600)&&document.body.classList.remove("acts"),he("#th").blur()});function Ud(){bm(!ln),he("#mute").setAttribute("aria-pressed",ln),he("#mute").textContent=ln?"\u958B\u8072":"\u975C\u97F3"}he("#mute").addEventListener("click",()=>{Os(),Ud(),he("#mute").blur()});var a0=null;function Fd(){Do(1e-4),bn.render(In,Xe),gs.toBlob(i=>{if(!i)return;a0=i;let t=he("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),he("#save").href=t.src,he("#shot").classList.add("on")},"image/jpeg",.93),Im(),(Pe==="home"?Math.hypot(Kt.x+14,Kt.z+12)<6:Pe==="walk"||ce.trimmed()[0]>.1)&&Ze("photo")}he("#photo").addEventListener("click",()=>{Fd(),he("#photo").blur()});he("#shut").addEventListener("click",()=>he("#shot").classList.remove("on"));he("#share").addEventListener("click",async()=>{try{let i=new File([a0],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):he("#save").click()}catch{}});gs.addEventListener("webglcontextlost",i=>{i.preventDefault(),he("#lost").classList.add("on")});function Od(){Os(),ld(1),z.playing=!0,z.happy=1,document.body.classList.add("play"),Qt.dist=Pe==="groom"?Xe.aspect<1?13:11.5:Xe.aspect<1?15:13.5,Qt.pitch=Pe==="groom"?.16:.24,z.rest=Pe==="groom"?null:"sit",ud(Pe==="walk"),Pe==="groom"?(Qt.yaw=z.yaw+.9,wd(0),pr=1,Si("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB")):(wd(z.want),Pe==="walk"&&Si(da?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857")),!da&&Pe!=="groom"&&document.body.classList.add("acts"),Pd(),document.activeElement?.blur()}he("#go").addEventListener("click",()=>{ce&&Od()});var oa={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]};function $1(i){In.background=new ee(i.bg),In.fog=i.fog?new Pa(...i.fog):null,In.environmentIntensity=i.env,zn.intensity=i.sunI,Md.intensity=i.fog?.55:.32,Md.groundColor.setHex(i.fog?8358506:13212266),Xe.far=i.far,Xe.updateProjectionMatrix();let t=ce.furMat.uniforms;t.uSunC.value.setRGB(...i.sun),t.uSky.value.setRGB(...i.sky),t.uGnd.value.setRGB(...i.gnd),t.uFill.value.setRGB(...i.fill)}function Rd(i){if(oa[i]||(i="home"),i!==Pe){z.held&&jm(),Pe=i,Rt=v1(i);for(let t in Po)Po[t].root.visible=t===i;document.body.dataset.mode=i,$1(Rt.light),i==="home"&&!Rt.hung&&(Rt.hung=!0,hh(),J1()),Rt.onScare=()=>{Um(),z.happy=1,Ze("bird")},Kt.set(Rt.start.x,0,Rt.start.z),z.yaw=Rt.start.yaw,z.ground=Kt.y=t0(),z.speed=0,z.act=z.auto=null,z.jumpY=0,z.rest=i==="groom"?null:"sit",z.happy=.8,ce.snap(jn[z.rest||"stand"]),Td.copy(Kt),Co.set(0,0,0),Qt.tgt.set(Kt.x,Kt.y+2.6,Kt.z),Qt.yaw=z.yaw+(i==="groom"?.55:.12),Qt.pitch=.1,Qt.dist=Xe.aspect<1?14.5:12.5,Qt.ex=0,Qt.r=null,Sn=null,Bs=null,Hi=-1,lh=null,z.want!=null&&wd(i==="groom"?0:z.want),Io=Zm[i],ns=ms.get(ch("prog"),{}),ah=ms.get(ch("sets"),{}),Pd(),he("#title h1").textContent=oa[i][0],he("#title p").textContent=oa[i][1],he("#go").textContent=oa[i][2],document.title=oa[i][0],document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),oh=2}}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",async()=>{if(!(!ce||i.dataset.m===Pe)){he("#go").disabled=!0,he("#go").textContent="\u53BB\u7DCA\u2026",await new Promise(t=>setTimeout(t,40)),Rd(i.dataset.m);try{history.replaceState(null,"",Pe==="home"?location.pathname+location.search:"#"+Pe)}catch{}he("#go").disabled=!1,i.blur()}}));he("#back").addEventListener("click",()=>{z.playing=!1,En.x=En.y=0,Sn=null,dr(!1),ud(!1),document.body.classList.remove("play","acts"),he("#tasks").classList.remove("open"),Qt.pitch=.1,Qt.dist=Xe.aspect<1?14.5:12.5,z.act=null,z.auto=null,z.rest=Pe==="groom"?null:"sit",Qt.yaw=z.yaw+.3,he("#back").blur()});function J1(){let i=new Rn(17,.8076923076923077,.1,100),t=ce.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([e,n,s,r],a)=>{ce.outfit(e),ce.snap({...jn[n],jaw:.62,tongue:.62,headRoll:r*.6}),ce.root.position.set(-14,.16,-12),ce.root.rotation.y=s,ce.solve(1,.016,{x:0,y:0}),zn.target.position.set(-14,1,-12),zn.position.copy(zn.target.position).addScaledVector(Cd,34),zn.target.updateMatrixWorld(),i.position.set(-13.2,4.3,5.5),i.lookAt(-14,n==="lie"?1.6:2.6,-12);let o=new Xn(420,520,{samples:4,type:ri});t.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,bn.setRenderTarget(o),bn.render(In,i),bn.setRenderTarget(null),Rt.frames[a].material.map=o.texture,Rt.frames[a].material.needsUpdate=!0})}var qm=()=>new Promise(i=>setTimeout(i,0));(async()=>{await qm();let i=+(dd.get("n")||(da?105e3:165e3));ce=await mm({count:i,seg:da?6:8,progress:async t=>{he("#bar i").style.width=t*100+"%",await qm()}}),In.add(ce.group),ce.furMat.uniforms.uSun.value.copy(Cd),q1(),z.want=dd.has("outfit")?+dd.get("outfit"):ms.get("outfit",3),Rd(location.hash.slice(1)||"home"),Do(.016),bn.render(In,Xe),he("#bar").hidden=!0,he("#go").disabled=!1,he("#go").textContent=oa[Pe][2],window.__g={get W(){return Rt},get mode(){return Pe},setMode:Rd,setTool:Nd,GA:dh,st:z,view:Qt,pos:Kt,D:ce,act:tn,near:fh,wear:Dd,input:En,R:bn,step:Do,start:Od,get prog(){return ns},cam:Xe,scene:In,get q(){return ca},get dpr(){return mr},sim(t){Ad=!0;for(let e=0;e<t*60;e++)Do(1/60);bn.render(In,Xe),bn.getContext().finish()},live(){Ad=!1}},window.ready=1,requestAnimationFrame(e0)})().catch(i=>{he("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default K1();
